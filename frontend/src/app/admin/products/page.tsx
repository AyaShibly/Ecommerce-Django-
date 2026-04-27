"use client";

import { type ChangeEvent, type FormEvent, useEffect, useMemo, useState } from "react";
import { AdminPageShell } from "@/components/admin/AdminPageShell";
import { Button, Input, Select, Spinner, Textarea } from "@/components/ui";
import { mediaUrl } from "@/lib/media";
import { adminService } from "@/services/admin.service";
import { categoriesService } from "@/services/categories.service";
import type { AdminProduct, AdminProductPayload, Category } from "@/types";
import { formatMoney } from "@/lib/utils";

const initialForm: AdminProductPayload = {
  name: "",
  description: "",
  price: "",
  stock: "",
  category_id: "",
  is_active: true,
  product_type: "cleanser",
  step_order: "1",
  is_for_sensitive_skin: false,
  suitable_skin_types: [],
  target_concerns: [],
  image: null,
};

const productTypeOptions = [
  { label: "Cleanser", value: "cleanser" },
  { label: "Serum", value: "serum" },
  { label: "Treatment", value: "treatment" },
  { label: "Moisturizer", value: "moisturizer" },
  { label: "Sunscreen", value: "sunscreen" },
  { label: "Toner", value: "toner" },
  { label: "Mask", value: "mask" },
  { label: "Other", value: "other" },
];

