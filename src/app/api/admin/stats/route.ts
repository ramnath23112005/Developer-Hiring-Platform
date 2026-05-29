import { NextRequest, NextResponse } from 'next/server';
import prisma from '@/lib/prisma';
import { authenticateRequest, requireRole } from '@/lib/auth';
import { getCachedOrFetch } from '@/lib/redis';

export async function GET(request: NextRequest) {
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

    const stats = await getCachedOrFetch('admin:stats', async () => {
      const now = new Date();
      const thirtyDaysAgo = new Date(now.getTime() - 30 * 24 * 60 * 60 * 1000);

      const [
        usersByRole,
        challengesByDifficulty,
        submissionsByStatus,
        contestsByStatus,
        recentActivity,
        topPerformers,
        growthData,
        totalUsers,
        totalChallenges,
        totalSubmissions,
        totalContests,
      ] = await Promise.all([
        prisma.user.groupBy({ by: ['role'], _count: true }),
        prisma.challenge.groupBy({ by: ['difficulty'], _count: true }),
        prisma.submission.groupBy({ by: ['status'], _count: true }),
        prisma.contest.groupBy({ by: ['status'], _count: true }),
        prisma.submission.findMany({
          where: { createdAt: { gte: thirtyDaysAgo } },
          orderBy: { createdAt: 'desc' },
          take: 100,
          include: {
            user: { select: { name: true, username: true } },
            challenge: { select: { title: true, slug: true } },
          },
        }),
        prisma.user.findMany({
          where: { isActive: true },
          select: {
            id: true,
            name: true,
            username: true,
            avatarUrl: true,
            _count: { select: { submissions: { where: { status: 'ACCEPTED' } } } },
            submissions: {
              where: { status: 'ACCEPTED' },
              select: { challenge: { select: { points: true } } },
            },
          },
          take: 20,
        }),
        Promise.all(
          Array.from({ length: 30 }, (_, i) => {
            const date = new Date(now.getTime() - i * 24 * 60 * 60 * 1000);
            const startOfDay = new Date(date.getFullYear(), date.getMonth(), date.getDate());
            const endOfDay = new Date(startOfDay.getTime() + 24 * 60 * 60 * 1000);
            return prisma.submission.count({
              where: { createdAt: { gte: startOfDay, lt: endOfDay } },
            }).then(count => ({
              date: startOfDay.toISOString().split('T')[0],
              submissions: count,
            }));
          })
        ),
        prisma.user.count(),
        prisma.challenge.count(),
        prisma.submission.count(),
        prisma.contest.count(),
      ]);

      const totalScore = topPerformers.map(u => ({
        userId: u.id,
        name: u.name,
        username: u.username,
        avatarUrl: u.avatarUrl,
        problemsSolved: u._count.submissions,
        totalScore: u.submissions.reduce((sum, s) => sum + (s.challenge?.points || 0), 0),
      }))
        .filter(u => u.problemsSolved > 0)
        .sort((a, b) => b.totalScore - a.totalScore)
        .slice(0, 10);

      return {
        users: {
          total: totalUsers,
          byRole: usersByRole,
        },
        challenges: {
          total: totalChallenges,
          byDifficulty: challengesByDifficulty,
        },
        submissions: {
          total: totalSubmissions,
          byStatus: submissionsByStatus,
        },
        contests: {
          total: totalContests,
          byStatus: contestsByStatus,
        },
        recentActivity: {
          last30Days: recentActivity.length,
          submissions: recentActivity,
        },
        topPerformers: totalScore,
        growthChart: growthData.reverse(),
      };
    }, 300);

    return NextResponse.json(
      { success: true, data: stats },
      { status: 200 }
    );
  } catch (error) {
    return NextResponse.json(
      { success: false, error: 'Internal server error' },
      { status: 500 }
    );
  }
}
