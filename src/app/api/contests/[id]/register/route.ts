import { NextRequest, NextResponse } from 'next/server';
import prisma from '@/lib/prisma';
import { authenticateRequest } from '@/lib/auth';
import { invalidateCache } from '@/lib/redis';

export async function POST(request: NextRequest, { params }: { params: { id: string } }) {
  try {
    const user = await authenticateRequest(request);
    if (!user) {
      return NextResponse.json(
        { success: false, error: 'Not authenticated' },
        { status: 401 }
      );
    }

    const { id } = params;

    const contest = await prisma.contest.findUnique({
      where: { id },
      include: { _count: { select: { participants: true } } },
    });

    if (!contest) {
      return NextResponse.json(
        { success: false, error: 'Contest not found' },
        { status: 404 }
      );
    }

    if (contest.status !== 'UPCOMING') {
      return NextResponse.json(
        { success: false, error: 'Contest is not open for registration' },
        { status: 400 }
      );
    }

    if (contest.maxParticipants && contest._count.participants >= contest.maxParticipants) {
      return NextResponse.json(
        { success: false, error: 'Contest is full' },
        { status: 400 }
      );
    }

    const existingRegistration = await prisma.contestParticipant.findUnique({
      where: { userId_contestId: { userId: user.id, contestId: id } },
    });

    if (existingRegistration) {
      return NextResponse.json(
        { success: false, error: 'Already registered for this contest' },
        { status: 409 }
      );
    }

    const participant = await prisma.contestParticipant.create({
      data: {
        userId: user.id,
        contestId: id,
        score: 0,
      },
      include: {
        user: {
          select: { id: true, name: true, username: true, avatarUrl: true },
        },
      },
    });

    await invalidateCache(`leaderboard:${id}`);

    return NextResponse.json(
      { success: true, data: participant },
      { status: 201 }
    );
  } catch (error) {
    return NextResponse.json(
      { success: false, error: 'Internal server error' },
      { status: 500 }
    );
  }
}
