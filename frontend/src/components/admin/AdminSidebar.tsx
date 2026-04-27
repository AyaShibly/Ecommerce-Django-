"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { cn } from "@/lib/utils";

const links = [
  { href: "/admin", label: "Overview" },
  { href: "/admin/users", label: "Users" },
  { href: "/admin/orders", label: "Orders" },
  { href: "/admin/products", label: "Products" },
  { href: "/admin/discounts", label: "Discounts" },
  { href: "/admin/messages", label: "Messages" },
  { href: "/admin/quiz", label: "Quiz" },
];

export function AdminSidebar() {
  const pathname = usePathname();

  return (
    <aside className="border border-[#dfe5d8] bg-[#f5f7f2] p-5 lg:sticky lg:top-24 lg:h-fit">
      <p className="text-xs uppercase tracking-[0.28em] text-[#8a9383]">Nea admin</p>
      <h2 className="mt-3 text-2xl font-light tracking-[-0.03em] text-[#2d352b]">Store workspace</h2>
      <nav className="mt-6 grid gap-2">
        {links.map((link) => {
          const active = pathname === link.href;
          return (
            <Link
              key={link.href}
              href={link.href}
              className={cn(
                "border px-4 py-3 text-sm uppercase tracking-[0.16em] transition",
                active
                  ? "border-[#6f7f68] bg-[#6f7f68] text-white"
                  : "border-[#dfe5d8] bg-white text-[#5c6457] hover:border-[#b8c2b1] hover:bg-[#eef2e8]",
              )}
            >
              {link.label}
            </Link>
          );
        })}
      </nav>
    </aside>
  );
}
