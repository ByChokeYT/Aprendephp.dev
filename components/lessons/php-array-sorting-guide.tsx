"use client";

import { useState } from "react";
import { ArrowUpDown, Sparkles } from "lucide-react";

type SortMode = "original" | "sort" | "rsort" | "asort" | "ksort";

const BASE = [
  { key: "carlos", value: 40 },
  { key: "ana", value: 95 },
  { key: "luis", value: 72 },
];

const SORT_INFO: Record<SortMode, { label: string; preservesKeys: boolean; note: string }> = {
  original: {
    label: "Original",
    preservesKeys: true,
    note: "Orden inicial tal como fue insertado en la tabla hash.",
  },
  sort: {
    label: "sort($notas)",
    preservesKeys: false,
    note: "Ordena por valor ascendente, pero DESCARTA las claves de texto y reindexa a 0, 1, 2.",
  },
  rsort: {
    label: "rsort($notas)",
    preservesKeys: false,
    note: "Ordena por valor descendente y reindexa a 0, 1, 2.",
  },
  asort: {
    label: "asort($notas)",
    preservesKeys: true,
    note: "Ordena por valor ascendente CONSERVANDO cada clave asociada.",
  },
  ksort: {
    label: "ksort($notas)",
    preservesKeys: true,
    note: "Ordena alfabéticamente por CLAVE conservando los valores de cada persona.",
  },
};

export function PhpArraySortingGuide() {
  const [mode, setMode] = useState<SortMode>("original");
  const [imgError, setImgError] = useState(false);

  let rows = [...BASE];
  if (mode === "sort") {
    rows = [...BASE].sort((a, b) => a.value - b.value).map((r, idx) => ({ key: String(idx), value: r.value }));
  } else if (mode === "rsort") {
    rows = [...BASE].sort((a, b) => b.value - a.value).map((r, idx) => ({ key: String(idx), value: r.value }));
  } else if (mode === "asort") {
    rows = [...BASE].sort((a, b) => a.value - b.value);
  } else if (mode === "ksort") {
    rows = [...BASE].sort((a, b) => a.key.localeCompare(b.key, "es"));
  }

  const info = SORT_INFO[mode];

  return (
    <div className="space-y-10 my-6">
      <section id="ordenamiento-php" className="space-y-5">
        <div className="space-y-2">
          <div className="flex items-center gap-2 text-xs font-medium text-[#A5B4FC]">
            <ArrowUpDown className="w-3.5 h-3.5" />
            <span>Ordenación in-place y preservación de claves</span>
          </div>
          <h2 className="text-2xl sm:text-3xl font-black text-white tracking-tight leading-tight text-balance">
            La regla de oro para ordenar arrays sin perder tus claves
          </h2>
          <p className="text-sm sm:text-base text-slate-300 leading-relaxed max-w-3xl">
            Todas las funciones clásicas de ordenación en PHP (<code className="font-mono text-slate-200">sort</code>, <code className="font-mono text-slate-200">asort</code>, <code className="font-mono text-slate-200">ksort</code>) modifican el array <strong className="text-white">en el sitio (por referencia)</strong> y devuelven <code className="font-mono text-emerald-300">true</code>, no un nuevo array. La letra inicial indica su comportamiento: <strong className="text-sky-300">a</strong> conserva asociaciones, <strong className="text-indigo-300">k</strong> ordena por clave y <strong className="text-amber-300">r</strong> invierte el sentido.
          </p>
        </div>

        <div className="rounded-2xl overflow-hidden border border-slate-800 bg-[#0b0f19]">
          {imgError ? (
            <div className="aspect-video flex flex-col items-center justify-center gap-2 bg-gradient-to-br from-slate-900 via-indigo-950/35 to-slate-950 text-slate-300 p-6 text-center">
              <ArrowUpDown className="w-10 h-10 text-[#A5B4FC]" />
              <span className="text-sm font-semibold">Barras ordenadas en tiempo real: sort vs asort vs ksort</span>
            </div>
          ) : (
            <img
              src="/images/php-array-sorting.jpg"
              alt="Barras isométricas de alturas crecientes iluminadas con degradado de azul índigo a verde esmeralda sobre cuadrícula oscura"
              referrerPolicy="no-referrer"
              onError={() => setImgError(true)}
              className="w-full h-auto aspect-video object-cover"
            />
          )}
        </div>
      </section>

      <section id="simulador-ordenar" className="space-y-4">
        <div className="space-y-1">
          <h3 className="text-xl sm:text-2xl font-black text-white tracking-tight">
            Observa qué pasa con las claves al ordenar
          </h3>
          <p className="text-xs sm:text-sm text-slate-400">
            Prueba cada función sobre <code className="font-mono text-slate-200">[&quot;carlos&quot; =&gt; 40, &quot;ana&quot; =&gt; 95, &quot;luis&quot; =&gt; 72]</code>.
          </p>
        </div>

        <div className="rounded-2xl border border-slate-800 bg-slate-950/90 p-5 sm:p-6 space-y-5">
          <div className="flex flex-wrap gap-2">
            {(Object.keys(SORT_INFO) as SortMode[]).map((m) => (
              <button
                key={m}
                type="button"
                onClick={() => setMode(m)}
                className={`px-3 py-2 rounded-lg text-xs font-semibold transition-colors whitespace-nowrap font-mono ${
                  mode === m
                    ? SORT_INFO[m].preservesKeys
                      ? "bg-[#4F5D95] text-white"
                      : "bg-amber-600 text-white"
                    : "bg-slate-900 text-slate-300 border border-slate-800 hover:bg-slate-800"
                }`}
              >
                {SORT_INFO[m].label}
              </button>
            ))}
          </div>

          <div className="space-y-3">
            {rows.map((row) => {
              const pct = Math.max(15, Math.round((row.value / 100) * 100));
              return (
                <div key={`${mode}-${row.key}`} className="space-y-1">
                  <div className="flex items-center justify-between text-xs font-mono">
                    <span className={info.preservesKeys ? "text-[#A5B4FC] font-bold" : "text-amber-300 font-bold"}>
                      [{info.preservesKeys ? `"${row.key}"` : row.key}]
                    </span>
                    <span className="text-emerald-300 font-bold">{row.value}</span>
                  </div>
                  <div className="h-3 w-full rounded-full bg-slate-900 border border-slate-800 overflow-hidden">
                    <div
                      className={`h-full rounded-full transition-all duration-300 ${
                        info.preservesKeys
                          ? "bg-gradient-to-r from-[#4F5D95] to-emerald-400"
                          : "bg-gradient-to-r from-amber-500 to-rose-400"
                      }`}
                      style={{ width: `${pct}%` }}
                    />
                  </div>
                </div>
              );
            })}
          </div>

          <div className="pt-3 border-t border-slate-800/70 flex items-start gap-2.5 text-xs text-slate-300 leading-relaxed">
            <Sparkles className="w-4 h-4 text-[#A5B4FC] shrink-0 mt-0.5" />
            <span>{info.note}</span>
          </div>
        </div>
      </section>
    </div>
  );
}
