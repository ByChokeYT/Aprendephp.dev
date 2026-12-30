"use client";

import { useState } from "react";
import { ArrowLeftRight, Sparkles } from "lucide-react";

export function PhpNamedArgsGuide() {
  const [mode, setMode] = useState<"positional" | "named">("named");
  const [imgError, setImgError] = useState(false);

  return (
    <div className="space-y-10 my-6">
      <section id="argumentos-con-nombre" className="space-y-5">
        <div className="space-y-2">
          <div className="flex items-center gap-2 text-xs font-medium text-[#A5B4FC]">
            <ArrowLeftRight className="w-3.5 h-3.5" />
            <span>Claridad en la llamada (PHP 8.0+)</span>
          </div>
          <h2 className="text-2xl sm:text-3xl font-black text-white tracking-tight leading-tight text-balance">
            Adiós a adivinar qué significa cada true o false
          </h2>
          <p className="text-sm sm:text-base text-slate-300 leading-relaxed max-w-3xl">
            En código clásico una llamada como <code className="font-mono text-rose-300">crearCuenta(&quot;Ana&quot;, true, false, 30)</code> te obliga a abrir la definición de la función para entender esos booleanos. Con <strong className="text-white">parámetros con nombre</strong> etiquetas cada argumento al pasarlo, puedes cambiar el orden y saltar parámetros opcionales con valor por defecto.
          </p>
        </div>

        <div className="rounded-2xl overflow-hidden border border-slate-800 bg-[#0b0f19]">
          {imgError ? (
            <div className="aspect-video flex flex-col items-center justify-center gap-2 bg-gradient-to-br from-slate-900 via-indigo-950/40 to-slate-950 text-slate-300 p-6 text-center">
              <ArrowLeftRight className="w-10 h-10 text-[#A5B4FC]" />
              <span className="text-sm font-semibold">Conectores etiquetados sin depender del orden</span>
            </div>
          ) : (
            <img
              src="/images/php-named-arguments.jpg"
              alt="Panel de conexión metálico con cuatro conectores de colores codificados que encajan en sus puertos exactos sin importar el orden"
              referrerPolicy="no-referrer"
              onError={() => setImgError(true)}
              className="w-full h-auto aspect-video object-cover"
            />
          )}
        </div>
      </section>

      <section id="comparativa-llamadas" className="space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3">
          <div className="space-y-1">
            <h3 className="text-xl sm:text-2xl font-black text-white tracking-tight">
              Compara la legibilidad del mismo llamado
            </h3>
            <p className="text-xs sm:text-sm text-slate-400">
              Firma: <code className="font-mono text-slate-200">function envio(string $ciudad, float $peso = 1.0, bool $express = false)</code>
            </p>
          </div>

          <div className="inline-flex p-1 rounded-lg bg-slate-900 border border-slate-800 gap-1 self-start">
            <button
              type="button"
              onClick={() => setMode("positional")}
              className={`px-3 py-1.5 rounded-md text-xs font-medium transition-colors whitespace-nowrap ${
                mode === "positional" ? "bg-amber-600/80 text-white" : "text-slate-400 hover:text-white"
              }`}
            >
              Posicional
            </button>
            <button
              type="button"
              onClick={() => setMode("named")}
              className={`px-3 py-1.5 rounded-md text-xs font-medium transition-colors whitespace-nowrap ${
                mode === "named" ? "bg-[#4F5D95] text-white" : "text-slate-400 hover:text-white"
              }`}
            >
              Con nombre
            </button>
          </div>
        </div>

        <div className="rounded-2xl border border-slate-800 bg-slate-950/90 p-5 sm:p-6 space-y-4">
          {mode === "positional" ? (
            <div className="space-y-3">
              <pre className="p-4 rounded-xl bg-[#080d1a] border border-amber-500/30 font-mono text-xs sm:text-sm text-amber-200 overflow-x-auto">
                <code>{`// Obligado a repetir el peso por defecto (1.0) solo para activar express\nenvio("Madrid", 1.0, true);`}</code>
              </pre>
              <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
                Un compañero que lee esta línea meses después no sabe qué significa <code className="font-mono text-white">1.0</code> ni <code className="font-mono text-white">true</code> sin revisar la declaración.
              </p>
            </div>
          ) : (
            <div className="space-y-3">
              <pre className="p-4 rounded-xl bg-[#080d1a] border border-emerald-500/35 font-mono text-xs sm:text-sm text-emerald-300 overflow-x-auto">
                <code>{`// Se explica solo, salta $peso y permite cualquier orden\nenvio(express: true, ciudad: "Madrid");`}</code>
              </pre>
              <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
                Cada argumento se auto-documenta y <code className="font-mono text-white">$peso</code> conserva automáticamente su valor por defecto (<code className="font-mono text-sky-300">1.0</code>).
              </p>
            </div>
          )}

          <div className="pt-3 border-t border-slate-800/70 flex items-start gap-2.5 text-xs text-slate-300 leading-relaxed">
            <Sparkles className="w-4 h-4 text-[#A5B4FC] shrink-0 mt-0.5" />
            <span>
              <strong className="text-white">Precaución de ingeniería:</strong> en librerías públicas, el nombre de un parámetro pasa a formar parte del contrato. Renombrarlo después podría romper el código de quienes lo llaman por nombre.
            </span>
          </div>
        </div>
      </section>
    </div>
  );
}
