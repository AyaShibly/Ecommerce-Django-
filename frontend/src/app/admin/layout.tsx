"use client";

import type { ReactNode } from "react";
import { AdminSidebar } from "@/components/admin/AdminSidebar";
import { Button, Spinner } from "@/components/ui";
import { useAuth } from "@/hooks";
import { routes } from "@/lib/routes";

export default function AdminLayout({ children }: { children: ReactNode }) {
  const { user, loading } = useAuth();

  if (loading) {
    return (
      <div className="flex justify-center py-24">
        <Spinner />
      </div>
    );
  }

  if (!user) {
    return (
      <div className="section-shell py-16">
        <div className="mx-auto max-w-3xl border border-[#dfe5d8] bg-[#f5f7f2] p-8 text-center">
          <p className="text-xs uppercase tracking-[0.26em] text-[#8a9383]">Admin access</p>
          <h1 className="mt-3 text-4xl font-light tracking-[-0.04em] text-[#2d352b]">Please log in first</h1>
          <p className="mt-4 text-sm leading-7 text-[#687263]">
            This area is reserved for staff accounts managing products, orders, users, contact requests, and quiz activity.
          </p>
          <Button href={`${routes.login}?next=/admin`} className="mt-6 rounded-none px-8 uppercase tracking-[0.18em]">
            Login
          </Button>
        </div>
      </div>
    );
  }

  if (!user.is_staff) {
    return (
      <div className="section-shell py-16">
        <div className="mx-auto max-w-3xl border border-[#dfe5d8] bg-white p-8 text-center">
          <p className="text-xs uppercase tracking-[0.26em] text-[#8a9383]">Restricted</p>
          <h1 className="mt-3 text-4xl font-light tracking-[-0.04em] text-[#2d352b]">This page is for staff only</h1>
          <p className="mt-4 text-sm leading-7 text-[#687263]">
            Your account is signed in, but it does not have admin permissions for the store workspace.
          </p>
          <Button href={routes.profile} variant="secondary" className="mt-6 rounded-none px-8 uppercase tracking-[0.18em]">
            Back to profile
          </Button>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-[#fbfbf7]">
      <div className="section-shell grid gap-6 py-8 lg:grid-cols-[260px_1fr] lg:py-10">
        <AdminSidebar />
        <div>{children}</div>
      </div>
    </div>
  );
}
