export type UserProfile = {
  id: number;
  username: string;
  email: string;
  first_name: string;
  last_name: string;
  is_staff: boolean;
};

export type ProfilePayload = Partial<Pick<UserProfile, "email" | "first_name" | "last_name">>;
