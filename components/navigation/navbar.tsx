"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { Search, Bug, LogIn, CheckCircle2 } from "lucide-react";

interface NavbarProps {
  onOpenCommandPalette?: () => void;
}

export function Navbar({ onOpenCommandPalette }: NavbarProps) {
  const [showReportModal, setShowReportModal] = useState(false);
  const [reportSuccess, setReportSuccess] = useState(false);
  const [bugText, setBugText] = useState("");

  const handleSendBug = (e: React.FormEvent) => {
    e.preventDefault();
    if (!bugText.trim()) return;
    setReportSuccess(true);
    setTimeout(() => {
      setReportSuccess(false);
      setShowReportModal(false);
      setBugText("");
    }, 1800);
  };

  return (
    <>
      <header className="sticky top-0 z-40 w-full glass-panel border-b border-slate-800/80 px-3 sm:px-6 py-2">
        <div className="max-w-5xl mx-auto flex items-center justify-between gap-2 sm:gap-3.5">
          {/* 1. BRAND LOGO */}
          <Link href="/" className="flex items-center gap-2 group shrink-0">
            <div className="relative w-7 h-7 flex items-center justify-center group-hover:scale-105 transition-transform duration-200">
              <Image
                src="/php.webp"
                alt="PHP Logo"
                width={28}
                height={28}
                className="w-full h-full object-contain"
                priority
              />
            </div>
            <div className="flex items-center gap-1.5">
              <span className="font-extrabold text-sm sm:text-[15px] tracking-tight text-white group-hover:text-indigo-400 transition-colors font-sans whitespace-nowrap">
                Aprende <span className="font-black text-indigo-400">PHP</span>
              </span>
            </div>
          </Link>

          {/* 2. SEARCH BAR (⌘K) — BUSCAR CLASES */}
          <button
            onClick={onOpenCommandPalette}
            aria-label="Buscar clases"
            className="sm:flex-1 max-w-lg sm:max-w-xl flex items-center justify-center sm:justify-between px-2.5 sm:px-4 py-2 rounded-xl bg-slate-900/90 border border-slate-800 text-slate-400 hover:text-slate-200 hover:border-slate-700 text-xs transition-all shadow-inner ml-auto sm:mx-6 min-h-[38px]"
          >
            <div className="flex items-center gap-2">
              <Search className="w-4 h-4 text-slate-400 shrink-0" />
              <span className="hidden sm:inline text-slate-400 font-medium truncate">Buscar clases...</span>
            </div>
            <kbd className="hidden md:inline-block px-2 py-0.5 text-[10px] font-semibold text-slate-400 bg-slate-800 rounded border border-slate-700 font-mono">
              ⌘K
            </kbd>
          </button>

          {/* RIGHT ACTIONS AREA */}
          <div className="flex items-center gap-1.5 sm:gap-3 shrink-0">
            {/* 3. BUG / REPORT BUTTON */}
            <button
              onClick={() => setShowReportModal(true)}
              aria-label="Reportar un error o feedback"
              className="px-2.5 sm:px-3 py-2 rounded-xl bg-slate-900 border border-slate-800 hover:border-slate-700 text-slate-300 hover:text-white transition-all text-xs flex items-center gap-1.5 group min-h-[38px]"
              title="Reportar un error o feedback"
            >
              <Bug className="w-4 h-4 text-slate-400 group-hover:text-rose-400 transition-colors shrink-0" />
              <span className="hidden sm:inline text-xs font-semibold text-slate-300 group-hover:text-rose-300">Reportar</span>
            </button>

            {/* 4. ENTRAR / LOGROS BUTTON */}
            <Link
              href="/logros"
              className="flex items-center gap-1.5 sm:gap-2 px-3 sm:px-4 py-2 rounded-xl bg-slate-100 hover:bg-white text-slate-950 font-bold text-xs shadow-sm transition-all min-h-[38px] whitespace-nowrap"
            >
              <LogIn className="w-3.5 h-3.5 shrink-0" />
              <span>Logros</span>
            </Link>
          </div>
        </div>
      </header>

      {/* MODAL DE REPORTAR ERROR / FEEDBACK */}
      {showReportModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-sm animate-fade-in">
          <div className="w-full max-w-md max-h-[90vh] overflow-y-auto glass-panel p-5 sm:p-6 rounded-3xl border border-slate-800 shadow-2xl space-y-4 relative">
            <button
              onClick={() => setShowReportModal(false)}
              className="absolute top-4 right-4 text-slate-400 hover:text-white text-lg font-bold"
            >
              ✕
            </button>

            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-2xl bg-rose-500/10 border border-rose-500/20 flex items-center justify-center">
                <Bug className="w-5 h-5 text-rose-400" />
              </div>
              <div>
                <h3 className="font-extrabold text-base text-white">Reportar un Error / Feedback</h3>
                <p className="text-xs text-slate-400">¿Encontraste un detalle o tienes una sugerencia para Aprende PHP?</p>
              </div>
            </div>

            {reportSuccess ? (
              <div className="p-4 rounded-2xl bg-emerald-500/10 border border-emerald-500/20 text-emerald-300 text-xs font-bold flex items-center gap-2">
                <CheckCircle2 className="w-5 h-5 text-emerald-400" />
                <span>¡Gracias! Tu reporte ha sido enviado con éxito.</span>
              </div>
            ) : (
              <form onSubmit={handleSendBug} className="space-y-4">
                <textarea
                  value={bugText}
                  onChange={(e) => setBugText(e.target.value)}
                  placeholder="Describe el error o sugerencia aquí..."
                  rows={4}
                  required
                  className="w-full p-3 rounded-xl bg-slate-900 border border-slate-800 text-xs text-slate-200 focus:outline-none focus:border-slate-700 resize-none"
                />

                <div className="flex items-center justify-end gap-2">
                  <button
                    type="button"
                    onClick={() => setShowReportModal(false)}
                    className="px-4 py-2 rounded-xl text-xs font-semibold text-slate-400 hover:text-white"
                  >
                    Cancelar
                  </button>

                  <button
                    type="submit"
                    className="px-4 py-2 rounded-xl bg-slate-100 hover:bg-white text-slate-950 font-bold text-xs shadow-sm transition-all"
                  >
                    Enviar Reporte
                  </button>
                </div>
              </form>
            )}
          </div>
        </div>
      )}
    </>
  );
}


