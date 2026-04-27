"use client";

import Image from "next/image";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { Button } from "@/components/ui";
import { cartService } from "@/services/cart.service";
import { formatMoney, titleize } from "@/lib/utils";
import { getAccessToken } from "@/lib/auth";
import { routes } from "@/lib/routes";
import { mediaUrl } from "@/lib/media";
import type { ProductDetail } from "@/types";

export function ProductDetails({ product }: { product: ProductDetail }) {
  const router = useRouter();
  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(false);
  const [quantity, setQuantity] = useState(1);
  const image = mediaUrl(product.image);

  async function addToCart() {
    if (!getAccessToken()) {
      router.push(`${routes.login}?next=${routes.product(product.slug)}`);
      return;
    }

    setLoading(true);
    setMessage("");
    try {
      await cartService.addItem({ product_id: product.id, quantity });
      setMessage("Added to cart.");
    } catch (error) {
      const text = error instanceof Error ? error.message : "Please login before adding to cart.";
      setMessage(text);
      if (text.toLowerCase().includes("credentials") || text.toLowerCase().includes("authentication")) {
        router.push(`${routes.login}?next=${routes.product(product.slug)}`);
      }
    } finally {
      setLoading(false);
    }
  }

  return (
    <section className="section-shell grid gap-10 py-10 sm:py-14 lg:grid-cols-2">
      <div className="relative aspect-[4/5] overflow-hidden rounded-[2rem] bg-[#eef2e8] shadow-[var(--shadow-soft)]">
        {image ? (
          <Image src={image} alt={product.name} fill unoptimized className="object-cover" />
        ) : (
          <div className="flex h-full items-center justify-center text-[#8a9383]">Product image coming soon</div>
        )}
      </div>
      <div className="grid content-start gap-6">
        <div>
          <p className="text-sm uppercase tracking-[0.2em] text-[#8a9383]">{product.category.name}</p>
          <h1 className="mt-3 text-4xl font-semibold tracking-[-0.03em] text-[#2d352b] sm:text-5xl">{product.name}</h1>
          <p className="mt-4 text-2xl font-semibold text-[#6f7f68]">{formatMoney(product.price)}</p>
        </div>
        <p className="leading-7 text-[#596754]">{product.description}</p>
        <div className="flex flex-wrap gap-2">
          {product.suitable_skin_types.map((item) => (
            <span key={item} className="rounded-full bg-[#eef2e8] px-3 py-1 text-sm text-[#596754]">
              {titleize(item)}
            </span>
          ))}
          {product.target_concerns.map((item) => (
            <span key={item} className="rounded-full bg-[#f3eee6] px-3 py-1 text-sm text-[#6f6254]">
              {titleize(item)}
            </span>
          ))}
        </div>
        <div className="premium-card rounded-3xl p-5">
          <p className="text-sm text-[#687263]">{product.stock > 0 ? `${product.stock} available` : "Out of stock"}</p>
          <div className="mt-4 flex flex-wrap items-center gap-4">
            <div className="grid gap-1 text-xs uppercase tracking-[0.16em] text-[#8a9383]">
              <span>Quantity</span>
              <div className="flex h-11 items-center border border-[#dfe5d8] bg-white">
                <button
                  type="button"
                  aria-label="Decrease quantity"
                  className="flex h-full w-11 items-center justify-center border-r border-[#dfe5d8] text-lg text-[#596754] transition hover:bg-[#eef2e8] disabled:cursor-not-allowed disabled:opacity-40"
                  onClick={() => setQuantity((current) => Math.max(1, current - 1))}
                  disabled={quantity <= 1}
                >
                  -
                </button>
                <span className="flex w-14 items-center justify-center text-sm font-semibold text-[#2d352b]">
                  {quantity}
                </span>
                <button
                  type="button"
                  aria-label="Increase quantity"
                  className="flex h-full w-11 items-center justify-center border-l border-[#dfe5d8] text-lg text-[#596754] transition hover:bg-[#eef2e8] disabled:cursor-not-allowed disabled:opacity-40"
                  onClick={() => setQuantity((current) => Math.min(product.stock, current + 1))}
                  disabled={quantity >= product.stock}
                >
                  +
                </button>
              </div>
            </div>
            <Button className="w-full sm:w-auto" disabled={loading || product.stock < 1} onClick={addToCart}>
              {loading ? "Adding..." : `Add ${quantity} to cart`}
            </Button>
          </div>
          {message ? <p className="mt-3 text-sm text-[#596754]">{message}</p> : null}
        </div>
      </div>
    </section>
  );
}
