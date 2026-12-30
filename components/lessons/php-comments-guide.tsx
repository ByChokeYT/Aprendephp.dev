"use client";

import { useState } from "react";
import { MessageSquareText, CheckCircle2, XCircle, Sparkles } from "lucide-react";

export function PhpCommentsGuide() {
  const [mode, setMode] = useState<"bad" | "good">("good");

  return (
    <div className="space-y-10 my-6">
      <section id="escribir-para-humanos" className="space-y-5">
        <div className="space-y-2">
          <span className="inline-flex items-center gap-1.5 text-xs font-mono font-bold uppercase tracking-wider text-amber-300">
            <MessageSquareText className="w-3.5 h-3.5" />
            <span>Empatía técnica</span>
          </span>
          <h2 className="text-2xl sm:text-3xl font-black text-white tracking-tight leading-tight">
            Un buen comentario no explica qué hace el código: explica por qué
          </h2>
          <p className="text-sm sm:text-base text-slate-300 leading-relaxed max-w-3xl">
            Cualquier programador con un café puede leer <code className="text-indigo-300 font-mono">$precio * 0.90</code> y saber que se descuenta un 10%. Lo que nadie puede adivinar en seis meses es <strong className="text-white">el motivo de negocio</strong> detrás de esa decisión. Los comentarios son cartas de respeto a tu yo del futuro.
          </p>
        </div>

        <div className="rounded-2xl overflow-hidden border border-slate-800/90 bg-[#0b0f19] shadow-2xl">
          <img
            src="/images/php-clean-comments.jpg"
            alt="Planos de arquitectura en cristal con hilos de luz ámbar evocando claridad y documentación limpia"
            referrerPolicy="no-referrer"
            className="w-full h-auto aspect-video object-cover"
          />
        </div>
      </section>

      {/* Comparador antes/después */}
      <section id="que-vs-porque" className="space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div>
            <h3 className="text-xl sm:text-2xl font-black text-white tracking-tight">
              Ruido innecesario vs criterio profesional
            </h3>
            <p className="text-xs sm:text-sm text-slate-400">
              Cambia la vista y nota la diferencia en claridad mental.
            </p>
          </div>
          <div className="inline-flex p-1 rounded-xl bg-slate-900 border border-slate-800 self-start sm:self-auto">
            <button
              type="button"
              onClick={() => setMode("bad")}
              className={`px-3 py-1.5 rounded-lg text-[11px] font-bold transition-colors ${
                mode === "bad" ? "bg-rose-600 text-white" : "text-slate-400 hover:text-white"
              }`}
            >
              Comentario obvio
            </button>
            <button
              type="button"
              onClick={() => setMode("good")}
              className={`px-3 py-1.5 rounded-lg text-[11px] font-bold transition-colors ${
                mode === "good" ? "bg-emerald-600 text-white" : "text-slate-400 hover:text-white"
              }`}
            >
              Comentario útil
            </button>
          </div>
        </div>

        {mode === "bad" ? (
          <div className="rounded-2xl border border-rose-500/35 bg-rose-950/15 p-4 sm:p-5 space-y-3">
            <div className="flex items-center gap-2 text-xs font-bold text-rose-300">
              <XCircle className="w-4 h-4" />
              <span>Repite lo que ya se lee en la línea</span>
            </div>
            <pre className="p-3.5 rounded-xl bg-slate-950 border border-slate-800 font-mono text-xs text-slate-200 overflow-x-auto">{`<?php
// Variable edad igual a 18
$edad = 18;
// Multiplica precio por 0.90
$total = $precio * 0.90;`}</pre>
          </div>
        ) : (
          <div className="rounded-2xl border border-emerald-500/35 bg-emerald-950/15 p-4 sm:p-5 space-y-3">
            <div className="flex items-center gap-2 text-xs font-bold text-emerald-300">
              <CheckCircle2 className="w-4 h-4" />
              <span>Aporta contexto que el código no puede decir por sí solo</span>
            </div>
            <pre className="p-3.5 rounded-xl bg-slate-950 border border-slate-800 font-mono text-xs text-emerald-200 overflow-x-auto">{`<?php
$mayoriaEdad = 18;

// Descuento especial aprobado por soporte para suscriptores antiguos
$total = $precio * 0.90;`}</pre>
          </div>
        )}

        <div className="grid grid-cols-1 md:grid-cols-3 gap-3.5 pt-2 text-xs">
          <div className="p-4 rounded-xl bg-slate-900/60 border border-slate-800 space-y-1.5">
            <code className="font-mono font-bold text-[#A5B4FC]">// Una línea</code>
            <p className="text-slate-300">La más usada y recomendada por el estándar PSR-12 para notas breves.</p>
          </div>
          <div className="p-4 rounded-xl bg-slate-900/60 border border-slate-800 space-y-1.5">
            <code className="font-mono font-bold text-emerald-300">/* Varias líneas */</code>
            <p className="text-slate-300">Útil para explicar un bloque de algoritmo o una decisión compleja.</p>
          </div>
          <div className="p-4 rounded-xl bg-slate-900/60 border border-slate-800 space-y-1.5">
            <code className="font-mono font-bold text-amber-300">/** PHPDoc */</code>
            <p className="text-slate-300">Documenta funciones, tipos y parámetros para que tu editor te ayude.</p>
          </div>
        </div>

        <div className="p-3.5 rounded-xl bg-indigo-950/30 border border-indigo-500/25 flex items-start gap-2.5 text-xs text-indigo-100 leading-relaxed">
          <Sparkles className="w-4 h-4 text-[#A5B4FC] shrink-0 mt-0.5" />
          <span>
            <strong>Regla de oro:</strong> PHP ignora los comentarios antes de enviar la respuesta HTML, así que no ralentizan tu sitio ni los ve el usuario final.
          </span>
        </div>
      </section>
    </div>
  );
}
