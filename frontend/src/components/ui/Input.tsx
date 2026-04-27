import type { InputHTMLAttributes } from "react";
import { cn } from "@/lib/utils";

type InputProps = InputHTMLAttributes<HTMLInputElement> & {
  label?: string;
};

export function Input({ label, className, ...props }: InputProps) {
  return (
    <label className="grid gap-2 text-sm font-semibold text-[#2d352b]">
      {label}
      <input
        className={cn(
          "h-12 rounded-xl border border-[#d7ddd1] bg-white/90 px-4 text-sm outline-none transition-all duration-200 placeholder:text-[#8a9383] focus:border-[#6f7f68] focus:ring-4 focus:ring-[#dfe7d9]",
          className,
        )}
        {...props}
      />
    </label>
  );
}
