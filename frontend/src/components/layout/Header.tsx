"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { brand } from "@/lib/constants";
import { clearTokens } from "@/lib/auth";
import { routes } from "@/lib/routes";
import { Button } from "@/components/ui";
import { MobileMenu } from "./MobileMenu";
import { useAuth } from "@/hooks";

const navItems = [
  { href: routes.home, label: "Home" },
  { href: routes.shop, label: "Shop" },
  { href: routes.quiz, label: "Quiz" },
  { href: routes.contact, label: "Contact" },
];

export function Header() {
  const { user, isAuthenticated } = useAuth();
  const [menuOpen, setMenuOpen] = useState(false);

  function logout() {
    clearTokens();
  }

  return (
    <header className="sticky top-0 z-40 border-b border-white/25 bg-transparent backdrop-blur-md">
      <div className="mx-auto grid h-20 max-w-7xl grid-cols-[1fr_auto_1fr] items-center px-4 sm:px-6 lg:px-8">
        <Link href={routes.home} prefetch className="group flex w-fit items-center gap-3">
          <Image
            src={brand.logoSquare}
            alt="Nea"
            width={38}
            height={38}
            className="rounded-full object-cover opacity-90 transition duration-300 group-hover:opacity-100"
          />
          <span className="text-xl font-medium tracking-[0.18em] text-[#6f7f68] transition group-hover:text-[#53624f]">
            Nea
          </span>
        </Link>
        <nav className="hidden items-center justify-center gap-8 text-[13px] font-medium uppercase tracking-[0.2em] text-[#6b6257] md:flex">
          {navItems.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              prefetch
              className="relative py-2 transition hover:text-[#53624f] after:absolute after:bottom-0 after:left-0 after:h-px after:w-0 after:bg-[#6f7f68] after:transition-all after:duration-300 hover:after:w-full"
            >
              {item.label}
            </Link>
          ))}
        </nav>
        <nav className="hidden items-center justify-end gap-5 text-[13px] font-medium uppercase tracking-[0.18em] text-[#6b6257] md:flex">
          {isAuthenticated ? (
            <>
              <Link href={routes.cart} prefetch className="transition hover:text-[#53624f]">
                Cart
              </Link>
              <Link href={routes.profile} prefetch className="transition hover:text-[#53624f]">
                Profile
              </Link>
              {user?.is_staff ? (
                <Link href={routes.admin} prefetch className="transition hover:text-[#53624f]">
                  Admin
                </Link>
              ) : null}
              <button
                className="text-[13px] font-medium uppercase tracking-[0.18em] text-[#6b6257] transition hover:text-[#53624f]"
                onClick={logout}
              >
                Logout
              </button>
            </>
          ) : (
            <Button
              href={routes.login}
              variant="secondary"
              className="h-10 rounded-none border-[#6f7f68] bg-transparent px-6 text-[12px] uppercase tracking-[0.2em] shadow-none hover:border-[#6f7f68] hover:bg-[#6f7f68] hover:text-white"
            >
              Login
            </Button>
          )}
        </nav>
        <div className="col-start-3 flex items-center justify-end gap-2 md:hidden">
          <Link
            href={routes.cart}
            prefetch
            aria-label="Cart"
            className="flex h-10 w-10 items-center justify-center text-[#6f7f68] transition hover:text-[#53624f]"
          >
            <svg aria-hidden="true" viewBox="0 0 24 24" className="h-6 w-6" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
              <path d="M7 9h10l-.7 10H7.7L7 9Z" />
              <path d="M9.5 9V7.5a2.5 2.5 0 0 1 5 0V9" />
            </svg>
          </Link>
          <button
            type="button"
            aria-label={menuOpen ? "Close menu" : "Open menu"}
            aria-expanded={menuOpen}
            aria-controls="mobile-menu"
            onClick={() => setMenuOpen((current) => !current)}
            className="flex h-10 w-10 items-center justify-center text-[#6f7f68] transition hover:text-[#53624f]"
          >
            {menuOpen ? (
              <svg aria-hidden="true" viewBox="0 0 24 24" className="h-6 w-6" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round">
                <path d="M6 6l12 12" />
                <path d="M18 6L6 18" />
              </svg>
            ) : (
              <svg aria-hidden="true" viewBox="0 0 24 24" className="h-7 w-7" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round">
                <path d="M4 7h16" />
                <path d="M4 12h16" />
                <path d="M4 17h16" />
              </svg>
            )}
          </button>
        </div>
      </div>
      <div id="mobile-menu">
        <MobileMenu open={menuOpen} authed={isAuthenticated} isStaff={user?.is_staff} onClose={() => setMenuOpen(false)} onLogout={logout} />
      </div>
    </header>
  );
}
