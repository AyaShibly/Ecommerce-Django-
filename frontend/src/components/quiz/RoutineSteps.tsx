import type { RoutineStep } from "@/types";

export function RoutineSteps({ steps }: { steps: RoutineStep[] }) {
  return (
    <div className="grid gap-3 md:grid-cols-2">
      {steps.map((step, index) => (
        <div
          key={`${step.step}-${index}`}
          className="group border border-[#dfe5d8] bg-[#f5f7f2] p-5 shadow-sm transition duration-200 hover:-translate-y-0.5 hover:border-[#9fb492] hover:bg-[#eef2e8] hover:shadow-md"
        >
          <div className="flex items-start gap-4">
            <span className="flex h-10 w-10 shrink-0 items-center justify-center bg-[#eef2e8] text-sm font-semibold text-[#596754] transition duration-200 group-hover:bg-[#6f7f68] group-hover:text-white">
              {index + 1}
            </span>
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#8a9383]">{step.step}</p>
              <h3 className="mt-1 font-semibold text-[#2d352b]">{step.product_name}</h3>
              <p className="mt-2 text-sm leading-6 text-[#596754]">{step.instructions}</p>
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}
