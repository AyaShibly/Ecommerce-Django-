"use client";

import { useEffect, useMemo, useState } from "react";
import { AdminPageShell } from "@/components/admin/AdminPageShell";
import { AdminStatCard } from "@/components/admin/AdminStatCard";
import { Spinner } from "@/components/ui";
import { adminService } from "@/services/admin.service";
import type { AdminDashboard } from "@/types";
import { formatMoney, titleize } from "@/lib/utils";

export default function AdminDashboardPage() {
  const [data, setData] = useState<AdminDashboard | null>(null);

  useEffect(() => {
    adminService.dashboard().then(setData);
  }, []);

  const orderMax = useMemo(
    () => Math.max(...(data?.order_status_breakdown.map((item) => item.total) ?? [1])),
    [data],
  );

  if (!data) {
    return <div className="flex justify-center py-20"><Spinner /></div>;
  }

  const metrics = data.metrics;

  return (
    <AdminPageShell
      eyebrow="Overview"
      title="Business dashboard"
      description="Keep an eye on store health, pending work, and recent customer activity from one branded admin space."
    >
      <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-5">
        <AdminStatCard label="Products total" value={formatMoney(metrics.merchandise_total)} hint="Before delivery fees" />
        <AdminStatCard label="Delivery total" value={formatMoney(metrics.delivery_total)} hint="Shipping collected overall" />
        <AdminStatCard label="Final revenue" value={formatMoney(metrics.revenue_total)} hint="After delivery, excludes cancelled" />
        <AdminStatCard label="Orders" value={metrics.orders_total} hint={`${metrics.pending_orders} still pending`} />
        <AdminStatCard label="Products" value={metrics.products_total} hint={`${metrics.low_stock_products} low-stock items`} />
        <AdminStatCard label="Inbox" value={metrics.contact_unresolved} hint={`${metrics.quiz_results_total} quiz results saved`} />
      </div>

      <div className="grid gap-6 xl:grid-cols-[1.1fr_0.9fr]">
        <section className="border border-[#dfe5d8] bg-white p-5 shadow-sm">
          <div className="flex items-end justify-between gap-4 border-b border-[#eef2e8] pb-4">
            <div>
              <p className="text-xs uppercase tracking-[0.24em] text-[#8a9383]">Order flow</p>
              <h2 className="mt-2 text-2xl font-light tracking-[-0.03em] text-[#2d352b]">Status breakdown</h2>
            </div>
            <p className="text-sm text-[#687263]">{metrics.users_total} total users</p>
          </div>
          <div className="mt-5 grid gap-4">
            {data.order_status_breakdown.map((item) => (
              <div key={item.status} className="grid gap-2">
                <div className="flex items-center justify-between text-sm text-[#5c6457]">
                  <span>{titleize(item.status)}</span>
                  <span>{item.total}</span>
                </div>
                <div className="h-2 bg-[#edf2ea]">
                  <div className="h-full bg-[#6f7f68]" style={{ width: `${Math.max((item.total / orderMax) * 100, 10)}%` }} />
                </div>
              </div>
            ))}
          </div>
        </section>

        <section className="border border-[#dfe5d8] bg-[#f5f7f2] p-5 shadow-sm">
          <p className="text-xs uppercase tracking-[0.24em] text-[#8a9383]">Recent orders</p>
          <h2 className="mt-2 text-2xl font-light tracking-[-0.03em] text-[#2d352b]">Fresh activity</h2>
          <div className="mt-5 grid gap-3">
            {data.recent_orders.map((order) => {
              const subtotal = Math.max(Number(order.total_price) - Number(order.delivery_fee), 0);

              return (
                <article key={order.id} className="border border-[#dfe5d8] bg-white p-4">
                  <div className="flex items-start justify-between gap-3">
                    <div>
                      <p className="text-sm font-semibold text-[#2d352b]">Order #{order.id}</p>
                      <p className="mt-1 text-sm text-[#687263]">{order.user.email || order.user.username}</p>
                    </div>
                    <span className="border border-[#dfe5d8] px-2 py-1 text-xs uppercase tracking-[0.14em] text-[#596754]">
                      {titleize(order.status)}
                    </span>
                  </div>
                  <div className="mt-4 space-y-2 text-sm text-[#687263]">
                    <div className="flex items-center justify-between">
                      <span>Location</span>
                      <span>{order.address.city}</span>
                    </div>
                    <div className="flex items-center justify-between">
                      <span>Before delivery</span>
                      <span>{formatMoney(subtotal)}</span>
                    </div>
                    <div className="flex items-center justify-between">
                      <span>Delivery fee</span>
                      <span>{formatMoney(order.delivery_fee)}</span>
                    </div>
                    <div className="flex items-center justify-between border-t border-[#eef2e8] pt-2 font-semibold text-[#2d352b]">
                      <span>After delivery</span>
                      <span>{formatMoney(order.total_price)}</span>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        </section>
      </div>
    </AdminPageShell>
  );
}
