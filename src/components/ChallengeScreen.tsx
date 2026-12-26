import React, { useMemo, useState } from "react";
import {
  ArrowLeft,
  CheckCircle2,
  ChevronRight,
  Crown,
  Flame,
  Trophy,
} from "lucide-react";
import {
  ACHIEVEMENTS,
  DAILY_MISSIONS,
  LEADERBOARD_SEED,
} from "../data/learningData";
import type {
  AppScreen,
  DailyMission,
  LearningProgressState,
  QuizCategory,
} from "../types";
import { AchievementShield, OwlProgressBanner } from "./Illustrations";

interface ChallengeScreenProps {
  progress: LearningProgressState;
  initialTab?: "challenge" | "leaderboard";
  onBack: () => void;
  onNavigate: (screen: AppScreen) => void;
  onStartQuiz: (category: QuizCategory) => void;
}

export function ChallengeScreen({
  progress,
  initialTab = "challenge",
  onBack,
  onNavigate,
  onStartQuiz,
}: ChallengeScreenProps) {
  const [activeTab, setActiveTab] = useState<"challenge" | "leaderboard">(
    initialTab
  );
  const [showAllAchievements, setShowAllAchievements] = useState(false);

  const completedCount = progress.completedMissionIds.length;
  const missionPct = Math.min(100, Math.round((completedCount / 5) * 100));

  const rankedLeaderboard = useMemo(() => {
    const combined = [
      ...LEADERBOARD_SEED.map((item) => ({ ...item, isUser: false })),
      {
        name: `${progress.learnerName} (Kamu)`,
        xp: progress.xp,
        streak: progress.streakDays,
        level: progress.levelName,
        isUser: true,
      },
    ];
    return combined
      .sort((a, b) => b.xp - a.xp)
      .map((entry, idx) => ({ ...entry, rank: idx + 1 }));
  }, [progress.learnerName, progress.levelName, progress.streakDays, progress.xp]);

  const handleLaunchMission = (mission: DailyMission) => {
    if (mission.actionType === "vocabulary") {
      onNavigate("vocabulary");
    } else if (mission.actionType === "speaking") {
      onNavigate("speaking");
    } else if (mission.quizCategory) {
      onStartQuiz(mission.quizCategory);
    }
  };

  return (
    <div className="space-y-5 pb-6">
      {/* Top Bar */}
      <div className="flex items-center justify-between">
        <button
          type="button"
          onClick={onBack}
          className="min-w-[44px] min-h-[44px] rounded-xl flex items-center justify-center text-[#0F2942] hover:bg-white transition-colors cursor-pointer"
          aria-label="Kembali"
        >
          <ArrowLeft className="w-5 h-5" />
        </button>
        <h1 className="text-base sm:text-lg font-bold text-[#0F2942]">
          Challenge &amp; Peringkat
        </h1>
        <span className="text-xs font-bold text-[#0F2942] bg-[#FEF9E2] px-2.5 py-1.5 rounded-xl tabular-nums">
          {progress.xp} XP
        </span>
      </div>

      {/* Segmented Toggle matching Screen 6 */}
      <div className="grid grid-cols-2 gap-1.5 p-1 bg-white rounded-2xl border border-[#E6ECF5]">
        <button
          type="button"
          onClick={() => setActiveTab("challenge")}
          className={`min-h-[42px] rounded-xl text-xs sm:text-sm font-bold transition-all cursor-pointer whitespace-nowrap ${
            activeTab === "challenge"
              ? "bg-[#1D72F3] text-white shadow-xs"
              : "text-[#5B728D] hover:text-[#0F2942]"
          }`}
        >
          Daily Challenge
        </button>
        <button
          type="button"
          onClick={() => setActiveTab("leaderboard")}
          className={`min-h-[42px] rounded-xl text-xs sm:text-sm font-bold transition-all cursor-pointer whitespace-nowrap ${
            activeTab === "leaderboard"
              ? "bg-[#1D72F3] text-white shadow-xs"
              : "text-[#5B728D] hover:text-[#0F2942]"
          }`}
        >
          Leaderboard
        </button>
      </div>

      {activeTab === "challenge" ? (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-start">
          {/* Left Column: Daily Challenge & Missions */}
          <div className="lg:col-span-6 space-y-4">
            {/* Daily Challenge Card */}
            <div className="bg-white rounded-3xl border border-[#E6ECF5] p-5 shadow-xs space-y-4">
              <div className="flex items-center justify-between gap-3">
                <div className="flex items-center gap-3.5">
                  <div className="w-12 h-12 rounded-2xl bg-[#FEF9E2] flex items-center justify-center shrink-0">
                    <Trophy className="w-6 h-6 text-[#EAB308]" />
                  </div>
                  <div>
                    <h2 className="text-base font-bold text-[#0F2942]">
                      Daily Challenge
                    </h2>
                    <p className="text-xs sm:text-sm text-[#5B728D]">
                      Selesaikan 5 latihan hari ini!
                    </p>
                  </div>
                </div>
                <ChevronRight className="w-5 h-5 text-[#7D92AB] shrink-0" />
              </div>

              <div className="flex items-center gap-3">
                <div className="flex-1 h-2.5 bg-[#DCE7F7] rounded-full overflow-hidden">
                  <div
                    className="h-full bg-[#1D72F3] rounded-full transition-all duration-300"
                    style={{ width: `${missionPct}%` }}
                  />
                </div>
                <span className="text-sm font-bold text-[#0F2942] tabular-nums">
                  {completedCount}/5
                </span>
              </div>

              {/* Interactive Mission List */}
              <div className="space-y-2 pt-1">
                {DAILY_MISSIONS.map((mission) => {
                  const done = progress.completedMissionIds.includes(mission.id);
                  return (
                    <button
                      key={mission.id}
                      type="button"
                      onClick={() => handleLaunchMission(mission)}
                      className={`w-full rounded-2xl border p-3.5 flex items-center justify-between gap-3 text-left transition-all cursor-pointer ${
                        done
                          ? "bg-[#ECFDF5]/60 border-[#A7F3D0]"
                          : "bg-[#FAFBFD] border-[#E6ECF5] hover:border-[#1D72F3]/50 hover:bg-white"
                      }`}
                    >
                      <div className="flex items-center gap-3 min-w-0">
                        <CheckCircle2
                          className={`w-5 h-5 shrink-0 ${
                            done ? "text-[#10B981]" : "text-[#CBD5E1]"
                          }`}
                        />
                        <div className="min-w-0">
                          <p className="text-xs sm:text-sm font-bold text-[#0F2942] truncate">
                            {mission.title}
                          </p>
                          <p className="text-xs text-[#5B728D] truncate">
                            {mission.subtitle}
                          </p>
                        </div>
                      </div>
                      <span className="text-xs font-bold text-[#1D72F3] shrink-0 tabular-nums">
                        +{mission.xpReward} XP
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>
          </div>

          {/* Right Column: Pencapaian Saya & Practice Makes Progress Banner */}
          <div className="lg:col-span-6 space-y-4">
            <div className="bg-white rounded-3xl border border-[#E6ECF5] p-5 shadow-xs space-y-4">
              <div className="flex items-center justify-between">
                <h2 className="text-base font-bold text-[#0F2942]">
                  Pencapaian Saya
                </h2>
                <button
                  type="button"
                  onClick={() => setShowAllAchievements((v) => !v)}
                  className="text-xs font-semibold text-[#1D72F3] hover:underline flex items-center gap-0.5 cursor-pointer whitespace-nowrap"
                >
                  <span>{showAllAchievements ? "Ringkas" : "Lihat Semua"}</span>
                  <ChevronRight className="w-3.5 h-3.5" />
                </button>
              </div>

              <div className="grid grid-cols-4 gap-2">
                {ACHIEVEMENTS.map((ach) => (
                  <div
                    key={ach.id}
                    className="flex flex-col items-center text-center gap-1.5"
                    title={ach.description}
                  >
                    <AchievementShield
                      variant={ach.variant}
                      unlocked={ach.unlockedByDefault}
                    />
                    <span className="text-[11px] sm:text-xs font-semibold text-[#0F2942] leading-tight">
                      {ach.title}
                    </span>
                  </div>
                ))}
              </div>

              {showAllAchievements && (
                <div className="pt-3 border-t border-[#EDF2F9] space-y-2">
                  {ACHIEVEMENTS.map((ach) => (
                    <div
                      key={`detail-${ach.id}`}
                      className="text-xs text-[#4B6480] flex items-center justify-between bg-[#F6F8FC] rounded-xl px-3 py-2"
                    >
                      <strong className="text-[#0F2942]">{ach.title}</strong>
                      <span>{ach.description}</span>
                    </div>
                  ))}
                </div>
              )}
            </div>

            {/* Motivational Owl Banner matching Screen 6 */}
            <div className="rounded-3xl overflow-hidden border border-[#E6ECF5] bg-white shadow-xs">
              <OwlProgressBanner className="w-full" />
            </div>
          </div>
        </div>
      ) : (
        /* Leaderboard View */
        <div className="max-w-2xl mx-auto bg-white rounded-3xl border border-[#E6ECF5] p-5 sm:p-6 shadow-xs space-y-4">
          <div className="flex items-center justify-between">
            <div>
              <h2 className="text-base font-bold text-[#0F2942]">
                Peringkat Mingguan
              </h2>
              <p className="text-xs text-[#5B728D]">
                Kumpulkan XP dari kuis &amp; latihan harian untuk naik peringkat
              </p>
            </div>
            <Crown className="w-6 h-6 text-[#F7C631]" />
          </div>

          <div className="space-y-2.5">
            {rankedLeaderboard.map((entry) => (
              <div
                key={entry.name}
                className={`rounded-2xl border p-3.5 flex items-center justify-between gap-3 ${
                  entry.isUser
                    ? "bg-[#EBF3FF] border-[#1D72F3]"
                    : "bg-[#FAFBFD] border-[#E6ECF5]"
                }`}
              >
                <div className="flex items-center gap-3 min-w-0">
                  <span
                    className={`w-8 h-8 rounded-xl flex items-center justify-center text-sm font-extrabold tabular-nums shrink-0 ${
                      entry.rank === 1
                        ? "bg-[#FEF08A] text-[#854D0E]"
                        : entry.rank === 2
                          ? "bg-[#E2E8F0] text-[#334155]"
                          : entry.rank === 3
                            ? "bg-[#FED7AA] text-[#9A3412]"
                            : "bg-white text-[#5B728D] border border-[#E6ECF5]"
                    }`}
                  >
                    {entry.rank}
                  </span>
                  <div className="min-w-0">
                    <p className="text-sm font-bold text-[#0F2942] truncate">
                      {entry.name}
                    </p>
                    <p className="text-xs text-[#5B728D]">
                      {entry.level} ·{" "}
                      <span className="inline-flex items-center gap-0.5 text-[#EA580C]">
                        <Flame className="w-3 h-3 fill-[#F97316]" />
                        {entry.streak} hari
                      </span>
                    </p>
                  </div>
                </div>
                <span className="text-sm font-extrabold text-[#1D72F3] tabular-nums shrink-0">
                  {entry.xp} XP
                </span>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
