import { apiRequest } from "./api";
import type { ContactPayload } from "@/types";

export const contactService = {
  submit: (payload: ContactPayload) =>
    apiRequest<{ id: number; created_at: string }>("/contact/", {
      method: "POST",
      body: JSON.stringify(payload),
      auth: false,
    }),
};
