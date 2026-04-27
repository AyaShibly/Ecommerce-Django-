"use client";

import { useEffect, useState } from "react";
import { QuizResultCard } from "@/components/quiz";
import { Button, Spinner } from "@/components/ui";
import { quizService } from "@/services/quiz.service";
import { routes } from "@/lib/routes";
import type { QuizResult } from "@/types";

export default function QuizResultsPage() {
  const [results, setResults] = useState<QuizResult[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    quizService.results().then((data) => setResults(data.results)).finally(() => setLoading(false));
  }, []);

  if (loading) return <div className="flex justify-center py-20"><Spinner /></div>;

  return (
    <div className="bg-[#fbfbf7]">
      <div className="section-shell grid max-w-5xl gap-8 py-10 sm:py-14">
      <div className="border-b border-[#dfe5d8] pb-6">
        <p className="text-xs font-medium uppercase tracking-[0.32em] text-[#8b8173]">Quiz results</p>
        <h1 className="mt-3 text-5xl font-light leading-[0.98] tracking-[-0.04em] text-[#6b6257] sm:text-6xl">
          Your skin plans
        </h1>
      </div>

      {results.length ? (
        results.map((result) => <QuizResultCard key={result.id} result={result} />)
      ) : (
        <section className="grid min-h-[56vh] items-center gap-8 border border-[#dfe5d8] bg-[#f5f7f2] p-7 sm:p-10 lg:grid-cols-[1fr_0.85fr]">
          <div>
            <p className="text-xs font-medium uppercase tracking-[0.28em] text-[#8a9383]">No saved plan yet</p>
            <h2 className="mt-3 text-4xl font-light leading-[1.02] tracking-[-0.04em] text-[#6b6257] sm:text-5xl">
              Start with a guided skin consultation
            </h2>
            <p className="mt-5 max-w-xl text-base leading-8 text-[#71695f]">
              Take the quiz once and your personalized routine, product matches, and skincare steps will appear here for later.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Button href={routes.quiz} className="h-12 rounded-none px-8 uppercase tracking-[0.18em] hover:bg-[#2d352b]">
                Take the quiz
              </Button>
              <Button
                href={routes.shop}
                variant="secondary"
                className="h-12 rounded-none border-[#6f7f68] bg-transparent px-8 uppercase tracking-[0.18em] shadow-none hover:border-[#6f7f68] hover:bg-[#6f7f68] hover:text-white"
              >
                Browse products
              </Button>
            </div>
          </div>

          <div className="border-l-0 border-[#dfe5d8] pt-6 lg:border-l lg:pl-8 lg:pt-0">
            <p className="text-xs uppercase tracking-[0.22em] text-[#8a9383]">What you will get</p>
            <div className="mt-5 grid gap-3">
              {["Skin type summary", "Main concern focus", "Routine steps", "Product matches"].map((item, index) => (
                <div key={item} className="flex items-center gap-4 border border-[#dfe5d8] bg-[#fbfbf7] p-4">
                  <span className="flex h-9 w-9 items-center justify-center bg-[#eef2e8] text-sm font-semibold text-[#596754]">
                    {index + 1}
                  </span>
                  <span className="font-medium text-[#2d352b]">{item}</span>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}
      </div>
    </div>
  );
}
