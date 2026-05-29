import { NextRequest, NextResponse } from 'next/server';
import prisma from '@/lib/prisma';
import { authenticateRequest, requireRole } from '@/lib/auth';
import { getCachedOrFetch, invalidateCache, CACHE_KEYS } from '@/lib/redis';
import { generateSlug } from '@/lib/utils';

export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url);
    const difficulty = searchParams.get('difficulty');
    const category = searchParams.get('category');
    const search = searchParams.get('search');
    const sort = searchParams.get('sort') || 'newest';
    const page = parseInt(searchParams.get('page') || '1', 10);
    const limit = parseInt(searchParams.get('limit') || '20', 10);
    const tags = searchParams.get('tags');

    const cacheKey = `challenges:list:${difficulty || ''}:${category || ''}:${search || ''}:${sort}:${page}:${limit}:${tags || ''}`;

    return NextResponse.json(
      await getCachedOrFetch(cacheKey, async () => {
        const where: any = { isPublished: true };

        if (difficulty) where.difficulty = difficulty.toUpperCase();
        if (category) where.category = category;
        if (search) where.title = { contains: search, mode: 'insensitive' };
        if (tags) where.tags = { hasSome: tags.split(',').map(t => t.trim()) };

        let orderBy: any = { createdAt: 'desc' };
        switch (sort) {
          case 'oldest': orderBy = { createdAt: 'asc' }; break;
          case 'difficulty': orderBy = { difficulty: 'asc' }; break;
          case 'popular': orderBy = { totalSubmissions: 'desc' }; break;
          case 'title': orderBy = { title: 'asc' }; break;
        }

        const skip = (page - 1) * limit;

        const [challenges, total] = await Promise.all([
          prisma.challenge.findMany({
            where,
            orderBy,
            skip,
            take: limit,
            select: {
              id: true,
              title: true,
              slug: true,
              description: true,
              difficulty: true,
              category: true,
              tags: true,
              points: true,
              timeLimit: true,
              memoryLimit: true,
              isPublished: true,
              totalSubmissions: true,
              acceptedSubmissions: true,
              createdAt: true,
              updatedAt: true,
              createdById: true,
              _count: { select: { testCases: true } },
            },
          }),
          prisma.challenge.count({ where }),
        ]);

        return {
          success: true,
          data: challenges,
          pagination: {
            page,
            limit,
            total,
            totalPages: Math.ceil(total / limit),
          },
        };
      }, 120),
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

    const { title, description, difficulty, category, tags, points, timeLimit, memoryLimit, isPublished, boilerplateCode, solutionCode, solutionLanguage, testCases } = await request.json();

    if (!title || !description || !difficulty || !category) {
      return NextResponse.json(
        { success: false, error: 'Missing required fields' },
        { status: 400 }
      );
    }

    let slug = generateSlug(title);
    const existingSlug = await prisma.challenge.findUnique({ where: { slug } });
    if (existingSlug) {
      slug = `${slug}-${Date.now()}`;
    }

    const challenge = await prisma.challenge.create({
      data: {
        title,
        slug,
        description,
        difficulty,
        category,
        tags: tags || [],
        points: points || 100,
        timeLimit: timeLimit || 2000,
        memoryLimit: memoryLimit || 256,
        isPublished: isPublished || false,
        boilerplateCode: boilerplateCode || undefined,
        solutionCode: solutionCode || undefined,
        solutionLanguage: solutionLanguage || undefined,
        createdById: user.id,
        testCases: testCases ? {
          create: testCases.map((tc: any, index: number) => ({
            input: tc.input,
            expectedOutput: tc.expectedOutput,
            isSample: tc.isSample || false,
            explanation: tc.explanation || undefined,
            order: tc.order || index,
          })),
        } : undefined,
      },
      include: {
        testCases: { orderBy: { order: 'asc' } },
      },
    });

    await invalidateCache('challenges:list:*');

    return NextResponse.json(
      { success: true, data: challenge },
      { status: 201 }
    );
  } catch (error) {
    return NextResponse.json(
      { success: false, error: 'Internal server error' },
      { status: 500 }
    );
  }
}
