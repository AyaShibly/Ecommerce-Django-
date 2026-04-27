"use client";

import { useEffect, useState } from "react";
import { useParams } from "next/navigation";
import { Button, Spinner } from "@/components/ui";
import { ordersService } from "@/services/orders.service";
import { routes } from "@/lib/routes";
import { formatMoney, titleize } from "@/lib/utils";
import type { Order } from "@/types";

function statusClasses(status: string) {
  if (status === "delivered") return "border-[#b7c8ac] bg-[#eef2e8] text-[#53624f]";
  if (status === "cancelled") return "border-red-100 bg-red-50 text-red-700";
  if (status === "shipped") return "border-[#c9d4c2] bg-[#f5f7f2] text-[#596754]";
  return "border-[#dfe5d8] bg-white text-[#687263]";
}

function formatDate(value: string) {
  return new Intl.DateTimeFormat("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
  }).format(new Date(value));
}

export default function OrderDetailPage() {
  const params = useParams<{ id: string }>();
  const [order, setOrder] = useState<Order | null>(null);
  const [loading, setLoading] = useState(true);
  const [message, setMessage] = useState("");

  async function load() {
    setLoading(true);
    setOrder(await ordersService.detail(params.id));
    setLoading(false);
  }

  useEffect(() => {
    load();
  }, [params.id]);

  async function cancel() {
    setMessage("");
    try {
      setOrder(await ordersService.cancel(params.id));
      setMessage("Order cancelled.");
    } catch (error) {
      setMessage(error instanceof Error ? error.message : "Could not cancel order.");
    }
  }

  if (loading) return <div className="flex justify-center py-20"><Spinner /></div>;
  if (!order) return null;
  const canCancel = ["pending", "paid"].includes(order.status);
  const subtotal = Number(order.subtotal_before_discount);
  const discountAmount = Number(order.discount_amount);

  return (
    <div className="bg-[#fbfbf7]">
      <div className="section-shell grid max-w-6xl gap-8 py-10 sm:py-14">
        <div className="grid gap-6 border-b border-[#dfe5d8] pb-8 lg:grid-cols-[1fr_auto] lg:items-end">
          <div>
            <p className="text-xs font-medium uppercase tracking-[0.32em] text-[#8b8173]">Order details</p>
            <h1 className="mt-3 text-5xl font-light leading-[0.98] tracking-[-0.04em] text-[#6b6257] sm:text-6xl">
              Order #{order.id}
            </h1>
            <p className="mt-4 text-base leading-8 text-[#71695f]">
              Placed {formatDate(order.created_at)}
            </p>
          </div>
          <div className="flex flex-wrap gap-3">
            <Button
              href={routes.orders}
              variant="secondary"
              className="h-11 rounded-none border-[#6f7f68] bg-transparent px-5 text-xs uppercase tracking-[0.16em] shadow-none hover:border-[#6f7f68] hover:bg-[#6f7f68] hover:text-white"
            >
              Back to orders
            </Button>
            {canCancel ? (
              <Button className="h-11 rounded-none px-5 text-xs uppercase tracking-[0.16em]" variant="danger" onClick={cancel}>
                Cancel order
              </Button>
            ) : null}
          </div>
        </div>

        {message ? <p className="border border-[#dfe5d8] bg-[#f5f7f2] px-4 py-3 text-sm text-[#596754]">{message}</p> : null}

        <div className="grid gap-4 md:grid-cols-4">
          <div className="border border-[#dfe5d8] bg-white p-4">
            <p className="text-xs uppercase tracking-[0.18em] text-[#8a9383]">Status</p>
            <span className={`mt-3 inline-block border px-3 py-1 text-xs font-semibold uppercase tracking-[0.14em] ${statusClasses(order.status)}`}>
              {titleize(order.status)}
            </span>
          </div>
          <div className="border border-[#dfe5d8] bg-white p-4">
            <p className="text-xs uppercase tracking-[0.18em] text-[#8a9383]">Payment</p>
            <p className="mt-3 font-semibold text-[#2d352b]">{titleize(order.payment_status)}</p>
          </div>
          <div className="border border-[#dfe5d8] bg-white p-4">
            <p className="text-xs uppercase tracking-[0.18em] text-[#8a9383]">Method</p>
            <p className="mt-3 font-semibold text-[#2d352b]">{titleize(order.payment_method)}</p>
          </div>
          <div className="border border-[#dfe5d8] bg-white p-4">
            <p className="text-xs uppercase tracking-[0.18em] text-[#8a9383]">Total</p>
            <p className="mt-3 font-semibold text-[#2d352b]">{formatMoney(order.total_price)}</p>
          </div>
        </div>

        <div className="grid gap-6 lg:grid-cols-[1fr_340px]">
          <section className="border border-[#dfe5d8] bg-white p-5 shadow-sm">
            <div className="mb-4 flex items-end justify-between gap-4 border-b border-[#dfe5d8] pb-4">
              <div>
                <p className="text-xs uppercase tracking-[0.22em] text-[#8a9383]">Items</p>
                <h2 className="mt-1 text-2xl font-light tracking-[-0.03em] text-[#2d352b]">Order contents</h2>
              </div>
              <span className="text-sm text-[#687263]">{order.items.length} item{order.items.length === 1 ? "" : "s"}</span>
            </div>
            <div className="grid gap-3">
              {order.items.map((item) => (
                <div key={item.id} className="grid gap-3 border border-[#dfe5d8] bg-[#fbfbf7] p-4 sm:grid-cols-[1fr_auto] sm:items-center">
                  <div>
                    <p className="font-semibold text-[#2d352b]">{item.product_name}</p>
                    <p className="mt-1 text-sm text-[#687263]">
                      {item.quantity} x {formatMoney(item.price_at_purchase)}
                    </p>
                  </div>
                  <p className="font-semibold text-[#6f7f68]">{formatMoney(item.subtotal)}</p>
                </div>
              ))}
            </div>
          </section>

          <aside className="grid content-start gap-4">
            <section className="border border-[#dfe5d8] bg-[#f5f7f2] p-5 shadow-sm">
              <p className="text-xs uppercase tracking-[0.22em] text-[#8a9383]">Delivery</p>
              <h2 className="mt-2 text-xl font-semibold text-[#2d352b]">{order.address.full_name}</h2>
              <div className="mt-3 space-y-1 text-sm leading-6 text-[#687263]">
                <p>{order.address.address_line1}</p>
                {order.address.address_line2 ? <p>{order.address.address_line2}</p> : null}
                <p>{order.address.city}, {order.address.country}</p>
                {order.address.phone ? <p>{order.address.phone}</p> : null}
              </div>
            </section>

            <section className="border border-[#dfe5d8] bg-white p-5 shadow-sm">
              <p className="text-xs uppercase tracking-[0.22em] text-[#8a9383]">Summary</p>
              <div className="mt-4 space-y-3 text-sm text-[#596754]">
                <div className="flex justify-between">
                  <span>Before discount</span>
                  <span>{formatMoney(subtotal)}</span>
                </div>
                {discountAmount > 0 ? (
                  <div className="flex justify-between">
                    <span>Discount {order.discount_code ? `(${order.discount_code})` : ""}</span>
                    <span>- {formatMoney(discountAmount)}</span>
                  </div>
                ) : null}
                <div className="flex justify-between">
                  <span>Delivery fee</span>
                  <span>{formatMoney(order.delivery_fee)}</span>
                </div>
                <div className="flex justify-between border-t border-[#dfe5d8] pt-3 text-lg font-semibold text-[#2d352b]">
                  <span>After discount and delivery</span>
                  <span>{formatMoney(order.total_price)}</span>
                </div>
              </div>
            </section>
          </aside>
        </div>
      </div>
    </div>
  );
}
