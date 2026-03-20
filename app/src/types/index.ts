// === Theme ===
export type ThemeId =
  | "intro-rse"
  | "chronologie-1791-1936"
  | "chronologie-1936-2017"
  | "syndicats-representativite"
  | "acteurs-dialogue-social"
  | "cse"
  | "hierarchie-normes";

export interface Theme {
  id: ThemeId;
  name: string;
  description: string;
  icon: string;
  color: string;
}

// === QCM ===
export interface Question {
  id: string;
  theme: ThemeId;
  question: string;
  options: string[];
  correctIndex: number;
  explanation: string;
}

// === Flashcards ===
export interface Flashcard {
  id: string;
  theme: ThemeId;
  front: string;
  back: string;
}

// === Timeline ===
export type TimelineCategory = "law" | "union" | "institution" | "event";

export interface TimelineEvent {
  id: string;
  year: number;
  title: string;
  description: string;
  category: TimelineCategory;
  era: "1791-1864" | "1864-1936" | "1936-1968" | "1968-2017";
}

// === Progress ===
export interface QuizScore {
  theme: ThemeId;
  score: number;
  total: number;
  date: string;
}

export interface FlashcardProgress {
  [cardId: string]: "known" | "review";
}

export interface ExamResult {
  date: string;
  score: number;
  total: number;
  durationSeconds: number;
}

export interface AppProgress {
  quizScores: QuizScore[];
  flashcards: FlashcardProgress;
  examResults: ExamResult[];
}
