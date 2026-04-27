"use client";

import type { Dispatch, SetStateAction } from "react";
import { useEffect, useState } from "react";
import { AdminPageShell } from "@/components/admin/AdminPageShell";
import { Button, Input, Spinner, Textarea } from "@/components/ui";
import { adminService } from "@/services/admin.service";
import type { AdminQuizContent, AdminQuizResult } from "@/types";
import { titleize } from "@/lib/utils";

export default function AdminQuizPage() {
  const [results, setResults] = useState<AdminQuizResult[] | null>(null);
  const [content, setContent] = useState<AdminQuizContent | null>(null);
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    Promise.all([adminService.quizResults(), adminService.quizContent()]).then(([resultsResponse, contentResponse]) => {
      setResults(resultsResponse.results);
      setContent(contentResponse);
    });
  }, []);

  async function saveContent() {
    if (!content) return;
    setSaving(true);
    try {
      setContent(await adminService.updateQuizContent(content));
    } finally {
      setSaving(false);
    }
  }

  if (!results || !content) {
    return <div className="flex justify-center py-20"><Spinner /></div>;
  }

  return (
    <AdminPageShell
      eyebrow="Quiz"
      title="Skincare quiz activity"
      description="Edit the quiz copy and option labels safely while still reviewing what customers are choosing."
    >
      <section className="grid gap-4 border border-[#dfe5d8] bg-white p-5 shadow-sm">
        <div className="grid gap-4 lg:grid-cols-2">
          <Input
            label="Hero eyebrow"
            value={content.hero_eyebrow}
            onChange={(event) => setContent((current) => current ? { ...current, hero_eyebrow: event.target.value } : current)}
            className="rounded-none"
          />
          <Input
            label="Image label"
            value={content.image_label}
            onChange={(event) => setContent((current) => current ? { ...current, image_label: event.target.value } : current)}
            className="rounded-none"
          />
        </div>
        <Input
          label="Hero title"
          value={content.hero_title}
          onChange={(event) => setContent((current) => current ? { ...current, hero_title: event.target.value } : current)}
          className="rounded-none"
        />
        <Textarea
          label="Hero description"
          value={content.hero_description}
          onChange={(event) => setContent((current) => current ? { ...current, hero_description: event.target.value } : current)}
          className="min-h-24 rounded-none"
        />

        <div className="grid gap-4">
          {content.questions.map((question, questionIndex) => (
            <article key={question.key} className="border border-[#dfe5d8] bg-[#f9fbf7] p-4">
              <p className="text-xs uppercase tracking-[0.18em] text-[#8a9383]">{titleize(question.key)}</p>
              <div className="mt-4 grid gap-4">
                <Input
                  label="Step eyebrow"
                  value={question.eyebrow}
                  onChange={(event) => updateQuestion(content, setContent, questionIndex, "eyebrow", event.target.value)}
                  className="rounded-none"
                />
                <Input
                  label="Question title"
                  value={question.title}
                  onChange={(event) => updateQuestion(content, setContent, questionIndex, "title", event.target.value)}
                  className="rounded-none"
                />
                <Textarea
                  label="Question description"
                  value={question.description}
                  onChange={(event) => updateQuestion(content, setContent, questionIndex, "description", event.target.value)}
                  className="min-h-24 rounded-none"
                />
                <div className="grid gap-3">
                  {question.options.map((option, optionIndex) => (
                    <div key={option.value} className="grid gap-3 border border-[#dfe5d8] bg-white p-4 lg:grid-cols-[100px_1fr_1.2fr]">
                      <Input
                        label="Badge"
                        value={option.icon}
                        onChange={(event) => updateOption(content, setContent, questionIndex, optionIndex, "icon", event.target.value)}
                        className="rounded-none"
                      />
                      <Input
                        label="Option label"
                        value={option.label}
                        onChange={(event) => updateOption(content, setContent, questionIndex, optionIndex, "label", event.target.value)}
                        className="rounded-none"
                      />
                      <Input
                        label="Helper text"
                        value={option.helper}
                        onChange={(event) => updateOption(content, setContent, questionIndex, optionIndex, "helper", event.target.value)}
                        className="rounded-none"
                      />
                    </div>
                  ))}
                </div>
              </div>
            </article>
          ))}
        </div>

        <div>
          <Button type="button" onClick={saveContent} className="rounded-none px-8 uppercase tracking-[0.18em]" disabled={saving}>
            {saving ? "Saving..." : "Save quiz content"}
          </Button>
        </div>
      </section>

      <div className="grid gap-4">
        {results.map((result) => (
          <article key={result.id} className="border border-[#dfe5d8] bg-white p-5 shadow-sm">
            <div className="flex flex-wrap items-start justify-between gap-3">
              <div>
                <p className="text-xs uppercase tracking-[0.18em] text-[#8a9383]">{result.user_display}</p>
                <h2 className="mt-2 text-2xl font-light tracking-[-0.03em] text-[#2d352b]">
                  {titleize(result.skin_type)} skin • {titleize(result.main_concern)}
                </h2>
              </div>
              <p className="text-sm text-[#687263]">{new Date(result.created_at).toLocaleString()}</p>
            </div>
            <div className="mt-4 flex flex-wrap gap-2">
              {[result.sensitivity, result.routine_preference].map((value) => (
                <span key={value} className="border border-[#dfe5d8] bg-[#f5f7f2] px-3 py-1 text-xs uppercase tracking-[0.16em] text-[#596754]">
                  {titleize(value)}
                </span>
              ))}
            </div>
            <p className="mt-4 text-sm leading-7 text-[#5c6457]">{result.explanation}</p>
            <div className="mt-4 grid gap-2 sm:grid-cols-2">
              {result.recommended_products.map((product) => (
                <div key={product.id} className="border border-[#eef2e8] bg-[#f9fbf7] px-4 py-3 text-sm text-[#5c6457]">
                  {product.name}
                </div>
              ))}
            </div>
          </article>
        ))}
      </div>
    </AdminPageShell>
  );
}

function updateQuestion(
  content: AdminQuizContent,
  setContent: Dispatch<SetStateAction<AdminQuizContent | null>>,
  questionIndex: number,
  field: "eyebrow" | "title" | "description",
  value: string,
) {
  const questions = content.questions.map((question, index) =>
    index === questionIndex ? { ...question, [field]: value } : question,
  );
  setContent({ ...content, questions });
}

function updateOption(
  content: AdminQuizContent,
  setContent: Dispatch<SetStateAction<AdminQuizContent | null>>,
  questionIndex: number,
  optionIndex: number,
  field: "icon" | "label" | "helper",
  value: string,
) {
  const questions = content.questions.map((question, qIndex) => {
    if (qIndex !== questionIndex) return question;
    return {
      ...question,
      options: question.options.map((option, oIndex) =>
        oIndex === optionIndex ? { ...option, [field]: value } : option,
      ),
    };
  });
  setContent({ ...content, questions });
}
