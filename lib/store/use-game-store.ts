import { create } from "zustand";
import { persist, createJSONStorage } from "zustand/middleware";

export interface UserAchievement {
  id: string;
  unlockedAt: string;
}

export interface GameState {
  xp: number;
  streak: number;
  lastActiveDate: string | null;
  completedLessons: string[];
  completedQuizzes: string[];
  unlockedAchievements: Record<string, string>; // achievementId -> unlockedAt
  
  // Acciones
  addXp: (amount: number) => void;
  completeLesson: (lessonSlug: string, xpReward: number) => void;
  completeQuiz: (lessonSlug: string, xpReward: number) => boolean;
  unlockAchievement: (achievementId: string) => boolean; // retorna true si se acaba de desbloquear por primera vez
  checkStreak: () => void;
  resetProgress: () => void;
}

// Calcular Nivel y Título según XP
export function getLevelInfo(xp: number) {
  if (xp < 50) return { level: 1, title: "Elefante Novato 🐘", nextLevelXp: 50 };
  if (xp < 150) return { level: 2, title: "Aprendiz de PHP", nextLevelXp: 150 };
  if (xp < 350) return { level: 3, title: "Desarrollador PHP 8.3 ⚡", nextLevelXp: 350 };
  if (xp < 700) return { level: 4, title: "Arquitecto de Código 🏛️", nextLevelXp: 700 };
  if (xp < 1200) return { level: 5, title: "Maestro PHP 🌟", nextLevelXp: 1200 };
  return { level: 6, title: "Leyenda PHP 💎", nextLevelXp: 2000 };
}

export const useGameStore = create<GameState>()(
  persist(
    (set, get) => ({
      xp: 25,
      streak: 1,
      lastActiveDate: new Date().toISOString().split("T")[0],
      completedLessons: [],
      completedQuizzes: [],
      unlockedAchievements: {
        "1": "Hoy", // Hola Elefante desbloqueado por defecto para el onboarding
      },

      addXp: (amount) => {
        set((state) => ({ xp: state.xp + amount }));
      },

      completeLesson: (lessonSlug, xpReward) => {
        const { completedLessons, addXp } = get();
        const alreadyCompleted = completedLessons.includes(lessonSlug);

        if (!alreadyCompleted) {
          set((state) => ({
            completedLessons: [...state.completedLessons, lessonSlug],
          }));
          addXp(xpReward);

          // Lógica de desbloqueo automático de logros según la lección
          if (lessonSlug === "hola-mundo" || lessonSlug === "que-es-php") {
            get().unlockAchievement("1"); // Hola Elefante
          }
          if (lessonSlug === "match-expression" || lessonSlug === "switch-y-match") {
            get().unlockAchievement("2"); // Match Master
          }
          if (lessonSlug === "parametros-y-tipado-estricto") {
            get().unlockAchievement("3"); // Strict Types Hero
          }
        }
      },

      completeQuiz: (lessonSlug, xpReward) => {
        const completedQuizzes = get().completedQuizzes ?? [];
        if (completedQuizzes.includes(lessonSlug)) {
          return false;
        }
        set({
          completedQuizzes: [...completedQuizzes, lessonSlug],
        });
        get().addXp(xpReward);
        return true;
      },

      unlockAchievement: (achievementId) => {
        const { unlockedAchievements } = get();
        if (unlockedAchievements[achievementId]) {
          return false; // Ya estaba desbloqueado
        }

        const dateStr = "Hoy";
        set((state) => ({
          unlockedAchievements: {
            ...state.unlockedAchievements,
            [achievementId]: dateStr,
          },
        }));

        return true;
      },

      checkStreak: () => {
        const today = new Date().toISOString().split("T")[0];
        const { lastActiveDate, streak } = get();

        if (!lastActiveDate) {
          set({ lastActiveDate: today, streak: 1 });
          return;
        }

        if (lastActiveDate === today) return; // Ya se registró actividad hoy

        const lastDate = new Date(lastActiveDate);
        const currentDate = new Date(today);
        const diffTime = Math.abs(currentDate.getTime() - lastDate.getTime());
        const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));

        if (diffDays === 1) {
          // Día consecutivo
          set({ streak: streak + 1, lastActiveDate: today });
          if (streak + 1 >= 7) {
            get().unlockAchievement("6"); // Logro Racha 7D
          }
        } else if (diffDays > 1) {
          // Racha rota
          set({ streak: 1, lastActiveDate: today });
        }
      },

      resetProgress: () => {
        set({
          xp: 0,
          streak: 1,
          lastActiveDate: new Date().toISOString().split("T")[0],
          completedLessons: [],
          completedQuizzes: [],
          unlockedAchievements: {},
        });
      },
    }),
    {
      name: "aprendephp-game-storage",
      storage: createJSONStorage(() => localStorage),
    }
  )
);
