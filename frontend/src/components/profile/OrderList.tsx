import { Button } from "@/components/ui";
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

export function OrderList({ orders }: { orders: Order[] }) {
  return (
    <div className="grid gap-4">
      {orders.map((order) => (
        <article key={order.id} className="border border-[#dfe5d8] bg-white p-5 shadow-sm transition duration-200 hover:-translate-y-0.5 hover:border-[#b9c4b2] hover:shadow-[var(--shadow-card)]">
          <div className="grid gap-5 lg:grid-cols-[1fr_auto] lg:items-start">
            <div>
              <div className="flex flex-wrap items-center gap-3">
                <h3 className="text-xl font-semibold text-[#2d352b]">Order #{order.id}</h3>
                <span className={`border px-3 py-1 text-xs font-semibold uppercase tracking-[0.14em] ${statusClasses(order.status)}`}>
                  {titleize(order.status)}
                </span>
              </div>
              <p className="mt-2 text-sm text-[#687263]">
                Placed {formatDate(order.created_at)} / {order.items.length} item{order.items.length === 1 ? "" : "s"}
              </p>
              <div className="mt-4 grid gap-3 text-sm text-[#596754] sm:grid-cols-3">
                <div className="border border-[#dfe5d8] bg-[#fbfbf7] p-3">
                  <p className="text-[11px] uppercase tracking-[0.16em] text-[#8a9383]">Total</p>
                  <p className="mt-1 font-semibold text-[#2d352b]">{formatMoney(order.total_price)}</p>
                </div>
                <div className="border border-[#dfe5d8] bg-[#fbfbf7] p-3">
                  <p className="text-[11px] uppercase tracking-[0.16em] text-[#8a9383]">Payment</p>
                  <p className="mt-1 font-semibold text-[#2d352b]">{titleize(order.payment_status)}</p>
                </div>
                <div className="border border-[#dfe5d8] bg-[#fbfbf7] p-3">
                  <p className="text-[11px] uppercase tracking-[0.16em] text-[#8a9383]">Ship to</p>
                  <p className="mt-1 truncate font-semibold text-[#2d352b]">{order.address.city}, {order.address.country}</p>
                </div>
              </div>
            </div>
            <Button
              href={routes.order(order.id)}
              variant="secondary"
              className="h-11 rounded-none border-[#6f7f68] bg-transparent px-5 text-xs uppercase tracking-[0.16em] shadow-none hover:border-[#6f7f68] hover:bg-[#6f7f68] hover:text-white"
            >
              View details
            </Button>
          </div>
        </article>
      ))}
    </div>
  );
}
