"use client";

import { useState } from "react";
import { Shield, CheckCircle2, XCircle, Sparkles } from "lucide-react";

type ScopeMode = "aislado" | "parametro" | "global";

const MODES: Record<ScopeMode, { label: string; code: string; visible: boolean; output: string; verdict: string }> = {
  aislado: {
    label: "Sin pasarla (aislado)",
    code: `$moneda = "EUR";\nfunction mostrarPrecio() {\n    echo $moneda; // No existe aquí dentro\n}`,
    visible: false,
    output: "Warning: Undefined variable $moneda",
    verdict: "En PHP, el interior de una función es una habitación sellada. No ve variables globales por defecto.",
  },
  parametro: {
    label: "Como parámetro (recomendado)",
    code: `$moneda = "EUR";\nfunction mostrarPrecio(string $moneda): string {\n    return "100 $moneda";\n}\necho mostrarPrecio($moneda);`,
    visible: true,
    output: "100 EUR",
    verdict: "Práctica limpia de ingeniería: dependencias explícitas, fácil de probar y sin sorpresas ocultas.",
  },
  global: {
    label: "Con global (evitar)",
    code: `$moneda = "EUR";\nfunction mostrarPrecio() {\n    global $moneda;\n    return "100 $moneda";\n}`,
    visible: true,
    output: "100 EUR",
    verdict: "Funciona, pero crea acoplamiento oculto: cualquier función podría mutar el estado global sin aviso.",
  },
};

export function PhpScopeGuide() {
  const [mode, setMode] = useState<ScopeMode>("parametro");
  const [imgError, setImgError] = useState(false);
  const current = MODES[mode];

  return (
    <div className="space-y-10 my-6">
      <section id="habitaciones-scope" className="space-y-5">
        <div className="space-y-2">
          <div className="flex items-center gap-2 text-xs font-medium text-[#A5B4FC]">
            <Shield className="w-3.5 h-3.5" />
            <span>Aislamiento de memoria</span>
          </div>
          <h2 className="text-2xl sm:text-3xl font-black text-white tracking-tight leading-tight text-balance">
            Scope: por qué una función no ve las variables de fuera
          </h2>
          <p className="text-sm sm:text-base text-slate-300 leading-relaxed max-w-3xl">
            Imagina un edificio con una sala exterior (<strong className="text-indigo-300">ámbito global</strong>) y laboratorios cerrados dentro (<strong className="text-emerald-300">ámbito local</strong> de cada función). A diferencia de JavaScript, PHP <strong className="text-white">aísla completamente</strong> el interior de las funciones para impedir que un nombre repetido como <code className="font-mono text-slate-200">$total</code> sobrescriba por accidente datos de otro módulo.
          </p>
        </div>

        <div className="rounded-2xl overflow-hidden border border-slate-800 bg-[#0b0f19]">
          {imgError ? (
            <div className="aspect-video flex flex-col items-center justify-center gap-2 bg-gradient-to-br from-slate-900 via-indigo-950/40 to-slate-950 text-slate-300 p-6 text-center">
              <Shield className="w-10 h-10 text-[#A5B4FC]" />
              <span className="text-sm font-semibold">Cámaras aisladas: ámbito global vs local</span>
            </div>
          ) : (
            <img
              src="/images/php-variable-scope.jpg"
              alt="Corte arquitectónico de dos cámaras de vidrio selladas: una sala exterior índigo global y un laboratorio interior verde local"
              referrerPolicy="no-referrer"
              onError={() => setImgError(true)}
              className="w-full h-auto aspect-video object-cover"
            />
          )}
        </div>
      </section>

      <section id="simulador-scope" className="space-y-4">
        <div className="space-y-1">
          <h3 className="text-xl sm:text-2xl font-black text-white tracking-tight">
            Compara las 3 formas de conectar ambos ámbitos
          </h3>
          <p className="text-xs sm:text-sm text-slate-400">
            Elige una estrategia y observa cómo responde PHP.
          </p>
        </div>

        <div className="rounded-2xl border border-slate-800 bg-slate-950/90 p-5 sm:p-6 space-y-5">
          <div className="flex flex-wrap gap-2">
            {(["aislado", "parametro", "global"] as ScopeMode[]).map((m) => (
              <button
                key={m}
                type="button"
                onClick={() => setMode(m)}
                className={`px-3.5 py-2 rounded-lg text-xs font-semibold transition-colors whitespace-nowrap ${
                  mode === m
                    ? m === "aislado"
                      ? "bg-rose-600/80 text-white"
                      : m === "global"
                      ? "bg-amber-600/80 text-white"
                      : "bg-[#4F5D95] text-white"
                    : "bg-slate-900 text-slate-300 border border-slate-800 hover:bg-slate-800"
                }`}
              >
                {MODES[m].label}
              </button>
            ))}
          </div>

          <pre className="p-4 rounded-xl bg-[#080d1a] border border-slate-800 font-mono text-xs sm:text-sm text-slate-200 overflow-x-auto leading-relaxed">
            <code>{current.code}</code>
          </pre>

          <div
            className={`p-4 rounded-xl border flex flex-col sm:flex-row sm:items-center justify-between gap-2 ${
              current.visible
                ? "bg-emerald-950/30 border-emerald-500/40 text-emerald-200"
                : "bg-rose-950/30 border-rose-500/40 text-rose-200"
            }`}
          >
            <div className="flex items-center gap-2 text-xs font-semibold">
              {current.visible ? (
                <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
              ) : (
                <XCircle className="w-4 h-4 text-rose-400 shrink-0" />
              )}
              <span>Salida en PHP</span>
            </div>
            <span className="font-mono text-xs sm:text-sm font-bold">{current.output}</span>
          </div>

          <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">{current.verdict}</p>

          <div className="pt-3 border-t border-slate-800/70 flex items-start gap-2.5 text-xs text-slate-300 leading-relaxed">
            <Sparkles className="w-4 h-4 text-[#A5B4FC] shrink-0 mt-0.5" />
            <span>
              <strong className="text-white">Excepción del lenguaje:</strong> las <strong className="text-white">superglobales</strong> (<code className="font-mono text-sky-300">$_GET</code>, <code className="font-mono text-sky-300">$_POST</code>, <code className="font-mono text-sky-300">$_SESSION</code>, etc.) sí son visibles en cualquier ámbito, aunque en arquitecturas limpias conviene pasar sus valores como parámetros.
            </span>
          </div>
        </div>
      </section>
    </div>
  );
}
