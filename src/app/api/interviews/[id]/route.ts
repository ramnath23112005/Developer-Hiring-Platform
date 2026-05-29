import { NextRequest, NextResponse } from 'next/server';
import prisma from '@/lib/prisma';
import { authenticateRequest, requireRole } from '@/lib/auth';

export async function GET(request: NextRequest, { params }: { params: { id: string } }) {
  try {
    const user = await authenticateRequest(request);
    if (!user) {
      return NextResponse.json(
        { success: false, error: 'Not authenticated' },
        { status: 401 }
      );
    }

    const { id } = params;

    const interview = await prisma.interview.findUnique({
      where: { id },
      include: {
        recruiter: { select: { id: true, name: true, username: true, avatarUrl: true, email: true } },
        candidate: { select: { id: true, name: true, username: true, avatarUrl: true, email: true } },
      },
    });

    if (!interview) {
      return NextResponse.json(
        { success: false, error: 'Interview not found' },
        { status: 404 }
      );
    }

    const isRecruiter = interview.recruiterId === user.id;
    const isCandidate = interview.candidateId === user.id;
    const isAdmin = requireRole('ADMIN')(user);

    if (!isRecruiter && !isCandidate && !isAdmin) {
      return NextResponse.json(
        { success: false, error: 'Forbidden' },
        { status: 403 }
      );
    }

    return NextResponse.json(
      { success: true, data: interview },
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

    if (!requireRole('ADMIN', 'RECRUITER')(user)) {
      return NextResponse.json(
        { success: false, error: 'Forbidden' },
        { status: 403 }
      );
    }

    const { id } = params;
    const interview = await prisma.interview.findUnique({ where: { id } });

    if (!interview) {
      return NextResponse.json(
        { success: false, error: 'Interview not found' },
        { status: 404 }
      );
    }

    if (interview.recruiterId !== user.id && !requireRole('ADMIN')(user)) {
      return NextResponse.json(
        { success: false, error: 'Forbidden' },
        { status: 403 }
      );
    }

    const { title, description, scheduledAt, duration, meetLink } = await request.json();

    if (scheduledAt && new Date(scheduledAt) <= new Date()) {
      return NextResponse.json(
        { success: false, error: 'Interview must be scheduled in the future' },
        { status: 400 }
      );
    }

    const updated = await prisma.interview.update({
      where: { id },
      data: {
        ...(title !== undefined && { title }),
        ...(description !== undefined && { description }),
        ...(scheduledAt !== undefined && { scheduledAt: new Date(scheduledAt) }),
        ...(duration !== undefined && { duration }),
        ...(meetLink !== undefined && { meetLink }),
        ...(scheduledAt !== undefined ? { rescheduleCount: { increment: 1 } } : {}),
      },
      include: {
        recruiter: { select: { id: true, name: true, username: true, avatarUrl: true } },
        candidate: { select: { id: true, name: true, username: true, avatarUrl: true } },
      },
    });

    return NextResponse.json(
      { success: true, data: updated },
      { status: 200 }
    );
  } catch (error) {
    return NextResponse.json(
      { success: false, error: 'Internal server error' },
      { status: 500 }
    );
  }
}

export async function PATCH(request: NextRequest, { params }: { params: { id: string } }) {
  try {
    const user = await authenticateRequest(request);
    if (!user) {
      return NextResponse.json(
        { success: false, error: 'Not authenticated' },
        { status: 401 }
      );
    }

    const { id } = params;
    const interview = await prisma.interview.findUnique({ where: { id } });

    if (!interview) {
      return NextResponse.json(
        { success: false, error: 'Interview not found' },
        { status: 404 }
      );
    }

    const isRecruiter = interview.recruiterId === user.id;
    const isCandidate = interview.candidateId === user.id;
    const isAdmin = requireRole('ADMIN')(user);

    if (!isRecruiter && !isCandidate && !isAdmin) {
      return NextResponse.json(
        { success: false, error: 'Forbidden' },
        { status: 403 }
      );
    }

    const { status, feedback, rating } = await request.json();

    const validStatuses = ['SCHEDULED', 'CONFIRMED', 'IN_PROGRESS', 'COMPLETED', 'CANCELLED'];

    if (status && !validStatuses.includes(status)) {
      return NextResponse.json(
        { success: false, error: 'Invalid status' },
        { status: 400 }
      );
    }

    if (status === 'CANCELLED' && isCandidate && !isAdmin && !isRecruiter) {
      return NextResponse.json(
        { success: false, error: 'Candidates cannot cancel interviews' },
        { status: 403 }
      );
    }

    if (feedback && !isRecruiter && !isAdmin) {
      return NextResponse.json(
        { success: false, error: 'Only recruiters can provide feedback' },
        { status: 403 }
      );
    }

    if (rating && !isRecruiter && !isAdmin) {
      return NextResponse.json(
        { success: false, error: 'Only recruiters can provide ratings' },
        { status: 403 }
      );
    }

    if (rating !== undefined && (rating < 1 || rating > 5)) {
      return NextResponse.json(
        { success: false, error: 'Rating must be between 1 and 5' },
        { status: 400 }
      );
    }

    const updated = await prisma.interview.update({
      where: { id },
      data: {
        ...(status !== undefined && { status }),
        ...(feedback !== undefined && { feedback }),
        ...(rating !== undefined && { rating }),
      },
      include: {
        recruiter: { select: { id: true, name: true, username: true, avatarUrl: true } },
        candidate: { select: { id: true, name: true, username: true, avatarUrl: true } },
      },
    });

    return NextResponse.json(
      { success: true, data: updated },
      { status: 200 }
    );
  } catch (error) {
    return NextResponse.json(
      { success: false, error: 'Internal server error' },
      { status: 500 }
    );
  }
}
