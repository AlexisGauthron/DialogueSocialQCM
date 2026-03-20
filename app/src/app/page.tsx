import Link from "next/link";

const modes = [
  {
    title: "QCM par thème",
    description: "98 questions réparties en 7 thèmes avec correction immédiate",
    href: "/qcm",
    icon: "📝",
    color: "from-blue-500 to-blue-600",
  },
  {
    title: "Flashcards",
    description: "60 cartes recto/verso pour mémoriser dates et concepts",
    href: "/flashcards",
    icon: "🃏",
    color: "from-violet-500 to-violet-600",
  },
  {
    title: "Frise chronologique",
    description: "Timeline interactive de 1791 à 2017 — lois, syndicats, événements",
    href: "/timeline",
    icon: "📅",
    color: "from-amber-500 to-orange-500",
  },
  {
    title: "Mode Examen",
    description: "QCM chronométré en conditions réelles — 20, 30 ou 40 questions",
    href: "/exam",
    icon: "🎯",
    color: "from-red-500 to-red-600",
  },
];

export default function Home() {
  return (
    <div className="mx-auto max-w-5xl px-4 py-12">
      <div className="mb-12 text-center">
        <h1 className="mb-3 text-4xl font-extrabold tracking-tight text-slate-900 dark:text-white">
          DialogueSocialQCM
        </h1>
        <p className="text-lg text-slate-500 dark:text-slate-400">
          Dialogue Social — N. Dacher
        </p>
        <p className="mt-2 text-sm text-slate-400 dark:text-slate-500">
          98 QCM &middot; 60 flashcards &middot; 48 événements &middot; 7
          thèmes
        </p>
      </div>

      <div className="grid gap-6 sm:grid-cols-2">
        {modes.map((mode) => (
          <Link
            key={mode.href}
            href={mode.href}
            className="group relative overflow-hidden rounded-2xl bg-white p-6 shadow-sm ring-1 ring-slate-200 transition-all hover:shadow-lg hover:ring-slate-300 dark:bg-slate-800 dark:ring-slate-700 dark:hover:ring-slate-600"
          >
            <div
              className={`absolute inset-0 bg-gradient-to-br ${mode.color} opacity-0 transition-opacity group-hover:opacity-5`}
            />
            <div className="relative">
              <span className="text-3xl">{mode.icon}</span>
              <h2 className="mt-3 text-xl font-bold text-slate-900 dark:text-white">
                {mode.title}
              </h2>
              <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">
                {mode.description}
              </p>
            </div>
          </Link>
        ))}
      </div>

      <div className="mt-10 text-center">
        <a
          href="/Dialogue_social_2026_REVISIONS.pdf"
          download
          className="inline-flex items-center gap-2 rounded-lg bg-slate-100 px-5 py-2.5 text-sm font-medium text-slate-700 transition-all hover:bg-slate-200 dark:bg-slate-800 dark:text-slate-300 dark:hover:bg-slate-700"
        >
          📄 Télécharger le cours (PDF)
        </a>
      </div>
    </div>
  );
}
