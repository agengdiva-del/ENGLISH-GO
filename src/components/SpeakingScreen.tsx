import React, { useEffect, useRef, useState } from "react";
import {
  ArrowLeft,
  Languages,
  Mic,
  MicOff,
  Send,
  Volume2,
  CheckCircle2,
} from "lucide-react";
import {
  PRONUNCIATION_PHRASES,
  ROLEPLAY_SCENARIOS,
} from "../data/learningData";
import type { LearningProgressState } from "../types";
import { apiUrl, isStandaloneNativeWithoutApi } from "../utils/api";
import { speakEnglish } from "../utils/speech";
import { RobotBuddyAvatar } from "./Illustrations";

interface SpeakingScreenProps {
  progress: LearningProgressState;
  onBack: () => void;
  onPracticeRecorded: () => void;
}

interface ChatMessage {
  id: string;
  role: "bot" | "user";
  text: string;
  translationId?: string;
  tip?: string;
}

type SpeakingTab = "ai-chat" | "role-play" | "pronunciation";

interface SpeechRecognitionInstance {
  lang: string;
  interimResults: boolean;
  maxAlternatives: number;
  start: () => void;
  stop: () => void;
  onresult: ((event: { results: ArrayLike<ArrayLike<{ transcript: string }>> }) => void) | null;
  onerror: ((event: { error: string }) => void) | null;
  onend: (() => void) | null;
}

