type AdminStatCardProps = {
  label: string;
  value: string | number;
  hint?: string;
};

export function AdminStatCard({ label, value, hint }: AdminStatCardProps) {
  return (
    <article className="border border-[#dfe5d8] bg-white p-5 shadow-sm">
      <p className="text-xs uppercase tracking-[0.2em] text-[#8a9383]">{label}</p>
      <p className="mt-3 text-3xl font-light tracking-[-0.04em] text-[#2d352b]">{value}</p>
      {hint ? <p className="mt-2 text-sm text-[#687263]">{hint}</p> : null}
    </article>
  );
}
