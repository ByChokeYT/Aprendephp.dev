"use client";

import { useState } from "react";
import { RefreshCw, CheckCircle2, XCircle, Sparkles } from "lucide-react";

export function PhpDoWhileGuide() {
  const [inicio, setInicio] = useState(10);
  const [imgError, setImgError] = useState(false);

  const limite = 5;
  const pasosWhile: number[] = [];
  for (let i = inicio; i <= limite && pasosWhile.length < 6; i++) pasosWhile.push(i);

  const pasosDoWhile: number[] = [];
  let cursor = inicio;
  do {
    pasosDoWhile.push(cursor);
    cursor++;
  } while (cursor <= limite && pasosDoWhile.length < 6);

  return (
    <div className="space-y-10 my-6">
      <section id="diferencia-do-while" className="space-y-5">
        <div className="space-y-2">
          <div className="flex items-center gap-2 text-xs font-medium text-[#A5B4FC]">
            <RefreshCw className="w-3.5 h-3.5" />
            <span>Primero actúas, luego compruebas</span>
          </div>
          <h2 className="text-2xl sm:text-3xl font-black text-white tracking-tight leading-tight text-balance">
            La garantía de ejecutarse al menos una vez
          </h2>
          <p className="text-sm sm:text-base text-slate-300 leading-relaxed max-w-3xl">
            En un <code className="text-amber-300 font-mono">do ... while</code> el orden se invierte: el código atraviesa el bloque <strong className="text-white">sin pedir permiso la primera vez</strong>, y solo al llegar a la salida encuentra la compuerta que decide si repite o termina. Es ideal para mostrar un menú o pedir una contraseña al menos una vez.
          </p>
        </div>

        <div className="rounded-2xl overflow-hidden border border-slate-800 bg-[#0b0f19]">
          {imgError ? (
            <div className="aspect-video flex flex-col items-center justify-center gap-2 bg-gradient-to-br from-slate-900 via-indigo-950/40 to-slate-950 text-slate-300 p-6 text-center">
              <RefreshCw className="w-10 h-10 text-[#A5B4FC]" />
              <span className="text-sm font-semibold">Primera pasada garantizada en do...while</span>
            </div>
          ) : (
            <img
              src="/images/php-do-while-gate.jpg"
              alt="Circuito arquitectónico de vidrio donde una partícula recorre la primera cámara antes de llegar a la compuerta hexagonal de control"
              referrerPolicy="no-referrer"
              onError={() => setImgError(true)}
              className="w-full h-auto aspect-video object-cover"
            />
          )}
        </div>
      </section>

      <section id="duelo-while-dowhile" className="space-y-4">
        <div className="space-y-1">
          <h3 className="text-xl sm:text-2xl font-black text-white tracking-tight">
            Compara while frente a do...while con el mismo dato inicial
          </h3>
          <p className="text-xs sm:text-sm text-slate-400">
            Condición en ambos casos: <code className="font-mono text-slate-200">$n &lt;= 5</code>. Prueba empezar en <strong className="text-white">10</strong>.
          </p>
        </div>

        <div className="rounded-2xl border border-slate-800 bg-slate-950/90 p-5 sm:p-6 space-y-5">
          <div className="flex flex-wrap items-center gap-2">
            <span className="text-xs text-slate-400 mr-2">Valor inicial de $n</span>
            {[3, 5, 10].map((val) => (
              <button
                key={val}
                type="button"
                onClick={() => setInicio(val)}
                className={`px-3.5 py-1.5 rounded-lg text-xs font-mono font-semibold transition-colors whitespace-nowrap ${
                  inicio === val
                    ? "bg-[#4F5D95] text-white"
                    : "bg-slate-900 text-slate-300 border border-slate-800 hover:bg-slate-800"
                }`}
              >
                $n = {val}
              </button>
            ))}
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="py-4 px-4 rounded-xl bg-slate-900/70 border border-slate-800 space-y-2.5">
              <div className="flex items-center justify-between gap-2 text-xs">
                <span className="font-mono font-bold text-sky-300">while ($n &lt;= 5)</span>
                {pasosWhile.length > 0 ? (
                  <span className="inline-flex items-center gap-1 text-emerald-300 font-semibold">
                    <CheckCircle2 className="w-3.5 h-3.5" />
                    {pasosWhile.length} {pasosWhile.length === 1 ? "vez" : "veces"}
                  </span>
                ) : (
                  <span className="inline-flex items-center gap-1 text-rose-300 font-semibold">
                    <XCircle className="w-3.5 h-3.5" />
                    0 veces
                  </span>
                )}
              </div>
              <div className="font-mono text-sm text-slate-200 tabular-nums min-h-7">
                {pasosWhile.length > 0 ? pasosWhile.join(", ") : "— no entró al bloque —"}
              </div>
              <p className="text-[11px] text-slate-400">
                Pregunta primero si {inicio} &lt;= 5 antes de ejecutar.
              </p>
            </div>

            <div className="py-4 px-4 rounded-xl bg-slate-900/70 border border-indigo-500/35 space-y-2.5">
              <div className="flex items-center justify-between gap-2 text-xs">
                <span className="font-mono font-bold text-[#A5B4FC]">do &#123; ... &#125; while ($n &lt;= 5);</span>
                <span className="inline-flex items-center gap-1 text-emerald-300 font-semibold">
                  <CheckCircle2 className="w-3.5 h-3.5" />
                  {pasosDoWhile.length} {pasosDoWhile.length === 1 ? "vez" : "veces"}
                </span>
              </div>
              <div className="font-mono text-sm text-emerald-300 tabular-nums min-h-7">
                {pasosDoWhile.join(", ")}
              </div>
              <p className="text-[11px] text-slate-400">
                Ejecuta {inicio} primero y después evalúa {inicio + 1} &lt;= 5.
              </p>
            </div>
          </div>

          <div className="pt-3 border-t border-slate-800/70 flex items-start gap-2.5 text-xs text-slate-300 leading-relaxed">
            <Sparkles className="w-4 h-4 text-[#A5B4FC] shrink-0 mt-0.5" />
            <span>
              <strong className="text-white">No olvides el punto y coma final:</strong> a diferencia del <code className="font-mono text-[#A5B4FC]">while</code> normal, <code className="font-mono text-[#A5B4FC]">do &#123; ... &#125; while ($cond);</code> termina obligatoriamente con <code className="font-mono text-white">;</code>.
            </span>
          </div>
        </div>
      </section>
    </div>
  );
}
