"use client";

import { useState } from "react";
import { Repeat, ChevronRight, RotateCcw, Sparkles } from "lucide-react";

const ITEMS = [
  { key: "es", value: "Español" },
  { key: "en", value: "Inglés" },
  { key: "pt", value: "Portugués" },
  { key: "fr", value: "Francés" },
];

export function PhpForeachGuide() {
  const [step, setStep] = useState(0);
  const [showKeys, setShowKeys] = useState(true);
  const [imgError, setImgError] = useState(false);

  const current = ITEMS[step];

  return (
    <div className="space-y-10 my-6">
      <section id="cinta-foreach" className="space-y-5">
        <div className="space-y-2">
          <div className="flex items-center gap-2 text-xs font-medium text-[#A5B4FC]">
            <Repeat className="w-3.5 h-3.5" />
            <span>Recorrido seguro sin índices manuales</span>
          </div>
          <h2 className="text-2xl sm:text-3xl font-black text-white tracking-tight leading-tight text-balance">
            foreach: visita cada par clave-valor sin salirte del rango
          </h2>
          <p className="text-sm sm:text-base text-slate-300 leading-relaxed max-w-3xl">
            Un bucle <code className="font-mono text-slate-200">for ($i = 0; ...)</code> falla si las claves son texto o tienen huecos. <strong className="text-white">foreach</strong> sigue el puntero interno de la tabla hash de PHP y entrega cada elemento exactamente en su orden de inserción, sin errores de <em>Undefined array key</em>.
          </p>
        </div>

        <div className="rounded-2xl overflow-hidden border border-slate-800 bg-[#0b0f19]">
          {imgError ? (
            <div className="aspect-video flex flex-col items-center justify-center gap-2 bg-gradient-to-br from-slate-900 via-emerald-950/30 to-slate-950 text-slate-300 p-6 text-center">
              <Repeat className="w-10 h-10 text-emerald-400" />
              <span className="text-sm font-semibold">Escáner secuencial sobre la cinta de elementos</span>
            </div>
          ) : (
            <img
              src="/images/php-foreach-conveyor.jpg"
              alt="Ilustración isométrica de una cinta transportadora que pasa pares de bloques por debajo de un arco escáner luminoso"
              referrerPolicy="no-referrer"
              onError={() => setImgError(true)}
              className="w-full h-auto aspect-video object-cover"
            />
          )}
        </div>
      </section>

      <section id="simulador-foreach" className="space-y-4">
        <div className="space-y-1">
          <h3 className="text-xl sm:text-2xl font-black text-white tracking-tight">
            Avanza el puntero paso a paso
          </h3>
          <p className="text-xs sm:text-sm text-slate-400">
            Alterna entre solo valor (<code className="font-mono text-slate-200">as $idioma</code>) y clave + valor (<code className="font-mono text-slate-200">as $codigo =&gt; $idioma</code>).
          </p>
        </div>

        <div className="rounded-2xl border border-slate-800 bg-slate-950/90 p-5 sm:p-6 space-y-5">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div className="flex flex-wrap gap-2">
              <button
                type="button"
                onClick={() => setShowKeys(false)}
                className={`px-3 py-2 rounded-lg text-xs font-semibold transition-colors whitespace-nowrap ${
                  !showKeys
                    ? "bg-[#4F5D95] text-white"
                    : "bg-slate-900 text-slate-300 border border-slate-800 hover:bg-slate-800"
                }`}
              >
                Solo valor
              </button>
              <button
                type="button"
                onClick={() => setShowKeys(true)}
                className={`px-3 py-2 rounded-lg text-xs font-semibold transition-colors whitespace-nowrap ${
                  showKeys
                    ? "bg-[#4F5D95] text-white"
                    : "bg-slate-900 text-slate-300 border border-slate-800 hover:bg-slate-800"
                }`}
              >
                Clave =&gt; Valor
              </button>
            </div>

            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => setStep(0)}
                className="px-3 py-2 rounded-lg text-xs font-semibold bg-slate-900 text-slate-300 border border-slate-800 hover:bg-slate-800 flex items-center gap-1"
              >
                <RotateCcw className="w-3.5 h-3.5" />
                <span>Reiniciar</span>
              </button>
              <button
                type="button"
                onClick={() => setStep((s) => (s + 1) % ITEMS.length)}
                className="px-3.5 py-2 rounded-lg text-xs font-semibold bg-emerald-600 hover:bg-emerald-500 text-white flex items-center gap-1"
              >
                <span>Siguiente elemento</span>
                <ChevronRight className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
            {ITEMS.map((item, idx) => {
              const active = idx === step;
              const visited = idx < step;
              return (
                <button
                  key={item.key}
                  type="button"
                  onClick={() => setStep(idx)}
                  className={`p-3.5 rounded-xl border text-left transition-all space-y-1.5 ${
                    active
                      ? "bg-emerald-950/35 border-emerald-400 shadow-[0_0_20px_rgba(16,185,129,0.18)]"
                      : visited
                      ? "bg-[#0b0f19] border-indigo-500/30 opacity-80"
                      : "bg-[#0b0f19] border-slate-800 opacity-55"
                  }`}
                >
                  <div className="flex items-center justify-between text-[11px] font-mono">
                    <span className={active ? "text-emerald-300 font-bold" : "text-slate-500"}>
                      #{idx + 1}
                    </span>
                    <span className="text-[#A5B4FC]">&quot;{item.key}&quot;</span>
                  </div>
                  <div className="text-sm font-bold text-white">{item.value}</div>
                </button>
              );
            })}
          </div>

          <div className="p-4 rounded-xl bg-[#080d1a] border border-slate-800 font-mono text-xs sm:text-sm space-y-2">
            <div className="text-slate-400">
              {showKeys
                ? "foreach ($idiomas as $codigo => $idioma)"
                : "foreach ($idiomas as $idioma)"}
            </div>
            <div className="text-emerald-300">
              {showKeys
                ? `Iteración ${step + 1}: $codigo = "${current.key}" | $idioma = "${current.value}"`
                : `Iteración ${step + 1}: $idioma = "${current.value}"`}
            </div>
          </div>

          <div className="pt-3 border-t border-slate-800/70 flex items-start gap-2.5 text-xs text-slate-300 leading-relaxed">
            <Sparkles className="w-4 h-4 text-[#A5B4FC] shrink-0 mt-0.5" />
            <span>
              <strong className="text-white">Tip profesional:</strong> puedes usar <code className="font-mono text-amber-300">continue;</code> para saltar un elemento o <code className="font-mono text-rose-300">break;</code> para detener el recorrido en cuanto encuentres lo que buscas.
            </span>
          </div>
        </div>
      </section>
    </div>
  );
}
