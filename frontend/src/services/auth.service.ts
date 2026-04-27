import { apiRequest } from "./api";
import type { AuthTokens, LoginPayload, ProfilePayload, RegisterPayload, UserProfile } from "@/types";

export const authService = {
  register: (payload: RegisterPayload) =>
    apiRequest<UserProfile>("/auth/register/", {
      method: "POST",
      body: JSON.stringify(payload),
      auth: false,
    }),
  login: (payload: LoginPayload) =>
    apiRequest<AuthTokens>("/auth/login/", {
      method: "POST",
      body: JSON.stringify(payload),
      auth: false,
    }),
  refresh: (refresh: string) =>
    apiRequest<{ access: string }>("/auth/refresh/", {
      method: "POST",
      body: JSON.stringify({ refresh }),
      auth: false,
    }),
  profile: () => apiRequest<UserProfile>("/auth/profile/"),
  updateProfile: (payload: ProfilePayload) =>
    apiRequest<UserProfile>("/auth/profile/", {
      method: "PATCH",
      body: JSON.stringify(payload),
    }),
};
