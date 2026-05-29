import { NextRequest, NextResponse } from 'next/server';
import prisma from '@/lib/prisma';
import { authenticateRequest, requireRole } from '@/lib/auth';
import { getCachedOrFetch, invalidateCache, CACHE_KEYS } from '@/lib/redis';
import { generateSlug } from '@/lib/utils';

export async function GET(request: NextRequest, { params }: { params: { id: string } }) {
  try {
    const { id } = params;

    const isSlug = id.includes('-');

    const contest = await getCachedOrFetch(
      CACHE_KEYS.CONTEST(id),
      async () => {
        const where = isSlug ? { slug: id } : { id };
        const found = await prisma.contest.findUnique({
          where,
          include: {
            challenges: {
              include: {
                challenge: {
                  select: {
                    id: true,
                    title: true,
                    slug: true,
                    difficulty: true,
                    points: true,
                    category: true,
                    totalSubmissions: true,
                    acceptedSubmissions: true,
                  },
                },
              },
              orderBy: { order: 'asc' },
            },
            _count: { select: { participants: true, challenges: true } },
            createdBy: { select: { id: true, name: true, username: true, avatarUrl: true } },
          },
        });
        return found;
      },
      120
    );

    if (!contest) {
      return NextResponse.json(
        { success: false, error: 'Contest not found' },
        { status: 404 }
      );
    }

    return NextResponse.json(
      { success: true, data: contest },
      { status: 200 }
    );
  } catch (error) {
    return NextResponse.json(
      { success: false, error: 'Internal server error' },
      { status: 500 }
    );
  }
}

export async function PUT(request: NextRequest, { params }: { params: { id: string } }) {
  try {
    const user = await authenticateRequest(request);
    if (!user) {
      return NextResponse.json(
        { success: false, error: 'Not authenticated' },
        { status: 401 }
      );
    }

    if (!requireRole('ADMIN')(user)) {
      return NextResponse.json(
        { success: false, error: 'Forbidden' },
        { status: 403 }
      );
    }

    const { id } = params;
    const existing = await prisma.contest.findUnique({ where: { id } });
    if (!existing) {
      return NextResponse.json(
        { success: false, error: 'Contest not found' },
        { status: 404 }
      );
    }

    const { title, description, rules, startTime, endTime, duration, isPublic, entryFee, maxParticipants, status, challengeIds, pointsPerChallenge } = await request.json();

    let slug = existing.slug;
    if (title && title !== existing.title) {
      slug = generateSlug(title);
      const slugExists = await prisma.contest.findFirst({
        where: { slug, id: { not: id } },
      });
      if (slugExists) {
        slug = `${slug}-${Date.now()}`;
      }
    }

    if (startTime && endTime && new Date(endTime) <= new Date(startTime)) {
      return NextResponse.json(
        { success: false, error: 'End time must be after start time' },
        { status: 400 }
      );
    }

    const contest = await prisma.contest.update({
      where: { id },
      data: {
        ...(title !== undefined && { title }),
        slug,
        ...(description !== undefined && { description }),
        ...(rules !== undefined && { rules }),
        ...(startTime !== undefined && { startTime: new Date(startTime) }),
        ...(endTime !== undefined && { endTime: new Date(endTime) }),
        ...(duration !== undefined && { duration }),
        ...(isPublic !== undefined && { isPublic }),
        ...(entryFee !== undefined && { entryFee }),
        ...(maxParticipants !== undefined && { maxParticipants }),
        ...(status !== undefined && { status }),
      },
    });

    if (challengeIds !== undefined) {
      await prisma.contestChallenge.deleteMany({ where: { contestId: id } });
      await prisma.contestChallenge.createMany({
        data: challengeIds.map((challengeId: string, index: number) => ({
          contestId: id,
          challengeId,
          points: pointsPerChallenge?.[index] || 100,
          order: index,
        })),
      });
    }

    await invalidateCache(CACHE_KEYS.CONTEST(id));
    await invalidateCache(CACHE_KEYS.CONTEST(existing.slug));
    await invalidateCache(`leaderboard:${id}`);

    const fullContest = await prisma.contest.findUnique({
      where: { id },
      include: {
        challenges: {
          include: { challenge: true },
          orderBy: { order: 'asc' },
        },
        _count: { select: { participants: true, challenges: true } },
      },
    });

    return NextResponse.json(
      { success: true, data: fullContest },
      { status: 200 }
    );
  } catch (error) {
    return NextResponse.json(
      { success: false, error: 'Internal server error' },
      { status: 500 }
    );
  }
}

export async function DELETE(request: NextRequest, { params }: { params: { id: string } }) {
  try {
    const user = await authenticateRequest(request);
    if (!user) {
      return NextResponse.json(
        { success: false, error: 'Not authenticated' },
        { status: 401 }
      );
    }

    if (!requireRole('ADMIN')(user)) {
      return NextResponse.json(
        { success: false, error: 'Forbidden' },
        { status: 403 }
      );
    }

    const { id } = params;
    const existing = await prisma.contest.findUnique({ where: { id } });
    if (!existing) {
      return NextResponse.json(
        { success: false, error: 'Contest not found' },
        { status: 404 }
      );
    }

    await prisma.contest.delete({ where: { id } });

    await invalidateCache(CACHE_KEYS.CONTEST(id));
    await invalidateCache(CACHE_KEYS.CONTEST(existing.slug));
    await invalidateCache(`leaderboard:${id}`);

    return NextResponse.json(
      { success: true, data: { message: 'Contest deleted' } },
      { status: 200 }
    );
  } catch (error) {
    return NextResponse.json(
      { success: false, error: 'Internal server error' },
      { status: 500 }
    );
  }
}
