"use client";

import { useState } from "react";
import { Radio, CheckCircle2, Sparkles } from "lucide-react";

export function PhpEchoPrintGuide() {
  const [choice, setChoice] = useState<"echo" | "print">("echo");

  return (
    <div className="space-y-10 my-6">
      <section id="dos-formas-de-hablar" className="space-y-5">
        <div className="space-y-2">
          <span className="inline-flex items-center gap-1.5 text-xs font-mono font-bold uppercase tracking-wider text-emerald-300">
            <Radio className="w-3.5 h-3.5" />
            <span>La voz de tu servidor</span>
          </span>
          <h2 className="text-2xl sm:text-3xl font-black text-white tracking-tight leading-tight">
            <code className="text-emerald-300 font-mono">echo</code> vs <code className="text-amber-300 font-mono">print</code>: primos cercanos con un detalle sutil
          </h2>
          <p className="text-sm sm:text-base text-slate-300 leading-relaxed max-w-3xl">
            Ambos envían texto y HTML al cliente, y en la práctica casi siempre verás <code className="text-emerald-300 font-mono">echo</code>. La diferencia elegante está en su diseño: <strong className="text-white">echo</strong> lanza varios fragmentos sin devolver nada, mientras que <strong className="text-white">print</strong> entrega un solo mensaje y devuelve siempre <code className="text-amber-300 font-mono">1</code> (por si necesitas usarlo dentro de una expresión).
          </p>
        </div>

        <div className="rounded-2xl overflow-hidden border border-slate-800/90 bg-[#0b0f19] shadow-2xl">
          <img
            src="/images/php-echo-print.jpg"
            alt="Dos conductos ópticos paralelos: flujo esmeralda directo para echo y flujo ámbar con retorno para print"
            referrerPolicy="no-referrer"
            className="w-full h-auto aspect-video object-cover"
          />
        </div>
      </section>

      {/* Selector comparativo */}
      <section id="comparativa-echo-print" className="space-y-4">
        <div className="inline-flex p-1 rounded-xl bg-slate-900 border border-slate-800">
          <button
            type="button"
            onClick={() => setChoice("echo")}
            className={`px-4 py-2 rounded-lg text-xs font-mono font-bold transition-colors ${
              choice === "echo" ? "bg-emerald-600 text-white" : "text-slate-400 hover:text-white"
            }`}
          >
            echo
          </button>
          <button
            type="button"
            onClick={() => setChoice("print")}
            className={`px-4 py-2 rounded-lg text-xs font-mono font-bold transition-colors ${
              choice === "print" ? "bg-amber-600 text-white" : "text-slate-400 hover:text-white"
            }`}
          >
            print
          </button>
        </div>

        {choice === "echo" ? (
          <div className="rounded-2xl border border-emerald-500/35 bg-emerald-950/15 p-4 sm:p-6 space-y-3">
            <h3 className="text-base font-black text-emerald-300 flex items-center gap-2">
              <CheckCircle2 className="w-4 h-4" />
              <span>echo — El estándar rápido y versátil</span>
            </h3>
            <ul className="space-y-1.5 text-xs sm:text-sm text-slate-200 list-disc ml-5">
              <li>Acepta <strong>múltiples parámetros</strong> separados por comas.</li>
              <li><strong>No devuelve valor</strong> (es una instrucción directa).</li>
              <li>Es el preferido en el 95% del código PHP moderno.</li>
            </ul>
            <pre className="p-3.5 rounded-xl bg-slate-950 border border-slate-800 font-mono text-xs text-emerald-200 overflow-x-auto">{`<?php
echo "Hola ", "comunidad ", "PHP 8.3";`}</pre>
          </div>
        ) : (
          <div className="rounded-2xl border border-amber-500/35 bg-amber-950/15 p-4 sm:p-6 space-y-3">
            <h3 className="text-base font-black text-amber-300 flex items-center gap-2">
              <Sparkles className="w-4 h-4" />
              <span>print — Imprime y devuelve 1</span>
            </h3>
            <ul className="space-y-1.5 text-xs sm:text-sm text-slate-200 list-disc ml-5">
              <li>Solo admite <strong>un argumento</strong> a la vez.</li>
              <li>Siempre <strong>retorna 1</strong>, así que puede ir dentro de un <code className="font-mono text-white">if</code> o una asignación.</li>
              <li>Sigue siendo útil en casos puntuales de expresiones cortas.</li>
            </ul>
            <pre className="p-3.5 rounded-xl bg-slate-950 border border-slate-800 font-mono text-xs text-amber-200 overflow-x-auto">{`<?php
$estado = print "Mensaje enviado"; // $estado vale 1`}</pre>
          </div>
        )}
      </section>
    </div>
  );
}
