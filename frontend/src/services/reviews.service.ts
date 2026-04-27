import { apiRequest, toQuery } from "./api";
import type { PaginatedResponse, Review, ReviewPayload } from "@/types";

export const reviewsService = {
  list: (product?: number | string) =>
    apiRequest<PaginatedResponse<Review>>(`/reviews/${toQuery({ product })}`, { auth: false }),
  create: (payload: ReviewPayload) =>
    apiRequest<Review>("/reviews/", {
      method: "POST",
      body: JSON.stringify(payload),
    }),
};
