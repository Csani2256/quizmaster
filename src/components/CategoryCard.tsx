"use client";

import { useState } from "react";

interface Category {
  id: number;
  name: string;
  slug: string;
  description: string | null;
  icon: string | null;
  color: string | null;
}

interface CategoryCardProps {
  category: Category;
  onSelect: (categoryId: number) => void;
}

const iconMap: Record<string, string> = {
  globe: "🌍",
  scroll: "📜",
  atom: "⚛️",
  "book-open": "📖",
  palette: "🎨",
  trophy: "🏆",
  music: "🎵",
  cpu: "💻",
};

export default function CategoryCard({ category, onSelect }: CategoryCardProps) {
  const [isHovered, setIsHovered] = useState(false);

  return (
    <button
      onClick={() => onSelect(category.id)}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      className="glass-card rounded-2xl p-6 text-left w-full transition-all duration-300 hover:scale-[1.02] hover:shadow-xl cursor-pointer group"
      style={{
        borderColor: isHovered ? category.color || "#3b82f6" : undefined,
        boxShadow: isHovered ? `0 0 30px ${category.color}20` : undefined,
      }}
    >
      <div className="flex items-start gap-4">
        <div
          className="text-4xl p-3 rounded-xl transition-transform duration-300 group-hover:scale-110"
          style={{ backgroundColor: `${category.color}15` }}
        >
          {iconMap[category.icon || "globe"] || "🌍"}
        </div>
        <div className="flex-1">
          <h3 className="text-xl font-bold mb-1" style={{ color: category.color || "#fff" }}>
            {category.name}
          </h3>
          <p className="text-sm text-gray-400 leading-relaxed">
            {category.description}
          </p>
        </div>
      </div>
      <div className="mt-4 flex items-center gap-2 text-sm text-gray-500 group-hover:text-white transition-colors">
        <span>Start Quiz</span>
        <span className="transition-transform group-hover:translate-x-1">→</span>
      </div>
    </button>
  );
}
