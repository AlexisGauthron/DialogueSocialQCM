"use client";

import { useState, useEffect, useMemo } from "react";
import Link from "next/link";
import { questions } from "@/data/questions";
import { saveExamResult } from "@/lib/progress";

function shuffle<T>(arr: T[]): T[] {
  const a = [...arr];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

type Phase = "config" | "exam" | "results";

export default function ExamPage() {
  const [phase, setPhase] = useState<Phase>("config");
  const [count, setCount] = useState(20);
  const [examQuestions, setExamQuestions] = useState(shuffle(questions).slice(0, 20));
  const [current, setCurrent] = useState(0);
  const [answers, setAnswers] = useState<(number | null)[]>([]);
  const [selected, setSelected] = useState<number | null>(null);
  const [timeLeft, setTimeLeft] = useState(0);
  const [startTime, setStartTime] = useState(0);

  // Timer
  useEffect(() => {
    if (phase !== "exam") return;
    const interval = setInterval(() => {
      setTimeLeft((t) => {
        if (t <= 0) {
          clearInterval(interval);
          return 0;
        }
        return t - 1;
      });
    }, 1000);
    return () => clearInterval(interval);
  }, [phase]);

  // Auto-submit when time runs out
  useEffect(() => {
    if (phase === "exam" && timeLeft === 0 && startTime > 0) {
      finishExam();
    }
  }, [timeLeft]);

  function startExam() {
    const q = shuffle(questions).slice(0, count);
    setExamQuestions(q);
    setAnswers(new Array(q.length).fill(null));
    setCurrent(0);
    setSelected(null);
    setTimeLeft(count * 45); // 45s per question
    setStartTime(Date.now());
    setPhase("exam");
  }

  function handleSelect(idx: number) {
    if (selected !== null) return;
    setSelected(idx);
    const newAnswers = [...answers];
    newAnswers[current] = idx;
    setAnswers(newAnswers);
  }

  function handleNext() {
    if (current + 1 >= examQuestions.length) {
      finishExam();
    } else {
      setCurrent((c) => c + 1);
      setSelected(null);
    }
  }

  function finishExam() {
    const score = answers.reduce<number>(
      (acc, ans, idx) =>
        ans === examQuestions[idx]?.correctIndex ? acc + 1 : acc,
      0
    );
    saveExamResult({
      date: new Date().toISOString(),
      score,
      total: examQuestions.length,
      durationSeconds: Math.round((Date.now() - startTime) / 1000),
    });
    setPhase("results");
  }

  const score = useMemo(
    () =>
      answers.reduce<number>(
        (acc, ans, idx) =>
          ans === examQuestions[idx]?.correctIndex ? acc + 1 : acc,
        0
      ),
    [answers, examQuestions]
  );

  const formatTime = (s: number) =>
    `${Math.floor(s / 60)}:${(s % 60).toString().padStart(2, "0")}`;

  // CONFIG
  if (phase === "config") {
    return (
      <div className="mx-auto max-w-md px-4 py-10">
        <Link href="/" className="text-sm text-slate-500 hover:text-blue-600">
          &larr; Accueil
        </Link>
        <h1 className="mt-6 mb-6 text-3xl font-bold text-slate-900 dark:text-white">
          Mode Examen
        </h1>
        <div className="rounded-2xl bg-white p-6 shadow-sm ring-1 ring-slate-200 dark:bg-slate-800 dark:ring-slate-700">
          <p className="mb-4 text-sm text-slate-600 dark:text-slate-300">
            Questions aléatoires de tous les thèmes. Pas d&apos;explication pendant l&apos;examen.
          </p>
          <label className="mb-2 block text-sm font-medium text-slate-700 dark:text-slate-300">
            Nombre de questions
          </label>
          <div className="mb-6 flex gap-3">
            {[20, 30, 40].map((n) => (
              <button
                key={n}
                onClick={() => setCount(n)}
                className={`flex-1 rounded-lg py-2 text-sm font-medium transition-all ${
                  count === n
                    ? "bg-blue-600 text-white"
                    : "bg-slate-100 text-slate-700 hover:bg-slate-200 dark:bg-slate-700 dark:text-slate-300"
                }`}
              >
                {n}
              </button>
            ))}
          </div>
          <p className="mb-4 text-xs text-slate-500">
            Temps : {count * 45}s ({formatTime(count * 45)}) — ~45s par question
          </p>
          <button
            onClick={startExam}
            className="w-full rounded-lg bg-red-600 py-3 font-medium text-white hover:bg-red-700"
          >
            Commencer l&apos;examen
          </button>
        </div>
      </div>
    );
  }

  // EXAM
  if (phase === "exam") {
    const q = examQuestions[current];
    return (
      <div className="mx-auto max-w-2xl px-4 py-10">
        <div className="mb-4 flex items-center justify-between">
          <span className="text-sm font-medium text-slate-500">
            {current + 1} / {examQuestions.length}
          </span>
          <span
            className={`rounded-full px-3 py-1 text-sm font-bold ${
              timeLeft < 60
                ? "bg-red-100 text-red-700"
                : "bg-slate-100 text-slate-700 dark:bg-slate-700 dark:text-slate-300"
            }`}
          >
            {formatTime(timeLeft)}
          </span>
        </div>

        <div className="mb-6 h-1.5 w-full rounded-full bg-slate-200 dark:bg-slate-700">
          <div
            className="h-1.5 rounded-full bg-red-500 transition-all"
            style={{
              width: `${((current + 1) / examQuestions.length) * 100}%`,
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
              if (selected === null) {
                classes +=
                  "border-slate-200 hover:border-blue-400 hover:bg-blue-50 dark:border-slate-600 dark:hover:border-blue-500 cursor-pointer";
              } else if (idx === selected) {
                classes +=
                  "border-blue-500 bg-blue-50 text-blue-800 dark:bg-blue-950 dark:text-blue-200";
              } else {
                classes += "border-slate-200 opacity-50 dark:border-slate-600";
              }

              return (
                <button
                  key={idx}
                  onClick={() => handleSelect(idx)}
                  className={classes}
                  disabled={selected !== null}
                >
                  {opt}
                </button>
              );
            })}
          </div>

          {selected !== null && (
            <button
              onClick={handleNext}
              className="mt-4 w-full rounded-lg bg-red-600 py-2.5 text-sm font-medium text-white hover:bg-red-700"
            >
              {current + 1 >= examQuestions.length
                ? "Terminer l'examen"
                : "Suivante"}
            </button>
          )}
        </div>
      </div>
    );
  }

  // RESULTS
  return (
    <div className="mx-auto max-w-3xl px-4 py-10">
      <div className="mb-8 text-center">
        <p className="text-5xl font-bold text-red-600">
          {score}/{examQuestions.length}
        </p>
        <p className="mt-2 text-lg text-slate-600 dark:text-slate-300">
          {score >= examQuestions.length * 0.8
            ? "Excellent !"
            : score >= examQuestions.length * 0.6
              ? "Pas mal !"
              : "Continue de réviser !"}
        </p>
        <p className="mt-1 text-sm text-slate-500">
          Durée : {formatTime(Math.round((Date.now() - startTime) / 1000))}
        </p>
      </div>

      <div className="mb-6 flex justify-center gap-3">
        <button
          onClick={() => {
            setPhase("config");
            setCurrent(0);
            setSelected(null);
            setAnswers([]);
          }}
          className="rounded-lg bg-red-600 px-4 py-2 text-sm font-medium text-white hover:bg-red-700"
        >
          Nouvel examen
        </button>
        <Link
          href="/"
          className="rounded-lg bg-slate-100 px-4 py-2 text-sm font-medium text-slate-700 hover:bg-slate-200 dark:bg-slate-700 dark:text-slate-200"
        >
          Accueil
        </Link>
      </div>

      {/* Detailed review */}
      <h2 className="mb-4 text-xl font-bold text-slate-900 dark:text-white">
        Détail des réponses
      </h2>
      <div className="space-y-4">
        {examQuestions.map((q, idx) => {
          const userAnswer = answers[idx];
          const isCorrect = userAnswer === q.correctIndex;
          return (
            <div
              key={q.id}
              className={`rounded-xl border-2 p-4 ${
                isCorrect
                  ? "border-emerald-300 bg-emerald-50 dark:border-emerald-700 dark:bg-emerald-950"
                  : "border-red-300 bg-red-50 dark:border-red-700 dark:bg-red-950"
              }`}
            >
              <p className="text-sm font-medium text-slate-900 dark:text-white">
                {idx + 1}. {q.question}
              </p>
              <p className="mt-1 text-sm">
                <span className="text-slate-500">Votre réponse : </span>
                <span
                  className={
                    isCorrect
                      ? "text-emerald-700 dark:text-emerald-300"
                      : "text-red-700 dark:text-red-300"
                  }
                >
                  {userAnswer !== null ? q.options[userAnswer] : "Pas de réponse"}
                </span>
              </p>
              {!isCorrect && (
                <p className="mt-1 text-sm">
                  <span className="text-slate-500">Bonne réponse : </span>
                  <span className="font-medium text-emerald-700 dark:text-emerald-300">
                    {q.options[q.correctIndex]}
                  </span>
                </p>
              )}
              <p className="mt-2 text-xs text-slate-600 dark:text-slate-400">
                {q.explanation}
              </p>
            </div>
          );
        })}
      </div>
    </div>
  );
}
