import { NextRequest, NextResponse } from 'next/server';
import prisma from '@/lib/prisma';
import { getCachedOrFetch, CACHE_KEYS } from '@/lib/redis';

export async function GET(request: NextRequest, { params }: { params: { id: string } }) {
  try {
    const { id } = params;

    const leaderboard = await getCachedOrFetch(
      CACHE_KEYS.LEADERBOARD(id),
      async () => {
        const participants = await prisma.contestParticipant.findMany({
          where: { contestId: id },
          orderBy: [
            { score: 'desc' },
            { totalTime: 'asc' },
          ],
          include: {
            user: {
              select: {
                id: true,
                name: true,
                username: true,
                avatarUrl: true,
                title: true,
                company: true,
              },
            },
          },
        });

        return participants.map((p, index) => ({
          rank: index + 1,
          userId: p.userId,
          username: p.user.username,
          name: p.user.name,
          avatarUrl: p.user.avatarUrl,
          title: p.user.title,
          company: p.user.company,
          score: p.score,
          totalTime: p.totalTime,
          startedAt: p.startedAt,
          completedAt: p.completedAt,
        }));
      },
      60
    );

    return NextResponse.json(
      { success: true, data: leaderboard },
      { status: 200 }
    );
  } catch (error) {
    return NextResponse.json(
      { success: false, error: 'Internal server error' },
      { status: 500 }
    );
  }
}
