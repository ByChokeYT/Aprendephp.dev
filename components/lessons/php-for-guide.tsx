"use client";

import { useState } from "react";
import { SlidersHorizontal, Sparkles } from "lucide-react";

export function PhpForGuide() {
  const [inicio, setInicio] = useState(1);
  const [fin, setFin] = useState(5);
  const [paso, setPaso] = useState(1);
  const [imgError, setImgError] = useState(false);

  const secuencia: number[] = [];
  for (let i = inicio; i <= fin && secuencia.length < 20; i += paso) {
    secuencia.push(i);
  }

  return (
    <div className="space-y-10 my-6">
      <section id="anatomia-for" className="space-y-5">
        <div className="space-y-2">
          <div className="flex items-center gap-2 text-xs font-medium text-[#A5B4FC]">
            <SlidersHorizontal className="w-3.5 h-3.5" />
            <span>Repetición con ritmo conocido</span>
          </div>
          <h2 className="text-2xl sm:text-3xl font-black text-white tracking-tight leading-tight text-balance">
            Las tres coordenadas del bucle for en una sola línea
          </h2>
          <p className="text-sm sm:text-base text-slate-300 leading-relaxed max-w-3xl">
            Cuando ya sabes dónde empiezas, cuándo te detienes y de cuánto en cuánto avanzas, <code className="text-emerald-300 font-mono">for</code> reúne esas tres piezas en un único encabezado compacto y fácil de auditar de un vistazo.
          </p>
        </div>

        <div className="rounded-2xl overflow-hidden border border-slate-800 bg-[#0b0f19]">
          {imgError ? (
            <div className="aspect-video flex flex-col items-center justify-center gap-2 bg-gradient-to-br from-slate-900 via-indigo-950/40 to-slate-950 text-slate-300 p-6 text-center">
              <SlidersHorizontal className="w-10 h-10 text-[#A5B4FC]" />
              <span className="text-sm font-semibold">Pista calibrada del bucle for</span>
            </div>
          ) : (
            <img
              src="/images/php-for-counter.jpg"
              alt="Riel mecánico lineal con cinco pilares luminosos espaciados con precisión entre un portal de inicio y una baliza final"
              referrerPolicy="no-referrer"
              onError={() => setImgError(true)}
              className="w-full h-auto aspect-video object-cover"
            />
          )}
        </div>
      </section>

      <section id="constructor-for" className="space-y-4">
        <div className="space-y-1">
          <h3 className="text-xl sm:text-2xl font-black text-white tracking-tight">
            Ajusta inicio, límite y salto en vivo
          </h3>
          <p className="text-xs sm:text-sm text-slate-400">
            Observa cómo cambia la línea de código y la secuencia exacta de iteraciones.
          </p>
        </div>

        <div className="rounded-2xl border border-slate-800 bg-slate-950/90 p-5 sm:p-6 space-y-5">
          <div className="font-mono text-xs sm:text-sm bg-[#080d1a] border border-slate-800 rounded-xl px-4 py-3.5 overflow-x-auto whitespace-nowrap">
            <span className="text-pink-400 font-bold">for</span>
            <span className="text-slate-300"> (</span>
            <span className="text-sky-300">$i = {inicio}</span>
            <span className="text-slate-400">; </span>
            <span className="text-amber-300">$i &lt;= {fin}</span>
            <span className="text-slate-400">; </span>
            <span className="text-emerald-300">$i += {paso}</span>
            <span className="text-slate-300">) &#123; echo $i; &#125;</span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-5">
            <div className="space-y-1.5">
              <div className="flex justify-between text-xs">
                <label htmlFor="for-start" className="text-sky-300 font-medium">1. Inicio</label>
                <span className="font-mono tabular-nums text-white">{inicio}</span>
              </div>
              <input
                id="for-start"
                type="range"
                min={0}
                max={6}
                value={inicio}
                onChange={(e) => setInicio(Number(e.target.value))}
                className="w-full accent-sky-400 cursor-pointer"
              />
            </div>

            <div className="space-y-1.5">
              <div className="flex justify-between text-xs">
                <label htmlFor="for-end" className="text-amber-300 font-medium">2. Condición</label>
                <span className="font-mono tabular-nums text-white">&lt;= {fin}</span>
              </div>
              <input
                id="for-end"
                type="range"
                min={1}
                max={12}
                value={fin}
                onChange={(e) => setFin(Number(e.target.value))}
                className="w-full accent-amber-400 cursor-pointer"
              />
            </div>

            <div className="space-y-1.5">
              <div className="flex justify-between text-xs">
                <label htmlFor="for-step" className="text-emerald-300 font-medium">3. Incremento</label>
                <span className="font-mono tabular-nums text-white">+{paso}</span>
              </div>
              <input
                id="for-step"
                type="range"
                min={1}
                max={4}
                value={paso}
                onChange={(e) => setPaso(Number(e.target.value))}
                className="w-full accent-emerald-400 cursor-pointer"
              />
            </div>
          </div>

          <div className="pt-4 border-t border-slate-800 space-y-2">
            <span className="text-xs text-slate-400">
              Valores generados ({secuencia.length} {secuencia.length === 1 ? "paso" : "pasos"})
            </span>
            <div className="font-mono text-sm sm:text-base text-emerald-300 tabular-nums min-h-7">
              {secuencia.length > 0 ? secuencia.join(" → ") : "— el inicio ya supera el límite (0 pasos) —"}
            </div>
          </div>

          <div className="pt-3 border-t border-slate-800/70 flex items-start gap-2.5 text-xs text-slate-300 leading-relaxed">
            <Sparkles className="w-4 h-4 text-[#A5B4FC] shrink-0 mt-0.5" />
            <span>
              <strong className="text-white">Atajos útiles dentro de un bucle:</strong> <code className="font-mono text-amber-300">continue;</code> salta a la siguiente vuelta sin terminar la actual, y <code className="font-mono text-rose-300">break;</code> detiene el bucle por completo.
            </span>
          </div>
        </div>
      </section>
    </div>
  );
}
