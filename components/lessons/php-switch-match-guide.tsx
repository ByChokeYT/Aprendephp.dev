"use client";

import { useState } from "react";
import { Route, Sparkles } from "lucide-react";

const TEST_VALUES = [
  { id: "int1", label: "1 (int)", switchOut: "Pendiente", matchOut: "Pendiente", note: "Ambos coinciden porque valor y tipo son int 1." },
  { id: "str1", label: '"1" (string)', switchOut: "Pendiente", matchOut: "UnhandledMatchError / default", note: "switch usa == flexible y trata \"1\" como 1. match usa === estricto y exige que el tipo coincida." },
  { id: "int2", label: "2 (int)", switchOut: "Enviado", matchOut: "Enviado", note: "Coincidencia exacta en ambos: ruta 2." },
  { id: "int9", label: "9 (int)", switchOut: "Desconocido", matchOut: "Desconocido", note: "Ningún caso coincide, así que ambos toman la rama default." },
];

export function PhpSwitchMatchGuide() {
  const [selectedId, setSelectedId] = useState("str1");
  const [imgError, setImgError] = useState(false);

  const active = TEST_VALUES.find((v) => v.id === selectedId) ?? TEST_VALUES[0];
  const isDivergent = active.id === "str1";

  return (
    <div className="space-y-10 my-6">
      <section id="enrutador-match" className="space-y-5">
        <div className="space-y-2">
          <div className="flex items-center gap-2 text-xs font-medium text-[#A5B4FC]">
            <Route className="w-3.5 h-3.5" />
            <span>Múltiples caminos exactos</span>
          </div>
          <h2 className="text-2xl sm:text-3xl font-black text-white tracking-tight leading-tight text-balance">
            De switch clásico a la precisión moderna de match
          </h2>
          <p className="text-sm sm:text-base text-slate-300 leading-relaxed max-w-3xl">
            Cuando comparas un mismo valor contra muchas opciones, encadenar seis <code className="font-mono text-slate-200">elseif</code> se vuelve pesado. <code className="font-mono text-amber-300">switch</code> resolvió eso en los años 90, pero <strong className="text-white">PHP 8 presentó <code className="font-mono text-emerald-300">match</code></strong>: más corto, devuelve un valor directo, no necesita <code className="font-mono text-slate-200">break</code> y compara de forma estricta (<code className="font-mono text-sky-300">===</code>).
          </p>
        </div>

        <div className="rounded-2xl overflow-hidden border border-slate-800 bg-[#0b0f19]">
          {imgError ? (
            <div className="aspect-video flex flex-col items-center justify-center gap-2 bg-gradient-to-br from-slate-900 via-indigo-950/40 to-slate-950 text-slate-300 p-6 text-center">
              <Route className="w-10 h-10 text-[#A5B4FC]" />
              <span className="text-sm font-semibold">Enrutador de precisión: switch vs match</span>
            </div>
          ) : (
            <img
              src="/images/php-switch-match.jpg"
              alt="Prisma óptico giratorio que desvía un haz de luz índigo hacia un único conducto iluminado entre cuatro opciones de color"
              referrerPolicy="no-referrer"
              onError={() => setImgError(true)}
              className="w-full h-auto aspect-video object-cover"
            />
          )}
        </div>
      </section>

      <section id="duelo-switch-match" className="space-y-4">
        <div className="space-y-1">
          <h3 className="text-xl sm:text-2xl font-black text-white tracking-tight">
            Envía un valor por el prisma: switch vs match
          </h3>
          <p className="text-xs sm:text-sm text-slate-400">
            Prueba especialmente <strong className="text-white">&quot;1&quot; (string)</strong> para ver la diferencia entre comparación flexible y estricta.
          </p>
        </div>

        <div className="rounded-2xl border border-slate-800 bg-slate-950/90 p-5 sm:p-6 space-y-5">
          <div className="flex flex-wrap items-center gap-2">
            <span className="text-xs text-slate-400 mr-1">Valor de $codigo</span>
            {TEST_VALUES.map((item) => (
              <button
                key={item.id}
                type="button"
                onClick={() => setSelectedId(item.id)}
                className={`px-3.5 py-1.5 rounded-lg text-xs font-mono font-semibold transition-colors whitespace-nowrap ${
                  selectedId === item.id
                    ? "bg-[#4F5D95] text-white"
                    : "bg-slate-900 text-slate-300 border border-slate-800 hover:bg-slate-800"
                }`}
              >
                {item.label}
              </button>
            ))}
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="p-4 rounded-xl bg-slate-900/70 border border-slate-800 space-y-2">
              <div className="flex items-center justify-between text-xs">
                <span className="font-mono font-bold text-amber-300">switch ($codigo)</span>
                <span className="text-slate-400">usa == (flexible)</span>
              </div>
              <p className="font-mono text-sm text-white">{active.switchOut}</p>
            </div>

            <div
              className={`p-4 rounded-xl bg-slate-900/70 border space-y-2 ${
                isDivergent ? "border-sky-500/50" : "border-emerald-500/35"
              }`}
            >
              <div className="flex items-center justify-between text-xs">
                <span className="font-mono font-bold text-emerald-300">match ($codigo)</span>
                <span className="text-slate-400">usa === (estricto)</span>
              </div>
              <p className={`font-mono text-sm ${isDivergent ? "text-sky-300" : "text-emerald-300"}`}>
                {active.matchOut}
              </p>
            </div>
          </div>

          <p className="text-xs sm:text-sm text-slate-300 leading-relaxed pt-2 border-t border-slate-800">
            {active.note}
          </p>

          <div className="pt-3 border-t border-slate-800/70 flex items-start gap-2.5 text-xs text-slate-300 leading-relaxed">
            <Sparkles className="w-4 h-4 text-[#A5B4FC] shrink-0 mt-0.5" />
            <span>
              <strong className="text-white">Diferencia clave para tu día a día:</strong> en <code className="font-mono text-amber-300">switch</code>, olvidar <code className="font-mono text-white">break;</code> hace que siga ejecutando los casos de abajo por error. En <code className="font-mono text-emerald-300">match</code> eso nunca ocurre.
            </span>
          </div>
        </div>
      </section>
    </div>
  );
}
