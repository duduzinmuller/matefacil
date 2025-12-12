import { Brain, BookOpen, Award } from "lucide-react";
import { categories } from "../data/exercises";
import { Category } from "../types";

interface HomePageProps {
  onSelectCategory: (category: Category) => void;
}

export function HomePage({ onSelectCategory }: HomePageProps) {
  return (
    <div className="min-h-screen bg-linear-to-br from-blue-50 via-purple-50 to-pink-50">
      <div className="max-w-6xl mx-auto p-6">
        <header className="text-center mb-12 pt-8">
          <div className="flex items-center justify-center gap-4 mb-4">
            <Brain className="w-16 h-16 text-blue-600" />
            <h1 className="text-5xl font-bold text-gray-800">
              Matemática Visual
            </h1>
          </div>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto leading-relaxed">
            Aprenda matemática de forma visual e interativa!
            <br />
            Com cores, imagens e exemplos práticos do dia a dia.
          </p>
        </header>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-12">
          {categories.map((category) => (
            <button
              key={category.id}
              onClick={() => onSelectCategory(category)}
              className="bg-white rounded-2xl shadow-lg hover:shadow-2xl transition-all transform hover:scale-105 p-8 text-left border-4 border-transparent hover:border-blue-300"
            >
              <div
                className={`text-6xl mb-4 ${category.color} rounded-2xl w-20 h-20 flex items-center justify-center`}
              >
                {category.icon}
              </div>
              <h2 className="text-2xl font-bold text-gray-800 mb-2">
                {category.name}
              </h2>
              <p className="text-gray-600 text-lg">{category.description}</p>
            </button>
          ))}
        </div>

        <div className="bg-white rounded-2xl shadow-xl p-8 mb-8">
          <h2 className="text-3xl font-bold text-gray-800 mb-6 flex items-center gap-3">
            <BookOpen className="w-8 h-8 text-green-600" />
            Como funciona?
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="flex flex-col items-center text-center">
              <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mb-4">
                <span className="text-3xl font-bold text-blue-600">1</span>
              </div>
              <h3 className="font-bold text-xl mb-2 text-gray-800">
                Escolha um Tema
              </h3>
              <p className="text-gray-600">
                Selecione a categoria que quer praticar
              </p>
            </div>
            <div className="flex flex-col items-center text-center">
              <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mb-4">
                <span className="text-3xl font-bold text-green-600">2</span>
              </div>
              <h3 className="font-bold text-xl mb-2 text-gray-800">
                Veja as Imagens
              </h3>
              <p className="text-gray-600">
                Observe as representações visuais coloridas
              </p>
            </div>
            <div className="flex flex-col items-center text-center">
              <div className="w-16 h-16 bg-purple-100 rounded-full flex items-center justify-center mb-4">
                <span className="text-3xl font-bold text-purple-600">3</span>
              </div>
              <h3 className="font-bold text-xl mb-2 text-gray-800">Responda</h3>
              <p className="text-gray-600">
                Escolha a resposta e veja se acertou!
              </p>
            </div>
          </div>
        </div>

        <div className="bg-linear-to-r from-yellow-400 to-orange-400 rounded-2xl shadow-xl p-8 text-white">
          <div className="flex items-center gap-4 mb-4">
            <Award className="w-12 h-12" />
            <h2 className="text-3xl font-bold">Aprenda no seu ritmo!</h2>
          </div>
          <ul className="space-y-3 text-lg">
            <li className="flex items-center gap-2">
              <span className="text-2xl">✅</span>
              <span>Representações visuais com cores e blocos</span>
            </li>
            <li className="flex items-center gap-2">
              <span className="text-2xl">✅</span>
              <span>Exemplos práticos do dia a dia</span>
            </li>
            <li className="flex items-center gap-2">
              <span className="text-2xl">✅</span>
              <span>Dicas para ajudar quando precisar</span>
            </li>
            <li className="flex items-center gap-2">
              <span className="text-2xl">✅</span>
              <span>Feedback imediato para cada resposta</span>
            </li>
          </ul>
        </div>
      </div>
    </div>
  );
}
