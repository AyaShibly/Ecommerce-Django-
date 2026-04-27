"use client";

import { Button } from "@/components/ui";
import type { Address } from "@/types";

type AddressListProps = {
  addresses: Address[];
  onDelete: (id: number) => void;
  onSetDefault: (id: number) => void;
};

export function AddressList({ addresses, onDelete, onSetDefault }: AddressListProps) {
  return (
    <div className="grid gap-4">
      {addresses.map((address) => (
        <article key={address.id} className="premium-card rounded-3xl p-5 transition duration-200 hover:-translate-y-0.5">
          <div className="flex flex-wrap items-start justify-between gap-3">
            <div>
              <h3 className="font-semibold text-[#2d352b]">{address.full_name}</h3>
              <p className="mt-1 text-sm text-[#596754]">
                {address.address_line1}, {address.city}, {address.country}
              </p>
              {address.is_default ? <p className="mt-2 text-xs font-medium text-[#6f7f68]">Default</p> : null}
            </div>
            <div className="flex gap-2">
              {!address.is_default ? <Button variant="secondary" onClick={() => onSetDefault(address.id)}>Default</Button> : null}
              <Button variant="danger" onClick={() => onDelete(address.id)}>Delete</Button>
            </div>
          </div>
        </article>
      ))}
    </div>
  );
}