export default function AdminProductsPage() {
  const [products, setProducts] = useState<AdminProduct[] | null>(null);
  const [categories, setCategories] = useState<Category[]>([]);
  const [form, setForm] = useState<AdminProductPayload>(initialForm);
  const [editingId, setEditingId] = useState<number | null>(null);
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    Promise.all([adminService.products(), categoriesService.list()]).then(([productsResponse, categoriesResponse]) => {
      setProducts(productsResponse.results);
      setCategories(categoriesResponse.results);
      setForm((current) => ({
        ...current,
        category_id: current.category_id || String(categoriesResponse.results[0]?.id ?? ""),
      }));
    });
  }, []);

  const categoryOptions = useMemo(
    () => categories.map((category) => ({ label: category.name, value: String(category.id) })),
    [categories],
  );

  function updateForm<K extends keyof AdminProductPayload>(key: K, value: AdminProductPayload[K]) {
    setForm((current) => ({ ...current, [key]: value }));
  }

  function startEdit(product: AdminProduct) {
    setEditingId(product.id);
    setForm({
      name: product.name,
      description: product.description,
      price: product.price,
      stock: String(product.stock),
      category_id: String(product.category.id),
      is_active: product.is_active,
      product_type: product.product_type,
      step_order: String(product.step_order),
      is_for_sensitive_skin: product.is_for_sensitive_skin,
      suitable_skin_types: product.suitable_skin_types,
      target_concerns: product.target_concerns,
      image: null,
    });
  }

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setSaving(true);
    try {
      const payload = {
        ...form,
        price: normalizeDecimalInput(form.price),
        stock: normalizeIntegerInput(form.stock),
        step_order: normalizeIntegerInput(form.step_order),
        category_id: form.category_id || String(categories[0]?.id ?? ""),
      };
      const saved = editingId
        ? await adminService.updateProduct(editingId, payload)
        : await adminService.createProduct(payload);

      setProducts((current) => {
        if (!current) return [saved];
        if (editingId) return current.map((product) => (product.id === editingId ? saved : product));
        return [saved, ...current];
      });
      setEditingId(null);
      setForm({
        ...initialForm,
        category_id: String(categories[0]?.id ?? ""),
      });
    } finally {
      setSaving(false);
    }
  }

  async function handleDelete(id: number) {
    await adminService.deleteProduct(id);
    setProducts((current) => current?.filter((product) => product.id !== id) ?? null);
  }

  if (!products) {
    return <div className="flex justify-center py-20"><Spinner /></div>;
  }

  return (
    <AdminPageShell
      eyebrow="Products"
      title="Product catalog"
      description="Create, edit, and retire products with photos, descriptions, and quiz-friendly metadata in one place."
      action={
        editingId ? (
          <Button
            type="button"
            variant="secondary"
            className="rounded-none border-[#6f7f68] bg-transparent px-6 uppercase tracking-[0.18em] shadow-none hover:border-[#6f7f68] hover:bg-[#6f7f68] hover:text-white"
            onClick={() => {
              setEditingId(null);
              setForm({ ...initialForm, category_id: String(categories[0]?.id ?? "") });
            }}
          >
            Cancel edit
          </Button>
        ) : null
      }
    >
      <form onSubmit={handleSubmit} className="grid gap-4 border border-[#dfe5d8] bg-white p-5 shadow-sm">
        <div className="grid gap-4 lg:grid-cols-2">
          <Input label="Product name" value={form.name} onChange={(event) => updateForm("name", event.target.value)} className="rounded-none" required />
          <Select label="Category" value={form.category_id} onChange={(event) => updateForm("category_id", event.target.value)} options={categoryOptions} className="rounded-none" />
        </div>
        <Textarea label="Description" value={form.description} onChange={(event) => updateForm("description", event.target.value)} className="min-h-28 rounded-none" required />
        <div className="grid gap-4 md:grid-cols-4">
          <label className="grid gap-2 text-sm font-semibold text-[#2d352b]">
            Price in USD
            <div className="flex h-12 overflow-hidden border border-[#d7ddd1] bg-white/90 focus-within:border-[#6f7f68] focus-within:ring-4 focus-within:ring-[#dfe7d9]">
              <span className="flex w-14 items-center justify-center border-r border-[#d7ddd1] bg-[#f5f7f2] text-sm font-medium text-[#6f7f68]">
                $
              </span>
              <input
                type="number"
                inputMode="decimal"
                min="0"
                step="0.01"
                value={form.price}
                onChange={(event) => updateForm("price", event.target.value)}
                className="h-full flex-1 bg-transparent px-4 text-sm outline-none placeholder:text-[#8a9383]"
                placeholder="24.00"
                required
              />
            </div>
          </label>
          <Input
            label="Stock"
            type="number"
            inputMode="numeric"
            min="0"
            step="1"
            value={form.stock}
            onChange={(event) => updateForm("stock", event.target.value)}
            className="rounded-none"
            placeholder="10"
            required
          />
          <Select
            label="Product type"
            value={form.product_type}
            onChange={(event) => updateForm("product_type", event.target.value)}
            options={productTypeOptions}
            className="rounded-none"
          />
          <Input
            label="Step order"
            type="number"
            inputMode="numeric"
            min="1"
            step="1"
            value={form.step_order}
            onChange={(event) => updateForm("step_order", event.target.value)}
            className="rounded-none"
            placeholder="1"
            required
          />
        </div>
        <div className="grid gap-4 md:grid-cols-2">
          <Input
            label="Suitable skin types"
            value={form.suitable_skin_types.join(", ")}
            onChange={(event) => updateForm("suitable_skin_types", splitTags(event.target.value))}
            className="rounded-none"
            placeholder="oily, dry, combination"
          />
          <Input
            label="Target concerns"
            value={form.target_concerns.join(", ")}
            onChange={(event) => updateForm("target_concerns", splitTags(event.target.value))}
            className="rounded-none"
            placeholder="acne, dehydration, dullness"
          />
        </div>
        <div className="grid gap-4 md:grid-cols-3">
          <label className="flex items-center gap-3 border border-[#dfe5d8] px-4 py-3 text-sm text-[#5c6457]">
            <input type="checkbox" checked={form.is_active} onChange={(event) => updateForm("is_active", event.target.checked)} />
            Active product
          </label>
          <label className="flex items-center gap-3 border border-[#dfe5d8] px-4 py-3 text-sm text-[#5c6457]">
            <input
              type="checkbox"
              checked={form.is_for_sensitive_skin}
              onChange={(event) => updateForm("is_for_sensitive_skin", event.target.checked)}
            />
            Sensitive skin safe
          </label>
          <label className="grid gap-2 text-sm font-semibold text-[#2d352b]">
            Product image
            <input
              type="file"
              accept="image/*"
              className="border border-[#dfe5d8] px-4 py-3 text-sm text-[#5c6457]"
              onChange={(event: ChangeEvent<HTMLInputElement>) => updateForm("image", event.target.files?.[0] ?? null)}
            />
          </label>
        </div>
        <div>
          <Button type="submit" className="rounded-none px-8 uppercase tracking-[0.18em]" disabled={saving}>
            {saving ? "Saving..." : editingId ? "Update product" : "Create product"}
          </Button>
        </div>
      </form>

      <div className="grid gap-4 xl:grid-cols-2">
        {products.map((product) => (
          <article key={product.id} className="grid gap-4 border border-[#dfe5d8] bg-white p-4 shadow-sm md:grid-cols-[120px_1fr]">
            <div className="overflow-hidden bg-[#f5f7f2]">
              {product.image ? (
                // eslint-disable-next-line @next/next/no-img-element
                <img src={mediaUrl(product.image) ?? ""} alt={product.name} className="h-32 w-full object-cover" />
              ) : (
                <div className="flex h-32 items-center justify-center text-xs uppercase tracking-[0.18em] text-[#8a9383]">No image</div>
              )}
            </div>
            <div>
              <div className="flex flex-wrap items-start justify-between gap-3">
                <div>
                  <h2 className="text-xl font-semibold text-[#2d352b]">{product.name}</h2>
                  <p className="mt-1 text-sm text-[#687263]">{product.category.name}</p>
                </div>
                <span className="border border-[#dfe5d8] px-2 py-1 text-xs uppercase tracking-[0.16em] text-[#596754]">
                  {product.is_active ? "Active" : "Hidden"}
                </span>
              </div>
              <p className="mt-3 line-clamp-3 text-sm leading-6 text-[#687263]">{product.description}</p>
              <div className="mt-4 flex flex-wrap items-center gap-4 text-sm text-[#5c6457]">
                <span>{formatMoney(product.price)}</span>
                <span>{product.stock} in stock</span>
                <span>{product.review_count} reviews</span>
              </div>
              <div className="mt-4 flex gap-3">
                <Button
                  type="button"
                  variant="secondary"
                  className="rounded-none border-[#6f7f68] bg-transparent px-5 uppercase tracking-[0.16em] shadow-none hover:border-[#6f7f68] hover:bg-[#6f7f68] hover:text-white"
                  onClick={() => startEdit(product)}
                >
                  Edit
                </Button>
                <Button type="button" variant="danger" className="rounded-none px-5 uppercase tracking-[0.16em]" onClick={() => handleDelete(product.id)}>
                  Delete
                </Button>
              </div>
            </div>
          </article>
        ))}
      </div>
    </AdminPageShell>
  );
}

function splitTags(value: string) {
  return value
    .split(",")
    .map((item) => item.trim())
    .filter(Boolean);
}

function normalizeDecimalInput(value: string) {
  return value.replace(/[^0-9.]/g, "").trim();
}

function normalizeIntegerInput(value: string) {
  return value.replace(/[^\d]/g, "").trim();
}
