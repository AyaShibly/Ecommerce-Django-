import type { ReactNode } from "react";

type AdminPageShellProps = {
  eyebrow: string;
  title: string;
  description: string;
  action?: ReactNode;
  children: ReactNode;
};

export function AdminPageShell({ eyebrow, title, description, action, children }: AdminPageShellProps) {
  return (
    <section className="grid gap-6">
      <div className="grid gap-5 border-b border-[#dfe5d8] pb-6 lg:grid-cols-[1fr_auto] lg:items-end">
        <div>
          <p className="text-xs uppercase tracking-[0.28em] text-[#8a9383]">{eyebrow}</p>
          <h1 className="mt-3 text-4xl font-light tracking-[-0.04em] text-[#2d352b] sm:text-5xl">{title}</h1>
          <p className="mt-4 max-w-3xl text-sm leading-7 text-[#687263] sm:text-base">{description}</p>
        </div>
        {action ? <div>{action}</div> : null}
      </div>
      {children}
    </section>
  );
}
