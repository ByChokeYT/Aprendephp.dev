"use client";

import { useState } from "react";
import { Ghost, CheckCircle2, XCircle, Sparkles } from "lucide-react";

const STATES = [
  {
    key: "defined",
    label: '$nombre = "Elena"',
    desc: "El vaso está lleno: la variable existe y tiene un valor claro.",
    issetVal: true,
    isNullVal: false,
    emptyVal: false,
    coalesce: '"Elena"',
  },
  {
    key: "empty",
    label: '$nombre = ""',
    desc: "El vaso existe y está limpio, pero vacío (lo mismo ocurre con 0 o false).",
    issetVal: true,
    isNullVal: false,
    emptyVal: true,
    coalesce: '""',
  },
  {
    key: "null",
    label: "$nombre = null",
    desc: "Ausencia explícita de valor: PHP sabe que no hay contenido asignado.",
    issetVal: false,
    isNullVal: true,
    emptyVal: true,
    coalesce: '"Invitado"',
  },
];

export function PhpNullIssetGuide() {
  const [idx, setIdx] = useState(2);
  const current = STATES[idx];

  return (
    <div className="space-y-10 my-6">
      <section id="presencia-vs-ausencia" className="space-y-5">
        <div className="space-y-2">
          <span className="inline-flex items-center gap-1.5 text-xs font-mono font-bold uppercase tracking-wider text-purple-300">
            <Ghost className="w-3.5 h-3.5" />
            <span>La filosofía del vacío en programación</span>
          </span>
          <h2 className="text-2xl sm:text-3xl font-black text-white tracking-tight leading-tight">
            Tener cero no es lo mismo que no tener nada (<code className="text-purple-300 font-mono">null</code>)
          </h2>
          <p className="text-sm sm:text-base text-slate-300 leading-relaxed max-w-3xl">
            Imagina tres personas en una tienda: una tiene un producto en la bolsa (<code className="text-[#A5B4FC] font-mono">&quot;Elena&quot;</code>), otra tiene una bolsa vacía (<code className="text-sky-300 font-mono">&quot;&quot;</code> o <code className="text-sky-300 font-mono">0</code>), y la tercera <strong className="text-white">ni siquiera trajo bolsa (<code className="text-purple-300 font-mono">null</code>)</strong>. Con <code className="text-emerald-300 font-mono">isset()</code> y <code className="text-amber-300 font-mono">??</code> evitas que tu app falle ante datos que todavía no existen.
          </p>
        </div>

        <div className="relative rounded-2xl overflow-hidden border border-slate-800/90 bg-[#0b0f19] shadow-2xl">
          <img
            src="/images/php-null-isset.jpg"
            alt="Tres recipientes de cristal: esfera brillante definida, cápsula vacía y contorno translúcido representando null"
            referrerPolicy="no-referrer"
            className="w-full h-auto aspect-video object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#0b0f19]/90 via-transparent to-transparent pointer-events-none" />
          <div className="absolute bottom-3 left-3 right-3 grid grid-cols-3 gap-2 text-center">
            {STATES.map((s, i) => (
              <button
                key={s.key}
                type="button"
                onClick={() => setIdx(i)}
                className={`px-2 py-1.5 rounded-xl border backdrop-blur-md text-[10px] sm:text-xs font-mono font-bold transition-all truncate ${
                  idx === i
                    ? "bg-slate-900/95 border-indigo-400 text-white"
                    : "bg-slate-950/75 border-slate-800 text-slate-400 hover:text-white"
                }`}
              >
                {s.key === "defined" ? "Con valor" : s.key === "empty" ? 'Vacío ("")' : "null"}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Detector interactivo */}
      <section id="detector-isset" className="space-y-4">
        <div className="space-y-1">
          <h3 className="text-xl sm:text-2xl font-black text-white tracking-tight">
            Prueba los 3 detectores sobre cada estado
          </h3>
          <p className="text-xs sm:text-sm text-slate-400">
            Elige un recipiente arriba o aquí abajo para ver qué responde PHP.
          </p>
        </div>

        <div className="rounded-2xl border border-slate-800 bg-slate-950/85 p-4 sm:p-6 space-y-5 shadow-2xl">
          <div className="flex flex-wrap gap-2">
            {STATES.map((s, i) => (
              <button
                key={s.key}
                type="button"
                onClick={() => setIdx(i)}
                className={`px-3.5 py-2 rounded-xl text-xs font-mono font-bold border transition-all ${
                  idx === i
                    ? "bg-indigo-600 text-white border-indigo-400"
                    : "bg-slate-900 text-slate-300 border-slate-800 hover:border-slate-700"
                }`}
              >
                {s.label}
              </button>
            ))}
          </div>

          <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">{current.desc}</p>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 text-xs font-mono">
            {[
              { fn: "isset($nombre)", val: current.issetVal, note: "Existe y NO es null" },
              { fn: "is_null($nombre)", val: current.isNullVal, note: "Vale exactamente null" },
              { fn: "empty($nombre)", val: current.emptyVal, note: 'null, "", 0 o false' },
            ].map((row) => (
              <div key={row.fn} className="p-3.5 rounded-xl bg-slate-900/80 border border-slate-800 space-y-1.5">
                <div className="flex items-center justify-between gap-2">
                  <span className="text-[#A5B4FC] font-bold">{row.fn}</span>
                  {row.val ? (
                    <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
                  ) : (
                    <XCircle className="w-4 h-4 text-rose-400 shrink-0" />
                  )}
                </div>
                <div className={row.val ? "text-emerald-300 font-bold" : "text-rose-300 font-bold"}>
                  {String(row.val)}
                </div>
                <span className="font-sans text-[11px] text-slate-400 block">{row.note}</span>
              </div>
            ))}
          </div>

          <div className="p-3.5 rounded-xl bg-indigo-950/30 border border-indigo-500/25 flex items-start gap-2.5 text-xs text-indigo-100 leading-relaxed">
            <Sparkles className="w-4 h-4 text-[#A5B4FC] shrink-0 mt-0.5" />
            <span>
              <strong>Atajo moderno de PHP 8.3 (<code className="text-white font-mono">??</code>):</strong>{" "}
              <code className="text-emerald-300 font-mono">$nombre ?? &quot;Invitado&quot;</code> devuelve{" "}
              <strong className="text-white font-mono">{current.coalesce}</strong> sin lanzar ningún aviso.
            </span>
          </div>
        </div>
      </section>
    </div>
  );
}
