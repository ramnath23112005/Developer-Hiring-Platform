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

    const submission = await prisma.submission.findUnique({
      where: { id },
      include: {
        testCaseResults: false,
        challenge: {
          select: {
            id: true,
            title: true,
            slug: true,
            difficulty: true,
            points: true,
            testCases: {
              where: { isSample: true },
              select: { id: true, input: true, expectedOutput: true, isSample: true, order: true },
              orderBy: { order: 'asc' },
            },
          },
        },
        user: {
          select: { id: true, name: true, username: true, avatarUrl: true },
        },
      },
    });

    if (!submission) {
      return NextResponse.json(
        { success: false, error: 'Submission not found' },
        { status: 404 }
      );
    }

    const isOwner = submission.userId === user.id;
    const isAdmin = requireRole('ADMIN')(user);

    if (!isOwner && !isAdmin) {
      return NextResponse.json(
        { success: false, error: 'Forbidden' },
        { status: 403 }
      );
    }

    return NextResponse.json(
      { success: true, data: submission },
      { status: 200 }
    );
  } catch (error) {
    return NextResponse.json(
      { success: false, error: 'Internal server error' },
      { status: 500 }
    );
  }
}
