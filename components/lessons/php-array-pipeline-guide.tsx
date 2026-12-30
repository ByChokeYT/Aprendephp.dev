"use client";

import { useState } from "react";
import { GitBranch, ArrowRight, Sparkles } from "lucide-react";

const INPUT_PRICES = [10, 25, 40, 8, 60];

export function PhpArrayPipelineGuide() {
  const [useMap, setUseMap] = useState(true);
  const [useFilter, setUseFilter] = useState(true);
  const [useReduce, setUseReduce] = useState(true);
  const [imgError, setImgError] = useState(false);

  const afterMap = useMap ? INPUT_PRICES.map((p) => p * 2) : INPUT_PRICES;
  const afterFilter = useFilter ? afterMap.filter((p) => p >= 50) : afterMap;
  const afterReduce = afterFilter.reduce((acc, p) => acc + p, 0);

  return (
    <div className="space-y-10 my-6">
      <section id="pipeline-funcional" className="space-y-5">
        <div className="space-y-2">
          <div className="flex items-center gap-2 text-xs font-medium text-[#A5B4FC]">
            <GitBranch className="w-3.5 h-3.5" />
            <span>Transformación declarativa de colecciones</span>
          </div>
          <h2 className="text-2xl sm:text-3xl font-black text-white tracking-tight leading-tight text-balance">
            array_map, array_filter y array_reduce: la línea de montaje de tus datos
          </h2>
          <p className="text-sm sm:text-base text-slate-300 leading-relaxed max-w-3xl">
            En lugar de escribir bucles largos con variables temporales mutables, PHP permite encadenar tres operaciones puras y muy legibles: <strong className="text-sky-300">transformar</strong> cada elemento (<code className="font-mono text-slate-200">map</code>), <strong className="text-emerald-300">seleccionar</strong> los que cumplen una regla (<code className="font-mono text-slate-200">filter</code>) y <strong className="text-amber-300">resumir</strong> todo en un único resultado (<code className="font-mono text-slate-200">reduce</code>).
          </p>
        </div>

        <div className="rounded-2xl overflow-hidden border border-slate-800 bg-[#0b0f19]">
          {imgError ? (
            <div className="aspect-video flex flex-col items-center justify-center gap-2 bg-gradient-to-br from-slate-900 via-sky-950/30 to-slate-950 text-slate-300 p-6 text-center">
              <GitBranch className="w-10 h-10 text-sky-400" />
              <span className="text-sm font-semibold">Línea de montaje: map → filter → reduce</span>
            </div>
          ) : (
            <img
              src="/images/php-array-pipeline.jpg"
              alt="Diagrama isométrico de tres estaciones de procesamiento de datos conectadas en secuencia: transformar, filtrar y combinar"
              referrerPolicy="no-referrer"
              onError={() => setImgError(true)}
              className="w-full h-auto aspect-video object-cover"
            />
          )}
        </div>
      </section>

      <section id="simulador-pipeline" className="space-y-4">
        <div className="space-y-1">
          <h3 className="text-xl sm:text-2xl font-black text-white tracking-tight">
            Enciende o apaga cada estación en vivo
          </h3>
          <p className="text-xs sm:text-sm text-slate-400">
            Entrada base: <code className="font-mono text-slate-200">[10, 25, 40, 8, 60]</code>
          </p>
        </div>

        <div className="rounded-2xl border border-slate-800 bg-slate-950/90 p-5 sm:p-6 space-y-5">
          <div className="flex flex-wrap gap-2">
            <button
              type="button"
              onClick={() => setUseMap((v) => !v)}
              className={`px-3.5 py-2 rounded-lg text-xs font-semibold transition-colors whitespace-nowrap ${
                useMap
                  ? "bg-sky-600 text-white"
                  : "bg-slate-900 text-slate-400 border border-slate-800 hover:bg-slate-800"
              }`}
            >
              1. array_map (× 2)
            </button>
            <button
              type="button"
              onClick={() => setUseFilter((v) => !v)}
              className={`px-3.5 py-2 rounded-lg text-xs font-semibold transition-colors whitespace-nowrap ${
                useFilter
                  ? "bg-emerald-600 text-white"
                  : "bg-slate-900 text-slate-400 border border-slate-800 hover:bg-slate-800"
              }`}
            >
              2. array_filter (&gt;= 50)
            </button>
            <button
              type="button"
              onClick={() => setUseReduce((v) => !v)}
              className={`px-3.5 py-2 rounded-lg text-xs font-semibold transition-colors whitespace-nowrap ${
                useReduce
                  ? "bg-amber-600 text-white"
                  : "bg-slate-900 text-slate-400 border border-slate-800 hover:bg-slate-800"
              }`}
            >
              3. array_reduce (sumar)
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-4 gap-3 items-stretch">
            <div className="p-3.5 rounded-xl bg-[#0b0f19] border border-slate-800 space-y-1.5">
              <div className="text-[11px] font-mono text-slate-400">Entrada</div>
              <div className="font-mono text-xs text-slate-200 break-words">
                [{INPUT_PRICES.join(", ")}]
              </div>
              <div className="text-[11px] text-slate-500">{INPUT_PRICES.length} elementos</div>
            </div>

            <div
              className={`p-3.5 rounded-xl border space-y-1.5 transition-opacity ${
                useMap ? "bg-sky-950/25 border-sky-500/40" : "bg-[#0b0f19] border-slate-800 opacity-50"
              }`}
            >
              <div className="text-[11px] font-mono text-sky-300 flex items-center gap-1">
                <ArrowRight className="w-3 h-3" />
                <span>array_map</span>
              </div>
              <div className="font-mono text-xs text-slate-100 break-words">
                [{afterMap.join(", ")}]
              </div>
              <div className="text-[11px] text-slate-400">
                {useMap ? "Misma longitud (× 2)" : "Omitida"}
              </div>
            </div>

            <div
              className={`p-3.5 rounded-xl border space-y-1.5 transition-opacity ${
                useFilter ? "bg-emerald-950/25 border-emerald-500/40" : "bg-[#0b0f19] border-slate-800 opacity-50"
              }`}
            >
              <div className="text-[11px] font-mono text-emerald-300 flex items-center gap-1">
                <ArrowRight className="w-3 h-3" />
                <span>array_filter</span>
              </div>
              <div className="font-mono text-xs text-slate-100 break-words">
                [{afterFilter.join(", ")}]
              </div>
              <div className="text-[11px] text-slate-400">
                {useFilter ? `${afterFilter.length} pasan el filtro` : "Omitida"}
              </div>
            </div>

            <div
              className={`p-3.5 rounded-xl border space-y-1.5 transition-opacity ${
                useReduce ? "bg-amber-950/25 border-amber-500/40" : "bg-[#0b0f19] border-slate-800 opacity-50"
              }`}
            >
              <div className="text-[11px] font-mono text-amber-300 flex items-center gap-1">
                <ArrowRight className="w-3 h-3" />
                <span>array_reduce</span>
              </div>
              <div className="font-mono text-lg font-black text-amber-300">
                {useReduce ? afterReduce : `[${afterFilter.join(", ")}]`}
              </div>
              <div className="text-[11px] text-slate-400">
                {useReduce ? "Un solo escalar final" : "Sin reducir"}
              </div>
            </div>
          </div>

          <div className="pt-3 border-t border-slate-800/70 flex items-start gap-2.5 text-xs text-slate-300 leading-relaxed">
            <Sparkles className="w-4 h-4 text-[#A5B4FC] shrink-0 mt-0.5" />
            <span>
              <strong className="text-white">Ojo al orden de argumentos en PHP:</strong>{" "}
              <code className="font-mono text-sky-300">array_map($fn, $array)</code> lleva el callback primero, pero{" "}
              <code className="font-mono text-emerald-300">array_filter($array, $fn)</code> y{" "}
              <code className="font-mono text-amber-300">array_reduce($array, $fn, $inicial)</code> llevan el array primero.
            </span>
          </div>
        </div>
      </section>
    </div>
  );
}