export function SpeakingScreen({
  progress,
  onBack,
  onPracticeRecorded,
}: SpeakingScreenProps) {
  const [activeTab, setActiveTab] = useState<SpeakingTab>("ai-chat");
  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      id: "m-1",
      role: "bot",
      text: "Hi! I'm your English buddy. What would you like to talk about today?",
      translationId: "Hai! Aku teman belajarmu. Apa yang ingin kamu bicarakan hari ini?",
    },
    {
      id: "m-2",
      role: "user",
      text: "I want to practice introducing myself.",
    },
    {
      id: "m-3",
      role: "bot",
      text: "Great! Let's start. Can you tell me your name and where you're from?",
      translationId: "Bagus! Ayo mulai. Bisakah kamu sebutkan namamu dan dari mana asalmu?",
      tip: "Coba jawab: 'My name is ... and I'm from Indonesia.'",
    },
  ]);

  const [suggestedReplies, setSuggestedReplies] = useState<string[]>([
    "My name is Rani and I'm from Bandung.",
    "I'm a student learning English every day.",
    "Nice to meet you! Where are you from?",
  ]);

  const [selectedScenario, setSelectedScenario] = useState<string | null>(null);
  const [inputText, setInputText] = useState("");
  const [isSending, setIsSending] = useState(false);
  const [isListeningMic, setIsListeningMic] = useState(false);
  const [showTranslations, setShowTranslations] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  // Pronunciation drill state
  const [pronunciationScores, setPronunciationScores] = useState<Record<string, number>>({});
  const [activePhraseId, setActivePhraseId] = useState<string | null>(null);
  const [spokenHeard, setSpokenHeard] = useState<string | null>(null);

  const chatEndRef = useRef<HTMLDivElement>(null);
  const recognitionRef = useRef<SpeechRecognitionInstance | null>(null);

  useEffect(() => {
    chatEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, isSending]);

  const sendMessage = async (textToSend: string) => {
    const cleaned = textToSend.trim();
    if (!cleaned || isSending) return;

    setErrorMsg(null);
    const userMsg: ChatMessage = {
      id: `u-${Date.now()}`,
      role: "user",
      text: cleaned,
    };

    const nextHistory = [...messages, userMsg];
    setMessages(nextHistory);
    setInputText("");
    setIsSending(true);

    if (isStandaloneNativeWithoutApi()) {
      setErrorMsg(
        "Mode APK Offline: Fitur AI Chat memerlukan server (atur VITE_API_BASE_URL saat build APK di GitHub). Kamu tetap bisa melatih pelafalan di tab Pronunciation dan membaca dialog Role Play."
      );
      setIsSending(false);
      onPracticeRecorded();
      return;
    }

    try {
      const res = await fetch(apiUrl("/api/chat"), {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          messages: nextHistory.map((m) => ({ role: m.role, text: m.text })),
          mode: activeTab === "role-play" ? "role-play" : "ai-chat",
          scenario: selectedScenario ?? undefined,
          learnerLevel: progress.levelName,
        }),
      });

      const data = await res.json();
      if (!res.ok) {
        throw new Error(data.error || "Gagal terhubung ke AI Tutor.");
      }

      const botMsg: ChatMessage = {
        id: `b-${Date.now()}`,
        role: "bot",
        text: data.reply || "That sounds great! Tell me more about it.",
        translationId: data.translationId,
        tip: data.tip,
      };

      setMessages((prev) => [...prev, botMsg]);
      if (Array.isArray(data.suggestedReplies) && data.suggestedReplies.length > 0) {
        setSuggestedReplies(data.suggestedReplies);
      }
      onPracticeRecorded();
      speakEnglish(botMsg.text, 0.96);
    } catch (err) {
      setErrorMsg(
        err instanceof Error ? err.message : "Terjadi kendala saat menghubungi AI Buddy."
      );
    } finally {
      setIsSending(false);
    }
  };

  const startVoiceCapture = (onTranscript: (transcript: string) => void) => {
    const win = window as unknown as {
      SpeechRecognition?: new () => SpeechRecognitionInstance;
      webkitSpeechRecognition?: new () => SpeechRecognitionInstance;
    };
    const SpeechRec = win.SpeechRecognition || win.webkitSpeechRecognition;

    if (!SpeechRec) {
      setErrorMsg(
        "Browser ini belum mendukung mikrofon Speech-to-Text. Silakan ketik pesan atau pilih saran balasan di bawah."
      );
      return;
    }

    if (isListeningMic && recognitionRef.current) {
      recognitionRef.current.stop();
      setIsListeningMic(false);
      return;
    }

    try {
      const recognition = new SpeechRec();
      recognition.lang = "en-US";
      recognition.interimResults = false;
      recognition.maxAlternatives = 1;
      recognitionRef.current = recognition;

      setIsListeningMic(true);
      setErrorMsg(null);

      recognition.onresult = (event) => {
        const transcript = event.results?.[0]?.[0]?.transcript || "";
        if (transcript.trim()) {
          onTranscript(transcript.trim());
        }
      };

      recognition.onerror = () => {
        setIsListeningMic(false);
        setErrorMsg("Suara tidak tertangkap jelas. Coba ulangi atau ketik langsung.");
      };

      recognition.onend = () => {
        setIsListeningMic(false);
      };

      recognition.start();
    } catch {
      setIsListeningMic(false);
      setErrorMsg("Tidak dapat mengakses mikrofon.");
    }
  };

  const startRolePlayScenario = (scenarioId: string) => {
    const sc = ROLEPLAY_SCENARIOS.find((s) => s.id === scenarioId);
    if (!sc) return;
    setSelectedScenario(sc.title);
    setMessages([
      {
        id: `rp-${Date.now()}`,
        role: "bot",
        text: sc.starterMessage,
        translationId: sc.starterTranslationId,
        tip: `Skenario aktif: ${sc.titleId}`,
      },
    ]);
    setSuggestedReplies(sc.suggestedReplies);
    speakEnglish(sc.starterMessage, 0.95);
  };

  const scorePronunciation = (targetPhrase: string, spokenText: string, phraseId: string) => {
    const normalize = (s: string) =>
      s
        .toLowerCase()
        .replace(/[^a-z\s]/g, "")
        .split(/\s+/)
        .filter(Boolean);
    const targetWords = normalize(targetPhrase);
    const spokenWords = normalize(spokenText);
    const matches = targetWords.filter((w) => spokenWords.includes(w)).length;
    const accuracy = Math.max(
      55,
      Math.min(100, Math.round((matches / Math.max(1, targetWords.length)) * 100))
    );
    setPronunciationScores((prev) => ({ ...prev, [phraseId]: accuracy }));
    setSpokenHeard(spokenText);
    onPracticeRecorded();
  };

  return (
    <div className="max-w-4xl mx-auto space-y-4 pb-6">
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
          Speaking Practice
        </h1>

        <button
          type="button"
          onClick={() => setShowTranslations((v) => !v)}
          className={`min-h-[36px] px-3 rounded-xl text-xs font-semibold flex items-center gap-1.5 transition-colors cursor-pointer whitespace-nowrap ${
            showTranslations
              ? "bg-[#1D72F3] text-white"
              : "bg-white border border-[#E6ECF5] text-[#5B728D] hover:text-[#0F2942]"
          }`}
          title="Tampilkan terjemahan bahasa Indonesia"
        >
          <Languages className="w-3.5 h-3.5" />
          <span>Terjemahan</span>
        </button>
      </div>

      {/* Segmented Tabs matching Screen 4 */}
      <div className="grid grid-cols-3 gap-1.5 p-1 bg-white rounded-2xl border border-[#E6ECF5]">
        {(
          [
            { id: "ai-chat", label: "AI Chat" },
            { id: "role-play", label: "Role Play" },
            { id: "pronunciation", label: "Pronunciation" },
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

      {/* Role Play Scenario Picker */}
      {activeTab === "role-play" && (
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
          {ROLEPLAY_SCENARIOS.map((sc) => {
            const active = selectedScenario === sc.title;
            return (
              <button
                key={sc.id}
                type="button"
                onClick={() => startRolePlayScenario(sc.id)}
                className={`p-3.5 rounded-2xl border text-left transition-all cursor-pointer ${
                  active
                    ? "bg-[#EBF3FF] border-[#1D72F3] shadow-xs"
                    : "bg-white border-[#E6ECF5] hover:border-[#1D72F3]/40"
                }`}
              >
                <p className="text-xs font-semibold text-[#1D72F3]">{sc.level}</p>
                <p className="text-sm font-bold text-[#0F2942] mt-0.5">{sc.title}</p>
                <p className="text-xs text-[#5B728D] mt-0.5">{sc.titleId}</p>
              </button>
            );
          })}
        </div>
      )}

      {/* AI Chat & Role Play Conversation Surface */}
      {(activeTab === "ai-chat" || activeTab === "role-play") && (
        <div className="bg-white rounded-3xl border border-[#E6ECF5] shadow-sm overflow-hidden flex flex-col">
          {/* Chat Thread */}
          <div className="p-4 sm:p-6 space-y-4 max-h-[380px] overflow-y-auto bg-[#FAFBFD]">
            {messages.map((msg) => (
              <div
                key={msg.id}
                className={`flex items-start gap-2.5 ${
                  msg.role === "user" ? "justify-end" : "justify-start"
                }`}
              >
                {msg.role === "bot" && (
                  <RobotBuddyAvatar className="w-9 h-9 shrink-0 mt-0.5" />
                )}

                <div
                  className={`max-w-[80%] rounded-2xl px-4 py-3 text-sm leading-relaxed space-y-1.5 ${
                    msg.role === "user"
                      ? "bg-[#1D72F3] text-white rounded-br-md"
                      : "bg-white border border-[#E6ECF5] text-[#0F2942] rounded-bl-md shadow-2xs"
                  }`}
                >
                  <div className="flex items-start justify-between gap-2">
                    <p>{msg.text}</p>
                    {msg.role === "bot" && (
                      <button
                        type="button"
                        onClick={() => speakEnglish(msg.text, 0.95)}
                        className="text-[#1D72F3] hover:text-[#155ED0] shrink-0 p-0.5 cursor-pointer"
                        aria-label="Putar suara AI"
                      >
                        <Volume2 className="w-4 h-4" />
                      </button>
                    )}
                  </div>

                  {showTranslations && msg.translationId && (
                    <p className="text-xs text-[#5B728D] border-t border-[#EDF2F9] pt-1.5 italic">
                      {msg.translationId}
                    </p>
                  )}

                  {msg.tip && (
                    <p className="text-xs text-[#1D72F3] bg-[#F6F8FC] rounded-lg px-2.5 py-1.5">
                      Tip: {msg.tip}
                    </p>
                  )}
                </div>
              </div>
            ))}

            {isSending && (
              <div className="flex items-center gap-2.5">
                <RobotBuddyAvatar className="w-9 h-9 shrink-0" />
                <div className="bg-white border border-[#E6ECF5] rounded-2xl px-4 py-2.5 text-xs text-[#5B728D]">
                  AI Buddy sedang mengetik balasan...
                </div>
              </div>
            )}
            <div ref={chatEndRef} />
          </div>

          {/* Quick Reply Chips */}
          <div className="px-4 py-2.5 bg-white border-t border-[#EDF2F9] flex gap-2 overflow-x-auto">
            {suggestedReplies.map((reply) => (
              <button
                key={reply}
                type="button"
                disabled={isSending}
                onClick={() => sendMessage(reply)}
                className="shrink-0 px-3 py-1.5 rounded-full bg-[#F1F5F9] hover:bg-[#EBF3FF] hover:text-[#1D72F3] text-xs font-medium text-[#0F2942] transition-colors cursor-pointer"
              >
                {reply}
              </button>
            ))}
          </div>

          {errorMsg && (
            <div className="px-4 py-2 bg-[#FEF2F2] text-[#991B1B] text-xs border-t border-[#FECACA]">
              {errorMsg}
            </div>
          )}

          {/* Voice Mic + Waveform + Text Input Bar */}
          <div className="p-4 sm:p-5 bg-white border-t border-[#E6ECF5] space-y-4">
            {/* Tap to Speak Mic Centerpiece matching Screen 4 */}
            <div className="flex flex-col items-center gap-2">
              <div className="flex items-center justify-center gap-5">
                {/* Left waveform bars */}
                <div className="flex items-center gap-1 h-8" aria-hidden="true">
                  {[10, 18, 26, 14, 22, 12].map((h, i) => (
                    <span
                      key={`lw-${i}`}
                      className={`w-1 rounded-full transition-all ${
                        isListeningMic ? "bg-[#1D72F3] animate-pulse" : "bg-[#BFDBFE]"
                      }`}
                      style={{ height: `${h}px` }}
                    />
                  ))}
                </div>

                <button
                  type="button"
                  onClick={() =>
                    startVoiceCapture((transcript) => {
                      sendMessage(transcript);
                    })
                  }
                  aria-label={isListeningMic ? "Hentikan mikrofon" : "Mulai bicara"}
                  className={`w-16 h-16 rounded-full flex items-center justify-center text-white shadow-lg transition-transform active:scale-95 cursor-pointer ring-8 ${
                    isListeningMic
                      ? "bg-[#EF4444] ring-[#FEE2E2]"
                      : "bg-[#1D72F3] hover:bg-[#155ED0] ring-[#DBEAFE]"
                  }`}
                >
                  {isListeningMic ? (
                    <MicOff className="w-7 h-7" />
                  ) : (
                    <Mic className="w-7 h-7" />
                  )}
                </button>

                {/* Right waveform bars */}
                <div className="flex items-center gap-1 h-8" aria-hidden="true">
                  {[12, 22, 14, 26, 18, 10].map((h, i) => (
                    <span
                      key={`rw-${i}`}
                      className={`w-1 rounded-full transition-all ${
                        isListeningMic ? "bg-[#1D72F3] animate-pulse" : "bg-[#BFDBFE]"
                      }`}
                      style={{ height: `${h}px` }}
                    />
                  ))}
                </div>
              </div>
              <span className="text-xs font-medium text-[#5B728D]">
                {isListeningMic ? "Mendengarkan... ketuk untuk berhenti" : "Tap to speak"}
              </span>
            </div>

            {/* Text Fallback Input */}
            <form
              onSubmit={(e) => {
                e.preventDefault();
                sendMessage(inputText);
              }}
              className="flex items-center gap-2"
            >
              <input
                type="text"
                value={inputText}
                onChange={(e) => setInputText(e.target.value)}
                placeholder="Atau ketik balasan bahasa Inggrismu di sini..."
                className="flex-1 min-h-[44px] rounded-full bg-[#F6F8FC] border border-[#DCE7F7] px-4 text-sm text-[#0F2942] focus:outline-none focus:border-[#1D72F3]"
              />
              <button
                type="submit"
                disabled={isSending || !inputText.trim()}
                aria-label="Kirim pesan"
                className="w-11 h-11 rounded-full bg-[#1D72F3] disabled:bg-[#CBD5E1] hover:bg-[#155ED0] text-white flex items-center justify-center shrink-0 cursor-pointer disabled:cursor-not-allowed"
              >
                <Send className="w-4 h-4" />
              </button>
            </form>
          </div>
        </div>
      )}

      {/* Pronunciation Practice Tab */}
      {activeTab === "pronunciation" && (
        <div className="space-y-3">
          {errorMsg && (
            <div className="bg-[#FEF2F2] border border-[#FECACA] text-[#991B1B] text-xs rounded-2xl p-3">
              {errorMsg}
            </div>
          )}

          {spokenHeard && (
            <div className="bg-[#EBF3FF] border border-[#BFDBFE] text-[#0F2942] text-xs sm:text-sm rounded-2xl p-3.5">
              Terdengar: <strong>“{spokenHeard}”</strong>
            </div>
          )}

          <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5">
            {PRONUNCIATION_PHRASES.map((item) => {
              const score = pronunciationScores[item.id];
              const isRecordingThis = isListeningMic && activePhraseId === item.id;

              return (
                <div
                  key={item.id}
                  className="bg-white rounded-2xl border border-[#E6ECF5] p-5 space-y-3 shadow-2xs"
                >
                  <div className="flex items-start justify-between gap-2">
                    <div>
                      <p className="text-base font-bold text-[#0F2942]">
                        {item.phrase}
                      </p>
                      <p className="font-mono-phonetic text-xs text-[#5B728D] mt-1">
                        {item.phonetic}
                      </p>
                    </div>
                    {typeof score === "number" && (
                      <span className="inline-flex items-center gap-1 text-xs font-bold text-[#059669] bg-[#ECFDF5] px-2.5 py-1 rounded-lg tabular-nums shrink-0">
                        <CheckCircle2 className="w-3.5 h-3.5" />
                        {score}%
                      </span>
                    )}
                  </div>

                  <p className="text-xs text-[#4B6480]">“{item.meaningId}”</p>
                  <p className="text-xs text-[#1D72F3] bg-[#F6F8FC] rounded-xl p-2.5">
                    Tip: {item.tipId}
                  </p>

                  <div className="flex items-center gap-2 pt-1">
                    <button
                      type="button"
                      onClick={() => speakEnglish(item.phrase, 0.88)}
                      className="flex-1 min-h-[42px] rounded-xl border border-[#DCE7F7] bg-white hover:bg-[#F6F8FC] text-[#0F2942] text-xs font-bold flex items-center justify-center gap-1.5 cursor-pointer"
                    >
                      <Volume2 className="w-4 h-4 text-[#1D72F3]" />
                      <span>Dengar Contoh</span>
                    </button>
                    <button
                      type="button"
                      onClick={() => {
                        setActivePhraseId(item.id);
                        startVoiceCapture((transcript) =>
                          scorePronunciation(item.phrase, transcript, item.id)
                        );
                      }}
                      className={`flex-1 min-h-[42px] rounded-xl text-white text-xs font-bold flex items-center justify-center gap-1.5 cursor-pointer ${
                        isRecordingThis
                          ? "bg-[#EF4444]"
                          : "bg-[#1D72F3] hover:bg-[#155ED0]"
                      }`}
                    >
                      <Mic className="w-4 h-4" />
                      <span>{isRecordingThis ? "Mendengarkan..." : "Uji Pelafalan"}</span>
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      )}
    </div>
  );
}
