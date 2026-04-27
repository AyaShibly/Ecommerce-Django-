import type { Product } from "./product";

export type SkinType = "oily" | "dry" | "combination" | "normal";
export type MainConcern = "acne" | "dark_spots" | "redness" | "dehydration" | "dullness" | "pores";
export type Sensitivity = "low" | "medium" | "high";
export type RoutinePreference = "simple" | "moderate" | "complete";
export type QuizStepKey = keyof QuizPayload;

export type QuizPayload = {
  skin_type: SkinType;
  main_concern: MainConcern;
  sensitivity: Sensitivity;
  routine_preference: RoutinePreference;
};

export type QuizOption = {
  label: string;
  value: string;
  icon: string;
  helper: string;
};

export type QuizQuestion = {
  key: QuizStepKey;
  eyebrow: string;
  title: string;
  description: string;
  options: QuizOption[];
};

export type QuizContent = {
  hero_eyebrow: string;
  hero_title: string;
  hero_description: string;
  image_label: string;
  questions: QuizQuestion[];
  updated_at: string;
};

export type RoutineStep = {
  step: string;
  product_id: number;
  product_name: string;
  instructions: string;
};

export type QuizResult = QuizPayload & {
  id: number;
  recommended_products: Product[];
  recommended_products_snapshot: Array<Record<string, string | number>>;
  routine_steps: RoutineStep[];
  explanation: string;
  created_at: string;
};
