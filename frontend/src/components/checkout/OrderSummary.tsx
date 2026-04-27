import Image from "next/image";
import { formatMoney } from "@/lib/utils";
import { mediaUrl } from "@/lib/media";
import { DELIVERY_FEE } from "@/lib/checkout";
import type { Cart, DiscountPreview } from "@/types";

type OrderSummaryProps = {
  cart: Cart;
  discountCode: string;
  discountPreview: DiscountPreview | null;
  applyingDiscount: boolean;
  discountMessage: string;
  onDiscountCodeChange: (value: string) => void;
  onApplyDiscount: () => void;
};

export function OrderSummary({
  cart,
  discountCode,
  discountPreview,
  applyingDiscount,
  discountMessage,
  onDiscountCodeChange,
  onApplyDiscount,
}: OrderSummaryProps) {
  const fallbackShipping = cart.items.length ? DELIVERY_FEE : 0;
  const shipping = discountPreview ? Number(discountPreview.delivery_fee) : fallbackShipping;
  const subtotalBeforeDiscount = discountPreview ? Number(discountPreview.subtotal_before_discount) : Number(cart.total_price);
  const discountAmount = discountPreview ? Number(discountPreview.discount_amount) : 0;
  const total = discountPreview ? Number(discountPreview.total_price) : subtotalBeforeDiscount + shipping;

  return (
    <div className="lg:sticky lg:top-28">
      <h2 className="sr-only">Order summary</h2>
      <div className="grid gap-5">
        {cart.items.map((item) => {
          const image = mediaUrl(item.product.image);

          return (
            <div key={item.id} className="grid grid-cols-[72px_1fr_auto] items-start gap-4">
              <div className="relative h-18 w-18 border border-[#dfe5d8] bg-white">
                {image ? (
                  <Image
                    src={image}
                    alt={item.product.name}
                    fill
                    unoptimized
                    className="object-cover"
                  />
                ) : null}
                <span className="absolute -right-2 -top-2 flex h-6 min-w-6 items-center justify-center bg-[#111] px-1.5 text-xs font-semibold text-white">
                  {item.quantity}
                </span>
              </div>
              <div>
                <p className="text-sm font-medium leading-6 text-[#2d352b]">{item.product.name}</p>
                <p className="mt-1 text-xs text-[#8a9383]">{item.product.category?.name}</p>
              </div>
              <p className="text-sm font-medium text-[#2d352b]">{formatMoney(item.subtotal)}</p>
            </div>
          );
        })}
      </div>

      <div className="mt-7 flex gap-3">
        <input
          value={discountCode}
          onChange={(event) => onDiscountCodeChange(event.target.value)}
          placeholder="Discount code"
          className="h-14 min-w-0 flex-1 border border-[#dfe5d8] bg-white px-4 text-sm outline-none transition placeholder:text-[#8a9383] focus:border-[#6f7f68] focus:ring-4 focus:ring-[#dfe7d9]"
        />
        <button
          type="button"
          onClick={onApplyDiscount}
          className="h-14 border border-[#dfe5d8] bg-white px-5 text-sm font-semibold text-[#687263] transition hover:border-[#6f7f68] hover:bg-[#6f7f68] hover:text-white"
        >
          {applyingDiscount ? "Applying..." : "Apply"}
        </button>
      </div>

      {discountMessage ? <p className="mt-3 text-sm text-[#596754]">{discountMessage}</p> : null}

      <div className="mt-8 grid gap-3 border-t border-[#dfe5d8] pt-6 text-sm text-[#596754]">
        <div className="flex justify-between">
          <span>Before discount</span>
          <span>{formatMoney(subtotalBeforeDiscount)}</span>
        </div>
        <div className="flex justify-between">
          <span>Discount</span>
          <span>{discountAmount ? `- ${formatMoney(discountAmount)}` : formatMoney(0)}</span>
        </div>
        <div className="flex justify-between">
          <span>Delivery fee</span>
          <span>{formatMoney(shipping)}</span>
        </div>
      </div>

      <div className="mt-6 flex items-center justify-between text-2xl font-semibold text-[#111]">
        <span>After discount and delivery</span>
        <span>{formatMoney(total)}</span>
      </div>
    </div>
  );
}
