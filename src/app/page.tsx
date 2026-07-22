"use client";

import { useState, useEffect, useCallback } from "react";
import CategoryCard from "@/components/CategoryCard";
import QuizQuestion from "@/components/QuizQuestion";
import Results from "@/components/Results";

interface Category {
  id: number;
  name: string;
  slug: string;
  description: string | null;
  icon: string | null;
  color: string | null;
}

interface Question {
  id: number;
  questionText: string;
  options: string[];
  correctAnswer: string;
  explanation: string | null;
  difficulty: number;
  points: number;
  subcategoryName: string | null;
  questionTypeName: string | null;
}

interface AnswerRecord {
  questionId: number;
  userAnswer: string;
  isCorrect: boolean;
  timeSpent: number;
  points: number;
}

type GameState = "menu" | "loading" | "quiz" | "results";

export default function Home() {
  const [gameState, setGameState] = useState<GameState>("menu");
  const [categories, setCategories] = useState<Category[]>([]);
  const [questions, setQuestions] = useState<Question[]>([]);
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [answers, setAnswers] = useState<AnswerRecord[]>([]);
  const [error, setError] = useState<string | null>(null);
  const [selectedCategory, setSelectedCategory] = useState<Category | null>(null);
  const [needsSeed, setNeedsSeed] = useState(false);

  useEffect(() => {
    fetchCategories();
  }, []);

  const fetchCategories = async () => {
    try {
      const res = await fetch("/api/categories");
      if (!res.ok) throw new Error("Failed");
      const data = await res.json();
      if (data.length === 0) {
        setNeedsSeed(true);
      }
      setCategories(data);
    } catch {
      setError("Could not load categories.");
    }
  };

  const runSeed = async () => {
    try {
      const res = await fetch("/api/seed", { method: "POST" });
      if (res.ok) {
        setNeedsSeed(false);
        fetchCategories();
      }
    } catch {
      setError("Failed to seed database.");
    }
  };

  const startQuiz = async (categoryId: number) => {
    const category = categories.find(c => c.id === categoryId) || null;
    setSelectedCategory(category);
    setError(null);
    setGameState("loading");

    try {
      const res = await fetch(`/api/questions?category=${categoryId}&count=10`);
      if (!res.ok) throw new Error("Failed");
      const data = await res.json();
      if (data.questions.length === 0) {
        setError("No questions available.");
        setGameState("menu");
        return;
      }
      setQuestions(data.questions);
      setCurrentQuestionIndex(0);
      setAnswers([]);
      setGameState("quiz");
    } catch {
      setError("Could not load questions.");
      setGameState("menu");
    }
  };

  const handleAnswer = useCallback((questionId: number, answer: string, isCorrect: boolean, timeSpent: number) => {
    const question = questions[currentQuestionIndex];
    setAnswers(prev => [...prev, { questionId, userAnswer: answer, isCorrect, timeSpent, points: isCorrect ? question.points : 0 }]);
  }, [questions, currentQuestionIndex]);

  const handleNext = useCallback(() => {
    if (currentQuestionIndex < questions.length - 1) {
      setCurrentQuestionIndex(prev => prev + 1);
    } else {
      setGameState("results");
    }
  }, [currentQuestionIndex, questions.length]);

  const handleRestart = () => {
    if (selectedCategory) startQuiz(selectedCategory.id);
  };

  const handleHome = () => {
    setGameState("menu");
    setQuestions([]);
    setAnswers([]);
    setCurrentQuestionIndex(0);
    setSelectedCategory(null);
  };

  const correctCount = answers.filter(a => a.isCorrect).length;
  const totalScore = answers.reduce((sum, a) => sum + a.points, 0);
  const accuracy = questions.length > 0 ? Math.round((correctCount / questions.length) * 100) : 0;

  return (
    <main className="min-h-screen p-4 md:p-8">
      <header className="max-w-4xl mx-auto mb-12 text-center">
        <div className="inline-flex items-center gap-3 mb-4">
          <span className="text-4xl">🧠</span>
          <h1 className="text-4xl md:text-5xl font-extrabold bg-gradient-to-r from-blue-400 via-purple-400 to-pink-400 bg-clip-text text-transparent">
            QuizMaster
          </h1>
        </div>
        <p className="text-gray-400 text-lg max-w-xl mx-auto">
          Test your knowledge with varied, non-repeating questions across all topics!
        </p>
      </header>

      <div className="max-w-4xl mx-auto">
        {needsSeed && gameState === "menu" && (
          <div className="glass-card rounded-xl p-6 mb-8 text-center border-amber-500/30">
            <p className="text-amber-400 mb-4">⚠️ Database is empty. Click below to initialize with quiz data.</p>
            <button onClick={runSeed} className="px-6 py-3 bg-amber-600 hover:bg-amber-700 rounded-xl font-medium transition-all">
              Initialize Database
            </button>
          </div>
        )}

        {gameState === "menu" && (
          <div className="animate-fade-in">
            <div className="text-center mb-8">
              <h2 className="text-2xl font-bold mb-2">Choose a Category</h2>
              <p className="text-gray-500 text-sm">Each quiz guarantees unique question types — no repeats!</p>
            </div>
            {error && (
              <div className="glass-card rounded-xl p-4 mb-6 border-red-500/30 bg-red-500/10 text-red-400 text-center">{error}</div>
            )}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {categories.map((category, index) => (
                <div key={category.id} className="animate-slide-in" style={{ animationDelay: `${index * 0.05}s` }}>
                  <CategoryCard category={category} onSelect={startQuiz} />
                </div>
              ))}
            </div>
            {categories.length === 0 && !error && !needsSeed && (
              <div className="text-center py-12">
                <div className="inline-block w-8 h-8 border-2 border-blue-500 border-t-transparent rounded-full animate-spin mb-4" />
                <p className="text-gray-500">Loading categories...</p>
              </div>
            )}
          </div>
        )}

        {gameState === "loading" && (
          <div className="text-center py-20">
            <div className="inline-block w-12 h-12 border-3 border-blue-500 border-t-transparent rounded-full animate-spin mb-6" />
            <h3 className="text-xl font-semibold mb-2">Preparing your quiz...</h3>
            <p className="text-gray-500">Selecting diverse questions for you</p>
          </div>
        )}

        {gameState === "quiz" && questions.length > 0 && (
          <div>
            {selectedCategory && (
              <div className="text-center mb-6">
                <span className="inline-flex items-center gap-2 px-4 py-2 rounded-full text-sm font-medium"
                  style={{ backgroundColor: `${selectedCategory.color}15`, color: selectedCategory.color || "#fff", border: `1px solid ${selectedCategory.color}30` }}>
                  {selectedCategory.name}
                </span>
              </div>
            )}
            <QuizQuestion
              key={questions[currentQuestionIndex].id}
              question={questions[currentQuestionIndex]}
              questionNumber={currentQuestionIndex + 1}
              totalQuestions={questions.length}
              onAnswer={handleAnswer}
              onNext={handleNext}
            />
          </div>
        )}

        {gameState === "results" && (
          <Results
            correctAnswers={correctCount}
            totalQuestions={questions.length}
            totalScore={totalScore}
            accuracy={accuracy}
            onRestart={handleRestart}
            onHome={handleHome}
          />
        )}
      </div>

      <footer className="max-w-4xl mx-auto mt-16 text-center text-sm text-gray-600">
        <p>QuizMaster — Every question tests a different skill on a different topic.</p>
      </footer>
    </main>
  );
}
