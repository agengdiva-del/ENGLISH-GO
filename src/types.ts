export type AppScreen =
  | "onboarding"
  | "home"
  | "courses"
  | "vocabulary"
  | "quiz"
  | "speaking"
  | "progress"
  | "challenge";

export type SkillCategory =
  | "vocabulary"
  | "grammar"
  | "listening"
  | "reading"
  | "writing"
  | "speaking";

export type QuizCategory =
  | "daily"
  | "vocabulary"
  | "grammar"
  | "listening"
  | "reading"
  | "writing";

export interface VocabularyWord {
  id: string;
  word: string;
  phonetic: string;
  partOfSpeech: string;
  meaningId: string;
  exampleEn: string;
  exampleId: string;
  synonyms: string[];
  level: "Beginner" | "Intermediate" | "Advanced";
}

export interface QuizQuestion {
  id: string;
  category: Exclude<QuizCategory, "daily">;
  type: "multiple-choice" | "sentence-builder";
  prompt: string;
  promptSub?: string;
  audioText?: string;
  passageTitle?: string;
  passageText?: string;
  options?: string[];
  correctIndex?: number;
  wordTiles?: string[];
  correctSentence?: string;
  explanationId: string;
}

export interface DailyMission {
  id: string;
  title: string;
  subtitle: string;
  xpReward: number;
  actionType: "vocabulary" | "quiz" | "speaking";
  quizCategory?: QuizCategory;
}

export interface AchievementItem {
  id: string;
  title: string;
  description: string;
  variant: "streak" | "lesson" | "vocab" | "speaking";
  unlockedByDefault?: boolean;
}

export interface RolePlayScenario {
  id: string;
  title: string;
  titleId: string;
  level: string;
  starterMessage: string;
  starterTranslationId: string;
  suggestedReplies: string[];
}

export interface PronunciationPhrase {
  id: string;
  phrase: string;
  phonetic: string;
  meaningId: string;
  tipId: string;
}

export interface DailyActivityLog {
  day: string;
  hours: number;
  xp: number;
  quizzesCompleted: number;
}

export interface LearningProgressState {
  hasCompletedOnboarding: boolean;
  learnerName: string;
  streakDays: number;
  xp: number;
  levelName: "Beginner" | "Intermediate" | "Upper-Intermediate" | "Advanced";
  targetExam: {
    type: "IELTS" | "TOEFL" | "Daily Fluency" | "Business English";
    currentScore: number;
    goalScore: number;
  };
  skillScores: {
    vocabulary: number;
    grammar: number;
    listening: number;
    speaking: number;
    reading: number;
    writing: number;
  };
  learnedWordIds: string[];
  savedWordIds: string[];
  completedMissionIds: string[];
  weeklyActivity: DailyActivityLog[];
  completedQuizIds: string[];
  dailyStudyMinutes: number;
  dailyGoalMinutes: number;
}
