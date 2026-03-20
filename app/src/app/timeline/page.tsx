"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import Link from "next/link";
import { timelineEvents } from "@/data/timeline";
import { TimelineCategory } from "@/types";

const eras = [
  { id: "1791-1864", label: "1791–1864", subtitle: "Déni du droit d'association" },
  { id: "1864-1936", label: "1864–1936", subtitle: "Naissance du droit social" },
  { id: "1936-1968", label: "1936–1968", subtitle: "Institutionnalisation" },
  { id: "1968-2017", label: "1968–2017", subtitle: "Modernisation & réformes" },
] as const;

const categoryStyles: Record<TimelineCategory, { bg: string; border: string; label: string }> = {
  law: { bg: "bg-blue-100 dark:bg-blue-950", border: "border-blue-400", label: "Loi" },
  union: { bg: "bg-red-100 dark:bg-red-950", border: "border-red-400", label: "Syndicat" },
  institution: { bg: "bg-emerald-100 dark:bg-emerald-950", border: "border-emerald-400", label: "Institution" },
  event: { bg: "bg-amber-100 dark:bg-amber-950", border: "border-amber-400", label: "Événement" },
};

export default function TimelinePage() {
  const [expandedId, setExpandedId] = useState<string | null>(null);

  function scrollToEra(eraId: string) {
    document.getElementById(`era-${eraId}`)?.scrollIntoView({ behavior: "smooth" });
  }

  return (
    <div className="mx-auto max-w-4xl px-4 py-10">
      <div className="mb-6 flex items-center justify-between">
        <Link href="/" className="text-sm text-slate-500 hover:text-blue-600">
          &larr; Accueil
        </Link>
      </div>

      <h1 className="mb-2 text-3xl font-bold text-slate-900 dark:text-white">
        Frise chronologique
      </h1>
      <p className="mb-6 text-slate-500 dark:text-slate-400">
        {timelineEvents.length} événements de 1791 à 2017
      </p>

      {/* Era navigation */}
      <div className="mb-8 flex flex-wrap gap-2">
        {eras.map((era) => (
          <button
            key={era.id}
            onClick={() => scrollToEra(era.id)}
            className="rounded-full bg-slate-100 px-3 py-1.5 text-xs font-medium text-slate-700 hover:bg-blue-100 hover:text-blue-700 dark:bg-slate-700 dark:text-slate-300 dark:hover:bg-blue-900 dark:hover:text-blue-300"
          >
            {era.label}
          </button>
        ))}
      </div>

      {/* Category legend */}
      <div className="mb-8 flex flex-wrap gap-3">
        {Object.entries(categoryStyles).map(([key, style]) => (
          <span
            key={key}
            className={`rounded-full border ${style.border} ${style.bg} px-3 py-1 text-xs font-medium`}
          >
            {style.label}
          </span>
        ))}
      </div>

      {/* Timeline */}
      <div className="relative">
        {/* Central line */}
        <div className="absolute left-4 top-0 bottom-0 w-0.5 bg-slate-300 dark:bg-slate-600 md:left-1/2 md:-translate-x-px" />

        {eras.map((era) => {
          const eraEvents = timelineEvents.filter((e) => e.era === era.id);
          return (
            <div key={era.id} id={`era-${era.id}`} className="mb-12">
              <div className="relative mb-6 pl-12 md:pl-0 md:text-center">
                <h2 className="text-xl font-bold text-slate-900 dark:text-white">
                  {era.label}
                </h2>
                <p className="text-sm text-slate-500">{era.subtitle}</p>
              </div>

              {eraEvents.map((event, idx) => {
                const style = categoryStyles[event.category];
                const isLeft = idx % 2 === 0;
                const isExpanded = expandedId === event.id;

                return (
                  <motion.div
                    key={event.id}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, margin: "-50px" }}
                    transition={{ duration: 0.4, delay: idx * 0.03 }}
                    className={`relative mb-4 pl-12 md:w-1/2 ${
                      isLeft
                        ? "md:pl-0 md:pr-8 md:text-right"
                        : "md:ml-auto md:pl-8 md:text-left"
                    }`}
                  >
                    {/* Dot on timeline */}
                    <div
                      className={`absolute left-2.5 top-3 h-3 w-3 rounded-full border-2 ${style.border} bg-white dark:bg-slate-900 md:left-auto ${
                        isLeft ? "md:right-[-6.5px]" : "md:left-[-6.5px]"
                      }`}
                    />

                    <button
                      onClick={() =>
                        setExpandedId(isExpanded ? null : event.id)
                      }
                      className={`w-full rounded-xl border-2 ${style.border} ${style.bg} p-4 text-left transition-all hover:shadow-md`}
                    >
                      <div className="flex items-center gap-2">
                        <span className="inline-block rounded bg-slate-900 px-2 py-0.5 text-xs font-bold text-white dark:bg-white dark:text-slate-900">
                          {event.year}
                        </span>
                        <span
                          className={`rounded-full border ${style.border} px-2 py-0.5 text-xs`}
                        >
                          {style.label}
                        </span>
                      </div>
                      <h3 className="mt-2 font-semibold text-slate-900 dark:text-white">
                        {event.title}
                      </h3>
                      {isExpanded && (
                        <motion.p
                          initial={{ opacity: 0, height: 0 }}
                          animate={{ opacity: 1, height: "auto" }}
                          className="mt-2 text-sm text-slate-700 dark:text-slate-300"
                        >
                          {event.description}
                        </motion.p>
                      )}
                    </button>
                  </motion.div>
                );
              })}
            </div>
          );
        })}
      </div>
    </div>
  );
}
