"use client";

import { useState } from "react";
import confetti from "canvas-confetti";
import {
  HelpCircle,
  CheckCircle2,
  XCircle,
  Sparkles,
  Trophy,
  RotateCcw,
  ArrowRight,
  ShieldCheck,
  Award,
} from "lucide-react";
import { useGameStore } from "@/lib/store/use-game-store";

export interface Question {
  id: number;
  question: string;
  options: string[];
  correctIndex: number;
  explanation: string;
}

interface InteractiveQuizProps {
  questions?: Question[];
  xpReward?: number;
  lessonSlug?: string;
}

const DEFAULT_QUESTIONS: Question[] = [
  {
    id: 1,
    question: "¿PHP sólo se puede usar para crear páginas web?",
    options: ["Verdadero", "Falso"],
    correctIndex: 1, // Falso
    explanation:
      "¡Efectivamente! Aunque PHP nació para la web y alimenta el 78% de internet, hoy en día también se utiliza para scripts de línea de comandos (CLI), procesamiento de tareas en segundo plano, bots, servicios REST APIs y microservicios.",
  },
  {
    id: 2,
    question: "¿Qué es programar en el mundo del software?",
    options: [
      "Crear páginas web y que un usuario pueda usarlas",
      "Es el acto de construir un programa o conjunto de instrucciones para decirle a una computadora qué y cómo queremos que haga algo",
      "Cualquier cosa que hagamos en un ordenador",
    ],
    correctIndex: 1,
    explanation:
      "¡Excelente respuesta! Programar es escribir instrucciones precisas mediante un lenguaje de programación (como PHP) para indicarle al ordenador qué lógica ejecutar y cómo resolver un problema.",
  },
  {
    id: 3,
    question: "¿Por qué el código fuente PHP nunca se filtra al navegador del usuario final?",
    options: [
      "Porque el navegador oculta el código automáticamente",
      "Porque PHP corre 100% en el servidor y solo entrega el resultado formateado en HTML",
      "Porque se encripta con una contraseña en el cliente",
    ],
    correctIndex: 1,
    explanation:
      "¡Correcto! El servidor web intercepta la petición, delega la ejecución al motor PHP (Zend Engine) y este produce HTML limpio antes de enviarlo por internet.",
  },
];

