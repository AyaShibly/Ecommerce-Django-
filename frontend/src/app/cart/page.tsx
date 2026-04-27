"use client";

import { useEffect, useState } from "react";
import { Button, EmptyState, Spinner } from "@/components/ui";
import { CartItem, CartSummary } from "@/components/cart";
import { cartService } from "@/services/cart.service";
import { useCart } from "@/hooks";
import { getAccessToken } from "@/lib/auth";
import { routes } from "@/lib/routes";

export default function CartPage() {
  const { cart, loading, error, loadCart } = useCart();
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  if (!mounted) {
    return <div className="flex justify-center py-20"><Spinner /></div>;
  }

  if (!getAccessToken()) {
    return (
      <div className="mx-auto max-w-3xl px-4 py-14">
        <EmptyState
          title="Login to view your cart"
          message="Your cart is saved to your account so checkout stays secure."
          actionHref={`${routes.login}?next=${routes.cart}`}
          actionLabel="Login"
        />
      </div>
    );
  }

  async function updateItem(id: number, quantity: number) {
    if (quantity < 1) return;
    await cartService.updateItem(id, quantity);
    await loadCart();
  }

  async function removeItem(id: number) {
    await cartService.removeItem(id);
    await loadCart();
  }

  async function clearCart() {
    await cartService.clear();
    await loadCart();
  }

  if (loading) return <div className="flex justify-center py-20"><Spinner /></div>;
  if (error) return <div className="mx-auto max-w-3xl px-4 py-14 text-red-600">{error}</div>;
  if (!cart || !cart.items.length) {
    return (
      <div className="bg-[#fbfbf7]">
        <div className="section-shell py-12 sm:py-16">
          <div className="grid min-h-[58vh] items-center gap-8 border border-[#dfe5d8] bg-[#f5f7f2] p-7 sm:p-10 lg:grid-cols-[1fr_0.8fr]">
            <div>
              <p className="text-xs font-medium uppercase tracking-[0.32em] text-[#8b8173]">Cart</p>
              <h1 className="mt-3 text-5xl font-light leading-[0.98] tracking-[-0.04em] text-[#6b6257] sm:text-6xl">
                Your skincare bag is empty
              </h1>
              <p className="mt-6 max-w-xl text-base leading-8 text-[#71695f] sm:text-lg">
                Start with a gentle essential, explore the shop, or take the quiz to discover products matched to your skin.
              </p>
              <div className="mt-8 flex flex-wrap gap-3">
                <Button href={routes.shop} className="h-12 rounded-none px-8 uppercase tracking-[0.18em] hover:bg-[#2d352b]">
                  Shop products
                </Button>
                <Button
                  href={routes.quiz}
                  variant="secondary"
                  className="h-12 rounded-none border-[#6f7f68] bg-transparent px-8 uppercase tracking-[0.18em] shadow-none hover:border-[#6f7f68] hover:bg-[#6f7f68] hover:text-white"
                >
                  Take the quiz
                </Button>
              </div>
            </div>
            <div className="border-l-0 border-[#dfe5d8] pt-6 lg:border-l lg:pl-8 lg:pt-0">
              <p className="text-xs uppercase tracking-[0.22em] text-[#8a9383]">A simple routine can start with</p>
              <div className="mt-5 grid gap-3">
                {["Cleanser", "Serum", "Moisturizer", "Sunscreen"].map((step, index) => (
                  <div key={step} className="flex items-center gap-4 border border-[#dfe5d8] bg-[#fbfbf7] p-4">
                    <span className="flex h-9 w-9 items-center justify-center bg-[#eef2e8] text-sm font-semibold text-[#596754]">
                      {index + 1}
                    </span>
                    <span className="font-medium text-[#2d352b]">{step}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-[#fbfbf7]">
      <div className="section-shell py-10 sm:py-14">
        <div className="mb-8 grid gap-4 border-b border-[#dfe5d8] pb-8 lg:grid-cols-[1fr_auto] lg:items-end">
          <div>
            <p className="text-xs font-medium uppercase tracking-[0.32em] text-[#8b8173]">Cart</p>
            <h1 className="mt-3 text-5xl font-light leading-[0.98] tracking-[-0.04em] text-[#6b6257] sm:text-6xl">
              Your skincare bag
            </h1>
            <p className="mt-4 max-w-2xl text-base leading-8 text-[#71695f]">
              Review your selected products before moving to checkout.
            </p>
          </div>
          <Button
            variant="secondary"
            onClick={clearCart}
            className="h-11 rounded-none border-[#dfe5d8] bg-transparent px-5 text-xs uppercase tracking-[0.16em] shadow-none hover:border-[#6f7f68] hover:bg-[#eef2e8]"
          >
            Clear cart
          </Button>
        </div>

        <div className="lg:grid lg:grid-cols-[1fr_380px] lg:gap-8">
          <section>
            <div className="mb-3 hidden grid-cols-[112px_1fr_120px_90px] border-b border-[#dfe5d8] pb-3 text-xs uppercase tracking-[0.18em] text-[#8a9383] sm:grid">
              <span>Product</span>
              <span>Details</span>
              <span>Quantity</span>
              <span className="text-right">Total</span>
            </div>
            <div className="grid gap-3">
              {cart.items.map((item) => (
                <CartItem key={item.id} item={item} onUpdate={updateItem} onRemove={removeItem} />
              ))}
            </div>
          </section>
          <CartSummary cart={cart} />
        </div>
      </div>
    </div>
  );
}
