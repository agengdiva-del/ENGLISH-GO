import React from "react";
import {
  ArrowLeft,
  ArrowRight,
  BookOpen,
  FileText,
  Headphones,
  Mic,
  PenTool,
  Zap,
} from "lucide-react";
import type { AppScreen, LearningProgressState, QuizCategory } from "../types";

interface CoursesScreenProps {
  progress: LearningProgressState;
  onBack: () => void;
  onNavigate: (screen: AppScreen) => void;
  onStartQuiz: (category: QuizCategory) => void;
}

export function CoursesScreen({
  progress,
  onBack,
  onNavigate,
  onStartQuiz,
}: CoursesScreenProps) {
  const courses = [
    {
      id: "vocab",
      title: "Vocabulary Builder",
      subtitle: "10 Kosakata Harian + Kuis Sinonim & Konteks",
      score: progress.skillScores.vocabulary,
      bg: "bg-[#EBF3FF]",
      accent: "text-[#1D72F3]",
      barColor: "bg-[#1D72F3]",
      icon: BookOpen,
      cta: "Buka Flashcard",
      onPrimary: () => onNavigate("vocabulary"),
      onQuiz: () => onStartQuiz("vocabulary"),
    },
    {
      id: "grammar",
      title: "Grammar Mastery",
      subtitle: "Simple Present, Past Tense, Articles & Prepositions",
      score: progress.skillScores.grammar,
      bg: "bg-[#F3E8FF]",
      accent: "text-[#7C3AED]",
      barColor: "bg-[#7C3AED]",
      icon: FileText,
      cta: "Mulai Kuis",
      onPrimary: () => onStartQuiz("grammar"),
    },
    {
      id: "speaking",
      title: "Speaking & AI Conversation",
      subtitle: "AI Chat, Role Play Kafe/Wawancara & Pronunciation",
      score: progress.skillScores.speaking,
      bg: "bg-[#FCE7F3]",
      accent: "text-[#EC4899]",
      barColor: "bg-[#EC4899]",
      icon: Mic,
      cta: "Latih Bicara",
      onPrimary: () => onNavigate("speaking"),
    },
    {
      id: "listening",
      title: "Listening Comprehension",
      subtitle: "Audio Percakapan Native (1.0x & 0.75x) + Kuis",
      score: progress.skillScores.listening,
      bg: "bg-[#D1FAE5]",
      accent: "text-[#10B981]",
      barColor: "bg-[#10B981]",
      icon: Headphones,
      cta: "Mulai Audio",
      onPrimary: () => onStartQuiz("listening"),
    },
    {
      id: "reading",
      title: "Reading Comprehension",
      subtitle: "Artikel Singkat Praktis & Uji Pemahaman Bacaan",
      score: progress.skillScores.reading,
      bg: "bg-[#FFEDD5]",
      accent: "text-[#F97316]",
      barColor: "bg-[#F97316]",
      icon: BookOpen,
      cta: "Baca & Jawab",
      onPrimary: () => onStartQuiz("reading"),
    },
    {
      id: "writing",
      title: "Writing Sentence Lab",
      subtitle: "Susun Kata Interaktif & Koreksi Kalimat AI",
      score: progress.skillScores.writing,
      bg: "bg-[#E0F2FE]",
      accent: "text-[#0EA5E9]",
      barColor: "bg-[#0EA5E9]",
      icon: PenTool,
      cta: "Mulai Menulis",
      onPrimary: () => onStartQuiz("writing"),
    },
  ];

  return (
    <div className="space-y-5 pb-6">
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
          Kursus &amp; Kuis Interaktif
        </h1>
        <div className="w-[44px]" />
      </div>

      {/* Featured Mixed Daily Quiz Banner */}
      <div className="bg-gradient-to-r from-[#1D72F3] to-[#2563EB] rounded-3xl p-5 sm:p-6 text-white flex flex-col sm:flex-row sm:items-center justify-between gap-4 shadow-md shadow-[#1D72F3]/15">
        <div className="space-y-1">
          <div className="inline-flex items-center gap-1.5 text-xs font-bold text-[#FDE047]">
            <Zap className="w-4 h-4 fill-[#FDE047]" />
            <span>Tantangan Campuran Hari Ini</span>
          </div>
          <h2 className="text-lg sm:text-xl font-extrabold">
            Daily Quick Quiz (5 Soal)
          </h2>
          <p className="text-xs sm:text-sm text-blue-100">
            Uji Vocabulary, Grammar, Listening, Reading, dan Writing dalam satu sesi singkat.
          </p>
        </div>

        <button
          type="button"
          onClick={() => onStartQuiz("daily")}
          className="min-h-[46px] px-5 rounded-full bg-[#F7C631] hover:bg-[#eab820] text-[#0F2942] font-bold text-sm flex items-center justify-center gap-2 shrink-0 cursor-pointer whitespace-nowrap"
        >
          <span>Mulai Kuis</span>
          <ArrowRight className="w-4 h-4" />
        </button>
      </div>

      {/* Course Cards Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {courses.map((course) => {
          const Icon = course.icon;
          return (
            <div
              key={course.id}
              className="bg-white rounded-3xl border border-[#E6ECF5] p-5 shadow-2xs flex flex-col justify-between gap-4"
            >
              <div className="flex items-start gap-3.5">
                <div
                  className={`w-12 h-12 rounded-2xl ${course.bg} flex items-center justify-center shrink-0`}
                >
                  <Icon className={`w-6 h-6 ${course.accent}`} />
                </div>
                <div className="min-w-0 flex-1">
                  <div className="flex items-center justify-between gap-2">
                    <h3 className="text-base font-bold text-[#0F2942] truncate">
                      {course.title}
                    </h3>
                    <span className="text-xs font-extrabold text-[#0F2942] tabular-nums">
                      {course.score}%
                    </span>
                  </div>
                  <p className="text-xs text-[#5B728D] mt-0.5 leading-relaxed">
                    {course.subtitle}
                  </p>
                </div>
              </div>

              <div className="space-y-3">
                <div className="w-full h-2 bg-[#EEF4FC] rounded-full overflow-hidden">
                  <div
                    className={`h-full ${course.barColor} rounded-full transition-all duration-300`}
                    style={{ width: `${course.score}%` }}
                  />
                </div>

                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={course.onPrimary}
                    className="flex-1 min-h-[42px] rounded-xl bg-[#F6F8FC] hover:bg-[#EBF3FF] text-[#0F2942] hover:text-[#1D72F3] font-bold text-xs sm:text-sm transition-colors cursor-pointer"
                  >
                    {course.cta}
                  </button>
                  {course.onQuiz && (
                    <button
                      type="button"
                      onClick={course.onQuiz}
                      className="min-h-[42px] px-4 rounded-xl bg-[#1D72F3] hover:bg-[#155ED0] text-white font-bold text-xs sm:text-sm transition-colors cursor-pointer whitespace-nowrap"
                    >
                      Kuis
                    </button>
                  )}
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