export function InteractiveQuiz({
  questions = DEFAULT_QUESTIONS,
  xpReward = 25,
  lessonSlug = "hola-mundo",
}: InteractiveQuizProps) {
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [selectedOption, setSelectedOption] = useState<number | null>(null);
  const [isAnswered, setIsAnswered] = useState(false);
  const [score, setScore] = useState(0);
  const [isCompleted, setIsCompleted] = useState(false);
  const [earnedXp, setEarnedXp] = useState(false);
  const { completeQuiz } = useGameStore();

  const currentQ = questions[currentQuestionIndex];

  const handleSelectOption = (index: number) => {
    if (isAnswered) return;
    setSelectedOption(index);
  };

  const handleCheckAnswer = () => {
    if (selectedOption === null) return;
    setIsAnswered(true);

    const isCorrect = selectedOption === currentQ.correctIndex;
    if (isCorrect) {
      setScore((prev) => prev + 1);
    }
  };

  const handleNextQuestion = () => {
    if (currentQuestionIndex < questions.length - 1) {
      setCurrentQuestionIndex((prev) => prev + 1);
      setSelectedOption(null);
      setIsAnswered(false);
    } else {
      setIsCompleted(true);
      const awarded = completeQuiz(lessonSlug, xpReward);
      setEarnedXp(awarded);
      confetti({
        particleCount: 100,
        spread: 70,
        origin: { y: 0.6 },
      });
    }
  };

  const handleReset = () => {
    setCurrentQuestionIndex(0);
    setSelectedOption(null);
    setIsAnswered(false);
    setScore(0);
    setIsCompleted(false);
    setEarnedXp(false);
  };

  return (
    <div className="w-full my-6 sm:my-8 p-4 sm:p-6 rounded-2xl bg-gradient-to-b from-slate-900/90 via-slate-950 to-slate-950 border border-[#777BB4]/40 shadow-2xl space-y-5 sm:space-y-6">
      {/* HEADER */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-slate-800/80 pb-4">
        <div className="flex items-center gap-2.5">
          <div className="p-2 rounded-xl bg-[#4F5D95]/30 text-[#A5B4FC] border border-[#777BB4]/40 shrink-0">
            <HelpCircle className="w-5 h-5" />
          </div>
          <div>
            <span className="px-2.5 py-0.5 rounded-full bg-purple-500/20 text-purple-300 text-[10px] font-mono font-bold uppercase tracking-wider border border-purple-500/30">
              Evaluación Práctica
            </span>
            <h3 className="text-base sm:text-lg font-black text-white tracking-tight mt-0.5">
              Examen interactivo
            </h3>
          </div>
        </div>

        {!isCompleted && (
          <div className="flex items-center justify-between sm:justify-end gap-2 flex-wrap">
            <span className="text-xs font-mono text-slate-400 font-medium">
              Pregunta <strong className="text-white">{currentQuestionIndex + 1}</strong> de {questions.length}
            </span>
            <div className="px-2.5 py-1 rounded-full bg-emerald-500/20 border border-emerald-500/30 text-emerald-300 text-xs font-mono font-bold flex items-center gap-1">
              <Trophy className="w-3.5 h-3.5 text-amber-400" />
              <span>+{xpReward} XP</span>
            </div>
          </div>
        )}
      </div>

      {/* QUIZ CONTENT */}
      {!isCompleted ? (
        <div className="space-y-6">
          {/* QUESTION CARD */}
          <div className="space-y-4">
            <h4 className="text-base sm:text-lg font-bold text-white leading-relaxed">
              {currentQ.question}
            </h4>

            {/* OPTIONS LIST */}
            <div className="space-y-2.5">
              {currentQ.options.map((option, idx) => {
                const isSelected = selectedOption === idx;
                const isCorrect = idx === currentQ.correctIndex;

                let buttonStyle = "border-slate-800 bg-slate-900/60 text-slate-200 hover:border-slate-700 hover:bg-slate-900";

                if (isAnswered) {
                  if (isCorrect) {
                    buttonStyle = "border-emerald-500/60 bg-emerald-950/40 text-emerald-200 ring-2 ring-emerald-500/30";
                  } else if (isSelected && !isCorrect) {
                    buttonStyle = "border-rose-500/60 bg-rose-950/40 text-rose-200 ring-2 ring-rose-500/30";
                  }
                } else if (isSelected) {
                  buttonStyle = "border-indigo-500 bg-indigo-950/50 text-indigo-100 ring-2 ring-indigo-500/30";
                }

                return (
                  <button
                    key={idx}
                    disabled={isAnswered}
                    onClick={() => handleSelectOption(idx)}
                    className={`w-full text-left p-4 rounded-xl border text-sm font-medium transition-all duration-200 flex items-center justify-between gap-3 ${buttonStyle}`}
                  >
                    <div className="flex items-center gap-3">
                      <span className="w-6 h-6 rounded-lg bg-slate-950/60 border border-slate-700/60 font-mono text-xs font-bold text-slate-400 flex items-center justify-center shrink-0">
                        {String.fromCharCode(65 + idx)}
                      </span>
                      <span>{option}</span>
                    </div>

                    {isAnswered && isCorrect && (
                      <CheckCircle2 className="w-5 h-5 text-emerald-400 shrink-0" />
                    )}
                    {isAnswered && isSelected && !isCorrect && (
                      <XCircle className="w-5 h-5 text-rose-400 shrink-0" />
                    )}
                  </button>
                );
              })}
            </div>
          </div>

          {/* ANSWER FEEDBACK CARD */}
          {isAnswered && (
            <div
              className={`p-4 rounded-xl border text-xs sm:text-sm space-y-2 animate-fadeIn ${
                selectedOption === currentQ.correctIndex
                  ? "bg-emerald-950/30 border-emerald-500/40 text-emerald-200"
                  : "bg-rose-950/30 border-rose-500/40 text-rose-200"
              }`}
            >
              <div className="flex items-center gap-2 font-bold text-sm">
                {selectedOption === currentQ.correctIndex ? (
                  <>
                    <Sparkles className="w-4 h-4 text-emerald-400" />
                    <span>¡Respuesta Correcta!</span>
                  </>
                ) : (
                  <>
                    <XCircle className="w-4 h-4 text-rose-400" />
                    <span>Respuesta Incorrecta</span>
                  </>
                )}
              </div>
              <p className="leading-relaxed font-normal">{currentQ.explanation}</p>
            </div>
          )}

          {/* ACTION BUTTONS */}
          <div className="flex items-center justify-end gap-3 pt-2">
            {!isAnswered ? (
              <button
                disabled={selectedOption === null}
                onClick={handleCheckAnswer}
                className="w-full sm:w-auto px-5 py-3 sm:py-2.5 rounded-xl bg-gradient-to-r from-[#4F5D95] to-indigo-600 hover:from-[#4F5D95]/90 hover:to-indigo-500 disabled:opacity-50 disabled:cursor-not-allowed text-white text-xs font-bold transition-all shadow-lg shadow-indigo-500/20"
              >
                Comprobar respuesta
              </button>
            ) : (
              <button
                onClick={handleNextQuestion}
                className="w-full sm:w-auto flex items-center justify-center gap-2 px-5 py-3 sm:py-2.5 rounded-xl bg-gradient-to-r from-emerald-500 to-teal-600 hover:from-emerald-600 hover:to-teal-700 text-white text-xs font-bold transition-all shadow-lg shadow-emerald-500/20"
              >
                <span>
                  {currentQuestionIndex < questions.length - 1
                    ? "Siguiente pregunta"
                    : "Finalizar Examen"}
                </span>
                <ArrowRight className="w-4 h-4" />
              </button>
            )}
          </div>
        </div>
      ) : (
        /* QUIZ COMPLETED SUMMARY CARD */
        <div className="text-center py-6 sm:py-8 space-y-5">
          <div className="inline-flex items-center justify-center w-20 h-20 rounded-full bg-emerald-500/20 border border-emerald-500/40 text-emerald-400 shadow-2xl">
            <Award className="w-10 h-10 animate-bounce" />
          </div>

          <div className="space-y-2">
            <h4 className="text-xl sm:text-2xl font-black text-white tracking-tight">
              ¡Examen Completado con Éxito!
            </h4>
            <p className="text-sm text-slate-300">
              Has acertado <strong className="text-emerald-400 font-bold">{score}</strong> de{" "}
              {questions.length} preguntas.{" "}
              {earnedXp ? (
                <>
                  ¡Has ganado <span className="text-amber-400 font-bold">+{xpReward} XP</span>!
                </>
              ) : (
                <span className="text-slate-400">Ya habías cobrado la recompensa de este examen.</span>
              )}
            </p>
          </div>

          <div className="pt-2 sm:pt-4 flex items-center justify-center gap-3">
            <button
              onClick={handleReset}
              className="w-full sm:w-auto flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-slate-900 hover:bg-slate-800 border border-slate-700 text-slate-300 text-xs font-bold transition-colors"
            >
              <RotateCcw className="w-4 h-4" />
              <span>Volver a intentarlo</span>
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
