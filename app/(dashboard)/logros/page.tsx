"use client";

import { useEffect, useState } from "react";
import { useGameStore } from "@/lib/store/use-game-store";
import { AchievementCard, RarityType } from "@/components/achievements/achievement-card";
import { Trophy, Flame, Sparkles, Filter, CheckCircle2, Lock, RotateCcw } from "lucide-react";

const INITIAL_ACHIEVEMENTS = [
  {
    id: "1",
    code: "HOLA_ELEFANTE",
    title: "Hola Elefante",
    description: "Ejecuta y aprueba tu primer script de PHP en el playground.",
    badgeImageUrl: "/achievements/hola-elefante.svg",
    category: "Fundamentos",
    rarity: "BRONZE" as RarityType,
    xpReward: 25,
  },
  {
    id: "2",
    code: "MATCH_MASTER",
    title: "Match Master",
    description: "Resuelve 5 ejercicios utilizando la expresión match de PHP 8.",
    badgeImageUrl: "/achievements/match-master.svg",
    category: "PHP 8.x",
    rarity: "BRONZE" as RarityType,
    xpReward: 50,
  },
  {
    id: "3",
    code: "STRICT_TYPES",
    title: "Strict Types Hero",
    description: "Usa declare(strict_types=1); correctamente en 10 ejercicios.",
    badgeImageUrl: "/achievements/strict-types.svg",
    category: "Buenas Prácticas",
    rarity: "SILVER" as RarityType,
    xpReward: 100,
  },
  {
    id: "4",
    code: "ENUM_ARCHITECT",
    title: "Enum Architect",
    description: "Crea un BackedEnum con métodos personalizados en el módulo de POO.",
    badgeImageUrl: "/achievements/enum-architect.svg",
    category: "POO",
    rarity: "SILVER" as RarityType,
    xpReward: 150,
  },
  {
    id: "5",
    code: "FIBER_RUNNER",
    title: "Fiber Runner",
    description: "Completa la lección de concurrencia y asincronía con Fibers.",
    badgeImageUrl: "/achievements/fiber-runner.svg",
    category: "Avanzado",
    rarity: "GOLD" as RarityType,
    xpReward: 250,
  },
  {
    id: "6",
    code: "STREAK_7D",
    title: "Incombustible 7D",
    description: "Mantén una racha ininterrumpida de aprendizaje durante 7 días.",
    badgeImageUrl: "/achievements/streak-7d.svg",
    category: "Rachas",
    rarity: "GOLD" as RarityType,
    xpReward: 300,
  },
  {
    id: "7",
    code: "MAESTRO_PHP8",
    title: "Maestro de PHP 8",
    description: "Completa el 100% de los módulos de la plataforma y el proyecto final.",
    badgeImageUrl: "/achievements/maestro-php8.svg",
    category: "Especial",
    rarity: "DIAMOND" as RarityType,
    xpReward: 1000,
  },
  {
    id: "8",
    code: "CLEAN_CODE_SECRET",
    title: "Código Limpio (Secreto)",
    description: "Resolver una lección compleja en el primer intento sin pedir pistas al Tutor IA.",
    badgeImageUrl: "/achievements/clean-code.svg",
    category: "Secreto",
    rarity: "DIAMOND" as RarityType,
    xpReward: 500,
  },
];

