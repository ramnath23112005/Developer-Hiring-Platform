import { NextRequest, NextResponse } from 'next/server';
import prisma from '@/lib/prisma';
import { authenticateRequest, requireRole } from '@/lib/auth';
import { invalidateCache } from '@/lib/redis';
import { generateSlug } from '@/lib/utils';

export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url);
    const status = searchParams.get('status');
    const search = searchParams.get('search');
    const page = parseInt(searchParams.get('page') || '1', 10);
    const limit = parseInt(searchParams.get('limit') || '10', 10);

    const where: any = {};

    if (status) where.status = status.toUpperCase();
    if (search) where.title = { contains: search, mode: 'insensitive' };

    const skip = (page - 1) * limit;

    const [contests, total] = await Promise.all([
      prisma.contest.findMany({
        where,
        orderBy: { startTime: 'desc' },
        skip,
        take: limit,
        include: {
          _count: { select: { participants: true, challenges: true } },
          createdBy: { select: { name: true, username: true } },
        },
      }),
      prisma.contest.count({ where }),
    ]);

    return NextResponse.json(
      {
        success: true,
        data: contests,
        pagination: {
          page,
          limit,
          total,
          totalPages: Math.ceil(total / limit),
        },
      },
      { status: 200 }
    );
  } catch (error) {
    return NextResponse.json(
      { success: false, error: 'Internal server error' },
      { status: 500 }
    );
  }
}

export async function POST(request: NextRequest) {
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

    const { title, description, rules, startTime, endTime, duration, isPublic, entryFee, maxParticipants, challengeIds, pointsPerChallenge } = await request.json();

    if (!title || !startTime || !endTime || !duration) {
      return NextResponse.json(
        { success: false, error: 'Missing required fields' },
        { status: 400 }
      );
    }

    const start = new Date(startTime);
    const end = new Date(endTime);

    if (end <= start) {
      return NextResponse.json(
        { success: false, error: 'End time must be after start time' },
        { status: 400 }
      );
    }

    let slug = generateSlug(title);
    const existingSlug = await prisma.contest.findUnique({ where: { slug } });
    if (existingSlug) {
      slug = `${slug}-${Date.now()}`;
    }

    const contest = await prisma.contest.create({
      data: {
        title,
        slug,
        description: description || '',
        rules: rules || undefined,
        startTime: start,
        endTime: end,
        duration,
        isPublic: isPublic ?? true,
        entryFee: entryFee || 0,
        maxParticipants: maxParticipants || undefined,
        createdById: user.id,
        status: new Date() < start ? 'UPCOMING' : 'ACTIVE',
      },
    });

    if (challengeIds && challengeIds.length > 0) {
      await prisma.contestChallenge.createMany({
        data: challengeIds.map((challengeId: string, index: number) => ({
          contestId: contest.id,
          challengeId,
          points: pointsPerChallenge?.[index] || 100,
          order: index,
        })),
      });
    }

    const fullContest = await prisma.contest.findUnique({
      where: { id: contest.id },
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
      { status: 201 }
    );
  } catch (error) {
    return NextResponse.json(
      { success: false, error: 'Internal server error' },
      { status: 500 }
    );
  }
}
