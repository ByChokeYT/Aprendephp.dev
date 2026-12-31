"use client";

import { useEffect, useState } from "react";
import { usePathname } from "next/navigation";

let hasPlayedIntro = false;

export function PhpBootIntro() {
  const pathname = usePathname();
  const [phase, setPhase] = useState<"hidden" | "show" | "exit">("hidden");

  useEffect(() => {
    if (hasPlayedIntro) return;
    if (pathname !== "/") {
      hasPlayedIntro = true;
      return;
    }

    const prefersReduced =
      typeof window !== "undefined" &&
      window.matchMedia?.("(prefers-reduced-motion: reduce)").matches;
    if (prefersReduced) {
      hasPlayedIntro = true;
      return;
    }

    hasPlayedIntro = true;
    setPhase("show");

    const exitTimer = window.setTimeout(() => {
      setPhase("exit");
    }, 700);

    const hideTimer = window.setTimeout(() => {
      setPhase("hidden");
    }, 1150);

    return () => {
      window.clearTimeout(exitTimer);
      window.clearTimeout(hideTimer);
    };
  }, [pathname]);

  if (phase === "hidden") return null;

  return (
    <div
      aria-hidden="true"
      className={`fixed inset-0 z-[100] flex items-center justify-center bg-[#0b0f19] transition-all duration-500 ease-out ${
        phase === "exit"
          ? "opacity-0 scale-[1.025] pointer-events-none"
          : "opacity-100 scale-100"
      }`}
    >
      {/* Subtle blueprint grid backdrop */}
      <div className="absolute inset-0 interactive-grid-base opacity-70 pointer-events-none" />

      {/* Center ambient PHP indigo aura */}
      <div className="absolute w-[340px] sm:w-[460px] h-[200px] rounded-full bg-gradient-to-r from-[#4F5D95]/30 via-[#777BB4]/25 to-sky-500/20 blur-[90px] pointer-events-none" />

      <div className="relative z-10 flex flex-col items-center gap-5 px-6 text-center">
        <div className="php-boot-logo relative flex items-center justify-center">
          <img
            src="/php.webp"
            alt=""
            className="w-16 sm:w-20 h-auto object-contain drop-shadow-[0_0_24px_rgba(119,123,180,0.45)]"
          />
        </div>

        <div className="flex items-center gap-1.5 font-mono text-sm sm:text-base tracking-tight">
          <span className="text-[#A5B4FC] font-bold">&lt;?php</span>
          <span className="php-boot-type overflow-hidden whitespace-nowrap border-r-2 border-sky-400 pr-1 text-slate-100 font-semibold">
            echo &quot;Aprende PHP&quot;;
          </span>
          <span className="text-emerald-400 font-bold">?&gt;</span>
        </div>

        <div className="w-48 sm:w-60 h-[2px] rounded-full bg-slate-800/90 overflow-hidden">
          <div className="php-boot-bar h-full rounded-full bg-gradient-to-r from-[#4F5D95] via-[#A5B4FC] to-sky-400 shadow-[0_0_12px_rgba(56,189,248,0.65)]" />
        </div>
      </div>
    </div>
  );
}
