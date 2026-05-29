import { NextRequest, NextResponse } from 'next/server';
import prisma from '@/lib/prisma';
import { authenticateRequest, requireRole } from '@/lib/auth';
import { generateSlug } from '@/lib/utils';

export async function GET(request: NextRequest) {
  try {
    const user = await authenticateRequest(request);
    if (!user) {
      return NextResponse.json(
        { success: false, error: 'Not authenticated' },
        { status: 401 }
      );
    }

    const { searchParams } = new URL(request.url);
    const status = searchParams.get('status');
    const page = parseInt(searchParams.get('page') || '1', 10);
    const limit = parseInt(searchParams.get('limit') || '20', 10);

    const where: any = {};
    if (status) where.status = status.toUpperCase();
    if (user.role !== 'ADMIN') {
      where.status = 'PUBLISHED';
    }

    const skip = (page - 1) * limit;

    const [assessments, total] = await Promise.all([
      prisma.mcqAssessment.findMany({
        where,
        orderBy: { createdAt: 'desc' },
        skip,
        take: limit,
        select: {
          id: true,
          title: true,
          description: true,
          timeLimit: true,
          passingScore: true,
          status: true,
          createdAt: true,
          updatedAt: true,
          expiresAt: true,
          createdBy: { select: { name: true, username: true } },
          _count: { select: { questions: true, attempts: true } },
        },
      }),
      prisma.mcqAssessment.count({ where }),
    ]);

    return NextResponse.json(
      {
        success: true,
        data: assessments,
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

    const { title, description, timeLimit, passingScore, questions } = await request.json();

    if (!title || !timeLimit) {
      return NextResponse.json(
        { success: false, error: 'Missing required fields' },
        { status: 400 }
      );
    }

    const assessment = await prisma.mcqAssessment.create({
      data: {
        title,
        description: description || null,
        timeLimit,
        passingScore: passingScore || 60,
        createdById: user.id,
        questions: questions ? {
          create: questions.map((q: any, index: number) => ({
            questionText: q.questionText,
            options: q.options,
            correctAnswer: q.correctAnswer,
            points: q.points || 10,
            order: q.order || index,
          })),
        } : undefined,
      },
      include: {
        questions: { orderBy: { order: 'asc' } },
      },
    });

    return NextResponse.json(
      { success: true, data: assessment },
      { status: 201 }
    );
  } catch (error) {
    return NextResponse.json(
      { success: false, error: 'Internal server error' },
      { status: 500 }
    );
  }
}
