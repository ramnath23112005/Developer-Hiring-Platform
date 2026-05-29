import { NextRequest, NextResponse } from 'next/server';
import prisma from '@/lib/prisma';
import { getCachedOrFetch } from '@/lib/redis';
import { Prisma } from '@prisma/client';

export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url);
    const period = searchParams.get('period') || 'all';
    const page = parseInt(searchParams.get('page') || '1', 10);
    const limit = parseInt(searchParams.get('limit') || '50', 10);
    const search = searchParams.get('search');

    const cacheKey = `global_leaderboard:${period}:${page}:${limit}:${search || ''}`;

    return NextResponse.json(
      await getCachedOrFetch(cacheKey, async () => {
        let dateFilter: Date | null = null;
        if (period === 'month') {
          dateFilter = new Date();
          dateFilter.setMonth(dateFilter.getMonth() - 1);
        } else if (period === 'week') {
          dateFilter = new Date();
          dateFilter.setDate(dateFilter.getDate() - 7);
        }

        const userWhere: any = { isActive: true };
        if (search) {
          userWhere.OR = [
            { name: { contains: search, mode: 'insensitive' as Prisma.QueryMode } },
            { username: { contains: search, mode: 'insensitive' as Prisma.QueryMode } },
          ];
        }

        const submissionWhere: any = { status: 'ACCEPTED' };
        if (dateFilter) {
          submissionWhere.createdAt = { gte: dateFilter };
        }

        const users = await prisma.user.findMany({
          where: userWhere,
          select: {
            id: true,
            name: true,
            username: true,
            avatarUrl: true,
            title: true,
            company: true,
            submissions: {
              where: submissionWhere,
              select: {
                challengeId: true,
                time: true,
                challenge: { select: { points: true } },
              },
            },
          },
        });

        const leaderboard = users
          .map((user) => {
            const uniqueChallenges = new Set(user.submissions.map(s => s.challengeId));
            const totalScore = user.submissions.reduce(
              (sum, s) => sum + (s.challenge?.points || 0), 0
            );
            const bestTime = user.submissions.reduce(
              (min, s) => s.time !== null && s.time < min ? s.time : min,
              Infinity
            );

            return {
              userId: user.id,
              username: user.username,
              name: user.name,
              avatarUrl: user.avatarUrl,
              title: user.title,
              company: user.company,
              score: totalScore,
              problemsSolved: uniqueChallenges.size,
              submissions: user.submissions.length,
              bestTime: bestTime === Infinity ? null : bestTime,
            };
          })
          .filter(entry => entry.score > 0)
          .sort((a, b) => b.score - a.score || (a.bestTime ?? Infinity) - (b.bestTime ?? Infinity));

        const total = leaderboard.length;
        const skip = (page - 1) * limit;
        const paginated = leaderboard.slice(skip, skip + limit);

        return {
          success: true,
          data: paginated.map((entry, index) => ({ ...entry, rank: skip + index + 1 })),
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
