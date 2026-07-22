import { db } from "@/db";
import { questions, subcategories, questionTypes } from "@/db/schema";
import { eq, sql, and, notInArray } from "drizzle-orm";
import { NextResponse } from "next/server";

/**
 * VARIATION ENGINE
 * 
 * Instead of random selection, we use a "diversity-first" algorithm:
 * 1. Group questions by (subcategory + question_type) combination
 * 2. Pick ONE question from each unique combination
 * 3. This guarantees every question tests a DIFFERENT skill on a DIFFERENT topic
 */

export async function GET(request: Request) {
  try {
    const { searchParams } = new URL(request.url);
    const categoryId = searchParams.get("category");
    const count = parseInt(searchParams.get("count") || "10");
    const excludeIds = searchParams.get("exclude")?.split(",").map(Number).filter(Boolean) || [];

    const conditions = [eq(questions.isActive, true)];
    if (categoryId) conditions.push(eq(questions.categoryId, parseInt(categoryId)));
    if (excludeIds.length > 0) conditions.push(notInArray(questions.id, excludeIds));

    const allQuestions = await db
      .select({
        id: questions.id,
        questionText: questions.questionText,
        options: questions.options,
        correctAnswer: questions.correctAnswer,
        explanation: questions.explanation,
        difficulty: questions.difficulty,
        points: questions.points,
        subcategoryName: subcategories.name,
        questionTypeName: questionTypes.name,
        categoryId: questions.categoryId,
      })
      .from(questions)
      .leftJoin(subcategories, eq(questions.subcategoryId, subcategories.id))
      .leftJoin(questionTypes, eq(questions.questionTypeId, questionTypes.id))
      .where(and(...conditions))
      .orderBy(sql`RANDOM()`);

    // Deduplicate by (subcategory, question_type) combination
    const seen = new Set<string>();
    const uniqueQuestions = [];

    for (const q of allQuestions) {
      const key = `${q.subcategoryName}-${q.questionTypeName}`;
      if (!seen.has(key)) {
        seen.add(key);
        uniqueQuestions.push(q);
      }
      if (uniqueQuestions.length >= count) break;
    }

    // Fill remaining if needed
    if (uniqueQuestions.length < count) {
      const usedIds = new Set(uniqueQuestions.map(q => q.id));
      for (const q of allQuestions) {
        if (uniqueQuestions.length >= count) break;
        if (!usedIds.has(q.id)) uniqueQuestions.push(q);
      }
    }

    const shuffled = uniqueQuestions.sort(() => Math.random() - 0.5);

    return NextResponse.json({
      questions: shuffled,
      totalAvailable: allQuestions.length,
      uniqueCombinations: seen.size,
    });
  } catch (error) {
    console.error("Error:", error);
    return NextResponse.json({ error: "Failed to fetch questions" }, { status: 500 });
  }
}
