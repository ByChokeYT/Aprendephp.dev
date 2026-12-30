"use client";

import { useState } from "react";
import { Layers, Sparkles } from "lucide-react";

const FRAGMENTS = [
  {
    code: "5 + 3",
    kind: "expresion" as const,
    value: "8",
    note: "Se reduce a un valor (int 8). Puedes guardarla, imprimirla o pasarla a una función.",
  },
  {
    code: '$edad >= 18',
    kind: "expresion" as const,
    value: "true / false",
    note: "Toda comparación es una expresión que produce un booleano.",
  },
  {
    code: "match ($rol) { ... }",
    kind: "expresion" as const,
    value: "un resultado",
    note: "En PHP 8, match es una expresión: devuelve un valor directamente.",
  },
  {
    code: "if ($activo) { ... }",
    kind: "declaracion" as const,
    value: "ninguno (ejecuta flujo)",
    note: "Es una declaración de control: decide qué bloque correr, no se asigna a una variable.",
  },
  {
    code: "for ($i = 0; $i < 5; $i++) { ... }",
    kind: "declaracion" as const,
    value: "ninguno (repite acciones)",
    note: "Ordena repetir instrucciones; no produce un valor por sí misma.",
  },
  {
    code: "$precio = 100;",
    kind: "declaracion" as const,
    value: "instrucción completa",
    note: "La línea terminada en punto y coma ejecuta la acción de asignar el valor 100.",
  },
];

export function PhpExpressionsGuide() {
  const [selected, setSelected] = useState(0);
  const [filter, setFilter] = useState<"todos" | "expresion" | "declaracion">("todos");
  const [imgError, setImgError] = useState(false);

  const visible = FRAGMENTS.map((item, index) => ({ ...item, index })).filter((item) =>
    filter === "todos" ? true : item.kind === filter
  );
  const current = FRAGMENTS[selected];

  return (
    <div className="space-y-10 my-6">
      <section id="expresion-vs-declaracion" className="space-y-5">
        <div className="space-y-2">
          <div className="flex items-center gap-2 text-xs font-medium text-[#A5B4FC]">
            <Layers className="w-3.5 h-3.5" />
            <span>La gramática profunda del código</span>
          </div>
          <h2 className="text-2xl sm:text-3xl font-black text-white tracking-tight leading-tight text-balance">
            Expresiones que valen algo vs declaraciones que hacen algo
          </h2>
          <p className="text-sm sm:text-base text-slate-300 leading-relaxed max-w-3xl">
            Entender esta diferencia vuelve todo tu código PHP más claro. Una <strong className="text-emerald-300">expresión</strong> es cualquier pieza que se evalúa hasta convertirse en un valor (como una frase nominal: <em>&quot;la suma de 5 y 3&quot;</em>). Una <strong className="text-sky-300">declaración</strong> es una orden completa que ejecuta una acción.
          </p>
        </div>

        <div className="rounded-2xl overflow-hidden border border-slate-800 bg-[#0b0f19]">
          {imgError ? (
            <div className="aspect-video flex flex-col items-center justify-center gap-2 bg-gradient-to-br from-slate-900 via-indigo-950/40 to-slate-950 text-slate-300 p-6 text-center">
              <Layers className="w-10 h-10 text-[#A5B4FC]" />
              <span className="text-sm font-semibold">Expresiones y declaraciones en PHP 8.3</span>
            </div>
          ) : (
            <img
              src="/images/php-expressions-statements.jpg"
              alt="Cristales luminosos representando valores evaluados fluyendo hacia estructuras metálicas de plano arquitectónico"
              referrerPolicy="no-referrer"
              onError={() => setImgError(true)}
              className="w-full h-auto aspect-video object-cover"
            />
          )}
        </div>
      </section>

      <section id="clasificador-codigo" className="space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3">
          <div className="space-y-1">
            <h3 className="text-xl sm:text-2xl font-black text-white tracking-tight">
              Inspector: ¿expresión o declaración?
            </h3>
            <p className="text-xs sm:text-sm text-slate-400">
              Filtra y selecciona un fragmento para ver si devuelve un valor o ejecuta una orden.
            </p>
          </div>

          <div className="inline-flex items-center gap-1 p-1 rounded-lg bg-slate-900 border border-slate-800 self-start">
            {(
              [
                { id: "todos", label: "Todos" },
                { id: "expresion", label: "Expresiones" },
                { id: "declaracion", label: "Declaraciones" },
              ] as const
            ).map((tab) => (
              <button
                key={tab.id}
                type="button"
                onClick={() => setFilter(tab.id)}
                className={`px-3 py-1.5 rounded-md text-xs font-medium transition-colors whitespace-nowrap ${
                  filter === tab.id
                    ? "bg-[#4F5D95] text-white"
                    : "text-slate-400 hover:text-white"
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>
        </div>

        <div className="rounded-2xl border border-slate-800 bg-slate-950/90 p-5 sm:p-6 space-y-5">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2.5">
            {visible.map((item) => (
              <button
                key={item.code}
                type="button"
                onClick={() => setSelected(item.index)}
                className={`text-left px-3.5 py-3 rounded-xl border font-mono text-xs transition-colors ${
                  selected === item.index
                    ? item.kind === "expresion"
                      ? "bg-emerald-950/35 border-emerald-500/50 text-emerald-200"
                      : "bg-sky-950/35 border-sky-500/50 text-sky-200"
                    : "bg-slate-900/60 border-slate-800 text-slate-300 hover:border-slate-700"
                }`}
              >
                {item.code}
              </button>
            ))}
          </div>

          <div className="pt-4 border-t border-slate-800 grid grid-cols-1 sm:grid-cols-3 gap-4 text-xs sm:text-sm">
            <div className="space-y-1">
              <span className="text-slate-400 text-xs block">Clasificación</span>
              <span
                className={`font-semibold ${
                  current.kind === "expresion" ? "text-emerald-300" : "text-sky-300"
                }`}
              >
                {current.kind === "expresion" ? "Expresión" : "Declaración"}
              </span>
            </div>
            <div className="space-y-1">
              <span className="text-slate-400 text-xs block">Resultado</span>
              <span className="font-mono text-white">{current.value}</span>
            </div>
            <div className="space-y-1">
              <span className="text-slate-400 text-xs block">Por qué</span>
              <span className="text-slate-300 text-xs leading-relaxed block">{current.note}</span>
            </div>
          </div>

          <div className="pt-3 border-t border-slate-800/70 flex items-start gap-2.5 text-xs text-slate-300 leading-relaxed">
            <Sparkles className="w-4 h-4 text-[#A5B4FC] shrink-0 mt-0.5" />
            <span>
              <strong className="text-white">Prueba rápida:</strong> si puedes colocarlo a la derecha de <code className="font-mono text-[#A5B4FC]">$x = ...;</code> sin error de sintaxis, es una expresión.
            </span>
          </div>
        </div>
      </section>
    </div>
  );
}
