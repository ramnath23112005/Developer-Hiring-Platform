import { NextRequest, NextResponse } from 'next/server';
import prisma from '@/lib/prisma';
import { authenticateRequest } from '@/lib/auth';
import { batchExecute, LANGUAGE_IDS } from '@/lib/judge0';
import { detectPlagiarism } from '@/lib/plagiarism';

export async function POST(request: NextRequest) {
  try {
    const user = await authenticateRequest(request);
    if (!user) {
      return NextResponse.json(
        { success: false, error: 'Not authenticated' },
        { status: 401 }
      );
    }

    const { challengeId, code, language, contestId } = await request.json();

    if (!challengeId || !code || !language) {
      return NextResponse.json(
        { success: false, error: 'Missing required fields' },
        { status: 400 }
      );
    }

    if (!LANGUAGE_IDS[language.toLowerCase()]) {
      return NextResponse.json(
        { success: false, error: 'Unsupported language' },
        { status: 400 }
      );
    }

    const challenge = await prisma.challenge.findUnique({
      where: { id: challengeId },
      include: { testCases: { orderBy: { order: 'asc' } } },
    });

    if (!challenge) {
      return NextResponse.json(
        { success: false, error: 'Challenge not found' },
        { status: 404 }
      );
    }

    const submission = await prisma.submission.create({
      data: {
        userId: user.id,
        challengeId,
        contestId: contestId || undefined,
        language,
        code,
        status: 'PROCESSING',
        totalTestCases: challenge.testCases.length,
      },
    });

    const testCaseInputs = challenge.testCases.map(tc => ({
      input: tc.input,
      expectedOutput: tc.expectedOutput,
    }));

    let passedCount = 0;
    let status: string = 'ACCEPTED';
    let stdout: string | null = null;
    let stderr: string | null = null;
    let time: number | null = null;
    let memory: number | null = null;

    try {
      const results = await batchExecute(code, language, testCaseInputs);

      for (let i = 0; i < results.length; i++) {
        const result = results[i];
        if (result.status.id === 3) {
          passedCount++;
        } else if (result.status.id !== 3 && status === 'ACCEPTED') {
          switch (result.status.id) {
            case 4: status = 'WRONG_ANSWER'; break;
            case 5: status = 'TIME_LIMIT_EXCEEDED'; break;
            case 6: status = 'COMPILATION_ERROR'; break;
            case 7: case 8: case 9: case 10: case 11: case 12: status = 'RUNTIME_ERROR'; break;
            case 13: status = 'MEMORY_LIMIT_EXCEEDED'; break;
            case 14: status = 'OUTPUT_LIMIT_EXCEEDED'; break;
            default: status = 'RUNTIME_ERROR';
          }
        }
        if (i === 0) {
          stdout = result.stdout;
          stderr = result.stderr || result.compile_output;
          time = result.time ? parseFloat(result.time) : null;
          memory = result.memory;
        }
      }
    } catch {
      status = 'RUNTIME_ERROR';
    }

    const previousSubmissions = await prisma.submission.findMany({
      where: {
        challengeId,
        status: 'ACCEPTED',
        id: { not: submission.id },
      },
      select: { id: true, code: true },
      take: 50,
    });

    let plagiarismScore: number | undefined;
    if (previousSubmissions.length > 0) {
      const result = detectPlagiarism(code, previousSubmissions);
      plagiarismScore = result.score;

      if (result.score > 0.8) {
        await prisma.plagiarismReport.create({
          data: {
            submissionId: submission.id,
            similarityScore: result.score,
            matchedWithId: result.matchedWithId,
            matchedCode: result.matchedCode,
            reportData: result.details,
          },
        });
      }
    }

    const isAccepted = status === 'ACCEPTED';

    await prisma.submission.update({
      where: { id: submission.id },
      data: {
        status: status as any,
        stdout,
        stderr,
        time,
        memory,
        testCasesPassed: passedCount,
        totalTestCases: challenge.testCases.length,
        plagiarismScore,
        completedAt: new Date(),
      },
    });

    await prisma.challenge.update({
      where: { id: challengeId },
      data: {
        totalSubmissions: { increment: 1 },
        ...(isAccepted ? { acceptedSubmissions: { increment: 1 } } : {}),
      },
    });

    if (contestId && isAccepted) {
      const contestChallenge = await prisma.contestChallenge.findUnique({
        where: { contestId_challengeId: { contestId, challengeId } },
      });

      if (contestChallenge) {
        const participant = await prisma.contestParticipant.findUnique({
          where: { userId_contestId: { userId: user.id, contestId } },
        });

        if (participant && !participant.completedAt) {
          await prisma.contestParticipant.update({
            where: { id: participant.id },
            data: {
              score: { increment: contestChallenge.points },
            },
          });
        }
      }
    }

    const updatedSubmission = await prisma.submission.findUnique({
      where: { id: submission.id },
      include: {
        challenge: { select: { title: true, slug: true } },
      },
    });

    return NextResponse.json(
      { success: true, data: updatedSubmission },
      { status: 201 }
    );
  } catch (error) {
    return NextResponse.json(
      { success: false, error: 'Internal server error' },
      { status: 500 }
    );
  }
}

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
    const challengeId = searchParams.get('challengeId');
    const status = searchParams.get('status');
    const page = parseInt(searchParams.get('page') || '1', 10);
    const limit = parseInt(searchParams.get('limit') || '20', 10);

    const where: any = { userId: user.id };
    if (challengeId) where.challengeId = challengeId;
    if (status) where.status = status.toUpperCase();

    const skip = (page - 1) * limit;

    const [submissions, total] = await Promise.all([
      prisma.submission.findMany({
        where,
        orderBy: { createdAt: 'desc' },
        skip,
        take: limit,
        select: {
          id: true,
          userId: true,
          challengeId: true,
          contestId: true,
          language: true,
          status: true,
          testCasesPassed: true,
          totalTestCases: true,
          time: true,
          memory: true,
          plagiarismScore: true,
          createdAt: true,
          completedAt: true,
          challenge: { select: { title: true, slug: true, difficulty: true } },
        },
      }),
      prisma.submission.count({ where }),
    ]);

    return NextResponse.json(
      {
        success: true,
        data: submissions,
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
