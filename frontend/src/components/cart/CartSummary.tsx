import { Button } from "@/components/ui";
import { DELIVERY_FEE } from "@/lib/checkout";
import { routes } from "@/lib/routes";
import { formatMoney } from "@/lib/utils";
import type { Cart } from "@/types";

export function CartSummary({ cart }: { cart: Cart }) {
  const itemCount = cart.items.reduce((total, item) => total + item.quantity, 0);
  const subtotal = Number(cart.total_price);
  const finalTotal = subtotal + (cart.items.length ? DELIVERY_FEE : 0);

  return (
    <aside className="mt-8 border border-[#dfe5d8] bg-[#f5f7f2] p-6 shadow-sm lg:sticky lg:top-28 lg:mt-0">
      <p className="text-xs uppercase tracking-[0.22em] text-[#8a9383]">Summary</p>
      <h2 className="mt-2 text-2xl font-light tracking-[-0.03em] text-[#2d352b]">Order overview</h2>
      <div className="mt-6 space-y-4 text-sm text-[#596754]">
        <div className="flex justify-between">
          <span>Items</span>
          <span>{itemCount}</span>
        </div>
        <div className="flex justify-between">
          <span>Before delivery</span>
          <span>{formatMoney(subtotal)}</span>
        </div>
        <div className="flex justify-between">
          <span>Delivery fee</span>
          <span>{cart.items.length ? formatMoney(DELIVERY_FEE) : formatMoney(0)}</span>
        </div>
        <div className="flex justify-between border-t border-[#dfe5d8] pt-4 text-xl font-semibold text-[#2d352b]">
          <span>After delivery</span>
          <span>{formatMoney(finalTotal)}</span>
        </div>
      </div>
      <Button href={routes.checkout} className="mt-6 h-12 w-full rounded-none uppercase tracking-[0.18em] hover:bg-[#2d352b]">
        Checkout
      </Button>
      <Button href={routes.shop} variant="secondary" className="mt-3 h-12 w-full rounded-none border-[#6f7f68] bg-transparent uppercase tracking-[0.18em] shadow-none hover:border-[#6f7f68] hover:bg-[#6f7f68] hover:text-white">
        Continue shopping
      </Button>
    </aside>
  );
}
