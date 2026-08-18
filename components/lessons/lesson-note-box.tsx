"use client";

import { BookOpen, Sparkles, Lightbulb, Info } from "lucide-react";

interface LessonNoteBoxProps {
  title?: string;
  badge?: string;
  children: React.ReactNode;
  variant?: "indigo" | "emerald" | "amber" | "purple";
}

export function LessonNoteBox({
  title = "¿Qué es programar?",
  badge = "Nota Conceptualmente Clave",
  children,
  variant = "indigo",
}: LessonNoteBoxProps) {
  const styles = {
    indigo: {
      border: "border-[#777BB4]/40",
      bg: "bg-gradient-to-r from-slate-950 via-[#13192b] to-slate-950",
      badgeBg: "bg-[#4F5D95]/40 text-[#A5B4FC] border-[#777BB4]/40",
      titleColor: "text-white",
      iconColor: "text-[#A5B4FC]",
    },
    emerald: {
      border: "border-emerald-500/40",
      bg: "bg-gradient-to-r from-slate-950 via-[#062c21] to-slate-950",
      badgeBg: "bg-emerald-500/20 text-emerald-300 border-emerald-500/30",
      titleColor: "text-white",
      iconColor: "text-emerald-400",
    },
    amber: {
      border: "border-amber-500/40",
      bg: "bg-gradient-to-r from-slate-950 via-[#2e1d05] to-slate-950",
      badgeBg: "bg-amber-500/20 text-amber-300 border-amber-500/30",
      titleColor: "text-white",
      iconColor: "text-amber-400",
    },
    purple: {
      border: "border-purple-500/40",
      bg: "bg-gradient-to-r from-slate-950 via-[#221035] to-slate-950",
      badgeBg: "bg-purple-500/20 text-purple-300 border-purple-500/30",
      titleColor: "text-white",
      iconColor: "text-purple-400",
    },
  }[variant];

  return (
    <div
      className={`my-6 p-5 sm:p-6 rounded-2xl ${styles.bg} border ${styles.border} shadow-xl relative overflow-hidden space-y-3`}
    >
      <div className="flex items-center gap-2">
        <span
          className={`px-3 py-1 rounded-full text-[11px] font-mono font-extrabold uppercase tracking-wider border flex items-center gap-1.5 ${styles.badgeBg}`}
        >
          <BookOpen className={`w-3.5 h-3.5 ${styles.iconColor}`} />
          <span>{badge}</span>
        </span>
      </div>

      <div className="space-y-2">
        <h4 className={`text-base sm:text-lg font-black tracking-tight ${styles.titleColor}`}>
          {title}
        </h4>
        <div className="text-xs sm:text-sm text-slate-300 font-normal leading-relaxed space-y-2">
          {children}
        </div>
      </div>
    </div>
  );
}
