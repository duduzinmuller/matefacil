export interface Exercise {
  id: string;
  question: string;
  correctAnswer: number | string;
  options?: (number | string)[];
  visualType: "blocks" | "money" | "measurement" | "percentage";
  category: string;
  hint?: string;
}

export interface Category {
  id: string;
  name: string;
  description: string;
  icon: string;
  color: string;
}
