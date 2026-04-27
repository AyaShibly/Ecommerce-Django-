export type Review = {
  id: number;
  user: string;
  product: number;
  rating: number;
  comment: string;
  created_at: string;
  updated_at: string;
};

export type ReviewPayload = {
  product: number;
  rating: number;
  comment: string;
};
