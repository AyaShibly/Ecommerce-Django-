"use client";

import Image from "next/image";
import { Button } from "@/components/ui";
import { formatMoney } from "@/lib/utils";
import { mediaUrl } from "@/lib/media";
import type { CartItem as CartItemType } from "@/types";

type CartItemProps = {
  item: CartItemType;
  onUpdate: (id: number, quantity: number) => void;
  onRemove: (id: number) => void;
};

export function CartItem({ item, onUpdate, onRemove }: CartItemProps) {
  const image = mediaUrl(item.product.image);

  return (
    <div className="grid gap-4 border border-[#dfe5d8] bg-white p-4 shadow-sm transition duration-200 hover:-translate-y-0.5 hover:border-[#b9c4b2] hover:shadow-[var(--shadow-card)] sm:grid-cols-[96px_1fr] lg:grid-cols-[96px_1fr_210px] lg:items-center">
      <div className="relative aspect-square overflow-hidden bg-[#eef2e8]">
        {image ? (
          <Image src={image} alt={item.product.name} fill unoptimized className="object-cover" />
        ) : null}
      </div>
      <div>
        <p className="text-[11px] uppercase tracking-[0.18em] text-[#8a9383]">{item.product.category?.name}</p>
        <h3 className="font-semibold text-[#2d352b]">{item.product.name}</h3>
        <p className="mt-1 text-sm text-[#687263]">{formatMoney(item.unit_price)}</p>
      </div>
      <div className="grid gap-3 border-t border-[#dfe5d8] pt-4 sm:col-span-2 lg:col-span-1 lg:border-t-0 lg:pt-0">
        <div className="flex items-center justify-between gap-4 lg:justify-end">
          <div className="grid gap-1 text-xs uppercase tracking-[0.16em] text-[#8a9383]">
            <span>Qty</span>
            <div className="flex h-10 items-center border border-[#dfe5d8] bg-[#fbfbf7]">
              <button
                type="button"
                aria-label="Decrease quantity"
                className="flex h-full w-10 items-center justify-center border-r border-[#dfe5d8] text-base text-[#596754] transition hover:bg-[#eef2e8] disabled:cursor-not-allowed disabled:opacity-40"
                onClick={() => onUpdate(item.id, item.quantity - 1)}
                disabled={item.quantity <= 1}
              >
                -
              </button>
              <span className="flex w-12 items-center justify-center text-sm font-semibold text-[#2d352b]">
                {item.quantity}
              </span>
              <button
                type="button"
                aria-label="Increase quantity"
                className="flex h-full w-10 items-center justify-center border-l border-[#dfe5d8] text-base text-[#596754] transition hover:bg-[#eef2e8]"
                onClick={() => onUpdate(item.id, item.quantity + 1)}
              >
                +
              </button>
            </div>
          </div>
          <div className="text-right">
            <p className="text-xs uppercase tracking-[0.16em] text-[#8a9383]">Total</p>
            <p className="mt-1 text-lg font-semibold text-[#6f7f68]">{formatMoney(item.subtotal)}</p>
          </div>
        </div>
        <button
          type="button"
          className="justify-self-start border-b border-[#c9d4c2] pb-0.5 text-xs font-semibold uppercase tracking-[0.14em] text-[#687263] transition hover:border-[#6f7f68] hover:text-[#53624f] lg:justify-self-end"
          onClick={() => onRemove(item.id)}
        >
          Remove item
        </button>
      </div>
    </div>
  );
}
