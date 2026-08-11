"use client";

import Image from "next/image";
import { Lock, Sparkles, Trophy, CheckCircle } from "lucide-react";

export type RarityType = "BRONZE" | "SILVER" | "GOLD" | "DIAMOND";

export interface AchievementProps {
  id: string;
  code: string;
  title: string;
  description: string;
  badgeImageUrl: string;
  category: string;
  rarity: RarityType;
  xpReward: number;
  unlocked?: boolean;
  unlockedAt?: string;
}

const rarityStyles: Record<
  RarityType,
  { border: string; bg: string; badge: string; text: string; label: string }
> = {
  BRONZE: {
    border: "border-amber-700/40 hover:border-amber-600/70",
    bg: "from-amber-950/20 via-slate-900 to-slate-950",
    badge: "bg-amber-800/20 text-amber-400 border-amber-700/30",
    text: "text-amber-400",
    label: "Bronce",
  },
  SILVER: {
    border: "border-slate-500/40 hover:border-slate-400/70",
    bg: "from-slate-800/30 via-slate-900 to-slate-950",
    badge: "bg-slate-500/20 text-slate-300 border-slate-400/30",
    text: "text-slate-300",
    label: "Plata",
  },
  GOLD: {
    border: "border-amber-400/40 hover:border-amber-300/80 shadow-amber-500/10",
    bg: "from-amber-900/30 via-slate-900 to-slate-950",
    badge: "bg-amber-500/20 text-amber-300 border-amber-400/40",
    text: "text-amber-300",
    label: "Oro",
  },
  DIAMOND: {
    border: "border-cyan-400/50 hover:border-cyan-300 shadow-cyan-500/20",
    bg: "from-cyan-950/40 via-purple-950/20 to-slate-950",
    badge: "bg-cyan-500/20 text-cyan-300 border-cyan-400/40",
    text: "text-cyan-300",
    label: "Diamante",
  },
};

export function AchievementCard({
  title,
  description,
  badgeImageUrl,
  category,
  rarity,
  xpReward,
  unlocked = false,
  unlockedAt,
}: AchievementProps) {
  const style = rarityStyles[rarity] || rarityStyles.BRONZE;

  return (
    <div
      className={`relative group rounded-2xl border p-5 transition-all duration-300 glass-panel bg-gradient-to-b ${style.bg} ${style.border} ${
        unlocked ? "shadow-lg hover:-translate-y-1" : "opacity-75 grayscale-[40%]"
      }`}
    >
      {/* Top Header Badge & XP */}
      <div className="flex items-center justify-between mb-4">
        <span
          className={`px-2.5 py-0.5 rounded-full text-[11px] font-bold border ${style.badge}`}
        >
          {style.label}
        </span>

        <span className="px-2 py-0.5 rounded-md bg-indigo-500/10 border border-indigo-500/20 text-indigo-400 text-[11px] font-mono font-bold">
          +{xpReward} XP
        </span>
      </div>

      {/* Badge Image Illustration */}
      <div className="flex flex-col items-center text-center my-3">
        <div className="relative w-20 h-20 mb-3 flex items-center justify-center">
          {unlocked ? (
            <div className="absolute inset-0 bg-indigo-500/20 rounded-full blur-xl group-hover:bg-indigo-500/30 transition-all" />
          ) : (
            <div className="absolute inset-0 bg-slate-950/80 rounded-full blur-md" />
          )}

          {/* Custom Image Badge Artwork */}
          <div className="relative w-16 h-16 flex items-center justify-center">
            {badgeImageUrl && badgeImageUrl !== "/achievements/default-badge.png" ? (
              <Image
                src={badgeImageUrl}
                alt={title}
                width={64}
                height={64}
                className={`object-contain transition-transform duration-300 group-hover:scale-110 ${
                  unlocked ? "" : "opacity-40"
                }`}
                onError={(e) => {
                  // Fallback icon if custom image not yet uploaded
                  e.currentTarget.style.display = "none";
                }}
              />
            ) : null}

            {/* Fallback Trophy Icon if Image is missing */}
            <div className={`flex items-center justify-center ${unlocked ? style.text : "text-slate-600"}`}>
              <Trophy className="w-10 h-10" />
            </div>
          </div>

          {/* Lock Overlay if locked */}
          {!unlocked && (
            <div className="absolute inset-0 flex items-center justify-center bg-slate-950/60 rounded-full backdrop-blur-[2px]">
              <Lock className="w-6 h-6 text-slate-400" />
            </div>
          )}
        </div>

        {/* Title & Category */}
        <h3 className="font-extrabold text-base text-white group-hover:text-indigo-300 transition-colors">
          {title}
        </h3>
        <span className="text-[11px] font-medium text-slate-400 mt-0.5">
          {category}
        </span>

        {/* Description */}
        <p className="text-xs text-slate-300 mt-2 line-clamp-2 leading-relaxed">
          {description}
        </p>
      </div>

      {/* Footer Status */}
      <div className="mt-4 pt-3 border-t border-slate-800/80 flex items-center justify-between text-[11px]">
        {unlocked ? (
          <div className="flex items-center gap-1.5 text-emerald-400 font-semibold">
            <CheckCircle className="w-3.5 h-3.5" />
            <span>Desbloqueado</span>
          </div>
        ) : (
          <span className="text-slate-500 font-medium">Bloqueado</span>
        )}

        {unlockedAt && (
          <span className="text-slate-500 text-[10px]">{unlockedAt}</span>
        )}
      </div>
    </div>
  );
}
