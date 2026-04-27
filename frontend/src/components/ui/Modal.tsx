import type { ReactNode } from "react";

export function Modal({ children }: { children: ReactNode }) {
  return <div className="rounded-lg border border-[#d7ddd1] bg-white p-6 shadow-sm">{children}</div>;
}
