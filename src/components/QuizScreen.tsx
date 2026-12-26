import React, { useMemo, useState } from "react";
import {
  ArrowLeft,
  ArrowRight,
  Award,
  BookOpen,
  CheckCircle2,
  Flame,
  Headphones,
  RotateCcw,
  Sparkles,
  Volume2,
  XCircle,
} from "lucide-react";
import { QUIZ_CATEGORY_LABELS, QUIZ_QUESTIONS } from "../data/learningData";
import type { QuizCategory, QuizQuestion, SkillCategory } from "../types";
import { apiUrl, isStandaloneNativeWithoutApi } from "../utils/api";
import { speakEnglish, stopSpeech } from "../utils/speech";

interface QuizScreenProps {
  category: QuizCategory;
  onBack: () => void;
  onComplete: (
    category: SkillCategory | "daily",
    correctCount: number,
    totalCount: number
  ) => void;
  onGoToProgress: () => void;
}

export function QuizScreen({
  category,
  onBack,
  onComplete,
  onGoToProgress,
}: QuizScreenProps) {
  const questions: QuizQuestion[] = useMemo(() => {
    if (category === "daily") {
      return [
        QUIZ_QUESTIONS.find((q) => q.id === "vq-1")!,
        QUIZ_QUESTIONS.find((q) => q.id === "gq-1")!,
        QUIZ_QUESTIONS.find((q) => q.id === "lq-1")!,
        QUIZ_QUESTIONS.find((q) => q.id === "rq-1")!,
        QUIZ_QUESTIONS.find((q) => q.id === "wq-1")!,
      ].filter(Boolean);
    }
    return QUIZ_QUESTIONS.filter((q) => q.category === category);
  }, [category]);

  const [index, setIndex] = useState(0);
  const [selectedOption, setSelectedOption] = useState<number | null>(null);
  const [selectedTileIndices, setSelectedTileIndices] = useState<number[]>([]);
  const [hasSubmitted, setHasSubmitted] = useState(false);
  const [isCorrect, setIsCorrect] = useState(false);
  const [correctCount, setCorrectCount] = useState(0);
  const [combo, setCombo] = useState(0);
  const [finished, setFinished] = useState(false);
  const [showTranscript, setShowTranscript] = useState(false);
  const [playingSpeed, setPlayingSpeed] = useState<"normal" | "slow" | null>(null);

  // Optional AI Writing Practice check on Writing screen
  const [customSentence, setCustomSentence] = useState("");
  const [aiFeedback, setAiFeedback] = useState<{
    score: number;
    improvedSentence: string;
    feedbackId: string;
  } | null>(null);
  const [aiLoading, setAiLoading] = useState(false);
  const [aiError, setAiError] = useState<string | null>(null);

  const meta = QUIZ_CATEGORY_LABELS[category];
  const currentQ = questions[index];
  const progressPct = Math.round(((index + (hasSubmitted ? 1 : 0)) / questions.length) * 100);

  const handlePlayAudio = async (speed: "normal" | "slow") => {
    if (!currentQ?.audioText) return;
    setPlayingSpeed(speed);
    await speakEnglish(currentQ.audioText, speed === "slow" ? 0.72 : 0.95);
    setPlayingSpeed(null);
  };

  const handleSelectTile = (tileIdx: number) => {
    if (hasSubmitted) return;
    if (selectedTileIndices.includes(tileIdx)) {
      setSelectedTileIndices((prev) => prev.filter((i) => i !== tileIdx));
    } else {
      setSelectedTileIndices((prev) => [...prev, tileIdx]);
    }
  };

  const builtSentence = useMemo(() => {
    if (!currentQ?.wordTiles) return "";
    return selectedTileIndices.map((idx) => currentQ.wordTiles![idx]).join(" ");
  }, [currentQ, selectedTileIndices]);

  const handleCheckAnswer = () => {
    if (!currentQ || hasSubmitted) return;
    stopSpeech();

    let correct = false;
    if (currentQ.type === "multiple-choice") {
      if (selectedOption === null) return;
      correct = selectedOption === currentQ.correctIndex;
    } else if (currentQ.type === "sentence-builder") {
      if (selectedTileIndices.length === 0) return;
      correct = builtSentence.trim() === (currentQ.correctSentence || "").trim();
    }

    setHasSubmitted(true);
    setIsCorrect(correct);
    if (correct) {
      setCorrectCount((c) => c + 1);
      setCombo((c) => c + 1);
    } else {
      setCombo(0);
    }
  };

  const handleNextQuestion = () => {
    stopSpeech();
    if (index < questions.length - 1) {
      setIndex((i) => i + 1);
      setSelectedOption(null);
      setSelectedTileIndices([]);
      setHasSubmitted(false);
      setIsCorrect(false);
      setShowTranscript(false);
    } else {
      onComplete(category, correctCount, questions.length);
      setFinished(true);
    }
  };

  const handleRestart = () => {
    setIndex(0);
    setSelectedOption(null);
    setSelectedTileIndices([]);
    setHasSubmitted(false);
    setIsCorrect(false);
    setCorrectCount(0);
    setCombo(0);
    setFinished(false);
    setShowTranscript(false);
  };

  const handleEvaluateWriting = async () => {
    if (!customSentence.trim()) return;
    setAiLoading(true);
    setAiError(null);
    if (isStandaloneNativeWithoutApi()) {
      setAiError(
        "Mode APK Offline: Pemeriksaan tulisan AI memerlukan koneksi ke server backend (VITE_API_BASE_URL)."
      );
      setAiLoading(false);
      return;
    }

    try {
      const res = await fetch(apiUrl("/api/writing-feedback"), {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          prompt: "Practice writing a natural English sentence about your daily learning goals.",
          userSentence: customSentence,
        }),
      });
      const data = await res.json();
      if (!res.ok) {
        throw new Error(data.error || "Gagal mengevaluasi kalimat.");
      }
      setAiFeedback(data);
    } catch (err) {
      setAiError(
        err instanceof Error ? err.message : "Terjadi kesalahan saat memeriksa tulisan."
      );
    } finally {
      setAiLoading(false);
    }
  };

  if (finished) {
    const scorePct = Math.round((correctCount / Math.max(1, questions.length)) * 100);
    const earnedXp = Math.max(20, correctCount * 15);
    return (
      <div className="max-w-xl mx-auto py-4 space-y-5">
        <div className="bg-white rounded-3xl border border-[#E6ECF5] p-6 sm:p-8 text-center shadow-sm space-y-5">
          <div className="w-16 h-16 rounded-2xl bg-[#FEF9E2] text-[#EAB308] flex items-center justify-center mx-auto">
            <Award className="w-9 h-9" />
          </div>
          <div>
            <h1 className="text-2xl font-extrabold text-[#0F2942]">
              {scorePct >= 75 ? "Kerja Bagus! 🎉" : "Latihan Selesai! 💪"}
            </h1>
            <p className="text-sm text-[#5B728D] mt-1">
              {meta.title} telah dicatat ke pelacakan progres harianmu.
            </p>
          </div>

          <div className="grid grid-cols-3 gap-3 bg-[#F6F8FC] rounded-2xl p-4 border border-[#E6ECF5]">
            <div>
              <p className="text-xs text-[#5B728D]">Skor</p>
              <p className="text-xl font-extrabold text-[#1D72F3] tabular-nums mt-0.5">
                {scorePct}%
              </p>
            </div>
            <div>
              <p className="text-xs text-[#5B728D]">Benar</p>
              <p className="text-xl font-extrabold text-[#0F2942] tabular-nums mt-0.5">
                {correctCount}/{questions.length}
              </p>
            </div>
            <div>
              <p className="text-xs text-[#5B728D]">XP Diraih</p>
              <p className="text-xl font-extrabold text-[#10B981] tabular-nums mt-0.5">
                +{earnedXp}
              </p>
            </div>
          </div>

          <div className="flex flex-col sm:flex-row gap-3 pt-1">
            <button
              type="button"
              onClick={handleRestart}
              className="flex-1 min-h-[46px] rounded-full border border-[#DCE7F7] bg-white hover:bg-[#F6F8FC] text-[#0F2942] font-bold text-sm flex items-center justify-center gap-2 cursor-pointer"
            >
              <RotateCcw className="w-4 h-4" />
              <span>Ulangi Kuis</span>
            </button>
            <button
              type="button"
              onClick={onGoToProgress}
              className="flex-1 min-h-[46px] rounded-full bg-[#1D72F3] hover:bg-[#155ED0] text-white font-bold text-sm flex items-center justify-center gap-2 cursor-pointer"
            >
              <span>Lihat Progres Belajar</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-3xl mx-auto space-y-5 pb-6">
      {/* Header */}
      <div className="flex items-center justify-between gap-2">
        <button
          type="button"
          onClick={() => {
            stopSpeech();
            onBack();
          }}
          className="min-w-[44px] min-h-[44px] rounded-xl flex items-center justify-center text-[#0F2942] hover:bg-white transition-colors cursor-pointer"
          aria-label="Kembali"
        >
          <ArrowLeft className="w-5 h-5" />
        </button>

        <div className="text-center min-w-0">
          <h1 className="text-base sm:text-lg font-bold text-[#0F2942] truncate">
            {meta.title}
          </h1>
          <p className="text-xs text-[#5B728D] truncate">{meta.subtitle}</p>
        </div>

        <div className="flex items-center gap-1 bg-[#FFF3E6] text-[#EA580C] px-2.5 py-1.5 rounded-xl text-xs font-bold tabular-nums shrink-0">
          <Flame className="w-3.5 h-3.5 fill-[#F97316]" />
          <span>{combo}x</span>
        </div>
      </div>

      {/* Progress Bar */}
      <div className="flex items-center gap-3">
        <div className="flex-1 h-2.5 bg-[#DCE7F7] rounded-full overflow-hidden">
          <div
            className="h-full bg-[#1D72F3] rounded-full transition-all duration-300"
            style={{ width: `${progressPct}%` }}
          />
        </div>
        <span className="text-xs sm:text-sm font-bold text-[#0F2942] tabular-nums">
          {index + 1}/{questions.length}
        </span>
      </div>

      {/* Question Card */}
      {currentQ && (
        <div className="bg-white rounded-3xl border border-[#E6ECF5] shadow-sm p-5 sm:p-7 space-y-5">
          {/* Listening Audio Box */}
          {currentQ.audioText && (
            <div className="bg-[#ECFDF5] border border-[#A7F3D0] rounded-2xl p-4 space-y-3">
              <div className="flex items-center justify-between gap-2 flex-wrap">
                <div className="flex items-center gap-2 text-[#065F46] font-bold text-sm">
                  <Headphones className="w-4 h-4" />
                  <span>Putar Audio Percakapan</span>
                </div>
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() => handlePlayAudio("normal")}
                    className={`px-3.5 py-2 rounded-full text-xs font-bold flex items-center gap-1.5 cursor-pointer transition-colors ${
                      playingSpeed === "normal"
                        ? "bg-[#059669] text-white"
                        : "bg-white text-[#065F46] border border-[#A7F3D0]"
                    }`}
                  >
                    <Volume2 className="w-3.5 h-3.5" />
                    <span>Putar (1.0x)</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => handlePlayAudio("slow")}
                    className={`px-3.5 py-2 rounded-full text-xs font-bold cursor-pointer transition-colors ${
                      playingSpeed === "slow"
                        ? "bg-[#059669] text-white"
                        : "bg-white text-[#065F46] border border-[#A7F3D0]"
                    }`}
                  >
                    Pelan (0.75x)
                  </button>
                </div>
              </div>

              {(hasSubmitted || showTranscript) && (
                <p className="text-xs sm:text-sm text-[#065F46] bg-white/80 rounded-xl p-3 leading-relaxed">
                  “{currentQ.audioText}”
                </p>
              )}

              {!hasSubmitted && (
                <button
                  type="button"
                  onClick={() => setShowTranscript((v) => !v)}
                  className="text-xs font-semibold text-[#059669] hover:underline cursor-pointer"
                >
                  {showTranscript ? "Sembunyikan transkrip" : "Lihat transkrip bantuan"}
                </button>
              )}
            </div>
          )}

          {/* Reading Passage Box */}
          {currentQ.passageText && (
            <div className="bg-[#FFF7ED] border border-[#FED7AA] rounded-2xl p-4 sm:p-5 space-y-2">
              <div className="flex items-center gap-2 text-[#C2410C] text-xs font-bold">
                <BookOpen className="w-4 h-4" />
                <span>{currentQ.passageTitle}</span>
              </div>
              <p className="text-sm sm:text-base text-[#0F2942] leading-relaxed">
                {currentQ.passageText}
              </p>
            </div>
          )}

          {/* Question Prompt */}
          <div>
            <h2 className="text-lg sm:text-xl font-bold text-[#0F2942] leading-snug">
              {currentQ.prompt}
            </h2>
            {currentQ.promptSub && (
              <p className="text-xs sm:text-sm text-[#5B728D] mt-1">
                {currentQ.promptSub}
              </p>
            )}
          </div>

          {/* Multiple Choice Options */}
          {currentQ.type === "multiple-choice" && currentQ.options && (
            <div className="space-y-2.5">
              {currentQ.options.map((opt, idx) => {
                const isSelected = selectedOption === idx;
                const isAnswer = idx === currentQ.correctIndex;
                let style =
                  "border-[#E6ECF5] bg-[#FAFBFD] hover:bg-white hover:border-[#1D72F3]/50 text-[#0F2942]";

                if (hasSubmitted) {
                  if (isAnswer) {
                    style = "border-[#10B981] bg-[#ECFDF5] text-[#065F46]";
                  } else if (isSelected && !isAnswer) {
                    style = "border-[#EF4444] bg-[#FEF2F2] text-[#991B1B]";
                  } else {
                    style = "border-[#E6ECF5] bg-[#FAFBFD] text-[#7D92AB] opacity-75";
                  }
                } else if (isSelected) {
                  style = "border-[#1D72F3] bg-[#EBF3FF] text-[#0F2942] ring-1 ring-[#1D72F3]";
                }

                return (
                  <button
                    key={opt}
                    type="button"
                    disabled={hasSubmitted}
                    onClick={() => setSelectedOption(idx)}
                    className={`w-full min-h-[52px] rounded-2xl border px-4 py-3 text-left text-sm sm:text-base font-medium flex items-center justify-between gap-3 transition-all cursor-pointer ${style}`}
                  >
                    <div className="flex items-center gap-3 min-w-0">
                      <span className="w-7 h-7 rounded-lg bg-white border border-[#DCE7F7] flex items-center justify-center text-xs font-bold shrink-0">
                        {String.fromCharCode(65 + idx)}
                      </span>
                      <span className="leading-snug">{opt}</span>
                    </div>
                    {hasSubmitted && isAnswer && (
                      <CheckCircle2 className="w-5 h-5 text-[#10B981] shrink-0" />
                    )}
                    {hasSubmitted && isSelected && !isAnswer && (
                      <XCircle className="w-5 h-5 text-[#EF4444] shrink-0" />
                    )}
                  </button>
                );
              })}
            </div>
          )}

          {/* Sentence Builder Tiles */}
          {currentQ.type === "sentence-builder" && currentQ.wordTiles && (
            <div className="space-y-4">
              <div className="min-h-[68px] rounded-2xl bg-[#F6F8FC] border border-dashed border-[#CBD5E1] p-3.5 flex flex-wrap gap-2 items-center">
                {selectedTileIndices.length === 0 ? (
                  <span className="text-xs sm:text-sm text-[#7D92AB]">
                    Ketuk kata-kata di bawah secara berurutan untuk menyusun kalimat...
                  </span>
                ) : (
                  selectedTileIndices.map((tileIdx) => (
                    <button
                      key={`selected-${tileIdx}`}
                      type="button"
                      disabled={hasSubmitted}
                      onClick={() => handleSelectTile(tileIdx)}
                      className="px-3.5 py-2 rounded-xl bg-[#1D72F3] text-white text-sm font-semibold shadow-xs cursor-pointer"
                    >
                      {currentQ.wordTiles![tileIdx]}
                    </button>
                  ))
                )}
              </div>

              <div className="flex flex-wrap gap-2">
                {currentQ.wordTiles.map((word, tileIdx) => {
                  const used = selectedTileIndices.includes(tileIdx);
                  return (
                    <button
                      key={`pool-${tileIdx}-${word}`}
                      type="button"
                      disabled={used || hasSubmitted}
                      onClick={() => handleSelectTile(tileIdx)}
                      className={`px-3.5 py-2 rounded-xl text-sm font-semibold border transition-all cursor-pointer ${
                        used
                          ? "bg-[#E2E8F0] border-transparent text-transparent select-none"
                          : "bg-white border-[#DCE7F7] text-[#0F2942] hover:border-[#1D72F3]"
                      }`}
                    >
                      {word}
                    </button>
                  );
                })}
              </div>
            </div>
          )}

          {/* Immediate Feedback & Explanation */}
          {hasSubmitted && (
            <div
              className={`rounded-2xl p-4 border space-y-1.5 ${
                isCorrect
                  ? "bg-[#ECFDF5] border-[#A7F3D0] text-[#065F46]"
                  : "bg-[#FEF2F2] border-[#FECACA] text-[#991B1B]"
              }`}
            >
              <div className="flex items-center gap-2 font-bold text-sm">
                {isCorrect ? (
                  <>
                    <CheckCircle2 className="w-4 h-4 text-[#10B981]" />
                    <span>Jawaban Tepat!</span>
                  </>
                ) : (
                  <>
                    <XCircle className="w-4 h-4 text-[#EF4444]" />
                    <span>Belum Tepat</span>
                  </>
                )}
              </div>
              {!isCorrect && currentQ.correctSentence && (
                <p className="text-xs sm:text-sm font-semibold">
                  Kalimat yang benar: “{currentQ.correctSentence}”
                </p>
              )}
              <p className="text-xs sm:text-sm leading-relaxed">
                {currentQ.explanationId}
              </p>
            </div>
          )}

          {/* Primary Action Button */}
          {!hasSubmitted ? (
            <button
              type="button"
              onClick={handleCheckAnswer}
              disabled={
                currentQ.type === "multiple-choice"
                  ? selectedOption === null
                  : selectedTileIndices.length === 0
              }
              className="w-full min-h-[50px] rounded-full bg-[#1D72F3] disabled:bg-[#CBD5E1] hover:bg-[#155ED0] text-white font-bold text-base transition-colors cursor-pointer disabled:cursor-not-allowed"
            >
              Periksa Jawaban
            </button>
          ) : (
            <button
              type="button"
              onClick={handleNextQuestion}
              className="w-full min-h-[50px] rounded-full bg-[#F7C631] hover:bg-[#eab820] text-[#0F2942] font-bold text-base flex items-center justify-center gap-2 cursor-pointer"
            >
              <span>
                {index < questions.length - 1 ? "Soal Berikutnya" : "Lihat Hasil Kuis"}
              </span>
              <ArrowRight className="w-5 h-5" />
            </button>
          )}
        </div>
      )}

      {/* Free Writing AI Coach (only on Writing module) */}
      {category === "writing" && (
        <div className="bg-white rounded-3xl border border-[#E6ECF5] p-5 sm:p-6 space-y-3">
          <div className="flex items-center gap-2 text-[#0F2942] font-bold text-sm sm:text-base">
            <Sparkles className="w-4 h-4 text-[#1D72F3]" />
            <span>Latihan Menulis Bebas dengan AI Coach</span>
          </div>
          <p className="text-xs sm:text-sm text-[#5B728D]">
            Coba tulis 1 kalimat bahasa Inggris tentang target belajarmu hari ini, lalu periksa tata bahasanya.
          </p>
          <div className="flex flex-col sm:flex-row gap-2.5">
            <input
              type="text"
              value={customSentence}
              onChange={(e) => setCustomSentence(e.target.value)}
              placeholder="Contoh: I want to speak English fluently with my friends."
              className="flex-1 min-h-[44px] rounded-xl border border-[#DCE7F7] px-3.5 text-sm text-[#0F2942] focus:outline-none focus:border-[#1D72F3]"
            />
            <button
              type="button"
              disabled={aiLoading || !customSentence.trim()}
              onClick={handleEvaluateWriting}
              className="min-h-[44px] px-5 rounded-xl bg-[#0F2942] hover:bg-[#183F66] disabled:bg-[#CBD5E1] text-white text-sm font-semibold cursor-pointer whitespace-nowrap"
            >
              {aiLoading ? "Memeriksa..." : "Cek Kalimat"}
            </button>
          </div>

          {aiError && (
            <p className="text-xs text-[#DC2626] bg-[#FEF2F2] rounded-xl p-3">
              {aiError}
            </p>
          )}

          {aiFeedback && (
            <div className="bg-[#F6F8FC] rounded-2xl p-4 border border-[#E6ECF5] space-y-1.5 text-sm">
              <div className="flex items-center justify-between">
                <span className="font-bold text-[#0F2942]">Skor Kelancaran:</span>
                <span className="font-extrabold text-[#1D72F3] tabular-nums">
                  {aiFeedback.score}/100
                </span>
              </div>
              <p className="text-[#0F2942]">
                Versi alami: <strong className="text-[#1D72F3]">{aiFeedback.improvedSentence}</strong>
              </p>
              <p className="text-xs text-[#5B728D]">{aiFeedback.feedbackId}</p>
            </div>
          )}
        </div>
      )}
    </div>
  );
}
