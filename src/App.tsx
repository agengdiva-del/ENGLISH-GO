import React, { useEffect, useState } from "react";
import {
  BookOpen,
  Flame,
  Home,
  Target,
  Trophy,
  User,
} from "lucide-react";
import { ChallengeScreen } from "./components/ChallengeScreen";
import { CoursesScreen } from "./components/CoursesScreen";
import { HomeScreen } from "./components/HomeScreen";
import { OfflineIndicator } from "./components/OfflineIndicator";
import { OnboardingScreen } from "./components/OnboardingScreen";
import { ProgressScreen } from "./components/ProgressScreen";
import { PWAInstallButton } from "./components/PWAInstallButton";
import { QuizScreen } from "./components/QuizScreen";
import { SpeakingScreen } from "./components/SpeakingScreen";
import { VocabularyScreen } from "./components/VocabularyScreen";
import { useLearningProgress } from "./hooks/useLearningProgress";
import type { AppScreen, QuizCategory } from "./types";

export default function App() {
  const {
    progress,
    completeOnboarding,
    reopenOnboarding,
    toggleSavedWord,
    markWordLearned,
    recordQuizCompletion,
    recordSpeakingPractice,
    updateTargetExam,
    updateDailyGoalMinutes,
    updateLearnerName,
    resetProgress,
  } = useLearningProgress();

  const [screen, setScreen] = useState<AppScreen>(
    progress.hasCompletedOnboarding ? "home" : "onboarding"
  );
  const [activeQuizCategory, setActiveQuizCategory] =
    useState<QuizCategory>("daily");
  const [challengeInitialTab, setChallengeInitialTab] = useState<
    "challenge" | "leaderboard"
  >("challenge");
  const [navTab, setNavTab] = useState<
    "home" | "courses" | "challenge" | "leaderboard" | "progress"
  >("home");

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "instant" as ScrollBehavior });
  }, [screen]);

  const handleNavigate = (target: AppScreen) => {
    setScreen(target);
    if (target === "home") setNavTab("home");
    else if (target === "courses") setNavTab("courses");
    else if (target === "progress") setNavTab("progress");
    else if (target === "challenge") {
      setChallengeInitialTab("challenge");
      setNavTab("challenge");
    }
  };

  const handleOpenLeaderboard = () => {
    setChallengeInitialTab("leaderboard");
    setNavTab("leaderboard");
    setScreen("challenge");
  };

  const handleStartQuiz = (category: QuizCategory) => {
    setActiveQuizCategory(category);
    setScreen("quiz");
  };

  if (screen === "onboarding") {
    return (
      <OnboardingScreen
        onStart={() => {
          completeOnboarding();
          setScreen("home");
          setNavTab("home");
        }}
      />
    );
  }

  const navItems = [
    {
      id: "home" as const,
      label: "Beranda",
      icon: Home,
      onClick: () => handleNavigate("home"),
    },
    {
      id: "courses" as const,
      label: "Kursus",
      icon: BookOpen,
      onClick: () => handleNavigate("courses"),
    },
    {
      id: "challenge" as const,
      label: "Challenge",
      icon: Target,
      onClick: () => handleNavigate("challenge"),
    },
    {
      id: "leaderboard" as const,
      label: "Peringkat",
      icon: Trophy,
      onClick: handleOpenLeaderboard,
    },
    {
      id: "progress" as const,
      label: "Profil",
      icon: User,
      onClick: () => handleNavigate("progress"),
    },
  ];

  return (
    <div className="min-h-screen bg-[#F6F8FC] text-[#0F2942] flex flex-col lg:flex-row">
      {/* Desktop Left Navigation Rail */}
      <aside className="hidden lg:flex lg:w-64 lg:flex-col lg:fixed lg:inset-y-0 bg-white border-r border-[#E6ECF5] px-4 py-6 justify-between z-30">
        <div className="space-y-7">
          <button
            type="button"
            onClick={reopenOnboarding}
            className="flex items-center gap-3 px-2 cursor-pointer text-left"
          >
            <img
              src="/app-logo.png"
              alt="Logo EnglishGo"
              className="w-10 h-10 rounded-xl object-cover shadow-xs shrink-0"
              referrerPolicy="no-referrer"
            />
            <div>
              <span className="text-xl font-extrabold tracking-tight text-[#0F2942]">
                English<span className="text-[#1D72F3]">Go</span>
              </span>
              <p className="text-[11px] text-[#5B728D]">Daily English Companion</p>
            </div>
          </button>

          <nav className="space-y-1.5" aria-label="Navigasi utama">
            {navItems.map((item) => {
              const Icon = item.icon;
              const active = navTab === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={item.onClick}
                  className={`w-full min-h-[44px] px-3.5 rounded-xl flex items-center gap-3 text-sm font-semibold transition-colors cursor-pointer whitespace-nowrap ${
                    active
                      ? "bg-[#EBF3FF] text-[#1D72F3]"
                      : "text-[#5B728D] hover:bg-[#F6F8FC] hover:text-[#0F2942]"
                  }`}
                >
                  <Icon className="w-5 h-5 shrink-0" />
                  <span>{item.label}</span>
                </button>
              );
            })}
          </nav>
        </div>

        {/* Desktop Daily Streak Summary & Install */}
        <div className="space-y-3">
          <PWAInstallButton compact />
          <div className="bg-[#F6F8FC] rounded-2xl p-4 border border-[#E6ECF5] space-y-2.5">
            <div className="flex items-center justify-between">
              <span className="inline-flex items-center gap-1.5 text-xs font-bold text-[#0F2942]">
                <Flame className="w-4 h-4 text-[#F97316] fill-[#F97316]" />
                <span className="tabular-nums">{progress.streakDays} Hari Streak</span>
              </span>
              <span className="text-xs font-bold text-[#1D72F3] tabular-nums">
                {progress.xp} XP
              </span>
            </div>
            <div className="w-full h-2 bg-[#DCE7F7] rounded-full overflow-hidden">
              <div
                className="h-full bg-[#1D72F3] rounded-full transition-all"
                style={{
                  width: `${Math.min(100, Math.round((progress.completedMissionIds.length / 5) * 100))}%`,
                }}
              />
            </div>
            <p className="text-xs text-[#5B728D] tabular-nums">
              Daily Challenge: {progress.completedMissionIds.length}/5 selesai
            </p>
          </div>
        </div>
      </aside>

      {/* Main Content Workspace */}
      <main className="flex-1 lg:pl-64 pt-safe pb-24 lg:pb-8">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 pt-4 sm:pt-6">
          {screen === "home" && (
            <HomeScreen
              progress={progress}
              onNavigate={handleNavigate}
              onStartQuiz={handleStartQuiz}
            />
          )}

          {screen === "courses" && (
            <CoursesScreen
              progress={progress}
              onBack={() => handleNavigate("home")}
              onNavigate={handleNavigate}
              onStartQuiz={handleStartQuiz}
            />
          )}

          {screen === "vocabulary" && (
            <VocabularyScreen
              progress={progress}
              onBack={() => handleNavigate("home")}
              onToggleSaved={toggleSavedWord}
              onMarkLearned={markWordLearned}
              onStartVocabQuiz={handleStartQuiz}
            />
          )}

          {screen === "quiz" && (
            <QuizScreen
              category={activeQuizCategory}
              onBack={() => handleNavigate("courses")}
              onComplete={recordQuizCompletion}
              onGoToProgress={() => handleNavigate("progress")}
            />
          )}

          {screen === "speaking" && (
            <SpeakingScreen
              progress={progress}
              onBack={() => handleNavigate("home")}
              onPracticeRecorded={recordSpeakingPractice}
            />
          )}

          {screen === "progress" && (
            <ProgressScreen
              progress={progress}
              onBack={() => handleNavigate("home")}
              onUpdateTarget={updateTargetExam}
              onUpdateDailyGoal={updateDailyGoalMinutes}
              onUpdateLearnerName={updateLearnerName}
              onResetProgress={resetProgress}
            />
          )}

          {screen === "challenge" && (
            <ChallengeScreen
              key={challengeInitialTab}
              progress={progress}
              initialTab={challengeInitialTab}
              onBack={() => handleNavigate("home")}
              onNavigate={handleNavigate}
              onStartQuiz={handleStartQuiz}
            />
          )}
        </div>
      </main>

      <OfflineIndicator />

      {/* Mobile 5-Tab Bottom Navigation Bar matching Reference */}
      <nav
        className="lg:hidden fixed bottom-0 left-0 right-0 z-40 bg-white/95 backdrop-blur-md border-t border-[#E6ECF5] pb-safe"
        aria-label="Navigasi bawah"
      >
        <div className="grid grid-cols-5 items-center h-16 max-w-lg mx-auto px-1">
          {navItems.map((item) => {
            const Icon = item.icon;
            const active = navTab === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={item.onClick}
                className={`min-h-[44px] flex flex-col items-center justify-center gap-0.5 cursor-pointer transition-colors ${
                  active ? "text-[#1D72F3]" : "text-[#64748B] hover:text-[#0F2942]"
                }`}
              >
                <Icon className="w-5 h-5" strokeWidth={active ? 2.4 : 1.9} />
                <span className="text-[11px] font-semibold tracking-tight whitespace-nowrap">
                  {item.label}
                </span>
              </button>
            );
          })}
        </div>
      </nav>
    </div>
  );
}
