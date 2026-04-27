import Link from "next/link";
import type { ButtonHTMLAttributes, ReactNode } from "react";
import { cn } from "@/lib/utils";

type ButtonProps = ButtonHTMLAttributes<HTMLButtonElement> & {
  href?: string;
  variant?: "primary" | "secondary" | "ghost" | "danger";
  children: ReactNode;
};

export function Button({ href, variant = "primary", className, children, ...props }: ButtonProps) {
  const classes = cn(
    "group inline-flex h-11 items-center justify-center rounded-full px-5 text-sm font-semibold shadow-sm transition-all duration-200 ease-out focus:outline-none focus-visible:soft-focus disabled:cursor-not-allowed disabled:opacity-60",
    "hover:-translate-y-0.5 active:translate-y-0",
    variant === "primary" && "bg-[#6f7f68] text-white shadow-[#6f7f68]/20 hover:bg-[#53624f] hover:shadow-md",
    variant === "secondary" && "border border-[#cfd6ca] bg-white/90 text-[#2d352b] hover:border-[#b9c4b2] hover:bg-[#f8faf5] hover:shadow-md",
    variant === "ghost" && "text-[#596754] shadow-none hover:bg-[#eef2e8]",
    variant === "danger" && "bg-red-600 text-white hover:bg-red-700 hover:shadow-md",
    className,
  );

  if (href) {
    return (
      <Link href={href} className={classes}>
        {children}
      </Link>
    );
  }

  return (
    <button className={classes} {...props}>
      {children}
    </button>
  );
}
