"use client";

import { useEffect, useState } from "react";
import { AdminPageShell } from "@/components/admin/AdminPageShell";
import { Select, Spinner } from "@/components/ui";
import { adminService } from "@/services/admin.service";
import type { AdminOrder } from "@/types";
import { formatMoney, titleize } from "@/lib/utils";

const statusOptions = [
  { label: "Pending", value: "pending" },
  { label: "Paid", value: "paid" },
  { label: "Shipped", value: "shipped" },
  { label: "Delivered", value: "delivered" },
  { label: "Cancelled", value: "cancelled" },
];

const paymentStatusOptions = [
  { label: "Pending", value: "pending" },
  { label: "Paid", value: "paid" },
  { label: "Failed", value: "failed" },
  { label: "Refunded", value: "refunded" },
];

export default function AdminOrdersPage() {
  const [orders, setOrders] = useState<AdminOrder[] | null>(null);
  const [savingId, setSavingId] = useState<number | null>(null);

  useEffect(() => {
    adminService.orders().then((response) => setOrders(response.results));
  }, []);

  async function updateOrder(id: number, payload: { status: string; payment_status: string }) {
    setSavingId(id);
    try {
      const updated = await adminService.updateOrder(id, payload);
      setOrders((current) => current?.map((order) => (order.id === id ? updated : order)) ?? null);
    } finally {
      setSavingId(null);
    }
  }

  if (!orders) {
    return <div className="flex justify-center py-20"><Spinner /></div>;
  }

  return (
    <AdminPageShell
      eyebrow="Orders"
      title="Order control"
      description="Update fulfillment and payment states while keeping the full customer, delivery, and discount details visible to staff."
    >
      <div className="grid gap-4">
        {orders.map((order) => {
          const subtotal = Number(order.subtotal_before_discount);
          const discountAmount = Number(order.discount_amount);

          return (
            <article key={order.id} className="border border-[#dfe5d8] bg-white p-5 shadow-sm">
              <div className="grid gap-5 xl:grid-cols-[1.1fr_0.9fr]">
                <div>
                  <div className="flex flex-wrap items-center gap-3">
                    <h2 className="text-2xl font-light tracking-[-0.03em] text-[#2d352b]">Order #{order.id}</h2>
                    <span className="border border-[#dfe5d8] px-2 py-1 text-xs uppercase tracking-[0.16em] text-[#596754]">
                      {titleize(order.payment_method)}
                    </span>
                  </div>
                  <p className="mt-2 text-sm text-[#687263]">
                    {order.user.email || order.user.username} • {order.address.full_name} • {order.address.city}
                  </p>

                  <div className="mt-4 grid gap-3 md:grid-cols-3">
                    <div className="border border-[#eef2e8] bg-[#f9fbf7] p-4">
                      <p className="text-xs uppercase tracking-[0.16em] text-[#8a9383]">Total</p>
                      <p className="mt-2 text-xl font-semibold text-[#2d352b]">{formatMoney(order.total_price)}</p>
                    </div>
                    <div className="border border-[#eef2e8] bg-[#f9fbf7] p-4">
                      <p className="text-xs uppercase tracking-[0.16em] text-[#8a9383]">Placed</p>
                      <p className="mt-2 text-sm text-[#5c6457]">{new Date(order.created_at).toLocaleString()}</p>
                    </div>
                    <div className="border border-[#eef2e8] bg-[#f9fbf7] p-4">
                      <p className="text-xs uppercase tracking-[0.16em] text-[#8a9383]">Items</p>
                      <p className="mt-2 text-sm text-[#5c6457]">{order.items.length} line items</p>
                    </div>
                  </div>

                  <div className="mt-4 grid gap-2">
                    {order.items.map((item) => (
                      <div key={item.id} className="flex items-center justify-between border-t border-[#eef2e8] pt-3 text-sm text-[#5c6457]">
                        <span>{item.product_name} x {item.quantity}</span>
                        <span>{formatMoney(item.subtotal)}</span>
                      </div>
                    ))}
                  </div>

                  <div className="mt-5 grid gap-4 md:grid-cols-2">
                    <section className="border border-[#eef2e8] bg-[#f9fbf7] p-4">
                      <p className="text-xs uppercase tracking-[0.16em] text-[#8a9383]">Delivery details</p>
                      <div className="mt-3 space-y-2 text-sm leading-6 text-[#5c6457]">
                        <p className="font-semibold text-[#2d352b]">{order.address.full_name}</p>
                        <p>{order.address.phone}</p>
                        <p>{order.address.address_line1}</p>
                        {order.address.address_line2 ? <p>{order.address.address_line2}</p> : null}
                        <p>
                          {order.address.city}
                          {order.address.state ? `, ${order.address.state}` : ""}
                          {order.address.postal_code ? ` ${order.address.postal_code}` : ""}
                        </p>
                        <p>{order.address.country}</p>
                      </div>
                    </section>

                    <section className="border border-[#eef2e8] bg-[#f9fbf7] p-4">
                      <p className="text-xs uppercase tracking-[0.16em] text-[#8a9383]">Order summary</p>
                      <div className="mt-3 space-y-3 text-sm text-[#5c6457]">
                        <div className="flex items-center justify-between">
                          <span>Before discount</span>
                          <span>{formatMoney(subtotal)}</span>
                        </div>
                        {discountAmount > 0 ? (
                          <div className="flex items-center justify-between">
                            <span>Discount {order.discount_code ? `(${order.discount_code})` : ""}</span>
                            <span>- {formatMoney(discountAmount)}</span>
                          </div>
                        ) : null}
                        <div className="flex items-center justify-between">
                          <span>Delivery fee</span>
                          <span>{formatMoney(order.delivery_fee)}</span>
                        </div>
                        <div className="flex items-center justify-between border-t border-[#e4ebe0] pt-3 font-semibold text-[#2d352b]">
                          <span>After discount and delivery</span>
                          <span>{formatMoney(order.total_price)}</span>
                        </div>
                      </div>
                    </section>
                  </div>
                </div>

                <div className="grid gap-4 border-t border-[#eef2e8] pt-4 xl:border-l xl:border-t-0 xl:pl-5 xl:pt-0">
                  <Select
                    label="Order status"
                    value={order.status}
                    options={statusOptions}
                    className="rounded-none"
                    onChange={(event) => updateOrder(order.id, { status: event.target.value, payment_status: order.payment_status })}
                    disabled={savingId === order.id}
                  />
                  <Select
                    label="Payment status"
                    value={order.payment_status}
                    options={paymentStatusOptions}
                    className="rounded-none"
                    onChange={(event) => updateOrder(order.id, { status: order.status, payment_status: event.target.value })}
                    disabled={savingId === order.id}
                  />
                  <div className="border border-[#eef2e8] bg-[#f9fbf7] p-4 text-sm text-[#687263]">
                    <p className="text-xs uppercase tracking-[0.16em] text-[#8a9383]">Customer</p>
                    <p className="mt-2 font-semibold text-[#2d352b]">
                      {order.user.first_name || order.user.last_name
                        ? `${order.user.first_name} ${order.user.last_name}`.trim()
                        : order.user.username}
                    </p>
                    <p className="mt-1">{order.user.email || "No email provided"}</p>
                  </div>
                  <div className="border border-[#eef2e8] bg-[#f9fbf7] p-4 text-sm text-[#687263]">
                    {savingId === order.id ? "Saving changes..." : "Status updates are saved immediately for staff."}
                  </div>
                </div>
              </div>
            </article>
          );
        })}
      </div>
    </AdminPageShell>
  );
}
