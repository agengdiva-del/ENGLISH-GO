import React, { useState } from "react";
import {
  ArrowRight,
  Bell,
  BookOpen,
  ChevronRight,
  Crown,
  Flame,
  Headphones,
  Mic,
  PenTool,
  Sparkles,
  FileText,
  CheckCircle2,
  X,
} from "lucide-react";
import type { AppScreen, LearningProgressState, QuizCategory } from "../types";
import {
  LibertyBannerIllustration,
  RobotBuddyAvatar,
  StudentAvatar,
} from "./Illustrations";

interface HomeScreenProps {
  progress: LearningProgressState;
  onNavigate: (screen: AppScreen) => void;
  onStartQuiz: (category: QuizCategory) => void;
}

const BANNER_SLIDES = [
  {
    quote: "“A new language is a new world.”",
    cta: "Let's Learn!",
    actionCategory: "daily" as QuizCategory,
  },
  {
    quote: "“Every word brings you closer to fluency.”",
    cta: "Kuis Harian",
    actionCategory: "vocabulary" as QuizCategory,
  },
  {
    quote: "“Small daily habits create lasting mastery.”",
    cta: "Latih Grammar",
    actionCategory: "grammar" as QuizCategory,
  },
];

export function HomeScreen({
  progress,
  onNavigate,
  onStartQuiz,
}: HomeScreenProps) {
  const [bannerIdx, setBannerIdx] = useState(0);
  const [showNotifications, setShowNotifications] = useState(false);

  const activeBanner = BANNER_SLIDES[bannerIdx];
  const dailyPercent = Math.min(
    100,
    Math.round((progress.dailyStudyMinutes / Math.max(1, progress.dailyGoalMinutes)) * 100)
  );
  const missionsDone = progress.completedMissionIds.length;

  const learningModules = [
    {
      id: "vocabulary",
      label: "Vocabulary",
      bg: "bg-[#EBF3FF]",
      iconColor: "text-[#1D72F3]",
      icon: BookOpen,
      onClick: () => onNavigate("vocabulary"),
    },
    {
      id: "grammar",
      label: "Grammar",
      bg: "bg-[#F3E8FF]",
      iconColor: "text-[#7C3AED]",
      icon: FileText,
      onClick: () => onStartQuiz("grammar"),
    },
    {
      id: "speaking",
      label: "Speaking",
      bg: "bg-[#FCE7F3]",
      iconColor: "text-[#EC4899]",
      icon: Mic,
      onClick: () => onNavigate("speaking"),
    },
    {
      id: "listening",
      label: "Listening",
      bg: "bg-[#D1FAE5]",
      iconColor: "text-[#10B981]",
      icon: Headphones,
      onClick: () => onStartQuiz("listening"),
    },
    {
      id: "reading",
      label: "Reading",
      bg: "bg-[#FFEDD5]",
      iconColor: "text-[#F97316]",
      icon: BookOpen,
      onClick: () => onStartQuiz("reading"),
    },
    {
      id: "writing",
      label: "Writing",
      bg: "bg-[#E0F2FE]",
      iconColor: "text-[#0EA5E9]",
      icon: PenTool,
      onClick: () => onStartQuiz("writing"),
    },
  ];

  return (
    <div className="space-y-5 pb-6">
      {/* Greeting Header */}
      <div className="flex items-start justify-between gap-3">
        <div className="flex items-start gap-3">
          <button
            type="button"
            onClick={() => onNavigate("progress")}
            className="shrink-0 rounded-full ring-2 ring-white shadow-sm cursor-pointer"
            aria-label="Lihat profil dan progres"
          >
            <StudentAvatar className="w-12 h-12" />
          </button>
          <div>
            <h1 className="text-lg sm:text-xl font-bold text-[#0F2942] leading-snug">
              Hello, {progress.learnerName}! 👋
            </h1>
            <p className="text-xs sm:text-sm text-[#5B728D] mt-0.5 max-w-md leading-relaxed">
              Terus belajar, karena setiap kata membawamu lebih dekat ke impian!
            </p>
          </div>
        </div>

        <button
          type="button"
          onClick={() => setShowNotifications((v) => !v)}
          className="relative min-w-[44px] min-h-[44px] rounded-full bg-white border border-[#E6ECF5] flex items-center justify-center text-[#0F2942] hover:bg-slate-50 transition-colors cursor-pointer shrink-0"
          aria-label="Notifikasi belajar"
        >
          <Bell className="w-5 h-5" />
          {missionsDone < 5 && (
            <span className="absolute top-2.5 right-2.5 w-2 h-2 rounded-full bg-[#1D72F3]" />
          )}
        </button>
      </div>

      {/* Interactive Notifications Drawer */}
      {showNotifications && (
        <div className="bg-white rounded-2xl border border-[#DCE7F7] p-4 shadow-sm space-y-2.5">
          <div className="flex items-center justify-between">
            <h2 className="text-sm font-bold text-[#0F2942]">Pengingat Belajar Harian</h2>
            <button
              type="button"
              onClick={() => setShowNotifications(false)}
              className="p-1 text-[#5B728D] hover:text-[#0F2942] cursor-pointer"
              aria-label="Tutup notifikasi"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
          <div className="text-xs sm:text-sm text-[#4B6480] space-y-2">
            <div className="flex items-center justify-between bg-[#F6F8FC] rounded-xl p-3">
              <span>
                Daily Challenge hari ini: <strong className="text-[#0F2942] tabular-nums">{missionsDone}/5</strong> selesai
              </span>
              <button
                type="button"
                onClick={() => {
                  setShowNotifications(false);
                  onNavigate("challenge");
                }}
                className="text-xs font-semibold text-[#1D72F3] hover:underline cursor-pointer whitespace-nowrap"
              >
                Lanjutkan
              </button>
            </div>
            <div className="flex items-center justify-between bg-[#F6F8FC] rounded-xl p-3">
              <span>
                Kosakata tersimpan: <strong className="text-[#0F2942] tabular-nums">{progress.savedWordIds.length}</strong> kata
              </span>
              <button
                type="button"
                onClick={() => {
                  setShowNotifications(false);
                  onNavigate("vocabulary");
                }}
                className="text-xs font-semibold text-[#1D72F3] hover:underline cursor-pointer whitespace-nowrap"
              >
                Buka Kartu
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Desktop 2-column / Mobile stacked main area */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-start">
        {/* Left Column */}
        <div className="lg:col-span-6 space-y-4">
          {/* Streak & Level Row */}
          <div className="grid grid-cols-2 gap-3">
            <button
              type="button"
              onClick={() => onNavigate("challenge")}
              className="bg-white rounded-2xl p-3.5 border border-[#E6ECF5] shadow-xs flex items-center gap-3 text-left hover:border-[#1D72F3]/40 transition-colors cursor-pointer"
            >
              <div className="w-10 h-10 rounded-xl bg-[#FFF3E6] flex items-center justify-center shrink-0">
                <Flame className="w-5 h-5 text-[#F97316] fill-[#F97316]" />
              </div>
              <div className="min-w-0">
                <p className="text-xl font-extrabold text-[#0F2942] leading-none tabular-nums">
                  {progress.streakDays}
                </p>
                <p className="text-xs text-[#5B728D] mt-1 truncate">
                  Hari Berturut-turut
                </p>
              </div>
            </button>

            <button
              type="button"
              onClick={() => onNavigate("progress")}
              className="bg-white rounded-2xl p-3.5 border border-[#E6ECF5] shadow-xs flex items-center justify-between gap-2 text-left hover:border-[#1D72F3]/40 transition-colors cursor-pointer"
            >
              <div className="flex items-center gap-2.5 min-w-0">
                <div className="w-10 h-10 rounded-xl bg-[#FEF9E2] flex items-center justify-center shrink-0">
                  <Crown className="w-5 h-5 text-[#EAB308] fill-[#FACC15]" />
                </div>
                <div className="min-w-0">
                  <p className="text-xs text-[#5B728D]">Level</p>
                  <p className="text-sm font-bold text-[#0F2942] truncate">
                    {progress.levelName}
                  </p>
                </div>
              </div>
              <ChevronRight className="w-4 h-4 text-[#7D92AB] shrink-0" />
            </button>
          </div>

          {/* Hero Statue of Liberty Carousel Banner */}
          <div className="relative overflow-hidden rounded-2xl bg-gradient-to-r from-[#DCEBFF] via-[#CBE2FF] to-[#A9CEF8] border border-[#C6DDFB] p-5 min-h-[156px] flex items-center">
            <div className="relative z-10 max-w-[62%] space-y-3.5">
              <p className="font-serif-quote italic font-semibold text-[#0F2942] text-lg sm:text-xl leading-snug">
                {activeBanner.quote}
              </p>
              <button
                type="button"
                onClick={() => onStartQuiz(activeBanner.actionCategory)}
                className="inline-flex items-center gap-2 px-4 py-2.5 rounded-full bg-[#F7C631] hover:bg-[#eab820] active:scale-[0.98] transition-all text-[#0F2942] font-bold text-xs sm:text-sm shadow-sm cursor-pointer whitespace-nowrap"
              >
                <span>{activeBanner.cta}</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>

            <div className="absolute right-0 top-0 bottom-0 w-[44%] pointer-events-none">
              <LibertyBannerIllustration className="w-full h-full object-cover" />
            </div>

            {/* Banner Dots */}
            <div className="absolute bottom-2.5 left-1/2 -translate-x-1/2 flex items-center gap-1.5 z-10">
              {BANNER_SLIDES.map((s, idx) => (
                <button
                  key={s.quote}
                  type="button"
                  aria-label={`Banner slide ${idx + 1}`}
                  onClick={() => setBannerIdx(idx)}
                  className={`h-1.5 rounded-full transition-all cursor-pointer ${
                    idx === bannerIdx ? "w-4 bg-[#1D72F3]" : "w-1.5 bg-white/80"
                  }`}
                />
              ))}
            </div>
          </div>

          {/* AI Conversation Practice Featured Card */}
          <button
            type="button"
            onClick={() => onNavigate("speaking")}
            className="w-full bg-white rounded-2xl p-4 border border-[#E6ECF5] shadow-xs flex items-center justify-between gap-3 hover:border-[#1D72F3]/40 transition-colors cursor-pointer text-left"
          >
            <div className="flex items-center gap-3.5 min-w-0">
              <RobotBuddyAvatar className="w-12 h-12 shrink-0" />
              <div className="min-w-0">
                <p className="text-sm sm:text-base font-bold text-[#0F2942] truncate">
                  AI Conversation Practice
                </p>
                <p className="text-xs sm:text-sm text-[#5B728D] truncate">
                  Latih percakapan dengan AI
                </p>
              </div>
            </div>
            <ChevronRight className="w-5 h-5 text-[#7D92AB] shrink-0" />
          </button>
        </div>

        {/* Right Column: Menu Pembelajaran & Pelacakan Progres Harian */}
        <div className="lg:col-span-6 space-y-4">
          <div className="bg-white rounded-2xl p-4 sm:p-5 border border-[#E6ECF5] shadow-xs">
            <div className="flex items-center justify-between mb-3.5">
              <h2 className="text-base font-bold text-[#0F2942]">
                Menu Pembelajaran
              </h2>
              <button
                type="button"
                onClick={() => onNavigate("courses")}
                className="text-xs font-semibold text-[#1D72F3] hover:underline flex items-center gap-0.5 cursor-pointer whitespace-nowrap"
              >
                <span>Lihat Semua</span>
                <ChevronRight className="w-3.5 h-3.5" />
              </button>
            </div>

            <div className="grid grid-cols-3 gap-3">
              {learningModules.map((mod) => {
                const Icon = mod.icon;
                return (
                  <button
                    key={mod.id}
                    type="button"
                    onClick={mod.onClick}
                    className="group rounded-2xl p-3 border border-[#EDF2F9] bg-[#FAFBFD] hover:bg-white hover:border-[#1D72F3]/35 hover:shadow-xs transition-all flex flex-col items-center justify-center gap-2 min-h-[96px] cursor-pointer"
                  >
                    <div
                      className={`w-11 h-11 rounded-xl ${mod.bg} flex items-center justify-center group-hover:scale-105 transition-transform`}
                    >
                      <Icon className={`w-5 h-5 ${mod.iconColor}`} />
                    </div>
                    <span className="text-xs font-semibold text-[#0F2942] whitespace-nowrap">
                      {mod.label}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Daily Progress Quick Tracker Card */}
          <div className="bg-white rounded-2xl p-4 sm:p-5 border border-[#E6ECF5] shadow-xs space-y-3">
            <div className="flex items-center justify-between gap-2">
              <div className="flex items-center gap-2">
                <Sparkles className="w-4 h-4 text-[#1D72F3]" />
                <h3 className="text-sm font-bold text-[#0F2942]">
                  Pelacakan Progres Harian
                </h3>
              </div>
              <span className="text-xs font-semibold text-[#1D72F3] tabular-nums">
                {progress.dailyStudyMinutes}/{progress.dailyGoalMinutes} menit
              </span>
            </div>

            <div className="w-full h-2.5 bg-[#E9EFF8] rounded-full overflow-hidden">
              <div
                className="h-full bg-[#1D72F3] rounded-full transition-all duration-300"
                style={{ width: `${dailyPercent}%` }}
              />
            </div>

            <div className="flex items-center justify-between text-xs text-[#5B728D]">
              <span className="flex items-center gap-1.5">
                <CheckCircle2 className="w-3.5 h-3.5 text-[#10B981]" />
                <span className="tabular-nums">{missionsDone}/5 misi harian selesai</span>
              </span>
              <button
                type="button"
                onClick={() => onNavigate("progress")}
                className="font-semibold text-[#0F2942] hover:text-[#1D72F3] cursor-pointer whitespace-nowrap"
              >
                Detail Progres →
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
