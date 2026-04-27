"use client";

import { useEffect, useState } from "react";
import { AdminPageShell } from "@/components/admin/AdminPageShell";
import { Button, Input, Spinner } from "@/components/ui";
import { adminService } from "@/services/admin.service";
import type { AdminDiscountCode } from "@/types";

const initialForm = {
  code: "",
  percentage: "",
  is_active: true,
};

export default function AdminDiscountsPage() {
  const [discounts, setDiscounts] = useState<AdminDiscountCode[] | null>(null);
  const [form, setForm] = useState(initialForm);
  const [editingId, setEditingId] = useState<number | null>(null);
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    adminService.discountCodes().then((response) => setDiscounts(response.results));
  }, []);

  async function saveDiscount() {
    setSaving(true);
    try {
      const payload = {
        code: form.code.trim().toUpperCase(),
        percentage: form.percentage,
        is_active: form.is_active,
      };
      const saved = editingId
        ? await adminService.updateDiscountCode(editingId, payload)
        : await adminService.createDiscountCode(payload);
      setDiscounts((current) => {
        if (!current) return [saved];
        if (editingId) return current.map((item) => (item.id === editingId ? saved : item));
        return [...current, saved].sort((a, b) => a.code.localeCompare(b.code));
      });
      setForm(initialForm);
      setEditingId(null);
    } finally {
      setSaving(false);
    }
  }

  async function removeDiscount(id: number) {
    await adminService.deleteDiscountCode(id);
    setDiscounts((current) => current?.filter((item) => item.id !== id) ?? null);
  }

  if (!discounts) {
    return <div className="flex justify-center py-20"><Spinner /></div>;
  }

  return (
    <AdminPageShell
      eyebrow="Discounts"
      title="Discount codes"
      description="Create percentage-based discount codes that customers can apply at checkout."
    >
      <section className="grid gap-4 border border-[#dfe5d8] bg-white p-5 shadow-sm md:grid-cols-[1.2fr_180px_180px_auto] md:items-end">
        <Input label="Code" value={form.code} onChange={(event) => setForm((current) => ({ ...current, code: event.target.value }))} className="rounded-none" placeholder="SAVE10" />
        <Input
          label="Discount %"
          type="number"
          min="0"
          max="100"
          step="0.01"
          value={form.percentage}
          onChange={(event) => setForm((current) => ({ ...current, percentage: event.target.value }))}
          className="rounded-none"
          placeholder="10"
        />
        <label className="flex h-12 items-center gap-3 border border-[#dfe5d8] px-4 text-sm text-[#5c6457]">
          <input type="checkbox" checked={form.is_active} onChange={(event) => setForm((current) => ({ ...current, is_active: event.target.checked }))} />
          Active
        </label>
        <div className="flex gap-3">
          <Button type="button" onClick={saveDiscount} className="rounded-none px-6 uppercase tracking-[0.16em]" disabled={saving}>
            {saving ? "Saving..." : editingId ? "Update" : "Create"}
          </Button>
          {editingId ? (
            <Button
              type="button"
              variant="secondary"
              className="rounded-none border-[#6f7f68] bg-transparent px-6 uppercase tracking-[0.16em] shadow-none hover:border-[#6f7f68] hover:bg-[#6f7f68] hover:text-white"
              onClick={() => {
                setEditingId(null);
                setForm(initialForm);
              }}
            >
              Cancel
            </Button>
          ) : null}
        </div>
      </section>

      <div className="grid gap-4">
        {discounts.map((discount) => (
          <article key={discount.id} className="flex flex-wrap items-center justify-between gap-4 border border-[#dfe5d8] bg-white p-4 shadow-sm">
            <div>
              <p className="text-lg font-semibold text-[#2d352b]">{discount.code}</p>
              <p className="mt-1 text-sm text-[#687263]">{discount.percentage}% off</p>
            </div>
            <div className="flex flex-wrap items-center gap-3">
              <span className={`border px-3 py-1 text-xs uppercase tracking-[0.16em] ${discount.is_active ? "border-[#c7d4c0] bg-[#eef2e8] text-[#596754]" : "border-[#ead9c9] bg-[#fbf3ea] text-[#8b6a4f]"}`}>
                {discount.is_active ? "Active" : "Inactive"}
              </span>
              <Button
                type="button"
                variant="secondary"
                className="rounded-none border-[#6f7f68] bg-transparent px-5 uppercase tracking-[0.16em] shadow-none hover:border-[#6f7f68] hover:bg-[#6f7f68] hover:text-white"
                onClick={() => {
                  setEditingId(discount.id);
                  setForm({
                    code: discount.code,
                    percentage: discount.percentage,
                    is_active: discount.is_active,
                  });
                }}
              >
                Edit
              </Button>
              <Button type="button" variant="danger" className="rounded-none px-5 uppercase tracking-[0.16em]" onClick={() => removeDiscount(discount.id)}>
                Delete
              </Button>
            </div>
          </article>
        ))}
      </div>
    </AdminPageShell>
  );
}
