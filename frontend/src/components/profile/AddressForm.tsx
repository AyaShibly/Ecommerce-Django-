"use client";

import { Button, Input } from "@/components/ui";
import type { Address } from "@/types";

type AddressFormProps = {
  address?: Address;
  onSubmit: (formData: FormData) => Promise<void>;
};

export function AddressForm({ address, onSubmit }: AddressFormProps) {
  return (
    <form action={onSubmit} className="premium-card grid gap-4 rounded-3xl p-6 sm:grid-cols-2">
      <h2 className="sm:col-span-2 text-xl font-semibold text-[#2d352b]">{address ? "Edit address" : "New address"}</h2>
      <Input name="full_name" label="Full name" defaultValue={address?.full_name ?? ""} required />
      <Input name="phone" label="Phone" defaultValue={address?.phone ?? ""} required />
      <Input name="address_line1" label="Address line 1" defaultValue={address?.address_line1 ?? ""} required />
      <Input name="address_line2" label="Address line 2" defaultValue={address?.address_line2 ?? ""} />
      <Input name="city" label="City" defaultValue={address?.city ?? ""} required />
      <Input name="state" label="State" defaultValue={address?.state ?? ""} />
      <Input name="postal_code" label="Postal code" defaultValue={address?.postal_code ?? ""} />
      <Input name="country" label="Country" defaultValue={address?.country ?? "Lebanon"} required />
      <label className="flex items-center gap-2 text-sm text-[#596754]">
        <input name="is_default" type="checkbox" defaultChecked={address?.is_default ?? false} />
        Default address
      </label>
      <div className="sm:col-span-2">
        <Button type="submit">{address ? "Save address" : "Create address"}</Button>
      </div>
    </form>
  );
}
