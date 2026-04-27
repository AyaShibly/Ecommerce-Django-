import { Button } from "./Button";

type EmptyStateProps = {
  title: string;
  message: string;
  actionHref?: string;
  actionLabel?: string;
};

export function EmptyState({ title, message, actionHref, actionLabel }: EmptyStateProps) {
  return (
    <div className="rounded-3xl border border-dashed border-[#cfd6ca] bg-white/70 p-10 text-center shadow-sm">
      <div className="mx-auto mb-4 h-12 w-12 rounded-full bg-[#eef2e8]" />
      <h3 className="text-xl font-semibold text-[#2d352b]">{title}</h3>
      <p className="mx-auto mt-2 max-w-md text-sm leading-6 text-[#687263]">{message}</p>
      {actionHref && actionLabel ? (
        <Button href={actionHref} className="mt-5">
          {actionLabel}
        </Button>
      ) : null}
    </div>
  );
}
