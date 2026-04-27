"use client";

import { useEffect, useState } from "react";
import { AddressForm, AddressList } from "@/components/profile";
import { EmptyState, Spinner } from "@/components/ui";
import { addressesService } from "@/services/addresses.service";
import type { Address, AddressPayload } from "@/types";

export default function AddressesPage() {
  const [addresses, setAddresses] = useState<Address[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  async function load() {
    setLoading(true);
    setError("");
    const response = await addressesService.list();
    setAddresses(response.results);
    setLoading(false);
  }

  useEffect(() => {
    load();
  }, []);

  async function create(formData: FormData) {
    setError("");
    const payload: AddressPayload = {
      full_name: String(formData.get("full_name")),
      phone: String(formData.get("phone")),
      address_line1: String(formData.get("address_line1")),
      address_line2: String(formData.get("address_line2")),
      city: String(formData.get("city")),
      state: String(formData.get("state")),
      postal_code: String(formData.get("postal_code")),
      country: String(formData.get("country")),
      is_default: formData.get("is_default") === "on",
    };
    await addressesService.create(payload);
    await load();
  }

  if (loading) return <div className="flex justify-center py-20"><Spinner /></div>;

  return (
    <div className="section-shell grid max-w-5xl gap-8 py-10 sm:py-14">
      <AddressForm onSubmit={create} />
      {error ? (
        <p className="rounded-2xl border border-red-100 bg-red-50 px-4 py-3 text-sm text-red-700">
          {error}
        </p>
      ) : null}
      {addresses.length ? (
        <AddressList
          addresses={addresses}
          onDelete={async (id) => {
            try {
              setError("");
              await addressesService.remove(id);
              await load();
            } catch (err) {
              setError(err instanceof Error ? err.message : "Could not delete address.");
            }
          }}
          onSetDefault={async (id) => {
            try {
              setError("");
              await addressesService.setDefault(id);
              await load();
            } catch (err) {
              setError(err instanceof Error ? err.message : "Could not update address.");
            }
          }}
        />
      ) : (
        <EmptyState title="No addresses yet" message="Create your first shipping address." />
      )}
    </div>
  );
}
