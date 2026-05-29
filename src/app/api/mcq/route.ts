import { NextRequest, NextResponse } from 'next/server';
import prisma from '@/lib/prisma';
import { authenticateRequest } from '@/lib/auth';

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
    const assessmentId = searchParams.get('assessmentId');

    if (!assessmentId) {
      return NextResponse.json(
        { success: false, error: 'assessmentId is required' },
        { status: 400 }
      );
    }

    const assessment = await prisma.mcqAssessment.findUnique({
      where: { id: assessmentId },
      select: {
        id: true,
        title: true,
        description: true,
        timeLimit: true,
        passingScore: true,
        status: true,
        expiresAt: true,
      },
    });

    if (!assessment) {
      return NextResponse.json(
        { success: false, error: 'Assessment not found' },
        { status: 404 }
      );
    }

    if (assessment.status !== 'PUBLISHED' && user.role !== 'ADMIN') {
      return NextResponse.json(
        { success: false, error: 'Assessment not available' },
        { status: 404 }
      );
    }

    if (assessment.expiresAt && new Date(assessment.expiresAt) < new Date()) {
      return NextResponse.json(
        { success: false, error: 'Assessment has expired' },
        { status: 410 }
      );
    }

    const existingAttempt = await prisma.assessmentAttempt.findUnique({
      where: { userId_assessmentId: { userId: user.id, assessmentId } },
    });

    if (existingAttempt && existingAttempt.completedAt) {
      return NextResponse.json(
        { success: false, error: 'You have already completed this assessment' },
        { status: 409 }
      );
    }

    const questions = await prisma.mcqQuestion.findMany({
      where: { assessmentId },
      orderBy: { order: 'asc' },
      select: {
        id: true,
        questionText: true,
        options: true,
        points: true,
        order: true,
      },
    });

    if (!existingAttempt) {
      await prisma.assessmentAttempt.create({
        data: {
          userId: user.id,
          assessmentId,
        },
      });
    }

    return NextResponse.json(
      {
        success: true,
        data: {
          assessment,
          questions,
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

    const { assessmentId, answers } = await request.json();

    if (!assessmentId || !answers) {
      return NextResponse.json(
        { success: false, error: 'assessmentId and answers are required' },
        { status: 400 }
      );
    }

    const assessment = await prisma.mcqAssessment.findUnique({
      where: { id: assessmentId },
      include: { questions: true },
    });

    if (!assessment) {
      return NextResponse.json(
        { success: false, error: 'Assessment not found' },
        { status: 404 }
      );
    }

    if (assessment.expiresAt && new Date(assessment.expiresAt) < new Date()) {
      return NextResponse.json(
        { success: false, error: 'Assessment has expired' },
        { status: 410 }
      );
    }

    const attempt = await prisma.assessmentAttempt.findUnique({
      where: { userId_assessmentId: { userId: user.id, assessmentId } },
    });

    if (!attempt) {
      return NextResponse.json(
        { success: false, error: 'No attempt found. Start the assessment first.' },
        { status: 400 }
      );
    }

    if (attempt.completedAt) {
      return NextResponse.json(
        { success: false, error: 'Assessment already completed' },
        { status: 409 }
      );
    }

    let score = 0;
    let maxScore = 0;
    const results = assessment.questions.map((q) => {
      maxScore += q.points;
      const userAnswer = answers[q.id];
      const isCorrect = userAnswer === q.correctAnswer;
      if (isCorrect) score += q.points;
      return {
        questionId: q.id,
        correct: isCorrect,
        correctAnswer: q.correctAnswer,
        points: q.points,
      };
    });

    const passed = assessment.passingScore > 0
      ? (score / maxScore) * 100 >= assessment.passingScore
      : false;

    const timeSpent = Math.floor(
      (Date.now() - new Date(attempt.startedAt).getTime()) / 1000
    );

    await prisma.assessmentAttempt.update({
      where: { id: attempt.id },
      data: {
        score,
        maxScore,
        answers,
        completedAt: new Date(),
        timeSpent,
        passed,
      },
    });

    return NextResponse.json(
      {
        success: true,
        data: {
          score,
          maxScore,
          percentage: maxScore > 0 ? Math.round((score / maxScore) * 100) : 0,
          passed,
          timeSpent,
          results,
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
