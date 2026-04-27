import type { SelectHTMLAttributes } from "react";
import { cn } from "@/lib/utils";

type SelectProps = SelectHTMLAttributes<HTMLSelectElement> & {
  label?: string;
  options: Array<{ label: string; value: string }>;
};

export function Select({ label, options, className, ...props }: SelectProps) {
  return (
    <label className="grid gap-2 text-sm font-semibold text-[#2d352b]">
      {label}
      <select
        className={cn(
          "h-12 rounded-xl border border-[#d7ddd1] bg-white/90 px-4 text-sm outline-none transition-all duration-200 focus:border-[#6f7f68] focus:ring-4 focus:ring-[#dfe7d9]",
          className,
        )}
        {...props}
      >
        {options.map((option) => (
          <option key={option.value} value={option.value}>
            {option.label}
          </option>
        ))}
      </select>
    </label>
  );
}
