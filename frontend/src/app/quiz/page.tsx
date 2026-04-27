"use client";

import Image from "next/image";
import { useEffect, useState } from "react";
import { QuizForm, QuizResultCard } from "@/components/quiz";
import { Spinner } from "@/components/ui";
import { quizService } from "@/services/quiz.service";
import type { QuizContent, QuizResult } from "@/types";

export default function QuizPage() {
  const [result, setResult] = useState<QuizResult | null>(null);
  const [content, setContent] = useState<QuizContent | null>(null);

  useEffect(() => {
    quizService.content().then(setContent);
  }, []);

  function handleResult(nextResult: QuizResult) {
    setResult(nextResult);
    window.setTimeout(() => {
      document.getElementById("quiz-result")?.scrollIntoView({ behavior: "smooth", block: "start" });
    }, 80);
  }

  if (!content) {
    return <div className="flex justify-center py-20"><Spinner /></div>;
  }

  return (
    <div className="bg-[#fbfbf7]">
      <section className="section-shell grid max-w-6xl gap-8 py-10 sm:py-14">
        <div className="grid items-center gap-10 lg:grid-cols-[1fr_320px]">
          <div className="max-w-3xl">
            <p className="text-xs font-medium uppercase tracking-[0.32em] text-[#8b8173]">{content.hero_eyebrow}</p>
            <h1 className="mt-3 max-w-3xl text-5xl font-light leading-[0.98] tracking-[-0.04em] text-[#6b6257] sm:text-6xl lg:text-7xl">
              {content.hero_title}
            </h1>
            <p className="mt-6 max-w-2xl text-base leading-8 text-[#71695f] sm:text-lg">
              {content.hero_description}
            </p>
          </div>

          <div className="relative mx-auto w-full max-w-[280px] overflow-hidden lg:mx-0">
            <div className="relative aspect-[4/5] overflow-hidden">
              <Image
                src="/assets/quiz-skin-consultation.webp"
                alt="Woman with green leaves for skincare consultation"
                fill
                priority
                sizes="(min-width: 1024px) 280px, 70vw"
                className="object-cover opacity-80"
              />
            </div>
            <div className="absolute bottom-4 left-4 border border-white/50 bg-[#eef4e8]/75 px-3 py-1.5 text-xs font-medium uppercase tracking-[0.16em] text-[#53624f] backdrop-blur">
              {content.image_label}
            </div>
          </div>
        </div>
        <QuizForm onResult={handleResult} content={content} />
        {result ? (
          <div id="quiz-result" className="scroll-mt-28">
            <QuizResultCard result={result} />
          </div>
        ) : null}
      </section>
    </div>
  );
}
