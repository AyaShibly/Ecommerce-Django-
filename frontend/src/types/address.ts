export type Address = {
  id: number;
  full_name: string;
  phone: string;
  address_line1: string;
  address_line2: string;
  city: string;
  state: string;
  postal_code: string;
  country: string;
  is_default: boolean;
  created_at: string;
  updated_at: string;
};

export type AddressPayload = Omit<Address, "id" | "created_at" | "updated_at">;
