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
    "app-btn group inline-flex h-11 items-center justify-center rounded-full border px-5 text-sm font-semibold focus:outline-none focus-visible:soft-focus disabled:cursor-not-allowed disabled:opacity-60",
    variant === "primary" && "app-btn-primary",
    variant === "secondary" && "app-btn-secondary",
    variant === "ghost" && "app-btn-ghost border-transparent",
    variant === "danger" && "app-btn-danger",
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
