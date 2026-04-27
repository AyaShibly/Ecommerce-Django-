import { apiRequest } from "./api";
import type { Address, AddressPayload, PaginatedResponse } from "@/types";

export const addressesService = {
  list: () => apiRequest<PaginatedResponse<Address>>("/addresses/"),
  create: (payload: AddressPayload) =>
    apiRequest<Address>("/addresses/", {
      method: "POST",
      body: JSON.stringify(payload),
    }),
  update: (id: number, payload: Partial<AddressPayload>) =>
    apiRequest<Address>(`/addresses/${id}/`, {
      method: "PATCH",
      body: JSON.stringify(payload),
    }),
  remove: (id: number) => apiRequest<void>(`/addresses/${id}/`, { method: "DELETE" }),
  setDefault: (id: number) => apiRequest<Address>(`/addresses/${id}/set_default/`, { method: "POST" }),
};
