import { NextRequest, NextResponse } from 'next/server';
import prisma from '@/lib/prisma';
import { authenticateRequest, requireRole } from '@/lib/auth';
import { invalidateCache } from '@/lib/redis';

export async function GET(request: NextRequest, { params }: { params: { id: string } }) {
  try {
    const { id } = params;

    const challenge = await prisma.challenge.findUnique({ where: { id } });
    if (!challenge) {
      return NextResponse.json(
        { success: false, error: 'Challenge not found' },
        { status: 404 }
      );
    }

    if (!challenge.isPublished) {
      const user = await authenticateRequest(request);
      if (!user || !requireRole('ADMIN')(user)) {
        return NextResponse.json(
          { success: false, error: 'Challenge not found' },
          { status: 404 }
        );
      }
    }

    const testCases = await prisma.testCase.findMany({
      where: { challengeId: id },
      orderBy: { order: 'asc' },
    });

    return NextResponse.json(
      { success: true, data: testCases },
      { status: 200 }
    );
  } catch (error) {
    return NextResponse.json(
      { success: false, error: 'Internal server error' },
      { status: 500 }
    );
  }
}

export async function POST(request: NextRequest, { params }: { params: { id: string } }) {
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

    const { id } = params;
    const challenge = await prisma.challenge.findUnique({ where: { id } });
    if (!challenge) {
      return NextResponse.json(
        { success: false, error: 'Challenge not found' },
        { status: 404 }
      );
    }

    const { input, expectedOutput, isSample, explanation, order } = await request.json();

    if (!input === undefined || !expectedOutput === undefined) {
      return NextResponse.json(
        { success: false, error: 'Input and expectedOutput are required' },
        { status: 400 }
      );
    }

    const maxOrder = await prisma.testCase.aggregate({
      where: { challengeId: id },
      _max: { order: true },
    });

    const testCase = await prisma.testCase.create({
      data: {
        challengeId: id,
        input,
        expectedOutput,
        isSample: isSample || false,
        explanation: explanation || undefined,
        order: order ?? (maxOrder._max.order ?? -1) + 1,
      },
    });

    await invalidateCache(`challenge:${id}`);
    await invalidateCache(`challenge:${challenge.slug}`);

    return NextResponse.json(
      { success: true, data: testCase },
      { status: 201 }
    );
  } catch (error) {
    return NextResponse.json(
      { success: false, error: 'Internal server error' },
      { status: 500 }
    );
  }
}
