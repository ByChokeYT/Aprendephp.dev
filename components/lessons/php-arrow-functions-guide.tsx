"use client";

import { useState } from "react";
import { Zap, Sparkles } from "lucide-react";

export function PhpArrowFunctionsGuide() {
  const [style, setStyle] = useState<"closure" | "arrow">("arrow");
  const [imgError, setImgError] = useState(false);

  return (
    <div className="space-y-10 my-6">
      <section id="sintaxis-flecha" className="space-y-5">
        <div className="space-y-2">
          <div className="flex items-center gap-2 text-xs font-medium text-[#A5B4FC]">
            <Zap className="w-3.5 h-3.5" />
            <span>Expresividad concisa (PHP 7.4+)</span>
          </div>
          <h2 className="text-2xl sm:text-3xl font-black text-white tracking-tight leading-tight text-balance">
            Funciones flecha: una sola línea, captura automática
          </h2>
          <p className="text-sm sm:text-base text-slate-300 leading-relaxed max-w-3xl">
            Cuando una función anónima calcula y devuelve <strong className="text-white">una única expresión</strong>, la sintaxis clásica resulta verbosa. Las funciones flecha (<code className="font-mono text-emerald-300">fn($x) =&gt; ...</code>) eliminan el <code className="font-mono text-slate-400">return</code>, las llaves y el <code className="font-mono text-slate-400">use(...)</code> manual porque capturan automáticamente por valor las variables del ámbito exterior.
          </p>
        </div>

        <div className="rounded-2xl overflow-hidden border border-slate-800 bg-[#0b0f19]">
          {imgError ? (
            <div className="aspect-video flex flex-col items-center justify-center gap-2 bg-gradient-to-br from-slate-900 via-indigo-950/40 to-slate-950 text-slate-300 p-6 text-center">
              <Zap className="w-10 h-10 text-[#A5B4FC]" />
              <span className="text-sm font-semibold">Transformación directa con fn()</span>
            </div>
          ) : (
            <img
              src="/images/php-arrow-functions.jpg"
              alt="Lente de cristal aerodinámica que convierte un rayo de luz azul en una flecha láser verde directa"
              referrerPolicy="no-referrer"
              onError={() => setImgError(true)}
              className="w-full h-auto aspect-video object-cover"
            />
          )}
        </div>
      </section>

      <section id="refactor-flecha" className="space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3">
          <div className="space-y-1">
            <h3 className="text-xl sm:text-2xl font-black text-white tracking-tight">
              Alterna entre Closure clásico y función flecha
            </h3>
            <p className="text-xs sm:text-sm text-slate-400">
              Ambas producen exactamente el mismo resultado en tiempo de ejecución.
            </p>
          </div>

          <div className="inline-flex p-1 rounded-lg bg-slate-900 border border-slate-800 gap-1 self-start">
            <button
              type="button"
              onClick={() => setStyle("closure")}
              className={`px-3 py-1.5 rounded-md text-xs font-medium transition-colors whitespace-nowrap ${
                style === "closure" ? "bg-amber-600/80 text-white" : "text-slate-400 hover:text-white"
              }`}
            >
              Closure (4 líneas)
            </button>
            <button
              type="button"
              onClick={() => setStyle("arrow")}
              className={`px-3 py-1.5 rounded-md text-xs font-medium transition-colors whitespace-nowrap ${
                style === "arrow" ? "bg-[#4F5D95] text-white" : "text-slate-400 hover:text-white"
              }`}
            >
              Flecha fn (1 línea)
            </button>
          </div>
        </div>

        <div className="rounded-2xl border border-slate-800 bg-slate-950/90 p-5 sm:p-6 space-y-4">
          {style === "closure" ? (
            <pre className="p-4 rounded-xl bg-[#080d1a] border border-amber-500/30 font-mono text-xs sm:text-sm text-amber-200 overflow-x-auto leading-relaxed">
              <code>{`$factor = 3;\n$multiplicar = function (int $n) use ($factor): int {\n    return $n * $factor;\n};\necho $multiplicar(7); // 21`}</code>
            </pre>
          ) : (
            <pre className="p-4 rounded-xl bg-[#080d1a] border border-emerald-500/35 font-mono text-xs sm:text-sm text-emerald-300 overflow-x-auto leading-relaxed">
              <code>{`$factor = 3;\n$multiplicar = fn(int $n): int => $n * $factor;\necho $multiplicar(7); // 21`}</code>
            </pre>
          )}

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
            <div className="py-3 px-4 rounded-xl bg-slate-900/70 border border-slate-800 space-y-1">
              <span className="font-semibold text-white block">Cuándo usar <code className="font-mono text-emerald-300">fn()</code></span>
              <span className="text-slate-400 block">Transformaciones cortas de una sola expresión (<code className="font-mono">array_map</code>, <code className="font-mono">array_filter</code>, callbacks breves).</span>
            </div>
            <div className="py-3 px-4 rounded-xl bg-slate-900/70 border border-slate-800 space-y-1">
              <span className="font-semibold text-white block">Cuándo usar Closure clásico</span>
              <span className="text-slate-400 block">Cuando necesitas varias líneas, condicionales largos, bucles o capturar por referencia (<code className="font-mono">&amp;$var</code>).</span>
            </div>
          </div>

          <div className="pt-3 border-t border-slate-800/70 flex items-start gap-2.5 text-xs text-slate-300 leading-relaxed">
            <Sparkles className="w-4 h-4 text-[#A5B4FC] shrink-0 mt-0.5" />
            <span>
              <strong className="text-white">Límite importante:</strong> las funciones flecha en PHP capturan siempre <strong className="text-white">por valor</strong>, nunca pueden modificar una variable exterior directamente. Eso evita efectos secundarios inesperados.
            </span>
          </div>
        </div>
      </section>
    </div>
  );
}
