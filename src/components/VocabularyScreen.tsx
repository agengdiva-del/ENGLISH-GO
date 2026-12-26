import React, { useState } from "react";
import {
  ArrowLeft,
  ArrowRight,
  Bookmark,
  ChevronLeft,
  ChevronRight,
  HelpCircle,
  Star,
  Volume2,
} from "lucide-react";
import { DAILY_VOCABULARY } from "../data/learningData";
import type { LearningProgressState, QuizCategory } from "../types";
import { speakEnglish } from "../utils/speech";
import { NewOpportunitiesScene } from "./Illustrations";

interface VocabularyScreenProps {
  progress: LearningProgressState;
  onBack: () => void;
  onToggleSaved: (wordId: string) => void;
  onMarkLearned: (wordId: string) => void;
  onStartVocabQuiz: (category: QuizCategory) => void;
}

export function VocabularyScreen({
  progress,
  onBack,
  onToggleSaved,
  onMarkLearned,
  onStartVocabQuiz,
}: VocabularyScreenProps) {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [filterSavedOnly, setFilterSavedOnly] = useState(false);
  const [isSpeaking, setIsSpeaking] = useState(false);

  const wordPool = filterSavedOnly
    ? DAILY_VOCABULARY.filter((w) => progress.savedWordIds.includes(w.id))
    : DAILY_VOCABULARY;

  const safePool = wordPool.length > 0 ? wordPool : DAILY_VOCABULARY;
  const activeWord = safePool[currentIndex % safePool.length];
  const isSaved = progress.savedWordIds.includes(activeWord.id);

  const displayedCount = filterSavedOnly
    ? (currentIndex % safePool.length) + 1
    : Math.max(progress.learnedWordIds.length, currentIndex + 1);
  const totalCount = safePool.length;
  const ratio = Math.min(100, Math.round((displayedCount / totalCount) * 100));

  const handleSpeak = async (text: string) => {
    setIsSpeaking(true);
    await speakEnglish(text, 0.92);
    setIsSpeaking(false);
  };

  const handleNext = () => {
    onMarkLearned(activeWord.id);
    if (currentIndex < safePool.length - 1) {
      setCurrentIndex((i) => i + 1);
    } else {
      onStartVocabQuiz("vocabulary");
    }
  };

  const handlePrev = () => {
    setCurrentIndex((i) => (i > 0 ? i - 1 : safePool.length - 1));
  };

  const renderHighlightedExample = (sentence: string, target: string) => {
    const regex = new RegExp(`(${target}\\w*)`, "gi");
    const parts = sentence.split(regex);
    return parts.map((part, i) =>
      regex.test(part) ? (
        <span key={i} className="font-bold text-[#1D72F3]">
          {part}
        </span>
      ) : (
        <React.Fragment key={i}>{part}</React.Fragment>
      )
    );
  };

  return (
    <div className="space-y-4 pb-6">
      {/* Top Bar matching Reference */}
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
          Kosakata Harian
        </h1>
        <button
          type="button"
          onClick={() => {
            setFilterSavedOnly((v) => !v);
            setCurrentIndex(0);
          }}
          className={`min-h-[36px] px-3 rounded-lg text-xs font-semibold flex items-center gap-1.5 transition-colors cursor-pointer whitespace-nowrap ${
            filterSavedOnly
              ? "bg-[#FEF3C7] text-[#B45309]"
              : "bg-white border border-[#E6ECF5] text-[#5B728D] hover:text-[#0F2942]"
          }`}
        >
          <Bookmark className="w-3.5 h-3.5" />
          <span>Tersimpan ({progress.savedWordIds.length})</span>
        </button>
      </div>

      {/* Progress Row: 3/10 */}
      <div className="flex items-center gap-3">
        <div className="flex-1 h-2.5 bg-[#DCE7F7] rounded-full overflow-hidden">
          <div
            className="h-full bg-[#1D72F3] rounded-full transition-all duration-300"
            style={{ width: `${ratio}%` }}
          />
        </div>
        <span className="text-sm font-bold text-[#0F2942] tabular-nums">
          {displayedCount}/{totalCount}
        </span>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-stretch">
        {/* Flashcard Column */}
        <div className="lg:col-span-7 relative flex items-center">
          <button
            type="button"
            onClick={handlePrev}
            className="hidden sm:flex min-w-[40px] min-h-[40px] -ml-2 mr-1 rounded-full bg-white border border-[#E6ECF5] items-center justify-center text-[#5B728D] hover:text-[#1D72F3] shadow-xs cursor-pointer shrink-0"
            aria-label="Kata sebelumnya"
          >
            <ChevronLeft className="w-5 h-5" />
          </button>

          <div className="relative w-full bg-white rounded-3xl border border-[#E6ECF5] shadow-sm p-6 sm:p-7">
            {/* Yellow Star Ribbon Bookmark */}
            <button
              type="button"
              onClick={() => onToggleSaved(activeWord.id)}
              aria-label={isSaved ? "Hapus dari tersimpan" : "Simpan kosakata"}
              className="absolute -top-1 right-6 w-9 h-12 flex items-center justify-center cursor-pointer transition-transform active:scale-95"
            >
              <svg viewBox="0 0 36 48" className="w-full h-full drop-shadow-xs">
                <path
                  d="M0 0H36V46L18 36L0 46V0Z"
                  fill={isSaved ? "#F7C631" : "#E2E8F0"}
                />
              </svg>
              <Star
                className={`w-4 h-4 absolute top-3 ${
                  isSaved ? "text-white fill-white" : "text-[#64748B]"
                }`}
              />
            </button>

            {/* Word & Phonetics */}
            <div className="pr-10">
              <h2 className="text-3xl sm:text-4xl font-extrabold text-[#0F2942] tracking-tight">
                {activeWord.word}
              </h2>
              <div className="mt-2 flex items-center gap-2.5 flex-wrap">
                <span className="font-mono-phonetic text-sm sm:text-base text-[#5B728D]">
                  {activeWord.phonetic}
                </span>
                <button
                  type="button"
                  onClick={() => handleSpeak(activeWord.word)}
                  aria-label={`Dengarkan pengucapan ${activeWord.word}`}
                  className={`w-9 h-9 rounded-full flex items-center justify-center transition-colors cursor-pointer ${
                    isSpeaking
                      ? "bg-[#1D72F3] text-white"
                      : "bg-[#EBF3FF] text-[#1D72F3] hover:bg-[#DCEBFF]"
                  }`}
                >
                  <Volume2 className="w-4 h-4" />
                </button>
              </div>
            </div>

            {/* Part of Speech & Meaning */}
            <div className="mt-4 space-y-1.5">
              <span className="inline-block text-xs font-semibold text-[#5B728D] bg-[#F1F5F9] px-2.5 py-1 rounded-md">
                {activeWord.partOfSpeech}
              </span>
              <p className="text-lg sm:text-xl font-bold text-[#0F2942] pt-1">
                {activeWord.meaningId}
              </p>
            </div>

            {/* Example Card */}
            <div className="mt-5 bg-[#F6F8FC] rounded-2xl p-4 border border-[#E6ECF5] space-y-2">
              <div className="flex items-center justify-between">
                <span className="text-xs font-semibold text-[#5B728D]">
                  Example:
                </span>
                <button
                  type="button"
                  onClick={() => handleSpeak(activeWord.exampleEn)}
                  className="text-xs font-semibold text-[#1D72F3] hover:underline flex items-center gap-1 cursor-pointer"
                >
                  <Volume2 className="w-3.5 h-3.5" />
                  <span>Dengar Kalimat</span>
                </button>
              </div>
              <p className="text-sm sm:text-base text-[#0F2942] leading-relaxed">
                {renderHighlightedExample(activeWord.exampleEn, activeWord.word)}
              </p>
              <p className="text-xs text-[#5B728D] italic">
                “{activeWord.exampleId}”
              </p>
            </div>

            {/* Synonyms & Mobile Nav */}
            <div className="mt-4 flex items-center justify-between gap-2 text-xs text-[#5B728D]">
              <span>
                Sinonim:{" "}
                <strong className="text-[#0F2942] font-semibold">
                  {activeWord.synonyms.join(" · ")}
                </strong>
              </span>
              <div className="flex sm:hidden items-center gap-1">
                <button
                  type="button"
                  onClick={handlePrev}
                  className="w-9 h-9 rounded-lg border border-[#E6ECF5] flex items-center justify-center"
                  aria-label="Sebelumnya"
                >
                  <ChevronLeft className="w-4 h-4" />
                </button>
                <button
                  type="button"
                  onClick={() => setCurrentIndex((i) => (i + 1) % safePool.length)}
                  className="w-9 h-9 rounded-lg border border-[#E6ECF5] flex items-center justify-center"
                  aria-label="Berikutnya"
                >
                  <ChevronRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          </div>

          <button
            type="button"
            onClick={() => {
              onMarkLearned(activeWord.id);
              setCurrentIndex((i) => (i + 1) % safePool.length);
            }}
            className="hidden sm:flex min-w-[40px] min-h-[40px] ml-1 -mr-2 rounded-full bg-white border border-[#E6ECF5] items-center justify-center text-[#5B728D] hover:text-[#1D72F3] shadow-xs cursor-pointer shrink-0"
            aria-label="Kata berikutnya"
          >
            <ChevronRight className="w-5 h-5" />
          </button>
        </div>

        {/* Right / Bottom Illustration & Action Buttons */}
        <div className="lg:col-span-5 flex flex-col justify-between gap-4">
          <div className="rounded-3xl overflow-hidden border border-[#E6ECF5] bg-white shadow-xs">
            <NewOpportunitiesScene className="w-full" />
          </div>

          <div className="space-y-2.5">
            <button
              type="button"
              onClick={handleNext}
              className="w-full min-h-[50px] rounded-full bg-[#1D72F3] hover:bg-[#155ED0] active:scale-[0.98] transition-all text-white font-bold text-base flex items-center justify-center gap-2 shadow-md shadow-[#1D72F3]/20 cursor-pointer"
            >
              <span>
                {currentIndex < safePool.length - 1
                  ? "Lanjutkan"
                  : "Lanjut ke Kuis Kosakata"}
              </span>
              <ArrowRight className="w-5 h-5" />
            </button>

            <button
              type="button"
              onClick={() => {
                onMarkLearned(activeWord.id);
                onStartVocabQuiz("vocabulary");
              }}
              className="w-full min-h-[44px] rounded-full bg-white border border-[#DCE7F7] hover:bg-[#F6F8FC] text-[#1D72F3] font-semibold text-sm flex items-center justify-center gap-2 transition-colors cursor-pointer"
            >
              <HelpCircle className="w-4 h-4" />
              <span>Uji Pemahaman dengan Kuis Kosakata</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
