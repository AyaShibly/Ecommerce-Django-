import { apiRequest } from "./api";
import type { PaginatedResponse, QuizContent, QuizPayload, QuizResult } from "@/types";

export const quizService = {
  content: () => apiRequest<QuizContent>("/quiz/content/", { auth: false }),
  submit: (payload: QuizPayload) =>
    apiRequest<QuizResult>("/quiz/", {
      method: "POST",
      body: JSON.stringify(payload),
    }),
  results: () => apiRequest<PaginatedResponse<QuizResult>>("/quiz/results/"),
};
