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

    const { searchParams } = new URL(request.url);
    const status = searchParams.get('status');
    const page = parseInt(searchParams.get('page') || '1', 10);
    const limit = parseInt(searchParams.get('limit') || '20', 10);

    const where: any = {};
    if (user.role === 'ADMIN') {
      if (status) where.status = status.toUpperCase();
    } else if (user.role === 'RECRUITER') {
      where.recruiterId = user.id;
      if (status) where.status = status.toUpperCase();
    } else {
      where.candidateId = user.id;
      if (status) where.status = status.toUpperCase();
    }

    const skip = (page - 1) * limit;

    const [interviews, total] = await Promise.all([
      prisma.interview.findMany({
        where,
        orderBy: { scheduledAt: 'desc' },
        skip,
        take: limit,
        include: {
          recruiter: { select: { id: true, name: true, username: true, avatarUrl: true } },
          candidate: { select: { id: true, name: true, username: true, avatarUrl: true } },
        },
      }),
      prisma.interview.count({ where }),
    ]);

    return NextResponse.json(
      {
        success: true,
        data: interviews,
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

    if (!requireRole('ADMIN', 'RECRUITER')(user)) {
      return NextResponse.json(
        { success: false, error: 'Forbidden' },
        { status: 403 }
      );
    }

    const { title, description, candidateId, scheduledAt, duration, meetLink } = await request.json();

    if (!title || !candidateId || !scheduledAt || !duration) {
      return NextResponse.json(
        { success: false, error: 'Missing required fields' },
        { status: 400 }
      );
    }

    const candidate = await prisma.user.findUnique({
      where: { id: candidateId },
    });

    if (!candidate || candidate.role !== 'CANDIDATE') {
      return NextResponse.json(
        { success: false, error: 'Invalid candidate' },
        { status: 400 }
      );
    }

    const scheduledDate = new Date(scheduledAt);
    if (scheduledDate <= new Date()) {
      return NextResponse.json(
        { success: false, error: 'Interview must be scheduled in the future' },
        { status: 400 }
      );
    }

    const interview = await prisma.interview.create({
      data: {
        title,
        description: description || null,
        recruiterId: user.id,
        candidateId,
        scheduledAt: scheduledDate,
        duration,
        meetLink: meetLink || null,
        status: 'SCHEDULED',
      },
      include: {
        recruiter: { select: { id: true, name: true, username: true, avatarUrl: true } },
        candidate: { select: { id: true, name: true, username: true, avatarUrl: true } },
      },
    });

    return NextResponse.json(
      { success: true, data: interview },
      { status: 201 }
    );
  } catch (error) {
    return NextResponse.json(
      { success: false, error: 'Internal server error' },
      { status: 500 }
    );
  }
}
