import { NextRequest, NextResponse } from 'next/server';
import prisma from '@/lib/prisma';
import { authenticateRequest, requireRole } from '@/lib/auth';

export async function GET(request: NextRequest) {
  try {
    const user = await authenticateRequest(request);
    if (!user) {
      return NextResponse.json(
        { success: false, error: 'Not authenticated' },
        { status: 401 }
      );
    }

    if (!requireRole('ADMIN', 'RECRUITER')(user)) {
      return NextResponse.json(
        { success: false, error: 'Forbidden' },
        { status: 403 }
      );
    }

    const { searchParams } = new URL(request.url);
    const search = searchParams.get('search');
    const skills = searchParams.get('skills');
    const minScore = searchParams.get('minScore');
    const maxScore = searchParams.get('maxScore');
    const assessmentCompleted = searchParams.get('assessmentCompleted');
    const page = parseInt(searchParams.get('page') || '1', 10);
    const limit = parseInt(searchParams.get('limit') || '20', 10);

    const where: any = {
      role: 'CANDIDATE',
      isActive: true,
    };

    if (search) {
      where.OR = [
        { name: { contains: search, mode: 'insensitive' } },
        { email: { contains: search, mode: 'insensitive' } },
        { username: { contains: search, mode: 'insensitive' } },
      ];
    }

    if (skills) {
      where.bio = { contains: skills, mode: 'insensitive' };
    }

    if (assessmentCompleted === 'true') {
      where.assessments = { some: { passed: true } };
    } else if (assessmentCompleted === 'false') {
      where.assessments = { none: { passed: true } };
    }

    const skip = (page - 1) * limit;

    const [candidates, total] = await Promise.all([
      prisma.user.findMany({
        where,
        orderBy: { createdAt: 'desc' },
        skip,
        take: limit,
        select: {
          id: true,
          email: true,
          name: true,
          username: true,
          avatarUrl: true,
          title: true,
          company: true,
          location: true,
          bio: true,
          githubUrl: true,
          linkedinUrl: true,
          createdAt: true,
          _count: {
            select: {
              submissions: { where: { status: 'ACCEPTED' } },
              assessments: { where: { passed: true } },
            },
          },
          submissions: {
            where: { status: 'ACCEPTED' },
            select: {
              challenge: { select: { points: true, title: true, difficulty: true } },
            },
            take: 5,
          },
          assessments: {
            where: { passed: true },
            select: {
              score: true,
              maxScore: true,
              assessment: { select: { title: true } },
            },
            take: 5,
          },
        },
      }),
      prisma.user.count({ where }),
    ]);

    let processed = candidates.map(c => {
      const totalScore = c.submissions.reduce((sum, s) => sum + (s.challenge?.points || 0), 0);
      return {
        ...c,
        totalScore,
        problemsSolved: c._count.submissions,
        assessmentsPassed: c._count.assessments,
      };
    });

    if (minScore) {
      processed = processed.filter(c => c.totalScore >= parseInt(minScore, 10));
    }
    if (maxScore) {
      processed = processed.filter(c => c.totalScore <= parseInt(maxScore, 10));
    }

    const adjustedTotal = total;

    return NextResponse.json(
      {
        success: true,
        data: processed,
        pagination: {
          page,
          limit,
          total: adjustedTotal,
          totalPages: Math.ceil(adjustedTotal / limit),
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
