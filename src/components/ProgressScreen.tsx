import React, { useState } from "react";
import {
  ArrowLeft,
  BarChart3,
  Check,
  CheckCircle2,
  ChevronRight,
  Clock,
  Pencil,
  Target,
  X,
} from "lucide-react";
import { DAILY_MISSIONS } from "../data/learningData";
import type { LearningProgressState } from "../types";
import { PWAInstallButton } from "./PWAInstallButton";

interface ProgressScreenProps {
  progress: LearningProgressState;
  onBack: () => void;
  onUpdateTarget: (
    type: LearningProgressState["targetExam"]["type"],
    goalScore: number,
    currentScore: number
  ) => void;
  onUpdateDailyGoal: (minutes: number) => void;
  onUpdateLearnerName: (name: string) => void;
  onResetProgress: () => void;
}

type ProgressTab = "keseluruhan" | "toefl-ielts" | "keterampilan";

function SkillRing({
  percentage,
  label,
  color,
  trackColor,
}: {
  percentage: number;
  label: string;
  color: string;
  trackColor: string;
}) {
  const radius = 28;
  const circumference = 2 * Math.PI * radius;
  const strokeDashoffset = circumference - (percentage / 100) * circumference;

  return (
    <div className="flex flex-col items-center gap-2">
      <div className="relative w-20 h-20 flex items-center justify-center">
        <svg className="w-full h-full -rotate-90" viewBox="0 0 72 72">
          <circle
            cx="36"
            cy="36"
            r={radius}
            fill="none"
            stroke={trackColor}
            strokeWidth="7"
          />
          <circle
            cx="36"
            cy="36"
            r={radius}
            fill="none"
            stroke={color}
            strokeWidth="7"
            strokeLinecap="round"
            strokeDasharray={circumference}
            strokeDashoffset={strokeDashoffset}
            className="transition-all duration-500"
          />
        </svg>
        <span className="absolute text-sm font-extrabold text-[#0F2942] tabular-nums">
          {percentage}%
        </span>
      </div>
      <span className="text-xs font-semibold text-[#5B728D] text-center">
        {label}
      </span>
    </div>
  );
}

