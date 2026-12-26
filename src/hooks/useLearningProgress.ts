import { useCallback, useEffect, useState } from "react";
import { INITIAL_PROGRESS_STATE } from "../data/learningData";
import type { LearningProgressState, SkillCategory } from "../types";

const STORAGE_KEY = "englishgo_daily_progress_v1";

function getLevelFromXp(xp: number): LearningProgressState["levelName"] {
  if (xp >= 3200) return "Advanced";
  if (xp >= 2400) return "Upper-Intermediate";
  if (xp >= 1800) return "Intermediate";
  return "Beginner";
}

function getTodayIndex(): number {
  const jsDay = new Date().getDay(); // 0=Sun..6=Sat
  return jsDay === 0 ? 6 : jsDay - 1; // 0=Sen..6=Min
}

export function useLearningProgress() {
  const [progress, setProgress] = useState<LearningProgressState>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved) {
        const parsed = JSON.parse(saved) as Partial<LearningProgressState>;
        return {
          ...INITIAL_PROGRESS_STATE,
          ...parsed,
          targetExam: {
            ...INITIAL_PROGRESS_STATE.targetExam,
            ...(parsed.targetExam ?? {}),
          },
          skillScores: {
            ...INITIAL_PROGRESS_STATE.skillScores,
            ...(parsed.skillScores ?? {}),
          },
        };
      }
    } catch {
      // Ignore storage read errors
    }
    return INITIAL_PROGRESS_STATE;
  });

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(progress));
    } catch {
      // Ignore storage write errors
    }
  }, [progress]);

  const completeOnboarding = useCallback(() => {
    setProgress((prev) => ({ ...prev, hasCompletedOnboarding: true }));
  }, []);

  const reopenOnboarding = useCallback(() => {
    setProgress((prev) => ({ ...prev, hasCompletedOnboarding: false }));
  }, []);

  const toggleSavedWord = useCallback((wordId: string) => {
    setProgress((prev) => {
      const exists = prev.savedWordIds.includes(wordId);
      return {
        ...prev,
        savedWordIds: exists
          ? prev.savedWordIds.filter((id) => id !== wordId)
          : [...prev.savedWordIds, wordId],
      };
    });
  }, []);

  const markWordLearned = useCallback((wordId: string) => {
    setProgress((prev) => {
      if (prev.learnedWordIds.includes(wordId)) return prev;
      const updatedLearned = [...prev.learnedWordIds, wordId];
      const completedAllTen = updatedLearned.length >= 10;
      const missionList =
        completedAllTen && !prev.completedMissionIds.includes("mission-vocab")
          ? [...prev.completedMissionIds, "mission-vocab"]
          : prev.completedMissionIds;

      const todayIdx = getTodayIndex();
      const updatedWeekly = prev.weeklyActivity.map((item, idx) =>
        idx === todayIdx
          ? {
              ...item,
              hours: Number((item.hours + 0.1).toFixed(1)),
              xp: item.xp + 10,
            }
          : item
      );

      const newXp = prev.xp + 10;
      return {
        ...prev,
        xp: newXp,
        levelName: getLevelFromXp(newXp),
        learnedWordIds: updatedLearned,
        completedMissionIds: missionList,
        skillScores: {
          ...prev.skillScores,
          vocabulary: Math.min(100, prev.skillScores.vocabulary + 1),
        },
        dailyStudyMinutes: prev.dailyStudyMinutes + 2,
        weeklyActivity: updatedWeekly,
      };
    });
  }, []);

  const recordQuizCompletion = useCallback(
    (
      category: SkillCategory | "daily",
      correctCount: number,
      totalCount: number
    ) => {
      setProgress((prev) => {
        const earnedXp = Math.max(20, correctCount * 15);
        const newXp = prev.xp + earnedXp;
        const boost = Math.max(2, Math.round((correctCount / Math.max(1, totalCount)) * 6));
        const nextSkills = { ...prev.skillScores };

        if (category === "daily") {
          nextSkills.vocabulary = Math.min(100, nextSkills.vocabulary + 2);
          nextSkills.grammar = Math.min(100, nextSkills.grammar + 2);
          nextSkills.reading = Math.min(100, nextSkills.reading + 2);
        } else {
          nextSkills[category] = Math.min(100, nextSkills[category] + boost);
        }

        const missionsToAdd: string[] = [];
        if (category === "grammar") missionsToAdd.push("mission-grammar");
        if (category === "listening") missionsToAdd.push("mission-listening");
        if (category === "writing" || category === "reading") {
          missionsToAdd.push("mission-reading-writing");
        }
        if (category === "vocabulary") missionsToAdd.push("mission-vocab");

        const mergedMissions = Array.from(
          new Set([...prev.completedMissionIds, ...missionsToAdd])
        );

        const todayIdx = getTodayIndex();
        const updatedWeekly = prev.weeklyActivity.map((item, idx) =>
          idx === todayIdx
            ? {
                ...item,
                hours: Number((item.hours + 0.2).toFixed(1)),
                xp: item.xp + earnedXp,
                quizzesCompleted: item.quizzesCompleted + 1,
              }
            : item
        );

        const completedAllFive =
          mergedMissions.length >= 5 && prev.completedMissionIds.length < 5;

        return {
          ...prev,
          xp: newXp,
          levelName: getLevelFromXp(newXp),
          streakDays: completedAllFive ? prev.streakDays + 1 : prev.streakDays,
          skillScores: nextSkills,
          completedMissionIds: mergedMissions,
          dailyStudyMinutes: prev.dailyStudyMinutes + 5,
          weeklyActivity: updatedWeekly,
          targetExam: {
            ...prev.targetExam,
            currentScore:
              correctCount >= Math.ceil(totalCount * 0.7)
                ? Number(
                    Math.min(
                      prev.targetExam.goalScore,
                      prev.targetExam.currentScore + 0.1
                    ).toFixed(1)
                  )
                : prev.targetExam.currentScore,
          },
        };
      });
    },
    []
  );

  const recordSpeakingPractice = useCallback(() => {
    setProgress((prev) => {
      const earnedXp = 25;
      const newXp = prev.xp + earnedXp;
      const mergedMissions = prev.completedMissionIds.includes("mission-speaking")
        ? prev.completedMissionIds
        : [...prev.completedMissionIds, "mission-speaking"];
      const todayIdx = getTodayIndex();
      const updatedWeekly = prev.weeklyActivity.map((item, idx) =>
        idx === todayIdx
          ? {
              ...item,
              hours: Number((item.hours + 0.1).toFixed(1)),
              xp: item.xp + earnedXp,
            }
          : item
      );

      return {
        ...prev,
        xp: newXp,
        levelName: getLevelFromXp(newXp),
        skillScores: {
          ...prev.skillScores,
          speaking: Math.min(100, prev.skillScores.speaking + 3),
        },
        completedMissionIds: mergedMissions,
        dailyStudyMinutes: prev.dailyStudyMinutes + 3,
        weeklyActivity: updatedWeekly,
      };
    });
  }, []);

  const updateTargetExam = useCallback(
    (
      type: LearningProgressState["targetExam"]["type"],
      goalScore: number,
      currentScore: number
    ) => {
      setProgress((prev) => ({
        ...prev,
        targetExam: { type, goalScore, currentScore },
      }));
    },
    []
  );

  const updateDailyGoalMinutes = useCallback((minutes: number) => {
    setProgress((prev) => ({
      ...prev,
      dailyGoalMinutes: minutes,
    }));
  }, []);

  const updateLearnerName = useCallback((name: string) => {
    const cleaned = name.trim();
    if (!cleaned) return;
    setProgress((prev) => ({
      ...prev,
      learnerName: cleaned.slice(0, 32),
    }));
  }, []);

  const resetProgress = useCallback(() => {
    const resetState: LearningProgressState = {
      ...INITIAL_PROGRESS_STATE,
      hasCompletedOnboarding: true,
    };
    setProgress(resetState);
  }, []);

  return {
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
  };
}