export default function LogrosPage() {
  const [mounted, setMounted] = useState(false);
  const [filterRarity, setFilterRarity] = useState<string>("ALL");
  const { unlockedAchievements, xp, resetProgress } = useGameStore();

  useEffect(() => {
    setMounted(true);
  }, []);

  const achievementsList = INITIAL_ACHIEVEMENTS.map((item) => ({
    ...item,
    unlocked: mounted ? Boolean(unlockedAchievements[item.id]) : item.id === "1",
    unlockedAt: mounted ? unlockedAchievements[item.id] || undefined : item.id === "1" ? "Hoy" : undefined,
  }));

  const filteredAchievements = achievementsList.filter((item) => {
    if (filterRarity === "ALL") return true;
    if (filterRarity === "UNLOCKED") return item.unlocked;
    return item.rarity === filterRarity;
  });

  const unlockedCount = achievementsList.filter((item) => item.unlocked).length;


  return (
    <div className="space-y-6 sm:space-y-8 py-2 sm:py-4">
      {/* Header section */}
      <div className="glass-panel p-5 sm:p-8 rounded-3xl border border-slate-800 space-y-5 sm:space-y-6 relative overflow-hidden">
        <div className="absolute top-0 right-0 w-80 h-80 bg-amber-500/10 rounded-full blur-[100px] pointer-events-none" />

        <div className="flex flex-col md:flex-row md:items-center justify-between gap-5 sm:gap-6 relative z-10">
          <div>
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-amber-500/10 border border-amber-500/20 text-amber-400 text-xs font-bold mb-3">
              <Trophy className="w-4 h-4 text-amber-400" />
              <span>Galería de Logros &amp; Medallas</span>
            </div>
            <h1 className="text-2xl sm:text-4xl font-extrabold text-white tracking-tight">
              Tus Trofeos e Insignias
            </h1>
            <p className="text-sm text-slate-400 mt-1 max-w-xl">
              Colecciona medallas personalizadas avanzando en las lecciones, completando ejercicios de código y manteniendo tu racha activa.
            </p>
          </div>

          {/* Stats Badges */}
          <div className="grid grid-cols-2 md:flex items-center gap-3 w-full md:w-auto">
            <div className="glass-panel px-4 sm:px-5 py-3 rounded-2xl border border-slate-700/80 text-center">
              <span className="text-xs text-slate-400 block font-medium">Trofeos</span>
              <span className="text-xl sm:text-2xl font-black text-amber-400 font-mono">
                {unlockedCount} / {INITIAL_ACHIEVEMENTS.length}
              </span>
            </div>

            <div className="glass-panel px-4 sm:px-5 py-3 rounded-2xl border border-slate-700/80 text-center">
              <span className="text-xs text-slate-400 block font-medium">XP Total</span>
              <span className="text-xl sm:text-2xl font-black text-indigo-400 font-mono">
                {xp} XP
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* Filter Tabs */}
      <div className="flex items-center gap-2 overflow-x-auto pb-2 text-xs">
        <button
          onClick={() => setFilterRarity("ALL")}
          className={`px-4 py-2 rounded-xl font-bold transition-all whitespace-nowrap ${
            filterRarity === "ALL"
              ? "bg-indigo-600 text-white shadow-lg shadow-indigo-500/20"
              : "glass-panel text-slate-400 hover:text-white border border-slate-800"
          }`}
        >
          Todos ({INITIAL_ACHIEVEMENTS.length})
        </button>

        <button
          onClick={() => setFilterRarity("UNLOCKED")}
          className={`px-4 py-2 rounded-xl font-bold transition-all whitespace-nowrap ${
            filterRarity === "UNLOCKED"
              ? "bg-emerald-600 text-white shadow-lg shadow-emerald-500/20"
              : "glass-panel text-slate-400 hover:text-white border border-slate-800"
          }`}
        >
          Desbloqueados ({unlockedCount})
        </button>

        <button
          onClick={() => setFilterRarity("BRONZE")}
          className={`px-4 py-2 rounded-xl font-bold transition-all whitespace-nowrap ${
            filterRarity === "BRONZE"
              ? "bg-amber-800 text-amber-200 border border-amber-600"
              : "glass-panel text-slate-400 hover:text-amber-400 border border-slate-800"
          }`}
        >
          🥉 Bronce
        </button>

        <button
          onClick={() => setFilterRarity("SILVER")}
          className={`px-4 py-2 rounded-xl font-bold transition-all whitespace-nowrap ${
            filterRarity === "SILVER"
              ? "bg-slate-700 text-slate-100 border border-slate-500"
              : "glass-panel text-slate-400 hover:text-slate-200 border border-slate-800"
          }`}
        >
          🥈 Plata
        </button>

        <button
          onClick={() => setFilterRarity("GOLD")}
          className={`px-4 py-2 rounded-xl font-bold transition-all whitespace-nowrap ${
            filterRarity === "GOLD"
              ? "bg-amber-600 text-amber-950 border border-amber-400"
              : "glass-panel text-slate-400 hover:text-amber-300 border border-slate-800"
          }`}
        >
          🥇 Oro
        </button>

        <button
          onClick={() => setFilterRarity("DIAMOND")}
          className={`px-4 py-2 rounded-xl font-bold transition-all whitespace-nowrap ${
            filterRarity === "DIAMOND"
              ? "bg-cyan-600 text-cyan-950 border border-cyan-300"
              : "glass-panel text-slate-400 hover:text-cyan-300 border border-slate-800"
          }`}
        >
          💎 Diamante
        </button>
      </div>

      {/* Grid of Achievement Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {filteredAchievements.map((item) => (
          <AchievementCard key={item.id} {...item} />
        ))}
      </div>
    </div>
  );
}
