"use client";

import { useEffect, useState, useCallback } from "react";
import Editor from "@monaco-editor/react";
import confetti from "canvas-confetti";
import Link from "next/link";
import { useGameStore } from "@/lib/store/use-game-store";
import { simulatePhp } from "@/lib/php-simulator";
import { Play, CheckCircle2, RefreshCw, Terminal, Eye, Bot, Trophy, ChevronRight } from "lucide-react";

interface PHPPlaygroundProps {
  initialCode: string;
  solutionCode?: string;
  expectedOutput?: string;
  challengeHint?: string;
  xpReward?: number;
  lessonTitle?: string;
  lessonSlug?: string;
  nextLesson?: { moduleSlug: string; lessonSlug: string; title: string };
  onSuccess?: () => void;
}

export function PHPPlayground({
  initialCode,
  solutionCode,
  expectedOutput,
  challengeHint,
  xpReward = 25,
  lessonSlug = "hola-mundo",
  nextLesson,
  onSuccess,
}: PHPPlaygroundProps) {
  const [code, setCode] = useState(initialCode);
  const [output, setOutput] = useState<string | null>(null);
  const [isRunning, setIsRunning] = useState(false);
  const [activeTab, setActiveTab] = useState<"terminal" | "preview">("terminal");
  const [status, setStatus] = useState<"idle" | "success" | "error">("idle");
  const [aiHint, setAiHint] = useState<string | null>(null);
  const [showAchievementModal, setShowAchievementModal] = useState(false);
  const [isMobileEditor, setIsMobileEditor] = useState(false);

  const { completeLesson, unlockAchievement } = useGameStore();

  useEffect(() => {
    setCode(initialCode);
    setOutput(null);
    setStatus("idle");
    setAiHint(null);
    setShowAchievementModal(false);
  }, [initialCode, lessonSlug]);

  useEffect(() => {
    const mq = window.matchMedia("(max-width: 639px)");
    const update = () => setIsMobileEditor(mq.matches);
    update();
    mq.addEventListener("change", update);
    return () => mq.removeEventListener("change", update);
  }, []);

  // Evaluador de código PHP (simulado en cliente)
  const runCode = useCallback(async () => {
    setIsRunning(true);
    setStatus("idle");
    setAiHint(null);

    try {
      await new Promise((res) => setTimeout(res, 300));

      const sim = simulatePhp(code);
      const resultText = sim.output;

      setOutput(resultText);

      const cleanCode = code.trim();
      const cleanSolution = solutionCode ? solutionCode.trim() : "";

      const matchesExpected = expectedOutput
        ? resultText.trim() === expectedOutput.trim()
        : false;

      const isSolutionValid = solutionCode
        ? cleanCode === cleanSolution || matchesExpected
        : expectedOutput
        ? matchesExpected
        : !sim.isError;

      if (isSolutionValid && !sim.isError) {
        setStatus("success");
        setShowAchievementModal(true);

        confetti({
          particleCount: 110,
          spread: 85,
          origin: { y: 0.6 },
          colors: ["#818cf8", "#c084fc", "#38bdf8", "#f59e0b", "#10b981"],
        });

        completeLesson(lessonSlug, xpReward);
        if (lessonSlug === "hola-mundo" || lessonSlug === "que-es-php") {
          unlockAchievement("1");
        }
        if (lessonSlug === "switch-y-match") {
          unlockAchievement("2");
        }

        if (onSuccess) onSuccess();
      } else if (sim.isError) {
        setStatus("error");
      } else {
        setStatus("idle");
      }
    } catch (err: unknown) {
      const msg = err instanceof Error ? err.message : "SyntaxError";
      setOutput(`Error de sintaxis PHP: ${msg}`);
      setStatus("error");
    } finally {
      setIsRunning(false);
    }
  }, [code, solutionCode, expectedOutput, completeLesson, lessonSlug, xpReward, unlockAchievement, onSuccess]);

  useEffect(() => {
    const handleShortcut = (e: KeyboardEvent) => {
      if ((e.ctrlKey || e.metaKey) && e.key === "Enter") {
        e.preventDefault();
        void runCode();
      }
    };
    window.addEventListener("keydown", handleShortcut);
    return () => window.removeEventListener("keydown", handleShortcut);
  }, [runCode]);

  const handleReset = () => {
    setCode(initialCode);
    setOutput(null);
    setStatus("idle");
    setAiHint(null);
    setShowAchievementModal(false);
  };

  const askAiTutor = () => {
    if (challengeHint) {
      setAiHint(`Pista: ${challengeHint}`);
      return;
    }
    const targetText = expectedOutput
      ? ` con el texto exacto "${expectedOutput}"`
      : " con tu texto entre comillas dobles";
    setAiHint(
      `Pista: Usa 'echo'${targetText} y recuerda terminar la línea con punto y coma (;).`
    );
  };

  const nextHref = nextLesson
    ? `/aprende/${nextLesson.moduleSlug}/${nextLesson.lessonSlug}`
    : "/logros";
  const nextLabel = nextLesson
    ? `Siguiente: ${nextLesson.title}`
    : "Ver tus Trofeos";

  return (
    <div className="w-full space-y-4">
      {/* TARJETA POPUP DE LOGRO DESBLOQUEADO */}
      {showAchievementModal && (
        <div className="p-4 sm:p-5 rounded-2xl bg-gradient-to-r from-indigo-950/90 via-purple-950/90 to-slate-950/95 border border-indigo-500/40 shadow-2xl space-y-4 animate-in fade-in zoom-in-95 duration-300">
          <div className="flex items-start justify-between gap-3">
            <div className="flex items-start sm:items-center gap-3">
              <div className="p-2.5 sm:p-3 rounded-2xl bg-amber-500/20 border border-amber-500/40 text-amber-400 shadow-inner shrink-0">
                <Trophy className="w-6 h-6 sm:w-7 sm:h-7 animate-bounce" />
              </div>
              <div className="space-y-0.5">
                <div className="flex flex-wrap items-center gap-2">
                  <span className="text-[10px] font-black uppercase tracking-widest px-2.5 py-0.5 rounded-full bg-amber-500/20 text-amber-300 border border-amber-500/30">
                    🏆 ¡Reto Completado!
                  </span>
                  <span className="text-xs font-mono font-bold text-emerald-400">+{xpReward} XP</span>
                </div>
                <h4 className="text-sm sm:text-base font-extrabold text-white">
                  ¡Excelente trabajo!
                </h4>
                <p className="text-xs text-slate-300">
                  Has completado el ejercicio de esta lección correctamente.
                </p>
              </div>
            </div>
            <button
              onClick={() => setShowAchievementModal(false)}
              className="text-slate-400 hover:text-white text-sm p-1 font-bold shrink-0"
              aria-label="Cerrar aviso"
            >
              ✕
            </button>
          </div>

          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pt-3 border-t border-indigo-500/20">
            <span className="text-xs text-indigo-300 font-medium">
              Progreso guardado en este dispositivo
            </span>
            <Link
              href={nextHref}
              className="w-full sm:w-auto flex items-center justify-center gap-2 px-4 py-2.5 sm:py-2 rounded-xl bg-[#4F5D95] hover:bg-[#777BB4] text-white text-xs font-bold transition-all shadow-lg"
            >
              <span className="truncate">{nextLabel}</span>
              <ChevronRight className="w-4 h-4 shrink-0" />
            </Link>
          </div>
        </div>
      )}

      {/* MARCO DEL EDITOR PLAYGROUND.PHP */}
      <div className="w-full rounded-2xl bg-slate-950 border border-slate-800/80 overflow-hidden shadow-2xl flex flex-col">
        {/* Header bar */}
        <div className="bg-slate-900/90 px-3 sm:px-4 py-2.5 sm:py-3 border-b border-slate-800 flex items-center justify-between flex-wrap gap-2">
          <div className="flex items-center gap-2">
            <div className="flex gap-1.5">
              <div className="w-2.5 h-2.5 sm:w-3 sm:h-3 rounded-full bg-rose-500/80" />
              <div className="w-2.5 h-2.5 sm:w-3 sm:h-3 rounded-full bg-amber-500/80" />
              <div className="w-2.5 h-2.5 sm:w-3 sm:h-3 rounded-full bg-emerald-500/80" />
            </div>
            <span className="text-xs font-mono font-semibold text-slate-300 ml-1.5 sm:ml-2">
              playground.php
            </span>
          </div>

          <div className="flex items-center gap-1.5 sm:gap-2">
            <button
              onClick={askAiTutor}
              className="flex items-center gap-1.5 px-2.5 sm:px-3 py-1.5 rounded-lg text-xs font-semibold bg-indigo-500/10 text-indigo-300 border border-indigo-500/20 hover:bg-indigo-500/20 transition-all min-h-[34px]"
              title="Pedir pista"
            >
              <Bot className="w-3.5 h-3.5 text-indigo-400 shrink-0" />
              <span className="hidden sm:inline">Pista</span>
            </button>

            <button
              onClick={handleReset}
              className="p-2 sm:p-1.5 rounded-lg text-slate-400 hover:text-slate-200 hover:bg-slate-800 transition-colors min-h-[34px] min-w-[34px] flex items-center justify-center"
              title="Reiniciar código"
              aria-label="Reiniciar código"
            >
              <RefreshCw className="w-4 h-4" />
            </button>

            <button
              onClick={() => void runCode()}
              disabled={isRunning}
              className="flex items-center gap-1.5 sm:gap-2 px-3 sm:px-4 py-1.5 rounded-lg text-xs font-bold bg-gradient-to-r from-indigo-500 to-purple-600 text-white shadow-md shadow-indigo-500/20 hover:opacity-90 transition-opacity disabled:opacity-50 min-h-[34px]"
            >
              <Play className="w-3.5 h-3.5 fill-current shrink-0" />
              <span>
                {isRunning ? "Ejecutando..." : "Ejecutar"}
                <span className="hidden md:inline"> (Ctrl+Enter)</span>
              </span>
            </button>
          </div>
        </div>

        {/* Editor area: textarea táctil en celular, Monaco en pantallas >=640px */}
        <div className="h-56 sm:h-80 w-full bg-slate-950">
          {isMobileEditor ? (
            <textarea
              value={code}
              onChange={(e) => setCode(e.target.value)}
              spellCheck={false}
              autoCapitalize="none"
              autoCorrect="off"
              aria-label="Editor de código PHP"
              className="w-full h-full p-3.5 bg-[#0d1117] text-slate-100 font-mono text-[13px] leading-relaxed resize-none focus:outline-none"
            />
          ) : (
            <Editor
              height="100%"
              defaultLanguage="php"
              theme="vs-dark"
              value={code}
              onChange={(val) => setCode(val || "")}
              options={{
                fontSize: 14,
                fontFamily: "JetBrains Mono, Menlo, Monaco, monospace",
                minimap: { enabled: false },
                scrollBeyondLastLine: false,
                automaticLayout: true,
                lineNumbersMinChars: 3,
                padding: { top: 12, bottom: 12 },
              }}
            />
          )}
        </div>

        {/* AI Hint message if active */}
        {aiHint && (
          <div className="bg-indigo-950/40 border-t border-b border-indigo-500/30 px-3.5 sm:px-4 py-2.5 text-xs text-indigo-300 flex items-start justify-between gap-2">
            <span className="leading-relaxed">{aiHint}</span>
            <button
              onClick={() => setAiHint(null)}
              className="text-slate-400 hover:text-white font-bold text-sm shrink-0"
              aria-label="Cerrar pista"
            >
              ×
            </button>
          </div>
        )}

        {/* Output Console Section */}
        <div className="border-t border-slate-800 bg-slate-950 flex flex-col">
          {/* Output Header Tabs */}
          <div className="px-3 sm:px-4 py-2 bg-slate-900/60 border-b border-slate-800 flex flex-wrap items-center justify-between gap-2 text-xs">
            <div className="flex items-center gap-1.5 sm:gap-2">
              <button
                onClick={() => setActiveTab("terminal")}
                className={`flex items-center gap-1.5 px-2.5 sm:px-3 py-1.5 sm:py-1 rounded-md font-semibold transition-colors ${
                  activeTab === "terminal"
                    ? "bg-slate-800 text-indigo-400 border border-slate-700"
                    : "text-slate-400 hover:text-slate-200"
                }`}
              >
                <Terminal className="w-3.5 h-3.5 shrink-0" />
                <span>Consola</span>
              </button>

              <button
                onClick={() => setActiveTab("preview")}
                className={`flex items-center gap-1.5 px-2.5 sm:px-3 py-1.5 sm:py-1 rounded-md font-semibold transition-colors ${
                  activeTab === "preview"
                    ? "bg-slate-800 text-purple-400 border border-slate-700"
                    : "text-slate-400 hover:text-slate-200"
                }`}
              >
                <Eye className="w-3.5 h-3.5 shrink-0" />
                <span>Vista HTML</span>
              </button>
            </div>

            {status === "success" && (
              <div className="flex items-center gap-1.5 text-emerald-400 font-bold">
                <CheckCircle2 className="w-4 h-4 shrink-0" />
                <span>¡Correcto! +{xpReward} XP</span>
              </div>
            )}
          </div>

          {/* Output Console Body */}
          <div className="p-3.5 sm:p-4 font-mono text-xs min-h-24 max-h-44 overflow-y-auto">
            {output === null ? (
              <span className="text-slate-500 italic">
                Toca &quot;Ejecutar&quot; para ver la salida de tu script de PHP...
              </span>
            ) : activeTab === "terminal" ? (
              <pre className={`${status === "error" ? "text-rose-300" : "text-slate-200"} whitespace-pre-wrap break-words`}>{output}</pre>
            ) : (
              <div
                className="p-3 bg-white text-slate-900 rounded-lg shadow-inner font-sans text-sm break-words"
                dangerouslySetInnerHTML={{ __html: output }}
              />
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
