"use client";

import { useRouter, useSearchParams } from "next/navigation";
import { Button, Select } from "@/components/ui";
import type { Category } from "@/types";

export function ProductFilters({ categories }: { categories: Category[] }) {
  const router = useRouter();
  const params = useSearchParams();
  const selectedCategory = params.get("category") ?? "";

  function update(formData: FormData) {
    const next = new URLSearchParams();
    for (const [key, value] of formData.entries()) {
      if (String(value)) next.set(key, String(value));
    }
    router.push(`/shop?${next.toString()}`);
  }

  return (
    <form action={update} className="border border-[#dfe5d8] bg-[#f5f7f2] p-4 shadow-sm">
      <div className="grid items-end gap-3 lg:grid-cols-[1fr_1fr_1fr_auto_auto]">
        <div>
          <p className="text-[11px] font-medium uppercase tracking-[0.22em] text-[#8a9383]">Refine shop</p>
          <h2 className="mt-0.5 text-lg font-light tracking-[-0.02em] text-[#2d352b]">Find the right formula</h2>
        </div>
        <Select
          name="category"
          label="Category"
          defaultValue={selectedCategory}
          className="h-10 rounded-none bg-[#fbfbf7] text-xs"
          options={[{ label: "All categories", value: "" }, ...categories.map((c) => ({ label: c.name, value: c.slug }))]}
        />
        <Select
          name="available"
          label="Availability"
          defaultValue={params.get("available") ?? ""}
          className="h-10 rounded-none bg-[#fbfbf7] text-xs"
          options={[
            { label: "All products", value: "" },
            { label: "In stock only", value: "true" },
          ]}
        />
        <Select
          name="ordering"
          label="Sort"
          defaultValue={params.get("ordering") ?? "price"}
          className="h-10 rounded-none bg-[#fbfbf7] text-xs"
          options={[
            { label: "Price low to high", value: "price" },
            { label: "Price high to low", value: "-price" },
          ]}
        />
        <Button href="/shop" variant="secondary" className="h-10 rounded-none border-[#dfe5d8] bg-transparent px-4 text-xs uppercase tracking-[0.14em] shadow-none hover:border-[#6f7f68] hover:bg-[#eef2e8]">
          Reset
        </Button>
        <Button
          type="submit"
          className="h-10 rounded-none px-5 text-xs uppercase tracking-[0.14em] hover:bg-[#2d352b]"
        >
          Apply
        </Button>
      </div>
    </form>
  );
}
