"use client";

import { useState, useEffect } from "react";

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

interface QuizQuestionProps {
  question: Question;
  questionNumber: number;
  totalQuestions: number;
  onAnswer: (questionId: number, answer: string, isCorrect: boolean, timeSpent: number) => void;
  onNext: () => void;
}

const difficultyLabels = ["", "Easy", "Medium", "Hard"];
const difficultyColors = ["", "#10b981", "#f59e0b", "#ef4444"];

export default function QuizQuestion({
  question,
  questionNumber,
  totalQuestions,
  onAnswer,
  onNext,
}: QuizQuestionProps) {
  const [selectedAnswer, setSelectedAnswer] = useState<string | null>(null);
  const [showResult, setShowResult] = useState(false);
  const [startTime] = useState(Date.now());
  const [timer, setTimer] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setTimer(Math.floor((Date.now() - startTime) / 1000));
    }, 1000);
    return () => clearInterval(interval);
  }, [startTime]);

  useEffect(() => {
    setSelectedAnswer(null);
    setShowResult(false);
  }, [question.id]);

  const handleSelect = (answer: string) => {
    if (showResult) return;
    setSelectedAnswer(answer);
  };

  const handleConfirm = () => {
    if (!selectedAnswer || showResult) return;
    const timeSpent = Math.floor((Date.now() - startTime) / 1000);
    const isCorrect = selectedAnswer === question.correctAnswer;
    setShowResult(true);
    onAnswer(question.id, selectedAnswer, isCorrect, timeSpent);
  };

  const getOptionClass = (option: string) => {
    if (!showResult) return selectedAnswer === option ? "selected" : "";
    if (option === question.correctAnswer) return "correct";
    if (option === selectedAnswer && option !== question.correctAnswer) return "incorrect";
    return "";
  };

  return (
    <div className="animate-fade-in max-w-2xl mx-auto">
      <div className="mb-6">
        <div className="flex justify-between items-center mb-2">
          <span className="text-sm text-gray-400">
            Question {questionNumber} of {totalQuestions}
          </span>
          <div className="flex items-center gap-3">
            <span
              className="text-xs px-2 py-1 rounded-full font-medium"
              style={{
                backgroundColor: `${difficultyColors[question.difficulty]}20`,
                color: difficultyColors[question.difficulty],
              }}
            >
              {difficultyLabels[question.difficulty]}
            </span>
            <span className="text-sm text-gray-400 font-mono">{timer}s</span>
          </div>
        </div>
        <div className="w-full bg-gray-700 rounded-full h-2">
          <div
            className="bg-blue-500 h-2 rounded-full transition-all duration-500"
            style={{ width: `${(questionNumber / totalQuestions) * 100}%` }}
          />
        </div>
      </div>

      <div className="flex gap-2 mb-4">
        {question.questionTypeName && (
          <span className="text-xs px-3 py-1 rounded-full bg-purple-500/20 text-purple-300 border border-purple-500/30">
            {question.questionTypeName}
          </span>
        )}
        {question.subcategoryName && (
          <span className="text-xs px-3 py-1 rounded-full bg-cyan-500/20 text-cyan-300 border border-cyan-500/30">
            {question.subcategoryName}
          </span>
        )}
      </div>

      <h2 className="text-2xl font-bold mb-8 leading-relaxed">
        {question.questionText}
      </h2>

      <div className="space-y-3 mb-8">
        {question.options.map((option, index) => (
          <button
            key={index}
            onClick={() => handleSelect(option)}
            disabled={showResult}
            className={`option-card w-full glass-card rounded-xl p-4 text-left flex items-center gap-4 border ${getOptionClass(option)}`}
          >
            <span
              className="w-8 h-8 rounded-lg flex items-center justify-center text-sm font-bold shrink-0"
              style={{
                backgroundColor: showResult
                  ? option === question.correctAnswer ? "#10b98130" : option === selectedAnswer ? "#ef444430" : "#ffffff10"
                  : selectedAnswer === option ? "#3b82f630" : "#ffffff10",
                color: showResult
                  ? option === question.correctAnswer ? "#10b981" : option === selectedAnswer ? "#ef4444" : "#9ca3af"
                  : selectedAnswer === option ? "#3b82f6" : "#9ca3af",
              }}
            >
              {String.fromCharCode(65 + index)}
            </span>
            <span className="text-lg">{option}</span>
            {showResult && option === question.correctAnswer && (
              <span className="ml-auto text-green-400 text-xl">✓</span>
            )}
            {showResult && option === selectedAnswer && option !== question.correctAnswer && (
              <span className="ml-auto text-red-400 text-xl">✗</span>
            )}
          </button>
        ))}
      </div>

      {showResult && question.explanation && (
        <div className="glass-card rounded-xl p-4 mb-6 border-l-4 border-blue-500 animate-fade-in">
          <p className="text-sm text-gray-300">
            <span className="font-semibold text-blue-400">Did you know? </span>
            {question.explanation}
          </p>
        </div>
      )}

      <div className="flex justify-end">
        {!showResult ? (
          <button
            onClick={handleConfirm}
            disabled={!selectedAnswer}
            className="px-8 py-3 bg-blue-600 hover:bg-blue-700 disabled:bg-gray-700 disabled:text-gray-500 rounded-xl font-semibold transition-all disabled:cursor-not-allowed"
          >
            Confirm Answer
          </button>
        ) : (
          <button
            onClick={onNext}
            className="px-8 py-3 bg-green-600 hover:bg-green-700 rounded-xl font-semibold transition-all animate-fade-in"
          >
            {questionNumber === totalQuestions ? "See Results" : "Next Question →"}
          </button>
        )}
      </div>
    </div>
  );
}
