"use client";

import { useState } from "react";

interface ResultsProps {
  correctAnswers: number;
  totalQuestions: number;
  totalScore: number;
  accuracy: number;
  onRestart: () => void;
  onHome: () => void;
}

export default function Results({
  correctAnswers,
  totalQuestions,
  totalScore,
  accuracy,
  onRestart,
  onHome,
}: ResultsProps) {
  const [playerName, setPlayerName] = useState("");
  const [saved, setSaved] = useState(false);
  const [saving, setSaving] = useState(false);

  const getGrade = () => {
    if (accuracy >= 90) return { label: "Quiz Master! 🏆", color: "#10b981", emoji: "🏆" };
    if (accuracy >= 70) return { label: "Great Mind! 🧠", color: "#3b82f6", emoji: "⭐" };
    if (accuracy >= 50) return { label: "Good Effort! 📚", color: "#f59e0b", emoji: "🌟" };
    return { label: "Keep Learning! 🎓", color: "#ef4444", emoji: "💪" };
  };

  const grade = getGrade();

  const handleSave = async () => {
    if (!playerName.trim()) return;
    setSaving(true);
    try {
      await fetch("/api/score", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          playerName: playerName.trim(),
          totalScore,
          correctAnswers,
          totalQuestions,
          accuracy,
        }),
      });
      setSaved(true);
    } catch (error) {
      console.error("Failed to save score:", error);
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="animate-fade-in max-w-lg mx-auto text-center">
      <div className="text-6xl mb-4" style={{ animation: "pulse-glow 2s ease-in-out infinite" }}>
        {grade.emoji}
      </div>
      <h2 className="text-3xl font-bold mb-2" style={{ color: grade.color }}>
        {grade.label}
      </h2>
      <p className="text-gray-400 mb-8">Quiz Complete!</p>

      <div className="grid grid-cols-3 gap-4 mb-8">
        <div className="glass-card rounded-xl p-4">
          <div className="text-3xl font-bold" style={{ color: grade.color }}>{accuracy}%</div>
          <div className="text-xs text-gray-400 mt-1">Accuracy</div>
        </div>
        <div className="glass-card rounded-xl p-4">
          <div className="text-3xl font-bold text-blue-400">{correctAnswers}/{totalQuestions}</div>
          <div className="text-xs text-gray-400 mt-1">Correct</div>
        </div>
        <div className="glass-card rounded-xl p-4">
          <div className="text-3xl font-bold text-amber-400">{totalScore}</div>
          <div className="text-xs text-gray-400 mt-1">Points</div>
        </div>
      </div>

      {!saved ? (
        <div className="glass-card rounded-xl p-4 mb-6">
          <p className="text-sm text-gray-400 mb-3">Save your score to the leaderboard</p>
          <div className="flex gap-2">
            <input
              type="text"
              value={playerName}
              onChange={(e) => setPlayerName(e.target.value)}
              placeholder="Enter your name"
              className="flex-1 px-4 py-2 bg-white/5 border border-white/10 rounded-lg text-white placeholder-gray-500 focus:outline-none focus:border-blue-500"
              maxLength={20}
            />
            <button
              onClick={handleSave}
              disabled={!playerName.trim() || saving}
              className="px-6 py-2 bg-blue-600 hover:bg-blue-700 disabled:bg-gray-700 rounded-lg font-medium transition-all"
            >
              {saving ? "Saving..." : "Save"}
            </button>
          </div>
        </div>
      ) : (
        <div className="glass-card rounded-xl p-4 mb-6 border-green-500/30 bg-green-500/10">
          <p className="text-green-400 font-medium">✓ Score saved!</p>
        </div>
      )}

      <div className="flex gap-4 justify-center">
        <button onClick={onRestart} className="px-6 py-3 bg-white/10 hover:bg-white/20 rounded-xl font-medium transition-all">
          Play Again
        </button>
        <button onClick={onHome} className="px-6 py-3 bg-blue-600 hover:bg-blue-700 rounded-xl font-medium transition-all">
          Back to Categories
        </button>
      </div>
    </div>
  );
}
