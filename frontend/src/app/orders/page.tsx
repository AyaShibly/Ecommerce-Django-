"use client";

import { useEffect, useState } from "react";
import { OrderList } from "@/components/profile";
import { Button, EmptyState, Spinner } from "@/components/ui";
import { routes } from "@/lib/routes";
import { ordersService } from "@/services/orders.service";
import type { Order } from "@/types";

export default function OrdersPage() {
  const [orders, setOrders] = useState<Order[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    ordersService
      .list()
      .then((response) => setOrders(response.results))
      .finally(() => setLoading(false));
  }, []);

  if (loading) return <div className="flex justify-center py-20"><Spinner /></div>;

  return (
    <div className="bg-[#fbfbf7]">
      <div className="section-shell max-w-6xl py-10 sm:py-14">
        <div className="mb-8 grid gap-4 border-b border-[#dfe5d8] pb-8 lg:grid-cols-[1fr_auto] lg:items-end">
          <div>
            <p className="text-xs font-medium uppercase tracking-[0.32em] text-[#8b8173]">Order history</p>
            <h1 className="mt-3 text-5xl font-light leading-[0.98] tracking-[-0.04em] text-[#6b6257] sm:text-6xl">
              Track your orders
            </h1>
            <p className="mt-4 max-w-2xl text-base leading-8 text-[#71695f]">
              Review your skincare purchases, payment status, and delivery details in one place.
            </p>
          </div>
          <Button
            href={routes.shop}
            variant="secondary"
            className="h-11 rounded-none border-[#6f7f68] bg-transparent px-5 text-xs uppercase tracking-[0.16em] shadow-none hover:border-[#6f7f68] hover:bg-[#6f7f68] hover:text-white"
          >
            Shop again
          </Button>
        </div>
        {orders.length ? (
          <OrderList orders={orders} />
        ) : (
          <section className="grid min-h-[56vh] items-center gap-8 border border-[#dfe5d8] bg-[#f5f7f2] p-7 sm:p-10 lg:grid-cols-[1fr_0.85fr]">
            <div>
              <p className="text-xs font-medium uppercase tracking-[0.28em] text-[#8a9383]">No orders yet</p>
              <h2 className="mt-3 text-4xl font-light leading-[1.02] tracking-[-0.04em] text-[#6b6257] sm:text-5xl">
                Your order timeline will appear here
              </h2>
              <p className="mt-5 max-w-xl text-base leading-8 text-[#71695f]">
                Once you place an order, you will be able to track its status, payment, delivery details, and purchased products from this page.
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
              <p className="text-xs uppercase tracking-[0.22em] text-[#8a9383]">After checkout you can see</p>
              <div className="mt-5 grid gap-3">
                {["Order status", "Payment status", "Delivery address", "Product details"].map((item, index) => (
                  <div key={item} className="flex items-center gap-4 border border-[#dfe5d8] bg-[#fbfbf7] p-4">
                    <span className="flex h-9 w-9 items-center justify-center bg-[#eef2e8] text-sm font-semibold text-[#596754]">
                      {index + 1}
                    </span>
                    <span className="font-medium text-[#2d352b]">{item}</span>
                  </div>
                ))}
              </div>
            </div>
          </section>
        )}
      </div>
    </div>
  );
}
