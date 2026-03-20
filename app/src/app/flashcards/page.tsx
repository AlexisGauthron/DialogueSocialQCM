"use client";

import { useState, useMemo } from "react";
import { motion } from "framer-motion";
import Link from "next/link";
import { flashcards } from "@/data/flashcards";
import { themes } from "@/data/themes";
import {
  saveFlashcardStatus,
  getFlashcardProgress,
} from "@/lib/progress";
import { ThemeId } from "@/types";

function shuffle<T>(arr: T[]): T[] {
  const a = [...arr];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

export default function FlashcardsPage() {
  const [themeFilter, setThemeFilter] = useState<ThemeId | "all">("all");
  const [shuffled, setShuffled] = useState(false);
  const [current, setCurrent] = useState(0);
  const [flipped, setFlipped] = useState(false);
  const [progress, setProgress] = useState(getFlashcardProgress);

  const cards = useMemo(() => {
    const filtered =
      themeFilter === "all"
        ? flashcards
        : flashcards.filter((f) => f.theme === themeFilter);
    return shuffled ? shuffle(filtered) : filtered;
  }, [themeFilter, shuffled]);

  function handleFlip() {
    setFlipped((f) => !f);
  }

  function handleMark(status: "known" | "review") {
    const card = cards[current];
    saveFlashcardStatus(card.id, status);
    setProgress((p) => ({ ...p, [card.id]: status }));
    goNext();
  }

  function goNext() {
    setFlipped(false);
    setCurrent((c) => (c + 1 >= cards.length ? 0 : c + 1));
  }

  function goPrev() {
    setFlipped(false);
    setCurrent((c) => (c - 1 < 0 ? cards.length - 1 : c - 1));
  }

  if (cards.length === 0) {
    return (
      <div className="mx-auto max-w-3xl px-4 py-10 text-center">
        <p className="text-slate-500">Aucune carte pour ce filtre.</p>
      </div>
    );
  }

  const card = cards[current];
  const knownCount = Object.values(progress).filter(
    (s) => s === "known"
  ).length;

  return (
    <div className="mx-auto max-w-2xl px-4 py-10">
      <div className="mb-6 flex items-center justify-between">
        <Link
          href="/"
          className="text-sm text-slate-500 hover:text-blue-600"
        >
          &larr; Accueil
        </Link>
        <span className="text-sm text-slate-500">
          {knownCount} / {flashcards.length} connues
        </span>
      </div>

      <h1 className="mb-6 text-2xl font-bold text-slate-900 dark:text-white">
        Flashcards
      </h1>

      {/* Filters */}
      <div className="mb-6 flex flex-wrap gap-2">
        <button
          onClick={() => {
            setThemeFilter("all");
            setCurrent(0);
            setFlipped(false);
          }}
          className={`rounded-full px-3 py-1 text-xs font-medium transition-all ${
            themeFilter === "all"
              ? "bg-blue-600 text-white"
              : "bg-slate-100 text-slate-600 hover:bg-slate-200 dark:bg-slate-700 dark:text-slate-300"
          }`}
        >
          Tout
        </button>
        {themes.map((t) => (
          <button
            key={t.id}
            onClick={() => {
              setThemeFilter(t.id);
              setCurrent(0);
              setFlipped(false);
            }}
            className={`rounded-full px-3 py-1 text-xs font-medium transition-all ${
              themeFilter === t.id
                ? "bg-blue-600 text-white"
                : "bg-slate-100 text-slate-600 hover:bg-slate-200 dark:bg-slate-700 dark:text-slate-300"
            }`}
          >
            {t.icon} {t.name}
          </button>
        ))}
        <button
          onClick={() => {
            setShuffled((s) => !s);
            setCurrent(0);
            setFlipped(false);
          }}
          className={`rounded-full px-3 py-1 text-xs font-medium transition-all ${
            shuffled
              ? "bg-amber-500 text-white"
              : "bg-slate-100 text-slate-600 hover:bg-slate-200 dark:bg-slate-700 dark:text-slate-300"
          }`}
        >
          🔀 Mélanger
        </button>
      </div>

      {/* Card counter */}
      <p className="mb-4 text-center text-sm text-slate-500">
        {current + 1} / {cards.length}
        {progress[card.id] && (
          <span
            className={`ml-2 inline-block rounded-full px-2 py-0.5 text-xs ${
              progress[card.id] === "known"
                ? "bg-emerald-100 text-emerald-700 dark:bg-emerald-900 dark:text-emerald-300"
                : "bg-amber-100 text-amber-700 dark:bg-amber-900 dark:text-amber-300"
            }`}
          >
            {progress[card.id] === "known" ? "Connue" : "À revoir"}
          </span>
        )}
      </p>

      {/* Flip card */}
      <div
        className="perspective mx-auto h-64 w-full max-w-md cursor-pointer"
        onClick={handleFlip}
      >
        <motion.div
          className="preserve-3d relative h-full w-full"
          animate={{ rotateY: flipped ? 180 : 0 }}
          transition={{ duration: 0.5, type: "spring", stiffness: 200, damping: 20 }}
        >
          {/* Front */}
          <div className="backface-hidden absolute inset-0 flex items-center justify-center rounded-2xl bg-white p-6 text-center shadow-lg ring-1 ring-slate-200 dark:bg-slate-800 dark:ring-slate-700">
            <p className="text-lg font-semibold text-slate-900 dark:text-white">
              {card.front}
            </p>
          </div>
          {/* Back */}
          <div className="backface-hidden rotate-y-180 absolute inset-0 flex items-center justify-center rounded-2xl bg-blue-50 p-6 text-center shadow-lg ring-1 ring-blue-200 dark:bg-blue-950 dark:ring-blue-800">
            <p className="text-base text-slate-800 dark:text-slate-200">
              {card.back}
            </p>
          </div>
        </motion.div>
      </div>

      <p className="mt-3 text-center text-xs text-slate-400">
        Cliquez pour retourner la carte
      </p>

      {/* Actions */}
      <div className="mt-6 flex justify-center gap-3">
        <button
          onClick={goPrev}
          className="rounded-lg bg-slate-100 px-4 py-2 text-sm font-medium text-slate-700 hover:bg-slate-200 dark:bg-slate-700 dark:text-slate-200 dark:hover:bg-slate-600"
        >
          &larr; Précédente
        </button>
        {flipped && (
          <>
            <button
              onClick={() => handleMark("review")}
              className="rounded-lg bg-amber-100 px-4 py-2 text-sm font-medium text-amber-800 hover:bg-amber-200 dark:bg-amber-900 dark:text-amber-200"
            >
              À revoir
            </button>
            <button
              onClick={() => handleMark("known")}
              className="rounded-lg bg-emerald-100 px-4 py-2 text-sm font-medium text-emerald-800 hover:bg-emerald-200 dark:bg-emerald-900 dark:text-emerald-200"
            >
              Je sais ✓
            </button>
          </>
        )}
        <button
          onClick={goNext}
          className="rounded-lg bg-slate-100 px-4 py-2 text-sm font-medium text-slate-700 hover:bg-slate-200 dark:bg-slate-700 dark:text-slate-200 dark:hover:bg-slate-600"
        >
          Suivante &rarr;
        </button>
      </div>
    </div>
  );
}
