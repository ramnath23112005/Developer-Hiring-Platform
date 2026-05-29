import { NextRequest, NextResponse } from 'next/server';
import prisma from '@/lib/prisma';
import { authenticateRequest, requireRole } from '@/lib/auth';
import { getCachedOrFetch, invalidateCache, CACHE_KEYS } from '@/lib/redis';
import { generateSlug } from '@/lib/utils';

export async function GET(request: NextRequest, { params }: { params: { id: string } }) {
  try {
    const { id } = params;

    const isSlug = !id.startsWith('c') && id.includes('-');

    const challenge = await getCachedOrFetch(
      CACHE_KEYS.CHALLENGE(id),
      async () => {
        const where = isSlug ? { slug: id } : { id };
        const found = await prisma.challenge.findUnique({
          where,
          include: {
            testCases: {
              orderBy: { order: 'asc' },
              select: {
                id: true,
                challengeId: true,
                input: true,
                expectedOutput: true,
                isSample: true,
                explanation: true,
                order: true,
              },
            },
          },
        });

        if (!found) return null;
        return found;
      },
      300
    );

    if (!challenge) {
      return NextResponse.json(
        { success: false, error: 'Challenge not found' },
        { status: 404 }
      );
    }

    if (!challenge.isPublished) {
      const user = await authenticateRequest(request);
      if (!user || !requireRole('ADMIN')(user)) {
        return NextResponse.json(
          { success: false, error: 'Challenge not found' },
          { status: 404 }
        );
      }
    }

    return NextResponse.json(
      { success: true, data: challenge },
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
    const existing = await prisma.challenge.findUnique({ where: { id } });
    if (!existing) {
      return NextResponse.json(
        { success: false, error: 'Challenge not found' },
        { status: 404 }
      );
    }

    const { title, description, difficulty, category, tags, points, timeLimit, memoryLimit, isPublished, boilerplateCode, solutionCode, solutionLanguage } = await request.json();

    let slug = existing.slug;
    if (title && title !== existing.title) {
      slug = generateSlug(title);
      const slugExists = await prisma.challenge.findFirst({
        where: { slug, id: { not: id } },
      });
      if (slugExists) {
        slug = `${slug}-${Date.now()}`;
      }
    }

    const challenge = await prisma.challenge.update({
      where: { id },
      data: {
        ...(title !== undefined && { title }),
        slug,
        ...(description !== undefined && { description }),
        ...(difficulty !== undefined && { difficulty }),
        ...(category !== undefined && { category }),
        ...(tags !== undefined && { tags }),
        ...(points !== undefined && { points }),
        ...(timeLimit !== undefined && { timeLimit }),
        ...(memoryLimit !== undefined && { memoryLimit }),
        ...(isPublished !== undefined && { isPublished }),
        ...(boilerplateCode !== undefined && { boilerplateCode }),
        ...(solutionCode !== undefined && { solutionCode }),
        ...(solutionLanguage !== undefined && { solutionLanguage }),
      },
      include: {
        testCases: { orderBy: { order: 'asc' } },
      },
    });

    await invalidateCache(`challenge:${id}`);
    await invalidateCache(`challenge:${existing.slug}`);
    await invalidateCache('challenges:list:*');

    return NextResponse.json(
      { success: true, data: challenge },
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
    const existing = await prisma.challenge.findUnique({ where: { id } });
    if (!existing) {
      return NextResponse.json(
        { success: false, error: 'Challenge not found' },
        { status: 404 }
      );
    }

    await prisma.challenge.delete({ where: { id } });

    await invalidateCache(`challenge:${id}`);
    await invalidateCache(`challenge:${existing.slug}`);
    await invalidateCache('challenges:list:*');

    return NextResponse.json(
      { success: true, data: { message: 'Challenge deleted' } },
      { status: 200 }
    );
  } catch (error) {
    return NextResponse.json(
      { success: false, error: 'Internal server error' },
      { status: 500 }
    );
  }
}
