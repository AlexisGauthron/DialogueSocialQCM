import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import Link from "next/link";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "DialogueSocialQCM — Dialogue Social",
  description:
    "Application de révision pour le cours de Dialogue Social — QCM, flashcards et frise chronologique interactive",
  openGraph: {
    title: "DialogueSocialQCM — Dialogue Social",
    description:
      "Révisez le dialogue social avec des QCM, flashcards et une frise chronologique interactive",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="fr"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">
        <header className="sticky top-0 z-50 border-b border-slate-200 bg-white/80 backdrop-blur-md dark:border-slate-700 dark:bg-slate-900/80">
          <nav className="mx-auto flex max-w-5xl items-center justify-between px-4 py-3">
            <Link
              href="/"
              className="text-lg font-bold text-blue-600 dark:text-blue-400"
            >
              DialogueSocialQCM
            </Link>
            <div className="flex items-center gap-4 text-sm font-medium">
              <Link
                href="/qcm"
                className="text-slate-600 hover:text-blue-600 dark:text-slate-300 dark:hover:text-blue-400"
              >
                QCM
              </Link>
              <Link
                href="/flashcards"
                className="text-slate-600 hover:text-blue-600 dark:text-slate-300 dark:hover:text-blue-400"
              >
                Flashcards
              </Link>
              <Link
                href="/timeline"
                className="text-slate-600 hover:text-blue-600 dark:text-slate-300 dark:hover:text-blue-400"
              >
                Frise
              </Link>
              <Link
                href="/exam"
                className="text-slate-600 hover:text-blue-600 dark:text-slate-300 dark:hover:text-blue-400"
              >
                Examen
              </Link>
            </div>
          </nav>
        </header>
        <main className="flex-1">{children}</main>
        <footer className="border-t border-slate-200 py-4 text-center text-xs text-slate-500 dark:border-slate-700 dark:text-slate-400">
          DialogueSocialQCM — Dialogue Social 2026
        </footer>
      </body>
    </html>
  );
}
