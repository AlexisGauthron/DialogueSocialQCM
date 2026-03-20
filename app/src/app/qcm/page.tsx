import Link from "next/link";
import { themes } from "@/data/themes";

export default function QCMPage() {
  return (
    <div className="mx-auto max-w-3xl px-4 py-10">
      <h1 className="mb-2 text-3xl font-bold text-slate-900 dark:text-white">
        QCM par thème
      </h1>
      <p className="mb-8 text-slate-500 dark:text-slate-400">
        Choisissez un thème pour commencer le quiz
      </p>
      <div className="grid gap-4">
        {themes.map((theme) => (
          <Link
            key={theme.id}
            href={`/qcm/${theme.id}`}
            className="flex items-center gap-4 rounded-xl bg-white p-4 shadow-sm ring-1 ring-slate-200 transition-all hover:shadow-md hover:ring-slate-300 dark:bg-slate-800 dark:ring-slate-700 dark:hover:ring-slate-600"
          >
            <div
              className={`flex h-12 w-12 shrink-0 items-center justify-center rounded-lg ${theme.color} text-xl text-white`}
            >
              {theme.icon}
            </div>
            <div className="min-w-0">
              <h2 className="font-semibold text-slate-900 dark:text-white">
                {theme.name}
              </h2>
              <p className="truncate text-sm text-slate-500 dark:text-slate-400">
                {theme.description}
              </p>
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
}
