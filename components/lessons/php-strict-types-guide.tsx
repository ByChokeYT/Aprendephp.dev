"use client";

import { useState } from "react";
import { ShieldCheck, CheckCircle2, XCircle, Sparkles } from "lucide-react";

const CALL_CASES = [
  { id: "int", call: "sumar(10, 5)", argDesc: "int + int", weak: "15 (int)", strict: "15 (int)", strictOk: true },
  { id: "str-num", call: 'sumar("10", 5)', argDesc: "string numérico + int", weak: "15 (coerción silenciosa)", strict: "TypeError: se esperaba int", strictOk: false },
  { id: "str-bad", call: 'sumar("diez", 5)', argDesc: "string no numérico + int", weak: "TypeError", strict: "TypeError: se esperaba int", strictOk: false },
];

export function PhpStrictTypesGuide() {
  const [strictMode, setStrictMode] = useState(true);
  const [selectedCall, setSelectedCall] = useState("str-num");
  const [imgError, setImgError] = useState(false);

  const active = CALL_CASES.find((c) => c.id === selectedCall) ?? CALL_CASES[0];
  const passes = strictMode ? active.strictOk : active.id !== "str-bad";

  return (
    <div className="space-y-10 my-6">
      <section id="contratos-tipado" className="space-y-5">
        <div className="space-y-2">
          <div className="flex items-center gap-2 text-xs font-medium text-[#A5B4FC]">
            <ShieldCheck className="w-3.5 h-3.5" />
            <span>Ingeniería defensiva en PHP 8.3</span>
          </div>
          <h2 className="text-2xl sm:text-3xl font-black text-white tracking-tight leading-tight text-balance">
            Tipado estricto: detectar errores antes de producción
          </h2>
          <p className="text-sm sm:text-base text-slate-300 leading-relaxed max-w-3xl">
            Por defecto PHP intenta &quot;adivinar&quot; y convertir tipos automáticamente (<code className="font-mono text-amber-300">&quot;10&quot;</code> en <code className="font-mono text-sky-300">10</code>). En sistemas reales —facturación, permisos, APIs— esas conversiones esconden fallos difíciles de rastrear. Al añadir <code className="font-mono text-emerald-300">declare(strict_types=1);</code> al inicio del archivo conviertes la firma de cada función en un <strong className="text-white">contrato exacto</strong>.
          </p>
        </div>

        <div className="rounded-2xl overflow-hidden border border-slate-800 bg-[#0b0f19]">
          {imgError ? (
            <div className="aspect-video flex flex-col items-center justify-center gap-2 bg-gradient-to-br from-slate-900 via-indigo-950/40 to-slate-950 text-slate-300 p-6 text-center">
              <ShieldCheck className="w-10 h-10 text-[#A5B4FC]" />
              <span className="text-sm font-semibold">Compuerta de tipos estrictos</span>
            </div>
          ) : (
            <img
              src="/images/php-strict-typing.jpg"
              alt="Compuerta de calibración de acero y vidrio que deja pasar solo piezas geométricas exactas y desvía la pieza incorrecta"
              referrerPolicy="no-referrer"
              onError={() => setImgError(true)}
              className="w-full h-auto aspect-video object-cover"
            />
          )}
        </div>
      </section>

      <section id="lab-strict-types" className="space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3">
          <div className="space-y-1">
            <h3 className="text-xl sm:text-2xl font-black text-white tracking-tight">
              Prueba la misma llamada en modo flexible vs estricto
            </h3>
            <p className="text-xs sm:text-sm text-slate-400">
              Firma de la función: <code className="font-mono text-slate-200">function sumar(int $a, int $b): int</code>
            </p>
          </div>

          <div className="inline-flex p-1 rounded-lg bg-slate-900 border border-slate-800 gap-1 self-start">
            <button
              type="button"
              onClick={() => setStrictMode(false)}
              className={`px-3 py-1.5 rounded-md text-xs font-medium transition-colors whitespace-nowrap ${
                !strictMode ? "bg-amber-600/80 text-white" : "text-slate-400 hover:text-white"
              }`}
            >
              Sin strict_types
            </button>
            <button
              type="button"
              onClick={() => setStrictMode(true)}
              className={`px-3 py-1.5 rounded-md text-xs font-medium transition-colors whitespace-nowrap ${
                strictMode ? "bg-[#4F5D95] text-white" : "text-slate-400 hover:text-white"
              }`}
            >
              strict_types=1
            </button>
          </div>
        </div>

        <div className="rounded-2xl border border-slate-800 bg-slate-950/90 p-5 sm:p-6 space-y-5">
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
            {CALL_CASES.map((item) => (
              <button
                key={item.id}
                type="button"
                onClick={() => setSelectedCall(item.id)}
                className={`p-3.5 rounded-xl border text-left transition-colors space-y-1 ${
                  selectedCall === item.id
                    ? "bg-indigo-950/40 border-indigo-500/50 text-white"
                    : "bg-slate-900/60 border-slate-800 text-slate-300 hover:border-slate-700"
                }`}
              >
                <span className="font-mono text-xs font-bold block">{item.call}</span>
                <span className="text-[11px] text-slate-400 block">{item.argDesc}</span>
              </button>
            ))}
          </div>

          <div
            className={`p-4 rounded-xl border flex flex-col sm:flex-row sm:items-center justify-between gap-2 ${
              passes
                ? "bg-emerald-950/30 border-emerald-500/40 text-emerald-200"
                : "bg-rose-950/30 border-rose-500/40 text-rose-200"
            }`}
          >
            <div className="flex items-center gap-2 text-xs font-semibold">
              {passes ? (
                <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
              ) : (
                <XCircle className="w-4 h-4 text-rose-400 shrink-0" />
              )}
              <span>{strictMode ? "Con declare(strict_types=1);" : "Modo flexible por defecto"}</span>
            </div>
            <span className="font-mono text-xs sm:text-sm font-bold">
              {strictMode ? active.strict : active.weak}
            </span>
          </div>

          <div className="pt-3 border-t border-slate-800/70 flex items-start gap-2.5 text-xs text-slate-300 leading-relaxed">
            <Sparkles className="w-4 h-4 text-[#A5B4FC] shrink-0 mt-0.5" />
            <span>
              <strong className="text-white">Un detalle clave:</strong> <code className="font-mono text-[#A5B4FC]">declare(strict_types=1);</code> debe ir en la <strong className="text-white">primera línea después de <code className="font-mono">&lt;?php</code></strong> y afecta únicamente a las llamadas realizadas desde ese archivo.
            </span>
          </div>
        </div>
      </section>
    </div>
  );
}
