import { AppProgress, QuizScore, ExamResult, FlashcardProgress } from "@/types";

const STORAGE_KEY = "dialoguesocialqcm-progress";

function getDefaultProgress(): AppProgress {
  return {
    quizScores: [],
    flashcards: {},
    examResults: [],
  };
}

export function getProgress(): AppProgress {
  if (typeof window === "undefined") return getDefaultProgress();
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return getDefaultProgress();
    return JSON.parse(raw) as AppProgress;
  } catch {
    return getDefaultProgress();
  }
}

function saveProgress(progress: AppProgress) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(progress));
}

export function saveQuizScore(score: QuizScore) {
  const progress = getProgress();
  progress.quizScores.push(score);
  saveProgress(progress);
}

export function getThemeBestScore(theme: string): QuizScore | null {
  const progress = getProgress();
  const themeScores = progress.quizScores.filter((s) => s.theme === theme);
  if (themeScores.length === 0) return null;
  return themeScores.reduce((best, s) =>
    s.score / s.total > best.score / best.total ? s : best
  );
}

export function getThemeLastScore(theme: string): QuizScore | null {
  const progress = getProgress();
  const themeScores = progress.quizScores.filter((s) => s.theme === theme);
  if (themeScores.length === 0) return null;
  return themeScores[themeScores.length - 1];
}

export function saveFlashcardStatus(cardId: string, status: "known" | "review") {
  const progress = getProgress();
  progress.flashcards[cardId] = status;
  saveProgress(progress);
}

export function getFlashcardProgress(): FlashcardProgress {
  return getProgress().flashcards;
}

export function saveExamResult(result: ExamResult) {
  const progress = getProgress();
  progress.examResults.push(result);
  if (progress.examResults.length > 10) {
    progress.examResults = progress.examResults.slice(-10);
  }
  saveProgress(progress);
}

export function getExamResults(): ExamResult[] {
  return getProgress().examResults;
}

export function resetProgress() {
  localStorage.removeItem(STORAGE_KEY);
}
