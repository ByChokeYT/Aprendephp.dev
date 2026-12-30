"use client";

import { useState } from "react";
import { GitBranch, CheckCircle2, AlertTriangle, Sparkles } from "lucide-react";

export function PhpIfElseGuide() {
  const [temperatura, setTemperatura] = useState(24);
  const [imgError, setImgError] = useState(false);

  const ramaActiva: "frio" | "ideal" | "calor" =
    temperatura < 15 ? "frio" : temperatura <= 27 ? "ideal" : "calor";

  const salida =
    ramaActiva === "frio"
      ? "Lleva abrigo"
      : ramaActiva === "ideal"
      ? "Clima perfecto"
      : "Toma agua fresca";

  return (
    <div className="space-y-10 my-6">
      <section id="bifurcacion-if" className="space-y-5">
        <div className="space-y-2">
          <div className="flex items-center gap-2 text-xs font-medium text-[#A5B4FC]">
            <GitBranch className="w-3.5 h-3.5" />
            <span>Bifurcación en el camino</span>
          </div>
          <h2 className="text-2xl sm:text-3xl font-black text-white tracking-tight leading-tight text-balance">
            Decidir qué camino tomar según los datos reales
          </h2>
          <p className="text-sm sm:text-base text-slate-300 leading-relaxed max-w-3xl">
            Sin condicionales, un programa sería como un tren en una sola vía: siempre haría exactamente lo mismo. Con <code className="text-emerald-300 font-mono">if</code>, <code className="text-sky-300 font-mono">elseif</code> y <code className="text-amber-300 font-mono">else</code> construyes agujas ferroviarias que dirigen la ejecución por un único carril según el estado real del usuario o del sistema.
          </p>
        </div>

        <div className="rounded-2xl overflow-hidden border border-slate-800 bg-[#0b0f19]">
          {imgError ? (
            <div className="aspect-video flex flex-col items-center justify-center gap-2 bg-gradient-to-br from-slate-900 via-indigo-950/40 to-slate-950 text-slate-300 p-6 text-center">
              <GitBranch className="w-10 h-10 text-[#A5B4FC]" />
              <span className="text-sm font-semibold">Bifurcación condicional if / elseif / else</span>
            </div>
          ) : (
            <img
              src="/images/php-if-else-fork.jpg"
              alt="Un haz de luz índigo entra en una compuerta metálica de decisión y se divide en dos puentes iluminados en verde esmeralda y ámbar"
              referrerPolicy="no-referrer"
              onError={() => setImgError(true)}
              className="w-full h-auto aspect-video object-cover"
            />
          )}
        </div>
      </section>

      <section id="simulador-if" className="space-y-4">
        <div className="space-y-1">
          <h3 className="text-xl sm:text-2xl font-black text-white tracking-tight">
            Mueve la temperatura y observa qué rama se ilumina
          </h3>
          <p className="text-xs sm:text-sm text-slate-400">
            PHP evalúa de arriba hacia abajo y ejecuta únicamente la primera condición verdadera.
          </p>
        </div>

        <div className="rounded-2xl border border-slate-800 bg-slate-950/90 p-5 sm:p-6 space-y-5">
          <div className="space-y-2.5">
            <div className="flex items-center justify-between text-xs sm:text-sm">
              <label htmlFor="temp-slider" className="font-mono font-semibold text-slate-200">
                $temperatura
              </label>
              <span className="font-mono tabular-nums font-bold text-white">
                {temperatura} °C
              </span>
            </div>
            <input
              id="temp-slider"
              type="range"
              min={0}
              max={40}
              value={temperatura}
              onChange={(e) => setTemperatura(Number(e.target.value))}
              className="w-full accent-[#777BB4] cursor-pointer"
            />
            <div className="flex justify-between text-[11px] font-mono text-slate-500 tabular-nums">
              <span>0 °C</span>
              <span>15 °C</span>
              <span>27 °C</span>
              <span>40 °C</span>
            </div>
          </div>

          <div className="space-y-2 font-mono text-xs sm:text-sm">
            <div
              className={`flex items-center justify-between gap-3 px-4 py-3 rounded-xl border transition-colors ${
                ramaActiva === "frio"
                  ? "bg-sky-950/40 border-sky-500/50 text-sky-100"
                  : "bg-slate-900/50 border-slate-800/80 text-slate-500"
              }`}
            >
              <span>if ($temperatura &lt; 15) &#123; echo &quot;Lleva abrigo&quot;; &#125;</span>
              <span className="shrink-0 text-[11px] font-sans font-semibold flex items-center gap-1">
                {ramaActiva === "frio" ? (
                  <>
                    <CheckCircle2 className="w-3.5 h-3.5 text-sky-400" />
                    <span className="text-sky-300">Activa</span>
                  </>
                ) : (
                  <span>Omitida</span>
                )}
              </span>
            </div>

            <div
              className={`flex items-center justify-between gap-3 px-4 py-3 rounded-xl border transition-colors ${
                ramaActiva === "ideal"
                  ? "bg-emerald-950/40 border-emerald-500/50 text-emerald-100"
                  : "bg-slate-900/50 border-slate-800/80 text-slate-500"
              }`}
            >
              <span>elseif ($temperatura &lt;= 27) &#123; echo &quot;Clima perfecto&quot;; &#125;</span>
              <span className="shrink-0 text-[11px] font-sans font-semibold flex items-center gap-1">
                {ramaActiva === "ideal" ? (
                  <>
                    <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400" />
                    <span className="text-emerald-300">Activa</span>
                  </>
                ) : (
                  <span>Omitida</span>
                )}
              </span>
            </div>

            <div
              className={`flex items-center justify-between gap-3 px-4 py-3 rounded-xl border transition-colors ${
                ramaActiva === "calor"
                  ? "bg-amber-950/40 border-amber-500/50 text-amber-100"
                  : "bg-slate-900/50 border-slate-800/80 text-slate-500"
              }`}
            >
              <span>else &#123; echo &quot;Toma agua fresca&quot;; &#125;</span>
              <span className="shrink-0 text-[11px] font-sans font-semibold flex items-center gap-1">
                {ramaActiva === "calor" ? (
                  <>
                    <AlertTriangle className="w-3.5 h-3.5 text-amber-400" />
                    <span className="text-amber-300">Activa</span>
                  </>
                ) : (
                  <span>Omitida</span>
                )}
              </span>
            </div>
          </div>

          <div className="pt-3 border-t border-slate-800 flex flex-col sm:flex-row sm:items-center justify-between gap-2 text-xs sm:text-sm">
            <span className="text-slate-400">Salida en pantalla</span>
            <span className="font-mono font-bold text-emerald-300">{salida}</span>
          </div>

          <div className="pt-3 border-t border-slate-800/70 flex items-start gap-2.5 text-xs text-slate-300 leading-relaxed">
            <Sparkles className="w-4 h-4 text-[#A5B4FC] shrink-0 mt-0.5" />
            <span>
              <strong className="text-white">El orden importa:</strong> si pusieras <code className="font-mono text-[#A5B4FC]">$temperatura &lt;= 27</code> antes que <code className="font-mono text-[#A5B4FC]">$temperatura &lt; 15</code>, el valor 10 cumpliría la primera condición y la segunda rama nunca se ejecutaría.
            </span>
          </div>
        </div>
      </section>
    </div>
  );
}
