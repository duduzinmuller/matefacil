import { useState } from "react";
import { Check, X, HelpCircle } from "lucide-react";
import { Exercise } from "../types";
import { supabase } from "../lib/supabase";
import { VisualNumber } from "./visual-number";
import { Button } from "@/components/ui/button";

interface ExerciseCardProps {
  exercise: Exercise;
  onComplete: (correct: boolean) => void;
}

export function ExerciseCard({ exercise, onComplete }: ExerciseCardProps) {
  const [selectedAnswer, setSelectedAnswer] = useState<string | number | null>(
    null
  );
  const [showResult, setShowResult] = useState(false);
  const [showHint, setShowHint] = useState(false);
  const [isCorrect, setIsCorrect] = useState(false);

  const handleSubmit = async () => {
    const correct = String(selectedAnswer) === String(exercise.correctAnswer);
    setIsCorrect(correct);
    setShowResult(true);

    const userId = localStorage.getItem("userId") || `user-${Date.now()}`;
    if (!localStorage.getItem("userId")) {
      localStorage.setItem("userId", userId);
    }

    await supabase.from("user_progress").insert({
      user_id: userId,
      category: exercise.category,
      exercise_id: exercise.id,
      correct,
    });

    setTimeout(() => {
      onComplete(correct);
      setShowResult(false);
      setSelectedAnswer(null);
      setShowHint(false);
    }, 2000);
  };

  const getVisualValue = () => {
    if (
      exercise.visualType === "blocks" &&
      exercise.category === "valor-posicional"
    ) {
      if (exercise.id === "vp-1") return 5;
      if (exercise.id === "vp-2") return 30;
      if (exercise.id === "vp-3") return 200;
      if (exercise.id === "vp-4") return 1500;
      if (exercise.id === "vp-5") return 234;
      if (exercise.id === "vp-6") return 450;
      if (exercise.id === "vp-7") return 30;
      if (exercise.id === "vp-8") return 1205;
      if (exercise.id === "vp-9") return 420;
      if (exercise.id === "vp-10") return 789;
    }

    if (exercise.visualType === "blocks" && exercise.category === "decimal") {
      if (typeof exercise.correctAnswer === "number") {
        return exercise.correctAnswer;
      }
      if (typeof exercise.correctAnswer === "string") {
        const numMatch = exercise.correctAnswer.match(/[\d]+[,.]?[\d]*/);
        if (numMatch) {
          const numStr = numMatch[0].replace(",", ".");
          const num = parseFloat(numStr);
          if (!isNaN(num)) {
            return num;
          }
        }
      }
    }

    if (exercise.visualType === "money") {
      if (exercise.id === "d-1") return 10;
      if (exercise.id === "d-2") return 20;
      if (exercise.id === "d-3") return 0.5;
      if (exercise.id === "d-4") return 25;
      if (exercise.id === "d-5") return 5;
      if (exercise.id === "d-6") return 24;
      if (exercise.id === "d-7") return 12;
      if (exercise.id === "d-8") return 8;
      if (exercise.id === "d-9") return 42;
      if (exercise.id === "d-10") return 28;
    }

    if (exercise.visualType === "measurement") {
      if (typeof exercise.correctAnswer === "number") {
        return exercise.correctAnswer;
      }
    }

    return 0;
  };

  const getPercentageData = () => {
    const question = exercise.question.toLowerCase();

    const percentageMatch = question.match(/(\d+)%/);
    const percentage = percentageMatch ? parseInt(percentageMatch[1]) : 0;

    const hasDiscount =
      question.includes("desconto") || question.includes("economiza");
    const hasIncrease =
      question.includes("aumento") || question.includes("recebeu aumento");

    const isDiscount = hasDiscount || (!hasIncrease && percentage > 0);

    const valueMatch = question.match(/r\$\s*(\d+(?:[.,]\d+)?)/);
    const originalValue = valueMatch
      ? parseFloat(valueMatch[1].replace(",", "."))
      : undefined;

    return {
      originalValue,
      percentage,
      isDiscount,
    };
  };

  return (
    <div className="bg-white rounded-2xl shadow-xl p-8 max-w-3xl mx-auto">
      <div className="flex items-start justify-between mb-6">
        <h2 className="text-2xl font-bold text-gray-800">
          {exercise.question}
        </h2>
        {exercise.hint && (
          <Button
            variant="ghost"
            onClick={() => setShowHint(!showHint)}
            className="p-2 hover:bg-gray-100 rounded-full transition-colors"
          >
            <HelpCircle className="w-6 h-6 text-blue-500" />
          </Button>
        )}
      </div>

      {showHint && exercise.hint && (
        <div className="mb-6 p-4 bg-yellow-50 border-2 border-yellow-300 rounded-lg">
          <p className="text-yellow-800 font-medium">
            💡 Dica: {exercise.hint}
          </p>
        </div>
      )}

      {(exercise.visualType === "blocks" ||
        exercise.visualType === "money" ||
        exercise.visualType === "measurement") &&
        getVisualValue() > 0 && (
          <div className="mb-6">
            <VisualNumber value={getVisualValue()} type={exercise.visualType} />
          </div>
        )}

      {exercise.visualType === "percentage" && (
        <div className="mb-6">
          <VisualNumber
            value={0}
            type="percentage"
            percentageData={getPercentageData()}
          />
        </div>
      )}

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">
        {exercise.options?.map((option) => (
          <Button
            variant="outline"
            key={option}
            onClick={() => setSelectedAnswer(option)}
            disabled={showResult}
            className={`p-6 rounded-xl border-4 transition-all transform hover:scale-105 font-bold text-xl ${
              selectedAnswer === option
                ? "border-blue-500 bg-blue-50 scale-105"
                : "border-gray-300 bg-white hover:border-blue-300"
            } ${showResult ? "cursor-not-allowed" : "cursor-pointer"}`}
          >
            {option}
          </Button>
        ))}
      </div>

      <button
        onClick={handleSubmit}
        disabled={!selectedAnswer || showResult}
        className={`w-full py-4 rounded-xl font-bold text-xl transition-all ${
          !selectedAnswer || showResult
            ? "bg-gray-300 text-gray-500 cursor-not-allowed"
            : "bg-blue-500 text-white hover:bg-blue-600 transform hover:scale-105"
        }`}
      >
        Verificar Resposta
      </button>

      {showResult && (
        <div
          className={`mt-6 p-6 rounded-xl border-4 flex items-center gap-4  ${
            isCorrect
              ? "bg-green-50 border-green-500"
              : "bg-red-50 border-red-500"
          }`}
        >
          {isCorrect ? (
            <>
              <Check className="w-12 h-12 text-green-600" />
              <div>
                <h3 className="text-2xl font-bold text-green-700">Correto!</h3>
                <p className="text-green-600">Muito bem! Você acertou!</p>
              </div>
            </>
          ) : (
            <>
              <X className="w-12 h-12 text-red-600" />
              <div>
                <h3 className="text-2xl font-bold text-red-700">
                  Tente novamente!
                </h3>
                <p className="text-red-600">
                  A resposta correta é:{" "}
                  <span className="font-bold">{exercise.correctAnswer}</span>
                </p>
              </div>
            </>
          )}
        </div>
      )}
    </div>
  );
}
