"use client";

import { useState } from "react";
import { Layers, KeyRound, Hash, Sparkles } from "lucide-react";

type ArrayMode = "indexado" | "asociativo";

const DATA: Record<
  ArrayMode,
  {
    label: string;
    code: string;
    entries: Array<{ key: string; value: string; type: string; slotNote: string }>;
    lookupExpr: string;
    lookupResult: string;
    insight: string;
  }
> = {
  indexado: {
    label: "Array indexado",
    code: `$lenguajes = ["PHP", "SQL", "HTML"];`,
    entries: [
      { key: "0", value: '"PHP"', type: "string", slotNote: "Base + 0" },
      { key: "1", value: '"SQL"', type: "string", slotNote: "Base + 1" },
      { key: "2", value: '"HTML"', type: "string", slotNote: "Base + 2" },
    ],
    lookupExpr: `$lenguajes[1]`,
    lookupResult: '"SQL"',
    insight:
      "Si no defines claves, PHP asigna enteros automáticos empezando en 0. Internamente sigue siendo un mapa ordenado (HashTable).",
  },
  asociativo: {
    label: "Array asociativo",
    code: `$usuario = [\n    "nombre" => "Ana",\n    "rol" => "Backend",\n    "nivel" => 3,\n];`,
    entries: [
      { key: '"nombre"', value: '"Ana"', type: "string", slotNote: "hash('nombre')" },
      { key: '"rol"', value: '"Backend"', type: "string", slotNote: "hash('rol')" },
      { key: '"nivel"', value: "3", type: "int", slotNote: "hash('nivel')" },
    ],
    lookupExpr: `$usuario["rol"]`,
    lookupResult: '"Backend"',
    insight:
      "Con claves de texto expresas significado real. El motor PHP aplica una función hash para saltar directo al bucket en tiempo constante O(1).",
  },
};

export function PhpArraysGuide() {
  const [mode, setMode] = useState<ArrayMode>("indexado");
  const [selectedIdx, setSelectedIdx] = useState(1);
  const [imgError, setImgError] = useState(false);

  const current = DATA[mode];
  const activeEntry = current.entries[selectedIdx] ?? current.entries[0];

  const handleMode = (next: ArrayMode) => {
    setMode(next);
    setSelectedIdx(0);
  };

  return (
    <div className="space-y-10 my-6">
      <section id="anatomia-array" className="space-y-5">
        <div className="space-y-2">
          <div className="flex items-center gap-2 text-xs font-medium text-[#A5B4FC]">
            <Layers className="w-3.5 h-3.5" />
            <span>Estructura interna en Zend Engine</span>
          </div>
          <h2 className="text-2xl sm:text-3xl font-black text-white tracking-tight leading-tight text-balance">
            En PHP, todo array es en realidad un mapa ordenado (HashTable)
          </h2>
          <p className="text-sm sm:text-base text-slate-300 leading-relaxed max-w-3xl">
            En muchos lenguajes debes elegir entre lista, diccionario y cola. En PHP, una sola estructura unificada combina los dos mundos: <strong className="text-white">claves enteras</strong> para listas secuenciales y <strong className="text-indigo-300">claves de texto</strong> para diccionarios, manteniendo siempre el <strong className="text-emerald-300">orden exacto de inserción</strong>.
          </p>
        </div>

        <div className="rounded-2xl overflow-hidden border border-slate-800 bg-[#0b0f19]">
          {imgError ? (
            <div className="aspect-video flex flex-col items-center justify-center gap-2 bg-gradient-to-br from-slate-900 via-indigo-950/40 to-slate-950 text-slate-300 p-6 text-center">
              <Layers className="w-10 h-10 text-[#A5B4FC]" />
              <span className="text-sm font-semibold">Arquitectura de tabla hash ordenada en PHP</span>
            </div>
          ) : (
            <img
              src="/images/php-arrays-hash-table.jpg"
              alt="Ilustración isométrica técnica de compartimentos iluminados unidos por canales de datos que representan una tabla hash ordenada"
              referrerPolicy="no-referrer"
              onError={() => setImgError(true)}
              className="w-full h-auto aspect-video object-cover"
            />
          )}
        </div>
      </section>

      <section id="inspector-hash" className="space-y-4">
        <div className="space-y-1">
          <h3 className="text-xl sm:text-2xl font-black text-white tracking-tight">
            Inspector de ranuras: indexado vs asociativo
          </h3>
          <p className="text-xs sm:text-sm text-slate-400">
            Cambia de estructura y pulsa una clave para consultar su valor al instante.
          </p>
        </div>

        <div className="rounded-2xl border border-slate-800 bg-slate-950/90 p-5 sm:p-6 space-y-5">
          <div className="flex flex-wrap gap-2">
            {(["indexado", "asociativo"] as ArrayMode[]).map((m) => (
              <button
                key={m}
                type="button"
                onClick={() => handleMode(m)}
                className={`px-3.5 py-2 rounded-lg text-xs font-semibold transition-colors whitespace-nowrap flex items-center gap-1.5 ${
                  mode === m
                    ? "bg-[#4F5D95] text-white"
                    : "bg-slate-900 text-slate-300 border border-slate-800 hover:bg-slate-800"
                }`}
              >
                {m === "indexado" ? <Hash className="w-3.5 h-3.5" /> : <KeyRound className="w-3.5 h-3.5" />}
                <span>{DATA[m].label}</span>
              </button>
            ))}
          </div>

          <pre className="p-4 rounded-xl bg-[#080d1a] border border-slate-800 font-mono text-xs sm:text-sm text-slate-200 overflow-x-auto leading-relaxed">
            <code>{current.code}</code>
          </pre>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
            {current.entries.map((entry, idx) => {
              const active = idx === selectedIdx;
              return (
                <button
                  key={entry.key}
                  type="button"
                  onClick={() => setSelectedIdx(idx)}
                  className={`text-left p-4 rounded-xl border transition-all space-y-2 ${
                    active
                      ? "bg-indigo-950/40 border-[#777BB4] shadow-[0_0_20px_rgba(119,123,180,0.16)]"
                      : "bg-[#0b0f19] border-slate-800 hover:border-slate-700"
                  }`}
                >
                  <div className="flex items-center justify-between text-[11px] font-mono">
                    <span className="text-[#A5B4FC] font-bold">clave: {entry.key}</span>
                    <span className="text-slate-500">{entry.type}</span>
                  </div>
                  <div className="font-mono text-base font-black text-emerald-300">
                    {entry.value}
                  </div>
                  <div className="text-[11px] font-mono text-slate-400">
                    {entry.slotNote}
                  </div>
                </button>
              );
            })}
          </div>

          <div className="p-4 rounded-xl border border-emerald-500/35 bg-emerald-950/20 flex flex-col sm:flex-row sm:items-center justify-between gap-2 font-mono text-xs sm:text-sm">
            <span className="text-slate-300">
              Acceso directo:{" "}
              <strong className="text-sky-300">
                {mode === "indexado" ? `$lenguajes[${activeEntry.key}]` : `$usuario[${activeEntry.key}]`}
              </strong>
            </span>
            <span className="text-emerald-300 font-bold">→ {activeEntry.value}</span>
          </div>

          <div className="pt-3 border-t border-slate-800/70 flex items-start gap-2.5 text-xs text-slate-300 leading-relaxed">
            <Sparkles className="w-4 h-4 text-[#A5B4FC] shrink-0 mt-0.5" />
            <span>{current.insight}</span>
          </div>
        </div>
      </section>
    </div>
  );
}
