"use client";

import { useState } from "react";
import { Button } from "@/components/ui";
import { quizService } from "@/services/quiz.service";
import type { QuizContent, QuizPayload, QuizResult, QuizStepKey } from "@/types";

const initialAnswers: QuizPayload = {
  skin_type: "oily",
  main_concern: "acne",
  sensitivity: "medium",
  routine_preference: "simple",
};

const stepLabels: Record<QuizStepKey, string> = {
  skin_type: "Skin type",
  main_concern: "Concern",
  sensitivity: "Sensitivity",
  routine_preference: "Routine",
};

function formatAnswer(value: string) {
  return value.replaceAll("_", " ").replace(/\b\w/g, (letter) => letter.toUpperCase());
}

export function QuizForm({ onResult, content }: { onResult: (result: QuizResult) => void; content: QuizContent }) {
  const [stepIndex, setStepIndex] = useState(0);
  const [answers, setAnswers] = useState<QuizPayload>(initialAnswers);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const steps = content.questions;
  const currentStep = steps[stepIndex];
  const progress = ((stepIndex + 1) / steps.length) * 100;
  const selectedValue = answers[currentStep.key];
  const isLastStep = stepIndex === steps.length - 1;
  const selectedLabel = currentStep.options.find((option) => option.value === selectedValue)?.label;

  async function submit() {
    setLoading(true);
    setError("");
    try {
      onResult(await quizService.submit(answers));
    } catch (err) {
      setError(err instanceof Error ? err.message : "Quiz failed.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="overflow-hidden border border-[#dfe5d8] bg-[#f5f7f2] p-0 shadow-sm">
      <div className="grid lg:grid-cols-[290px_1fr]">
        <aside className="border-b border-[#dfe5d8] bg-[#eef2e8] p-5 sm:p-7 lg:border-b-0 lg:border-r">
          <p className="text-xs font-semibold uppercase tracking-[0.22em] text-[#8a9383]">
            Guided consultation
          </p>

          <div className="mt-6">
            <div className="flex items-center justify-between gap-3">
              <span className="text-sm font-semibold text-[#2d352b]">Progress</span>
              <span className="border border-[#cbd8c2] bg-[#fbfbf7] px-3 py-1 text-xs font-semibold text-[#596754] shadow-sm">
                {Math.round(progress)}%
              </span>
            </div>
            <div className="mt-3 h-2 overflow-hidden rounded-full bg-[#e2e7dd]">
              <div
                className="h-full rounded-full bg-[#6f7f68] transition-all duration-500 ease-out"
                style={{ width: `${progress}%` }}
              />
            </div>
          </div>

          <div className="mt-6 grid gap-2">
            {steps.map((step, index) => {
              const active = index === stepIndex;
              const done = index < stepIndex;

              return (
                <button
                  key={step.key}
                  type="button"
                  onClick={() => setStepIndex(index)}
                  className={`app-btn flex items-center gap-3 border p-3 text-left ${
                    active
                      ? "border-[#46583f] bg-[#46583f] text-white shadow-sm"
                      : "border-transparent bg-[#f5f7f2]/70 hover:border-[#b7c8ac] hover:bg-[#fbfbf7]"
                  }`}
                >
                  <span
                    className={`flex h-8 w-8 shrink-0 items-center justify-center text-xs font-semibold ${
                      active ? "bg-white text-[#46583f]" : done ? "bg-[#6f7f68] text-white" : "border border-[#dfe5d8] bg-[#fbfbf7] text-[#8a9383]"
                    }`}
                  >
                    {index + 1}
                  </span>
                  <span className="min-w-0">
                    <span className={`block text-sm font-semibold ${active ? "text-white" : "text-[#2d352b]"}`}>{stepLabels[step.key]}</span>
                    <span className={`block truncate text-xs ${active ? "text-white/80" : "text-[#687263]"}`}>
                      {formatAnswer(answers[step.key])}
                    </span>
                  </span>
                </button>
              );
            })}
          </div>
        </aside>

        <div className="bg-[#fbfbf7] p-5 sm:p-8">
          <div className="mb-8">
            <p className="text-sm font-semibold uppercase tracking-[0.2em] text-[#8a9383]">
              Step {stepIndex + 1} of {steps.length} / {currentStep.eyebrow}
            </p>
            <h2
              key={currentStep.key}
              className="mt-3 text-3xl font-semibold tracking-[-0.03em] text-[#2d352b] sm:text-4xl"
              style={{ animation: "float-in 220ms ease-out both" }}
            >
              {currentStep.title}
            </h2>
            <p className="mt-3 max-w-2xl leading-7 text-[#596754]">{currentStep.description}</p>
          </div>

          <div
            key={`${currentStep.key}-options`}
            className="grid gap-3 sm:grid-cols-2"
            style={{ animation: "page-in 240ms ease-out both" }}
          >
            {currentStep.options.map((option) => {
              const selected = selectedValue === option.value;
              return (
                <button
                  key={option.value}
                  type="button"
                  aria-pressed={selected}
                  onClick={() =>
                    setAnswers((current) => ({
                      ...current,
                      [currentStep.key]: option.value,
                    }))
                  }
                  className={`app-btn group relative min-h-32 border p-5 text-left ${
                    selected
                      ? "border-[#46583f] bg-[#46583f] text-white shadow-md shadow-[#6f7f68]/20"
                      : "border-[#dfe5d8] bg-white/80 hover:border-[#9fb492] hover:bg-[#f5f7f2] hover:shadow-sm"
                  }`}
                >
                  <span
                    className={`mb-4 inline-flex h-10 min-w-10 items-center justify-center px-3 text-xs font-semibold transition ${
                      selected ? "bg-white text-[#46583f]" : "bg-[#eef2e8] text-[#53624f] group-hover:bg-[#dfe7d9]"
                    }`}
                  >
                    {option.icon}
                  </span>
                  <span className={`block pr-16 text-lg font-semibold ${selected ? "text-white" : "text-[#2d352b]"}`}>{option.label}</span>
                  <span className={`mt-2 block text-sm leading-6 ${selected ? "text-white/80" : "text-[#687263]"}`}>{option.helper}</span>
                  {selected ? (
                    <span className="absolute right-4 top-4 border border-white/30 bg-white px-3 py-1 text-xs font-semibold text-[#46583f] shadow-sm">
                      Selected
                    </span>
                  ) : null}
                </button>
              );
            })}
          </div>

          {error ? <p className="mt-5 rounded-2xl bg-red-50 px-4 py-3 text-sm text-red-700">{error}</p> : null}

          <div className="mt-8 flex flex-wrap items-center justify-between gap-3">
            <Button
              type="button"
              variant="secondary"
              className="rounded-none border-[#6f7f68] bg-transparent uppercase tracking-[0.14em] shadow-none hover:border-[#6f7f68] hover:bg-[#6f7f68] hover:text-white"
              disabled={stepIndex === 0 || loading}
              onClick={() => setStepIndex((current) => Math.max(current - 1, 0))}
            >
              Back
            </Button>
            <p className="order-first w-full text-center text-sm text-[#687263] sm:order-none sm:w-auto">
              Selected: <span className="font-semibold text-[#2d352b]">{selectedLabel}</span>
            </p>
            {isLastStep ? (
              <Button type="button" disabled={loading} onClick={submit} className="rounded-none px-7 uppercase tracking-[0.14em] hover:bg-[#2d352b]">
                {loading ? "Building routine..." : "Get recommendations"}
              </Button>
            ) : (
              <Button
                type="button"
                className="rounded-none px-7 uppercase tracking-[0.14em] hover:bg-[#2d352b]"
                disabled={loading}
                onClick={() => setStepIndex((current) => Math.min(current + 1, steps.length - 1))}
              >
                Next
              </Button>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
