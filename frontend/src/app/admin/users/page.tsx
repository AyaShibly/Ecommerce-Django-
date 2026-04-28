"use client";

import { useEffect, useState } from "react";
import { AdminPageShell } from "@/components/admin/AdminPageShell";
import { Spinner } from "@/components/ui";
import { adminService } from "@/services/admin.service";
import type { AdminUser } from "@/types";
import { formatMoney } from "@/lib/utils";

type AccessLevel = "customer" | "staff" | "admin";

function getAccessLevel(user: AdminUser): AccessLevel {
  if (user.is_superuser) return "admin";
  if (user.is_staff) return "staff";
  return "customer";
}

export default function AdminUsersPage() {
  const [users, setUsers] = useState<AdminUser[] | null>(null);
  const [message, setMessage] = useState("");
  const [savingUserId, setSavingUserId] = useState<number | null>(null);

  useEffect(() => {
    adminService.users().then((response) => setUsers(response.results));
  }, []);

  async function updateAccess(user: AdminUser, nextLevel: AccessLevel) {
    setSavingUserId(user.id);
    setMessage("");
    try {
      const payload =
        nextLevel === "admin"
          ? { is_staff: true, is_superuser: true }
          : nextLevel === "staff"
            ? { is_staff: true, is_superuser: false }
            : { is_staff: false, is_superuser: false };

      const updated = await adminService.updateUserAccess(user.id, payload);
      setUsers((current) =>
        current ? current.map((item) => (item.id === updated.id ? updated : item)) : current,
      );
      setMessage(`Updated ${updated.username} to ${nextLevel}.`);
    } catch (err) {
      setMessage(err instanceof Error ? err.message : "Could not update access.");
    } finally {
      setSavingUserId(null);
    }
  }

  if (!users) {
    return <div className="flex justify-center py-20"><Spinner /></div>;
  }

  return (
    <AdminPageShell
      eyebrow="Users"
      title="Customer accounts"
      description="Review signups and control who stays a customer, who becomes staff, and who gets full admin access."
    >
      {message ? (
        <div className="mb-6 border border-[#dfe5d8] bg-[#f5f7f2] px-4 py-3 text-sm text-[#596754]">
          {message}
        </div>
      ) : null}

      <div className="overflow-hidden border border-[#dfe5d8] bg-white shadow-sm">
        <div className="grid grid-cols-[1.2fr_0.9fr_90px_120px_1.2fr] gap-4 border-b border-[#eef2e8] bg-[#f5f7f2] px-5 py-4 text-xs uppercase tracking-[0.18em] text-[#8a9383]">
          <span>User</span>
          <span>Joined</span>
          <span>Orders</span>
          <span>Spent</span>
          <span>Access</span>
        </div>
        <div className="divide-y divide-[#eef2e8]">
          {users.map((user) => {
            const accessLevel = getAccessLevel(user);
            const isSaving = savingUserId === user.id;

            return (
              <div key={user.id} className="grid grid-cols-[1.2fr_0.9fr_90px_120px_1.2fr] gap-4 px-5 py-4 text-sm text-[#5c6457]">
                <div>
                  <p className="font-semibold text-[#2d352b]">
                    {user.first_name || user.last_name ? `${user.first_name} ${user.last_name}`.trim() : user.username}
                  </p>
                  <p className="mt-1 text-xs uppercase tracking-[0.12em] text-[#8a9383]">{user.email || user.username}</p>
                  <div className="mt-2 flex flex-wrap gap-2">
                    {user.is_staff ? (
                      <span className="inline-flex border border-[#dfe5d8] px-2 py-1 text-[10px] uppercase tracking-[0.16em] text-[#596754]">
                        Staff
                      </span>
                    ) : null}
                    {user.is_superuser ? (
                      <span className="inline-flex border border-[#c7d1c0] bg-[#eef2e8] px-2 py-1 text-[10px] uppercase tracking-[0.16em] text-[#44503f]">
                        Admin
                      </span>
                    ) : null}
                    {!user.is_active ? (
                      <span className="inline-flex border border-[#e6ddd5] bg-[#fbf6f1] px-2 py-1 text-[10px] uppercase tracking-[0.16em] text-[#8a6a56]">
                        Inactive
                      </span>
                    ) : null}
                  </div>
                </div>
                <div className="self-center">{new Date(user.date_joined).toLocaleDateString()}</div>
                <div className="self-center">{user.orders_count}</div>
                <div className="self-center">{formatMoney(user.total_spent)}</div>
                <div className="self-center">
                  <div className="flex flex-wrap gap-2">
                    {([
                      { value: "customer", label: "Customer" },
                      { value: "staff", label: "Staff" },
                      { value: "admin", label: "Admin" },
                    ] as const).map((option) => (
                      <button
                        key={option.value}
                        type="button"
                        disabled={isSaving}
                        onClick={() => {
                          if (accessLevel !== option.value) updateAccess(user, option.value);
                        }}
                        className={`app-btn border px-3 py-2 text-xs uppercase tracking-[0.14em] ${
                          accessLevel === option.value
                            ? "border-[#46583f] bg-[#46583f] text-white shadow-sm"
                            : "border-[#dfe5d8] bg-white text-[#596754] hover:border-[#6f7f68] hover:bg-[#eef2e8] hover:text-[#2d352b] active:border-[#46583f] active:bg-[#46583f] active:text-white disabled:cursor-not-allowed disabled:opacity-50"
                        }`}
                      >
                        {isSaving && accessLevel !== option.value ? "Saving..." : option.label}
                      </button>
                    ))}
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </AdminPageShell>
  );
}
