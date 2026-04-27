import { ProductGrid } from "@/components/products";
import { RoutineSteps } from "./RoutineSteps";
import type { QuizResult } from "@/types";

function formatAnswer(value: string) {
  return value.replaceAll("_", " ").replace(/\b\w/g, (letter) => letter.toUpperCase());
}

export function QuizResultCard({ result }: { result: QuizResult }) {
  const summary = [
    { label: "Skin type", value: formatAnswer(result.skin_type) },
    { label: "Main concern", value: formatAnswer(result.main_concern) },
    { label: "Sensitivity", value: formatAnswer(result.sensitivity) },
    { label: "Routine", value: formatAnswer(result.routine_preference) },
  ];

  return (
    <article className="overflow-hidden border border-[#dfe5d8] bg-[#f5f7f2] p-0 shadow-sm">
      <div className="border-b border-[#dfe5d8] bg-[#eef2e8] p-5 sm:p-7">
        <p className="text-sm font-semibold uppercase tracking-[0.2em] text-[#8a9383]">Your skin plan</p>
        <div className="mt-3 grid gap-5 lg:grid-cols-[1fr_320px] lg:items-end">
          <div>
            <h2 className="text-3xl font-semibold tracking-[-0.03em] text-[#2d352b] sm:text-4xl">
              A routine made for your answers
            </h2>
            <p className="mt-3 max-w-2xl leading-7 text-[#596754]">{result.explanation}</p>
          </div>
          <div className="grid grid-cols-2 gap-2">
            {summary.map((item) => (
              <div key={item.label} className="border border-[#dfe5d8] bg-[#fbfbf7] px-4 py-3 shadow-sm">
                <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-[#8a9383]">{item.label}</p>
                <p className="mt-1 text-sm font-semibold text-[#2d352b]">{item.value}</p>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="grid gap-8 bg-[#fbfbf7] p-5 sm:p-7">
        <section>
          <div className="mb-4 flex items-end justify-between gap-4">
            <div>
              <p className="text-sm font-semibold uppercase tracking-[0.18em] text-[#8a9383]">Routine</p>
              <h3 className="mt-1 text-2xl font-semibold text-[#2d352b]">Recommended steps</h3>
            </div>
            <span className="border border-[#dfe5d8] bg-[#eef2e8] px-3 py-1 text-sm font-semibold text-[#596754]">
              {result.routine_steps.length} steps
            </span>
          </div>
          <RoutineSteps steps={result.routine_steps} />
        </section>

        <section>
          <div className="mb-4">
            <p className="text-sm font-semibold uppercase tracking-[0.18em] text-[#8a9383]">Store match</p>
            <h3 className="mt-1 text-2xl font-semibold text-[#2d352b]">Recommended products</h3>
          </div>
        <ProductGrid products={result.recommended_products} />
        </section>
      </div>
    </article>
  );
}