export function ProgressScreen({
  progress,
  onBack,
  onUpdateTarget,
  onUpdateDailyGoal,
  onUpdateLearnerName,
  onResetProgress,
}: ProgressScreenProps) {
  const [activeTab, setActiveTab] = useState<ProgressTab>("keseluruhan");
  const [showTargetModal, setShowTargetModal] = useState(false);
  const [showLevelDetail, setShowLevelDetail] = useState(false);
  const [isEditingName, setIsEditingName] = useState(false);
  const [draftName, setDraftName] = useState(progress.learnerName);
  const [confirmReset, setConfirmReset] = useState(false);

  const [draftExamType, setDraftExamType] = useState(progress.targetExam.type);
  const [draftGoalScore, setDraftGoalScore] = useState(progress.targetExam.goalScore);
  const [draftCurrentScore, setDraftCurrentScore] = useState(progress.targetExam.currentScore);

  const targetPercent = Math.min(
    100,
    Math.round((progress.targetExam.currentScore / Math.max(1, progress.targetExam.goalScore)) * 100)
  );
  const maxWeeklyHours = Math.max(
    2.5,
    ...progress.weeklyActivity.map((d) => d.hours)
  );
  const totalWeeklyHours = progress.weeklyActivity
    .reduce((sum, d) => sum + d.hours, 0)
    .toFixed(1);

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
          Progress Belajar
        </h1>
        <span className="text-xs font-bold text-[#1D72F3] bg-[#EBF3FF] px-2.5 py-1.5 rounded-xl tabular-nums">
          {progress.xp} XP
        </span>
      </div>

      {/* Segmented Tabs matching Screen 5 */}
      <div className="grid grid-cols-3 gap-1.5 p-1 bg-white rounded-2xl border border-[#E6ECF5]">
        {(
          [
            { id: "keseluruhan", label: "Keseluruhan" },
            { id: "toefl-ielts", label: "TOEFL/IELTS" },
            { id: "keterampilan", label: "Keterampilan" },
          ] as const
        ).map((tab) => (
          <button
            key={tab.id}
            type="button"
            onClick={() => setActiveTab(tab.id)}
            className={`min-h-[40px] rounded-xl text-xs sm:text-sm font-bold transition-all cursor-pointer whitespace-nowrap ${
              activeTab === tab.id
                ? "bg-[#1D72F3] text-white shadow-xs"
                : "text-[#5B728D] hover:text-[#0F2942]"
            }`}
          >
            {tab.label}
          </button>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-start">
        {/* Left Column */}
        <div className="lg:col-span-6 space-y-4">
          {/* Profil Pengguna & App Icon Card */}
          <div className="bg-white rounded-3xl border border-[#E6ECF5] p-4 sm:p-5 shadow-xs flex items-center justify-between gap-3">
            <div className="flex items-center gap-3 min-w-0 flex-1">
              <img
                src="/app-logo.png"
                alt="EnglishGo"
                className="w-12 h-12 rounded-2xl object-cover shadow-xs shrink-0"
                referrerPolicy="no-referrer"
              />
              {isEditingName ? (
                <form
                  onSubmit={(e) => {
                    e.preventDefault();
                    onUpdateLearnerName(draftName);
                    setIsEditingName(false);
                  }}
                  className="flex items-center gap-2 flex-1 min-w-0"
                >
                  <input
                    type="text"
                    value={draftName}
                    onChange={(e) => setDraftName(e.target.value)}
                    maxLength={32}
                    autoFocus
                    className="flex-1 min-w-0 min-h-[36px] rounded-xl border border-[#1D72F3] px-3 text-sm font-bold text-[#0F2942] focus:outline-none"
                    placeholder="Nama kamu..."
                  />
                  <button
                    type="submit"
                    aria-label="Simpan nama"
                    className="min-w-[36px] min-h-[36px] rounded-xl bg-[#1D72F3] text-white flex items-center justify-center cursor-pointer shrink-0"
                  >
                    <Check className="w-4 h-4" />
                  </button>
                </form>
              ) : (
                <div className="min-w-0">
                  <p className="text-xs text-[#5B728D]">Profil Belajar</p>
                  <p className="text-base font-extrabold text-[#0F2942] truncate">
                    {progress.learnerName}
                  </p>
                </div>
              )}
            </div>
            {!isEditingName && (
              <button
                type="button"
                onClick={() => {
                  setDraftName(progress.learnerName);
                  setIsEditingName(true);
                }}
                className="min-h-[36px] px-3 rounded-xl bg-[#F6F8FC] hover:bg-[#EBF3FF] text-[#1D72F3] text-xs font-semibold flex items-center gap-1.5 cursor-pointer shrink-0"
              >
                <Pencil className="w-3.5 h-3.5" />
                <span>Ubah Nama</span>
              </button>
            )}
          </div>

          <PWAInstallButton />

          {/* Target Saya Card */}
          <div className="bg-white rounded-3xl border border-[#E6ECF5] p-5 shadow-xs space-y-3.5">
            <div className="flex items-center justify-between gap-2">
              <div className="flex items-center gap-3">
                <div className="w-11 h-11 rounded-2xl bg-[#EBF3FF] flex items-center justify-center shrink-0">
                  <Target className="w-6 h-6 text-[#1D72F3]" />
                </div>
                <div>
                  <p className="text-xs text-[#5B728D]">Target Saya</p>
                  <p className="text-lg font-extrabold text-[#0F2942]">
                    {progress.targetExam.type}
                  </p>
                </div>
              </div>

              <button
                type="button"
                onClick={() => {
                  setDraftExamType(progress.targetExam.type);
                  setDraftGoalScore(progress.targetExam.goalScore);
                  setDraftCurrentScore(progress.targetExam.currentScore);
                  setShowTargetModal(true);
                }}
                className="text-xs font-semibold text-[#1D72F3] hover:underline flex items-center gap-0.5 cursor-pointer whitespace-nowrap"
              >
                <span>Ubah Target</span>
                <ChevronRight className="w-4 h-4" />
              </button>
            </div>

            <div className="flex items-center gap-3">
              <div className="flex-1 h-2.5 bg-[#DCE7F7] rounded-full overflow-hidden">
                <div
                  className="h-full bg-[#1D72F3] rounded-full transition-all duration-300"
                  style={{ width: `${targetPercent}%` }}
                />
              </div>
              <span className="text-sm font-bold text-[#0F2942] tabular-nums">
                {progress.targetExam.currentScore.toFixed(1)} /{" "}
                {progress.targetExam.goalScore.toFixed(1)}
              </span>
            </div>

            <p className="text-xs text-[#5B728D]">
              Terus belajar untuk mencapai targetmu!
            </p>
          </div>

          {/* Progress Keterampilan Card */}
          <div className="bg-white rounded-3xl border border-[#E6ECF5] p-5 shadow-xs space-y-4">
            <h2 className="text-base font-bold text-[#0F2942]">
              Progress Keterampilan
            </h2>

            <div className="grid grid-cols-4 gap-2">
              <SkillRing
                percentage={progress.skillScores.vocabulary}
                label="Vocabulary"
                color="#1D72F3"
                trackColor="#DCE7F7"
              />
              <SkillRing
                percentage={progress.skillScores.grammar}
                label="Grammar"
                color="#8B5CF6"
                trackColor="#EDE9FE"
              />
              <SkillRing
                percentage={progress.skillScores.listening}
                label="Listening"
                color="#10B981"
                trackColor="#D1FAE5"
              />
              <SkillRing
                percentage={progress.skillScores.speaking}
                label="Speaking"
                color="#F59E0B"
                trackColor="#FEF3C7"
              />
            </div>

            {activeTab === "keterampilan" && (
              <div className="pt-3 border-t border-[#EDF2F9] grid grid-cols-2 gap-3">
                <div className="bg-[#F6F8FC] rounded-2xl p-3">
                  <p className="text-xs text-[#5B728D]">Reading Comprehension</p>
                  <p className="text-lg font-extrabold text-[#F97316] tabular-nums mt-0.5">
                    {progress.skillScores.reading}%
                  </p>
                </div>
                <div className="bg-[#F6F8FC] rounded-2xl p-3">
                  <p className="text-xs text-[#5B728D]">Writing Builder</p>
                  <p className="text-lg font-extrabold text-[#0EA5E9] tabular-nums mt-0.5">
                    {progress.skillScores.writing}%
                  </p>
                </div>
              </div>
            )}
          </div>

          {/* Level Saat Ini Card */}
          <div className="bg-white rounded-3xl border border-[#E6ECF5] p-4 sm:p-5 shadow-xs flex items-center justify-between gap-3">
            <div className="flex items-center gap-3">
              <div className="w-11 h-11 rounded-2xl bg-[#FEF9E2] flex items-center justify-center shrink-0">
                <BarChart3 className="w-6 h-6 text-[#F59E0B]" />
              </div>
              <div>
                <p className="text-xs text-[#5B728D]">Level Saat Ini</p>
                <p className="text-base font-extrabold text-[#0F2942]">
                  {progress.levelName}
                </p>
              </div>
            </div>

            <button
              type="button"
              onClick={() => setShowLevelDetail((v) => !v)}
              className="text-xs font-semibold text-[#1D72F3] hover:underline flex items-center gap-0.5 cursor-pointer whitespace-nowrap"
            >
              <span>{showLevelDetail ? "Tutup Detail" : "Lihat Detail"}</span>
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>

          {showLevelDetail && (
            <div className="bg-white rounded-2xl border border-[#DCE7F7] p-4 text-xs sm:text-sm text-[#4B6480] space-y-2">
              <p className="font-bold text-[#0F2942]">
                Jenjang Level EnglishGo (Total {progress.xp} XP)
              </p>
              <div className="grid grid-cols-2 gap-2 text-xs">
                <div className="p-2.5 rounded-xl bg-[#F6F8FC]">Beginner: 0 – 1.799 XP</div>
                <div className="p-2.5 rounded-xl bg-[#F6F8FC]">Intermediate: 1.800+ XP</div>
                <div className="p-2.5 rounded-xl bg-[#F6F8FC]">Upper-Int: 2.400+ XP</div>
                <div className="p-2.5 rounded-xl bg-[#F6F8FC]">Advanced: 3.200+ XP</div>
              </div>
            </div>
          )}
        </div>

        {/* Right Column: Aktivitas Mingguan & Pelacakan Harian */}
        <div className="lg:col-span-6 space-y-4">
          {/* Aktivitas Mingguan Bar Chart matching Screen 5 */}
          <div className="bg-white rounded-3xl border border-[#E6ECF5] p-5 shadow-xs space-y-4">
            <div className="flex items-center justify-between">
              <div>
                <h2 className="text-base font-bold text-[#0F2942]">
                  Aktivitas Mingguan
                </h2>
                <p className="text-xs text-[#5B728D] tabular-nums">
                  Total minggu ini: {totalWeeklyHours} jam
                </p>
              </div>
              <span className="inline-flex items-center gap-1 text-xs font-semibold text-[#5B728D]">
                <Clock className="w-3.5 h-3.5 text-[#1D72F3]" />
                <span>jam</span>
              </span>
            </div>

            <div className="h-44 flex items-end justify-between gap-2 pt-4 px-1">
              {progress.weeklyActivity.map((item) => {
                const heightPct = Math.max(
                  14,
                  Math.round((item.hours / maxWeeklyHours) * 100)
                );
                return (
                  <div
                    key={item.day}
                    className="flex-1 flex flex-col items-center gap-2 h-full justify-end group"
                  >
                    <span className="text-[11px] font-bold text-[#1D72F3] opacity-0 group-hover:opacity-100 transition-opacity tabular-nums">
                      {item.hours}j
                    </span>
                    <div className="w-full max-w-[26px] h-28 bg-[#EEF4FC] rounded-full flex items-end overflow-hidden">
                      <div
                        className="w-full bg-gradient-to-t from-[#1D72F3] to-[#60A5FA] rounded-full transition-all duration-500"
                        style={{ height: `${heightPct}%` }}
                        title={`${item.day}: ${item.hours} jam (${item.xp} XP)`}
                      />
                    </div>
                    <span className="text-xs font-medium text-[#5B728D]">
                      {item.day}
                    </span>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Target Menit Harian & Checklist */}
          <div className="bg-white rounded-3xl border border-[#E6ECF5] p-5 shadow-xs space-y-4">
            <div className="flex items-center justify-between gap-2">
              <h2 className="text-base font-bold text-[#0F2942]">
                Target Belajar Harian
              </h2>
              <span className="text-xs font-bold text-[#1D72F3] tabular-nums">
                {progress.dailyStudyMinutes}/{progress.dailyGoalMinutes} menit
              </span>
            </div>

            <div className="flex items-center gap-2">
              {[15, 30, 45, 60].map((mins) => (
                <button
                  key={mins}
                  type="button"
                  onClick={() => onUpdateDailyGoal(mins)}
                  className={`flex-1 py-2 rounded-xl text-xs font-bold border transition-colors cursor-pointer tabular-nums ${
                    progress.dailyGoalMinutes === mins
                      ? "bg-[#1D72F3] border-[#1D72F3] text-white"
                      : "bg-[#F6F8FC] border-[#E6ECF5] text-[#5B728D] hover:text-[#0F2942]"
                  }`}
                >
                  {mins} mnt
                </button>
              ))}
            </div>

            <div className="space-y-2 pt-1">
              {DAILY_MISSIONS.map((m) => {
                const done = progress.completedMissionIds.includes(m.id);
                return (
                  <div
                    key={m.id}
                    className="flex items-center justify-between text-xs py-1.5 border-b border-[#F1F5F9] last:border-none"
                  >
                    <span className={done ? "text-[#0F2942] font-medium" : "text-[#7D92AB]"}>
                      {m.title}
                    </span>
                    <span
                      className={`inline-flex items-center gap-1 font-bold ${
                        done ? "text-[#10B981]" : "text-[#94A3B8]"
                      }`}
                    >
                      {done && <CheckCircle2 className="w-3.5 h-3.5" />}
                      <span>{done ? "Selesai" : "Belum"}</span>
                    </span>
                  </div>
                );
              })}
            </div>

            {activeTab === "toefl-ielts" && (
              <div className="bg-[#EBF3FF] rounded-2xl p-3.5 text-xs text-[#0F2942] leading-relaxed">
                Estimasi kesiapan {progress.targetExam.type}:{" "}
                <strong>{progress.targetExam.currentScore.toFixed(1)}</strong> dari target{" "}
                <strong>{progress.targetExam.goalScore.toFixed(1)}</strong>. Selesaikan kuis
                Reading dan Listening untuk menaikkan skor prediksi lebih cepat.
              </div>
            )}

            {confirmReset ? (
              <div className="flex items-center justify-between gap-2 bg-[#FEF2F2] border border-[#FECACA] rounded-2xl p-3">
                <span className="text-xs font-semibold text-[#991B1B]">
                  Reset semua progres ke awal?
                </span>
                <div className="flex items-center gap-2 shrink-0">
                  <button
                    type="button"
                    onClick={() => setConfirmReset(false)}
                    className="px-3 py-1.5 rounded-lg bg-white text-[#5B728D] text-xs font-bold border border-[#E6ECF5] cursor-pointer"
                  >
                    Batal
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      onResetProgress();
                      setConfirmReset(false);
                    }}
                    className="px-3 py-1.5 rounded-lg bg-[#DC2626] text-white text-xs font-bold cursor-pointer"
                  >
                    Ya, Reset
                  </button>
                </div>
              </div>
            ) : (
              <button
                type="button"
                onClick={() => setConfirmReset(true)}
                className="text-xs font-semibold text-[#7D92AB] hover:text-[#DC2626] transition-colors cursor-pointer"
              >
                Reset Progres ke Awal
              </button>
            )}
          </div>
        </div>
      </div>

      {/* Edit Target Modal */}
      {showTargetModal && (
        <div className="fixed inset-0 z-50 bg-black/40 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-white rounded-3xl max-w-md w-full p-6 space-y-4 shadow-xl">
            <div className="flex items-center justify-between">
              <h3 className="text-lg font-bold text-[#0F2942]">Ubah Target Belajar</h3>
              <button
                type="button"
                onClick={() => setShowTargetModal(false)}
                className="p-1 text-[#5B728D] hover:text-[#0F2942] cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="space-y-3">
              <div>
                <label className="block text-xs font-semibold text-[#5B728D] mb-1.5">
                  Jenis Target
                </label>
                <div className="grid grid-cols-2 gap-2">
                  {(["IELTS", "TOEFL", "Daily Fluency", "Business English"] as const).map(
                    (t) => (
                      <button
                        key={t}
                        type="button"
                        onClick={() => {
                          setDraftExamType(t);
                          if (t === "IELTS") {
                            setDraftCurrentScore(6.0);
                            setDraftGoalScore(8.0);
                          } else if (t === "TOEFL") {
                            setDraftCurrentScore(520);
                            setDraftGoalScore(600);
                          } else {
                            setDraftCurrentScore(65);
                            setDraftGoalScore(95);
                          }
                        }}
                        className={`py-2.5 px-3 rounded-xl text-xs font-bold border cursor-pointer ${
                          draftExamType === t
                            ? "bg-[#EBF3FF] border-[#1D72F3] text-[#1D72F3]"
                            : "bg-white border-[#E6ECF5] text-[#5B728D]"
                        }`}
                      >
                        {t}
                      </button>
                    )
                  )}
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-semibold text-[#5B728D] mb-1">
                    Skor Saat Ini
                  </label>
                  <input
                    type="number"
                    step="0.5"
                    value={draftCurrentScore}
                    onChange={(e) => setDraftCurrentScore(Number(e.target.value))}
                    className="w-full min-h-[42px] rounded-xl border border-[#DCE7F7] px-3 text-sm font-bold text-[#0F2942]"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-[#5B728D] mb-1">
                    Target Skor
                  </label>
                  <input
                    type="number"
                    step="0.5"
                    value={draftGoalScore}
                    onChange={(e) => setDraftGoalScore(Number(e.target.value))}
                    className="w-full min-h-[42px] rounded-xl border border-[#DCE7F7] px-3 text-sm font-bold text-[#0F2942]"
                  />
                </div>
              </div>
            </div>

            <button
              type="button"
              onClick={() => {
                onUpdateTarget(draftExamType, draftGoalScore, draftCurrentScore);
                setShowTargetModal(false);
              }}
              className="w-full min-h-[46px] rounded-full bg-[#1D72F3] hover:bg-[#155ED0] text-white font-bold text-sm cursor-pointer"
            >
              Simpan Target
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
