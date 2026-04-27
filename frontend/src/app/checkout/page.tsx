"use client";

import { useState } from "react";
import { Button, EmptyState, Spinner } from "@/components/ui";
import { OrderSummary } from "@/components/checkout";
import { useAuth } from "@/hooks";
import { useCart } from "@/hooks";
import { addressesService } from "@/services/addresses.service";
import { ordersService } from "@/services/orders.service";
import { routes } from "@/lib/routes";
import { lebanonCities } from "@/lib/checkout";
import type { AddressPayload, DiscountPreview, PaymentMethod } from "@/types";

export default function CheckoutPage() {
  const { cart, loading } = useCart();
  const { user, loading: authLoading } = useAuth();
  const [paymentMethod, setPaymentMethod] = useState<PaymentMethod>("cash_on_delivery");
  const [discountCode, setDiscountCode] = useState("");
  const [discountPreview, setDiscountPreview] = useState<DiscountPreview | null>(null);
  const [discountMessage, setDiscountMessage] = useState("");
  const [applyingDiscount, setApplyingDiscount] = useState(false);
  const [message, setMessage] = useState("");
  const [submitting, setSubmitting] = useState(false);

  async function applyDiscount() {
    setApplyingDiscount(true);
    setDiscountMessage("");
    try {
      const preview = await ordersService.previewDiscount(discountCode.trim());
      setDiscountPreview(preview);
      setDiscountCode(preview.discount_code || discountCode.trim().toUpperCase());
      setDiscountMessage(
        preview.discount_amount !== "0.00" && preview.discount_code
          ? `${preview.discount_code} applied: ${preview.discount_percentage}% off`
          : "No discount applied.",
      );
    } catch (err) {
      setDiscountPreview(null);
      setDiscountMessage(err instanceof Error ? err.message : "Could not apply discount.");
    } finally {
      setApplyingDiscount(false);
    }
  }

  async function checkout(formData: FormData) {
    setSubmitting(true);
    setMessage("");
    try {
      const firstName = String(formData.get("first_name") ?? "").trim();
      const lastName = String(formData.get("last_name") ?? "").trim();
      const addressPayload: AddressPayload = {
        full_name: `${firstName} ${lastName}`.trim(),
        phone: String(formData.get("phone") ?? ""),
        address_line1: String(formData.get("address_line1") ?? ""),
        address_line2: String(formData.get("address_line2") ?? ""),
        city: String(formData.get("city") ?? ""),
        state: "",
        postal_code: String(formData.get("postal_code") ?? ""),
        country: String(formData.get("country") ?? "Lebanon"),
        is_default: formData.get("save_address") === "on",
      };

      const address = await addressesService.create(addressPayload);

      const order = await ordersService.checkout({
        address_id: address.id,
        payment_method: paymentMethod,
        discount_code: discountPreview?.discount_code || discountCode.trim(),
      });
      setMessage(`Order #${order.id} created successfully.`);
    } catch (err) {
      setMessage(err instanceof Error ? err.message : "Checkout failed.");
    } finally {
      setSubmitting(false);
    }
  }

  if (loading || authLoading) return <div className="flex justify-center py-20"><Spinner /></div>;
  if (!cart || !cart.items.length) {
    return <div className="mx-auto max-w-3xl px-4 py-14"><EmptyState title="Nothing to checkout" message="Your cart is empty." actionHref="/shop" actionLabel="Shop products" /></div>;
  }

  return (
    <div className="min-h-screen bg-[#fbfbf7]">
      <div className="mx-auto grid max-w-7xl lg:grid-cols-[minmax(0,1fr)_480px]">
        <form action={checkout} className="px-4 py-10 sm:px-8 lg:px-14 lg:py-12">
          <div className="mx-auto max-w-2xl">
            <p className="text-xs font-medium uppercase tracking-[0.28em] text-[#8a9383]">Checkout</p>
            <h1 className="mt-3 text-4xl font-light tracking-[-0.03em] text-[#2d352b] sm:text-5xl">
              Complete your order
            </h1>

            <section className="mt-10">
              <div className="mb-4 flex items-center justify-between gap-4">
                <h2 className="text-2xl font-semibold text-[#111]">Contact</h2>
                {!user ? <Button href={routes.login} variant="ghost">Sign in</Button> : null}
              </div>
              <div className="border border-[#dfe5d8] bg-white px-4 py-4 text-sm text-[#596754]">
                {user ? (
                  <>
                    <span className="font-semibold text-[#2d352b]">{user.username}</span>
                    {user.email ? <span className="ml-2 text-[#687263]">{user.email}</span> : null}
                  </>
                ) : (
                  "Sign in to checkout with your saved account."
                )}
              </div>
            </section>

            <section className="mt-10">
              <h2 className="mb-4 text-2xl font-semibold text-[#111]">Delivery</h2>
              <div className="grid gap-3">
                <label className="grid gap-2 text-sm font-semibold text-[#2d352b]">
                  Country/region
                  <select
                    name="country"
                    defaultValue="Lebanon"
                    className="h-14 border border-[#dfe5d8] bg-white px-4 text-sm text-[#596754] outline-none transition focus:border-[#6f7f68] focus:ring-4 focus:ring-[#dfe7d9]"
                  >
                    <option value="Lebanon">Lebanon</option>
                  </select>
                </label>

                <div className="grid gap-3 sm:grid-cols-2">
                  <input name="first_name" required placeholder="First name" className="h-14 border border-[#dfe5d8] bg-white px-4 text-sm outline-none transition placeholder:text-[#8a9383] focus:border-[#6f7f68] focus:ring-4 focus:ring-[#dfe7d9]" />
                  <input name="last_name" required placeholder="Last name" className="h-14 border border-[#dfe5d8] bg-white px-4 text-sm outline-none transition placeholder:text-[#8a9383] focus:border-[#6f7f68] focus:ring-4 focus:ring-[#dfe7d9]" />
                </div>

                <input name="address_line1" required placeholder="Address" className="h-14 border border-[#dfe5d8] bg-white px-4 text-sm outline-none transition placeholder:text-[#8a9383] focus:border-[#6f7f68] focus:ring-4 focus:ring-[#dfe7d9]" />
                <input name="address_line2" placeholder="Apartment, suite, etc. (optional)" className="h-14 border border-[#dfe5d8] bg-white px-4 text-sm outline-none transition placeholder:text-[#8a9383] focus:border-[#6f7f68] focus:ring-4 focus:ring-[#dfe7d9]" />

                <div className="grid gap-3 sm:grid-cols-2">
                  <select name="city" required defaultValue="" className="h-14 border border-[#dfe5d8] bg-white px-4 text-sm text-[#596754] outline-none transition focus:border-[#6f7f68] focus:ring-4 focus:ring-[#dfe7d9]">
                    <option value="" disabled>City</option>
                    {lebanonCities.map((city) => (
                      <option key={city} value={city}>{city}</option>
                    ))}
                  </select>
                  <input name="postal_code" placeholder="Postal code (optional)" className="h-14 border border-[#dfe5d8] bg-white px-4 text-sm outline-none transition placeholder:text-[#8a9383] focus:border-[#6f7f68] focus:ring-4 focus:ring-[#dfe7d9]" />
                </div>

                <input name="phone" required placeholder="Phone" className="h-14 border border-[#dfe5d8] bg-white px-4 text-sm outline-none transition placeholder:text-[#8a9383] focus:border-[#6f7f68] focus:ring-4 focus:ring-[#dfe7d9]" />

                <label className="flex items-center gap-3 text-sm text-[#596754]">
                  <input name="save_address" type="checkbox" className="h-5 w-5 accent-[#6f7f68]" />
                  Save this information for next time
                </label>
              </div>
            </section>

            <section className="mt-10">
              <h2 className="text-2xl font-semibold text-[#111]">Payment</h2>
              <div className="mt-4 border border-[#6f7f68] bg-[#eef2e8] px-4 py-4 text-sm text-[#2d352b]">
                <span className="block font-medium">Cash on delivery</span>
                <span className="mt-1 block text-xs font-normal text-[#687263]">
                  Payment is collected when your order arrives.
                </span>
              </div>
            </section>

            {message ? <p className="mt-6 border border-[#dfe5d8] bg-[#f5f7f2] px-4 py-3 text-sm text-[#596754]">{message}</p> : null}

            <Button
              type="submit"
              disabled={submitting}
              className="mt-8 h-14 w-full rounded-none uppercase tracking-[0.18em] hover:bg-[#2d352b]"
            >
              {submitting ? "Placing order..." : "Place order"}
            </Button>
          </div>
        </form>

        <aside className="border-t border-[#dfe5d8] bg-[#f5f7f2] px-4 py-10 sm:px-8 lg:border-l lg:border-t-0 lg:px-10 lg:py-12">
          <OrderSummary
            cart={cart}
            discountCode={discountCode}
            discountPreview={discountPreview}
            applyingDiscount={applyingDiscount}
            discountMessage={discountMessage}
            onDiscountCodeChange={setDiscountCode}
            onApplyDiscount={applyDiscount}
          />
        </aside>
      </div>
    </div>
  );
}
