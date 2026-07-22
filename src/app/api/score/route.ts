import { db } from "@/db";
import { quizSessions, quizAnswers, leaderboard } from "@/db/schema";
import { NextResponse } from "next/server";

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const { categoryId, answers, playerName } = body;

    let correctCount = 0;
    let totalScore = 0;

    for (const ans of answers) {
      if (ans.isCorrect) {
        correctCount++;
        totalScore += ans.points || 10;
      }
    }

    const [session] = await db.insert(quizSessions).values({
      categoryId,
      totalQuestions: answers.length,
      correctAnswers: correctCount,
      totalScore,
      completed: true,
      completedAt: new Date(),
    }).returning();

    for (const ans of answers) {
      await db.insert(quizAnswers).values({
        sessionId: session.id,
        questionId: ans.questionId,
        userAnswer: ans.userAnswer,
        isCorrect: ans.isCorrect,
        timeSpent: ans.timeSpent,
      });
    }

    const accuracy = Math.round((correctCount / answers.length) * 100);
    await db.insert(leaderboard).values({
      playerName: playerName || "Anonymous",
      categoryId,
      score: totalScore,
      totalQuestions: answers.length,
      accuracy,
    });

    return NextResponse.json({ correctAnswers: correctCount, totalQuestions: answers.length, totalScore, accuracy });
  } catch (error) {
    return NextResponse.json({ error: "Failed to save score" }, { status: 500 });
  }
}
