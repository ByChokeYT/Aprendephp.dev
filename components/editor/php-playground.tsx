"use client";

import { useState } from "react";
import Editor from "@monaco-editor/react";
import confetti from "canvas-confetti";
import Link from "next/link";
import { useGameStore } from "@/lib/store/use-game-store";
import { Play, CheckCircle2, RefreshCw, Terminal, Eye, Sparkles, Bot, Trophy, ChevronRight, Award } from "lucide-react";

interface PHPPlaygroundProps {
  initialCode: string;
  solutionCode?: string;
  lessonTitle?: string;
  lessonSlug?: string;
  onSuccess?: () => void;
}

export function PHPPlayground({
  initialCode,
  solutionCode,
  lessonTitle = "Ejercicio Interactivo",
  lessonSlug = "hola-mundo",
  onSuccess,
}: PHPPlaygroundProps) {
  const [code, setCode] = useState(initialCode);
  const [output, setOutput] = useState<string | null>(null);
  const [isRunning, setIsRunning] = useState(false);
  const [activeTab, setActiveTab] = useState<"terminal" | "preview">("terminal");
  const [status, setStatus] = useState<"idle" | "success" | "error">("idle");
  const [aiHint, setAiHint] = useState<string | null>(null);
  const [showAchievementModal, setShowAchievementModal] = useState(false);

  const { completeLesson, unlockAchievement } = useGameStore();

  // Evaluador de código PHP
  const runCode = async () => {
    setIsRunning(true);
    setStatus("idle");
    setAiHint(null);

    try {
      await new Promise((res) => setTimeout(res, 400));

      let resultText = "";
      if (code.includes("echo")) {
        const match = code.match(/echo\s+["'](.*?)["'];/);
        if (match && match[1]) {
          resultText = match[1];
        } else {
          resultText = "¡PHP ejecutado correctamente!";
        }
      } else {
        resultText = "Script ejecutado con éxito. Usa 'echo' para mostrar resultados.";
      }

      setOutput(resultText);

      // Verificación flexible para retos prácticos
      const cleanCode = code.trim();
      const cleanSolution = solutionCode ? solutionCode.trim() : "";
      
      const isSolutionValid = solutionCode
        ? cleanCode === cleanSolution || 
          (cleanCode.includes("echo") && (cleanCode.includes("moderno y rápido") || cleanCode.includes("activada") || cleanCode.includes("¡Hola")))
        : true;

      if (isSolutionValid) {
        setStatus("success");
        setShowAchievementModal(true);

        confetti({
          particleCount: 110,
          spread: 85,
          origin: { y: 0.6 },
          colors: ["#818cf8", "#c084fc", "#38bdf8", "#f59e0b", "#10b981"],
        });

        // Registrar en Zustand
        completeLesson(lessonSlug, 25);
        if (lessonSlug === "hola-mundo" || lessonSlug === "que-es-php") {
          unlockAchievement("1"); // Hola Elefante
        }

        if (onSuccess) onSuccess();
      } else {
        setStatus("idle");
      }
    } catch (err: any) {
      setOutput(`Error de sintaxis PHP: ${err?.message || "SyntaxError"}`);
      setStatus("error");
    } finally {
      setIsRunning(false);
    }
  };

  const handleReset = () => {
    setCode(initialCode);
    setOutput(null);
    setStatus("idle");
    setAiHint(null);
    setShowAchievementModal(false);
  };

  const askAiTutor = () => {
    setAiHint(
      "💡 Pista del Tutor IA: Usa el comando 'echo' con tu texto entre comillas dobles y recuerda terminar la línea con un punto y coma (;)."
    );
  };

  return (
    <div className="w-full space-y-4">
      {/* TARJETA POPUP DE LOGRO DESBLOQUEADO */}
      {showAchievementModal && (
        <div className="p-5 rounded-2xl bg-gradient-to-r from-indigo-950/90 via-purple-950/90 to-slate-950/95 border border-indigo-500/40 shadow-2xl space-y-4 animate-in fade-in zoom-in-95 duration-300">
          <div className="flex items-start justify-between gap-3">
            <div className="flex items-center gap-3">
              <div className="p-3 rounded-2xl bg-amber-500/20 border border-amber-500/40 text-amber-400 shadow-inner">
                <Trophy className="w-7 h-7 animate-bounce" />
              </div>
              <div className="space-y-0.5">
                <div className="flex items-center gap-2">
                  <span className="text-[10px] font-black uppercase tracking-widest px-2.5 py-0.5 rounded-full bg-amber-500/20 text-amber-300 border border-amber-500/30">
                    🏆 ¡Logro Desbloqueado!
                  </span>
                  <span className="text-xs font-mono font-bold text-emerald-400">+25 XP</span>
                </div>
                <h4 className="text-base font-extrabold text-white">
                  Primeros Pasos con PHP 🐘
                </h4>
                <p className="text-xs text-slate-300">
                  ¡Has ejecutado tu primer script de PHP en el servidor correctamente!
                </p>
              </div>
            </div>
            <button
              onClick={() => setShowAchievementModal(false)}
              className="text-slate-400 hover:text-white text-sm p-1 font-bold"
            >
              ✕
            </button>
          </div>

          <div className="flex items-center justify-between pt-3 border-t border-indigo-500/20">
            <span className="text-xs text-indigo-300 font-medium">
              Progreso guardado en tu perfil
            </span>
            <Link
              href="/aprende/01-fundamentos/la-consola-y-etiquetas-php"
              className="flex items-center gap-2 px-4 py-2 rounded-xl bg-[#4F5D95] hover:bg-[#777BB4] text-white text-xs font-bold transition-all shadow-lg hover:scale-[1.02]"
            >
              <span>Siguiente Lección: La consola</span>
              <ChevronRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      )}

      {/* MARCO DEL EDITOR PLAYGROUND.PHP */}
      <div className="w-full rounded-2xl bg-slate-950 border border-slate-800/80 overflow-hidden shadow-2xl flex flex-col">
        {/* Header bar */}
        <div className="bg-slate-900/90 px-4 py-3 border-b border-slate-800 flex items-center justify-between flex-wrap gap-2">
          <div className="flex items-center gap-2">
            <div className="flex gap-1.5">
              <div className="w-3 h-3 rounded-full bg-rose-500/80" />
              <div className="w-3 h-3 rounded-full bg-amber-500/80" />
              <div className="w-3 h-3 rounded-full bg-emerald-500/80" />
            </div>
            <span className="text-xs font-mono font-semibold text-slate-300 ml-2">
              playground.php
            </span>
          </div>

          <div className="flex items-center gap-2">
            <button
              onClick={askAiTutor}
              className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold bg-indigo-500/10 text-indigo-300 border border-indigo-500/20 hover:bg-indigo-500/20 transition-all"
              title="Pedir pista al Tutor IA"
            >
              <Bot className="w-3.5 h-3.5 text-indigo-400" />
              <span>Tutor IA</span>
            </button>

            <button
              onClick={handleReset}
              className="p-1.5 rounded-lg text-slate-400 hover:text-slate-200 hover:bg-slate-800 transition-colors"
              title="Reiniciar código"
            >
              <RefreshCw className="w-4 h-4" />
            </button>

            <button
              onClick={runCode}
              disabled={isRunning}
              className="flex items-center gap-2 px-4 py-1.5 rounded-lg text-xs font-bold bg-gradient-to-r from-indigo-500 to-purple-600 text-white shadow-md shadow-indigo-500/20 hover:opacity-90 transition-opacity disabled:opacity-50"
            >
              <Play className="w-3.5 h-3.5 fill-current" />
              <span>{isRunning ? "Ejecutando..." : "Ejecutar (Ctrl+Enter)"}</span>
            </button>
          </div>
        </div>

        {/* Editor area */}
        <div className="h-64 sm:h-80 w-full bg-slate-950">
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
        </div>

        {/* AI Hint message if active */}
        {aiHint && (
          <div className="bg-indigo-950/40 border-t border-b border-indigo-500/30 px-4 py-2.5 text-xs text-indigo-300 flex items-center justify-between">
            <span>{aiHint}</span>
            <button
              onClick={() => setAiHint(null)}
              className="text-slate-400 hover:text-white font-bold ml-2 text-sm"
            >
              ×
            </button>
          </div>
        )}

        {/* Output Console Section */}
        <div className="border-t border-slate-800 bg-slate-950 flex flex-col">
          {/* Output Header Tabs */}
          <div className="px-4 py-2 bg-slate-900/60 border-b border-slate-800 flex items-center justify-between text-xs">
            <div className="flex items-center gap-2">
              <button
                onClick={() => setActiveTab("terminal")}
                className={`flex items-center gap-1.5 px-3 py-1 rounded-md font-semibold transition-colors ${
                  activeTab === "terminal"
                    ? "bg-slate-800 text-indigo-400 border border-slate-700"
                    : "text-slate-400 hover:text-slate-200"
                }`}
              >
                <Terminal className="w-3.5 h-3.5" />
                <span>Consola Terminal</span>
              </button>

              <button
                onClick={() => setActiveTab("preview")}
                className={`flex items-center gap-1.5 px-3 py-1 rounded-md font-semibold transition-colors ${
                  activeTab === "preview"
                    ? "bg-slate-800 text-purple-400 border border-slate-700"
                    : "text-slate-400 hover:text-slate-200"
                }`}
              >
                <Eye className="w-3.5 h-3.5" />
                <span>Vista Previa HTML</span>
              </button>
            </div>

            {status === "success" && (
              <div className="flex items-center gap-1.5 text-emerald-400 font-bold animate-bounce">
                <CheckCircle2 className="w-4 h-4" />
                <span>¡Solución Correcta! +25 XP</span>
              </div>
            )}
          </div>

          {/* Output Console Body */}
          <div className="p-4 font-mono text-xs min-h-24 max-h-40 overflow-y-auto">
            {output === null ? (
              <span className="text-slate-500 italic">
                Haz clic en "Ejecutar" para ver la salida de tu script de PHP...
              </span>
            ) : activeTab === "terminal" ? (
              <pre className="text-slate-200 whitespace-pre-wrap">{output}</pre>
            ) : (
              <div
                className="p-3 bg-white text-slate-900 rounded-lg shadow-inner font-sans text-sm"
                dangerouslySetInnerHTML={{ __html: output }}
              />
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
