"use client";

import { useState } from "react";
import { CategoryPage } from "./components/category-page";
import { HomePage } from "./components/home-page";
import { Category } from "./types";

export default function Home() {
  const [selectedCategory, setSelectedCategory] = useState<Category | null>(
    null
  );

  if (selectedCategory) {
    return (
      <CategoryPage
        category={selectedCategory}
        onBack={() => setSelectedCategory(null)}
      />
    );
  }

  return <HomePage onSelectCategory={setSelectedCategory} />;
}
