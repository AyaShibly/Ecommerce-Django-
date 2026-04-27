import Link from "next/link";
import { routes } from "@/lib/routes";

type MobileMenuProps = {
  open: boolean;
  authed: boolean;
  isStaff?: boolean;
  onClose: () => void;
  onLogout: () => void;
};

const navItems = [
  { href: routes.home, label: "Home" },
  { href: routes.shop, label: "Shop" },
  { href: routes.quiz, label: "Quiz" },
  { href: routes.contact, label: "Contact" },
];

export function MobileMenu({ open, authed, isStaff = false, onClose, onLogout }: MobileMenuProps) {
  if (!open) {
    return null;
  }

  return (
    <div className="border-t border-white/25 bg-[#f5f7f2]/95 px-4 py-4 shadow-[var(--shadow-card)] backdrop-blur-xl md:hidden">
      <nav className="mx-auto grid max-w-7xl gap-2 text-sm font-medium uppercase tracking-[0.18em] text-[#6b6257]">
        {navItems.map((item) => (
          <Link
            key={item.href}
            href={item.href}
            prefetch
            onClick={onClose}
            className="rounded-2xl px-4 py-3 transition hover:bg-[#eef2e8] hover:text-[#53624f]"
          >
            {item.label}
          </Link>
        ))}
        {authed ? (
          <>
            <Link
              href={routes.profile}
              prefetch
              onClick={onClose}
              className="rounded-2xl px-4 py-3 transition hover:bg-[#eef2e8] hover:text-[#53624f]"
            >
              Profile
            </Link>
            <Link
              href={routes.orders}
              prefetch
              onClick={onClose}
              className="rounded-2xl px-4 py-3 transition hover:bg-[#eef2e8] hover:text-[#53624f]"
            >
              Orders
            </Link>
            {isStaff ? (
              <Link
                href={routes.admin}
                onClick={onClose}
                className="rounded-2xl px-4 py-3 transition hover:bg-[#eef2e8] hover:text-[#53624f]"
              >
                Admin
              </Link>
            ) : null}
            <button
              type="button"
              onClick={() => {
                onLogout();
                onClose();
              }}
              className="rounded-2xl px-4 py-3 text-left text-sm font-medium uppercase tracking-[0.18em] transition hover:bg-[#eef2e8] hover:text-[#53624f]"
            >
              Logout
            </button>
          </>
        ) : (
          <>
            <Link
              href={routes.login}
              prefetch
              onClick={onClose}
              className="rounded-2xl px-4 py-3 transition hover:bg-[#eef2e8] hover:text-[#53624f]"
            >
              Login
            </Link>
            <Link
              href={routes.register}
              prefetch
              onClick={onClose}
              className="rounded-2xl px-4 py-3 transition hover:bg-[#eef2e8] hover:text-[#53624f]"
            >
              Register
            </Link>
          </>
        )}
      </nav>
    </div>
  );
}
