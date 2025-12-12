import { useState, useEffect } from "react";
import { ArrowLeft, Trophy, Target } from "lucide-react";
import { Category } from "../types";
import { exercises } from "../data/exercises";
import { supabase } from "../lib/supabase";
import { ExerciseCard } from "./exercise-card";

interface CategoryPageProps {
  category: Category;
  onBack: () => void;
}

export function CategoryPage({ category, onBack }: CategoryPageProps) {
  const [currentExerciseIndex, setCurrentExerciseIndex] = useState(0);
  const [score, setScore] = useState({ correct: 0, total: 0 });
  const [stats, setStats] = useState({ correct: 0, total: 0 });

  const categoryExercises = exercises[category.id] || [];
  const currentExercise = categoryExercises[currentExerciseIndex];

  const loadStats = async () => {
    const userId = localStorage.getItem("userId");
    if (!userId) return;

    const { data } = await supabase
      .from("user_progress")
      .select("correct")
      .eq("user_id", userId)
      .eq("category", category.id);

    if (data) {
      const correct = data.filter((d) => d.correct).length;
      setStats({ correct, total: data.length });
    }
  };

  useEffect(() => {
    loadStats();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [category.id]);

  const handleComplete = (correct: boolean) => {
    setScore((prev) => ({
      correct: prev.correct + (correct ? 1 : 0),
      total: prev.total + 1,
    }));

    if (currentExerciseIndex < categoryExercises.length - 1) {
      setCurrentExerciseIndex(currentExerciseIndex + 1);
    } else {
      setCurrentExerciseIndex(0);
    }

    loadStats();
  };

  if (!currentExercise) {
    return (
      <div className="min-h-screen bg-linear-to-br from-gray-50 to-gray-100 p-4">
        <div className="max-w-4xl mx-auto">
          <button
            onClick={onBack}
            className="mb-6 flex items-center gap-2 text-gray-600 hover:text-gray-800 transition-colors"
          >
            <ArrowLeft className="w-6 h-6" />
            <span className="font-semibold">Voltar</span>
          </button>
          <div className="bg-white rounded-2xl shadow-xl p-8 text-center">
            <p className="text-xl text-gray-600">
              Nenhum exercício disponível nesta categoria ainda.
            </p>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-linear-to-br from-gray-50 to-gray-100 p-4">
      <div className="max-w-4xl mx-auto">
        <div className="mb-6 flex items-center justify-between">
          <button
            onClick={onBack}
            className="flex items-center gap-2 text-gray-600 hover:text-gray-800 transition-colors"
          >
            <ArrowLeft className="w-6 h-6" />
            <span className="font-semibold">Voltar</span>
          </button>

          <div className="flex gap-4">
            <div className="bg-white rounded-lg px-4 py-2 shadow-md flex items-center gap-2">
              <Target className="w-5 h-5 text-blue-500" />
              <span className="font-bold text-gray-700">
                {currentExerciseIndex + 1} / {categoryExercises.length}
              </span>
            </div>
            <div className="bg-white rounded-lg px-4 py-2 shadow-md flex items-center gap-2">
              <Trophy className="w-5 h-5 text-yellow-500" />
              <span className="font-bold text-gray-700">
                {stats.correct} / {stats.total}
              </span>
            </div>
          </div>
        </div>

        <div className="mb-6 bg-white rounded-xl shadow-lg p-6">
          <div className="flex items-center gap-4">
            <div
              className={`text-5xl ${category.color} rounded-full w-16 h-16 flex items-center justify-center text-white`}
            >
              {category.icon}
            </div>
            <div>
              <h1 className="text-3xl font-bold text-gray-800">
                {category.name}
              </h1>
              <p className="text-gray-600">{category.description}</p>
            </div>
          </div>

          {score.total > 0 && (
            <div className="mt-4 p-4 bg-blue-50 rounded-lg border-2 border-blue-200">
              <p className="text-lg font-semibold text-blue-800">
                Nesta sessão: {score.correct} acertos de {score.total}{" "}
                tentativas
                {score.total > 0 && (
                  <span className="ml-2">
                    ({Math.round((score.correct / score.total) * 100)}%)
                  </span>
                )}
              </p>
            </div>
          )}
        </div>

        <ExerciseCard exercise={currentExercise} onComplete={handleComplete} />
      </div>
    </div>
  );
}
