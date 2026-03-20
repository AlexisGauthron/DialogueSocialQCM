"use client";

import { useState, useMemo } from "react";
import { useParams } from "next/navigation";
import Link from "next/link";
import { questions } from "@/data/questions";
import { themes } from "@/data/themes";
import { saveQuizScore } from "@/lib/progress";
import { ThemeId } from "@/types";

function shuffle<T>(arr: T[]): T[] {
  const a = [...arr];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

export default function QuizPage() {
  const params = useParams();
  const themeId = params.theme as ThemeId;
  const theme = themes.find((t) => t.id === themeId);

  const themeQuestions = useMemo(
    () => shuffle(questions.filter((q) => q.theme === themeId)),
    [themeId]
  );

  const [current, setCurrent] = useState(0);
  const [selected, setSelected] = useState<number | null>(null);
  const [score, setScore] = useState(0);
  const [finished, setFinished] = useState(false);

  if (!theme || themeQuestions.length === 0) {
    return (
      <div className="mx-auto max-w-3xl px-4 py-10 text-center">
        <p className="text-slate-500">Thème introuvable.</p>
        <Link href="/qcm" className="mt-4 text-blue-600 hover:underline">
          Retour aux thèmes
        </Link>
      </div>
    );
  }

  const q = themeQuestions[current];
  const isAnswered = selected !== null;

  function handleSelect(idx: number) {
    if (isAnswered) return;
    setSelected(idx);
    if (idx === q.correctIndex) {
      setScore((s) => s + 1);
    }
  }

  function handleNext() {
    if (current + 1 >= themeQuestions.length) {
      const finalScore = score;
      saveQuizScore({
        theme: themeId,
        score: finalScore,
        total: themeQuestions.length,
        date: new Date().toISOString(),
      });
      setFinished(true);
    } else {
      setCurrent((c) => c + 1);
      setSelected(null);
    }
  }

  if (finished) {
    return (
      <div className="mx-auto max-w-xl px-4 py-10 text-center">
        <div className="rounded-2xl bg-white p-8 shadow-sm ring-1 ring-slate-200 dark:bg-slate-800 dark:ring-slate-700">
          <p className="text-5xl font-bold text-blue-600">{score}/{themeQuestions.length}</p>
          <p className="mt-2 text-lg text-slate-600 dark:text-slate-300">
            {score === themeQuestions.length
              ? "Parfait !"
              : score >= themeQuestions.length * 0.7
                ? "Bien joué !"
                : "Continue à réviser !"}
          </p>
          <div className="mt-6 flex justify-center gap-3">
            <button
              onClick={() => {
                setCurrent(0);
                setSelected(null);
                setScore(0);
                setFinished(false);
              }}
              className="rounded-lg bg-blue-600 px-4 py-2 text-sm font-medium text-white hover:bg-blue-700"
            >
              Recommencer
            </button>
            <Link
              href="/qcm"
              className="rounded-lg bg-slate-100 px-4 py-2 text-sm font-medium text-slate-700 hover:bg-slate-200 dark:bg-slate-700 dark:text-slate-200 dark:hover:bg-slate-600"
            >
              Autres thèmes
            </Link>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-2xl px-4 py-10">
      <div className="mb-6 flex items-center justify-between">
        <Link
          href="/qcm"
          className="text-sm text-slate-500 hover:text-blue-600"
        >
          &larr; {theme.name}
        </Link>
        <span className="text-sm font-medium text-slate-500">
          {current + 1} / {themeQuestions.length}
        </span>
      </div>

      {/* Progress bar */}
      <div className="mb-8 h-1.5 w-full rounded-full bg-slate-200 dark:bg-slate-700">
        <div
          className="h-1.5 rounded-full bg-blue-500 transition-all"
          style={{
            width: `${((current + 1) / themeQuestions.length) * 100}%`,
          }}
        />
      </div>

      <div className="rounded-2xl bg-white p-6 shadow-sm ring-1 ring-slate-200 dark:bg-slate-800 dark:ring-slate-700">
        <h2 className="mb-6 text-lg font-semibold text-slate-900 dark:text-white">
          {q.question}
        </h2>

        <div className="grid gap-3">
          {q.options.map((opt, idx) => {
            let classes =
              "w-full rounded-xl border-2 p-4 text-left text-sm font-medium transition-all ";

            if (!isAnswered) {
              classes +=
                "border-slate-200 hover:border-blue-400 hover:bg-blue-50 dark:border-slate-600 dark:hover:border-blue-500 dark:hover:bg-blue-950 cursor-pointer";
            } else if (idx === q.correctIndex) {
              classes +=
                "border-emerald-500 bg-emerald-50 text-emerald-800 dark:bg-emerald-950 dark:text-emerald-200";
            } else if (idx === selected) {
              classes +=
                "border-red-500 bg-red-50 text-red-800 dark:bg-red-950 dark:text-red-200";
            } else {
              classes +=
                "border-slate-200 opacity-50 dark:border-slate-600";
            }

            return (
              <button
                key={idx}
                onClick={() => handleSelect(idx)}
                className={classes}
                disabled={isAnswered}
              >
                {opt}
              </button>
            );
          })}
        </div>

        {isAnswered && (
          <div className="mt-6">
            <div className="rounded-lg bg-slate-50 p-4 text-sm text-slate-700 dark:bg-slate-900 dark:text-slate-300">
              {q.explanation}
            </div>
            <button
              onClick={handleNext}
              className="mt-4 w-full rounded-lg bg-blue-600 py-2.5 text-sm font-medium text-white hover:bg-blue-700"
            >
              {current + 1 >= themeQuestions.length
                ? "Voir le résultat"
                : "Question suivante"}
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
