import React, { useState } from "react";
import { ArrowRight, CheckCircle2, Globe2 } from "lucide-react";
import { LondonOwlScene } from "./Illustrations";

interface OnboardingScreenProps {
  onStart: () => void;
}

const SLIDES = [
  {
    tagline: "Learn Today, A Brighter Tomorrow",
    highlight: "Small Steps, Big Opportunities",
    footer: "Belajar Bahasa Inggris untuk Masa Depan yang Lebih Baik",
  },
  {
    tagline: "Interactive Quizzes & Daily Habits",
    highlight: "Practice Every Day, Track Your Growth",
    footer: "Kuis kosakata, tata bahasa, dan pelacakan progres harian",
  },
  {
    tagline: "AI Conversation & Pronunciation",
    highlight: "Speak Naturally With Confidence",
    footer: "Latih percakapan bahasa Inggris bersama AI Buddy kapan saja",
  },
];

export function OnboardingScreen({ onStart }: OnboardingScreenProps) {
  const [slideIndex, setSlideIndex] = useState(0);
  const activeSlide = SLIDES[slideIndex];

  return (
    <div className="min-h-screen bg-gradient-to-b from-[#DCEBFF] via-[#EFF6FF] to-[#FFFFFF] flex flex-col justify-center px-4 py-6 lg:px-10">
      <div className="w-full max-w-5xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
        {/* Left / Top Brand & CTA Column */}
        <div className="lg:col-span-6 flex flex-col items-center lg:items-start text-center lg:text-left order-1">
          <img
            src="/app-logo.png"
            alt="Logo EnglishGo"
            className="w-18 h-18 sm:w-20 sm:h-20 rounded-2xl shadow-lg shadow-[#1D72F3]/25 mb-3 object-cover ring-2 ring-white"
            referrerPolicy="no-referrer"
          />
          <h1 className="text-4xl sm:text-5xl font-extrabold tracking-tight text-[#0F2942]">
            English<span className="text-[#1D72F3]">Go</span>
          </h1>
          <p className="mt-2 text-base sm:text-lg font-medium text-[#3B5978]">
            {activeSlide.tagline}
          </p>

          <p className="mt-5 text-sm sm:text-base font-bold text-[#1D72F3] -rotate-2 lg:rotate-0 bg-white/75 border border-[#CFE0F7] px-4 py-1.5 rounded-xl">
            {activeSlide.highlight}
          </p>

          {/* Mobile Illustration placement */}
          <div className="w-full max-w-sm mt-5 lg:hidden">
            <LondonOwlScene className="w-full rounded-3xl shadow-sm border border-white/80" />
          </div>

          <div className="w-full max-w-sm mt-6 lg:mt-8">
            <button
              type="button"
              onClick={onStart}
              className="w-full min-h-[52px] rounded-full bg-[#F7C631] hover:bg-[#eab820] active:scale-[0.98] transition-all text-[#0F2942] font-bold text-base sm:text-lg flex items-center justify-center gap-2.5 shadow-md shadow-[#F7C631]/25 cursor-pointer"
            >
              <span>Mulai Sekarang</span>
              <ArrowRight className="w-5 h-5" />
            </button>

            <p className="mt-4 text-sm text-[#4B6480] font-medium">
              {activeSlide.footer}
            </p>

            {/* Interactive Slide Pagination Dots */}
            <div className="mt-4 flex items-center justify-center lg:justify-start gap-2.5">
              {SLIDES.map((s, idx) => (
                <button
                  key={s.tagline}
                  type="button"
                  aria-label={`Slide ${idx + 1}`}
                  onClick={() => setSlideIndex(idx)}
                  className={`h-2.5 rounded-full transition-all cursor-pointer ${
                    idx === slideIndex
                      ? "w-7 bg-[#1D72F3]"
                      : "w-2.5 bg-[#CBD5E1] hover:bg-[#94A3B8]"
                  }`}
                />
              ))}
            </div>
          </div>

          {/* Desktop Value Highlights */}
          <div className="hidden lg:grid grid-cols-2 gap-3 mt-8 w-full max-w-md text-sm text-[#3B5978]">
            <div className="flex items-center gap-2">
              <CheckCircle2 className="w-4 h-4 text-[#1D72F3] shrink-0" />
              <span>Kosakata & Audio Native</span>
            </div>
            <div className="flex items-center gap-2">
              <CheckCircle2 className="w-4 h-4 text-[#1D72F3] shrink-0" />
              <span>Kuis Interaktif 6 Skill</span>
            </div>
            <div className="flex items-center gap-2">
              <CheckCircle2 className="w-4 h-4 text-[#1D72F3] shrink-0" />
              <span>AI Speaking Practice</span>
            </div>
            <div className="flex items-center gap-2">
              <Globe2 className="w-4 h-4 text-[#1D72F3] shrink-0" />
              <span>Pelacakan Progres Harian</span>
            </div>
          </div>
        </div>

        {/* Desktop Right Illustration Showcase */}
        <div className="hidden lg:block lg:col-span-6 order-2">
          <div className="bg-white/70 backdrop-blur-sm p-4 rounded-3xl border border-white shadow-lg shadow-[#1D72F3]/5">
            <LondonOwlScene className="w-full rounded-2xl" />
          </div>
        </div>
      </div>
    </div>
  );
}
