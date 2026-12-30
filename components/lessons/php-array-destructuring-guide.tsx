"use client";

import { useState } from "react";
import { UnfoldHorizontal, Sparkles } from "lucide-react";

type DestructMode = "indexada" | "salto" | "asociativa";

const MODES: Record<
  DestructMode,
  {
    label: string;
    source: string;
    pattern: string;
    bindings: Array<{ varName: string; value: string; note: string }>;
    insight: string;
  }
> = {
  indexada: {
    label: "Por posición",
    source: `$coordenadas = [40.41, -3.70, 667];`,
    pattern: `[$lat, $lng, $alt] = $coordenadas;`,
    bindings: [
      { varName: "$lat", value: "40.41", note: "índice 0" },
      { varName: "$lng", value: "-3.70", note: "índice 1" },
      { varName: "$alt", value: "667", note: "índice 2" },
    ],
    insight:
      "Equivale a escribir tres asignaciones manuales con $coordenadas[0], [1] y [2], pero en una sola línea expresiva.",
  },
  salto: {
    label: "Saltando elementos",
    source: `$fila = ["PHP 8.3", "stable", "2023"];`,
    pattern: `[$nombre, , $anio] = $fila;`,
    bindings: [
      { varName: "$nombre", value: '"PHP 8.3"', note: "índice 0" },
      { varName: "(omitido)", value: "—", note: "índice 1 ignorado" },
      { varName: "$anio", value: '"2023"', note: "índice 2" },
    ],
    insight:
      "Al dejar un hueco entre comas descartas los valores intermedios que no necesitas sin crear variables basura.",
  },
  asociativa: {
    label: "Por clave asociativa",
    source: `$perfil = ["nombre" => "Lucía", "ciudad" => "Madrid", "rol" => "Lead"];`,
    pattern: `["rol" => $rol, "nombre" => $nombre] = $perfil;`,
    bindings: [
      { varName: "$rol", value: '"Lead"', note: 'clave "rol"' },
      { varName: "$nombre", value: '"Lucía"', note: 'clave "nombre"' },
    ],
    insight:
      "Desde PHP 7.1 puedes extraer claves por nombre en cualquier orden, ideal para leer respuestas de APIs o filas de base de datos.",
  },
};

export function PhpArrayDestructuringGuide() {
  const [mode, setMode] = useState<DestructMode>("indexada");
  const [imgError, setImgError] = useState(false);

  const current = MODES[mode];

  return (
    <div className="space-y-10 my-6">
      <section id="desempaquetado-arrays" className="space-y-5">
        <div className="space-y-2">
          <div className="flex items-center gap-2 text-xs font-medium text-[#A5B4FC]">
            <UnfoldHorizontal className="w-3.5 h-3.5" />
            <span>Sintaxis simétrica moderna (PHP 7.1+)</span>
          </div>
          <h2 className="text-2xl sm:text-3xl font-black text-white tracking-tight leading-tight text-balance">
            Desestructuración: desempaqueta un array directo en variables claras
          </h2>
          <p className="text-sm sm:text-base text-slate-300 leading-relaxed max-w-3xl">
            En lugar de llenar tu código de accesos repetitivos como <code className="font-mono text-slate-200">$datos[0]</code> y <code className="font-mono text-slate-200">$datos[1]</code>, la desestructuración refleja la forma del array en el lado izquierdo del <code className="font-mono text-emerald-300">=</code> para crear variables con nombres reales en un solo paso.
          </p>
        </div>

        <div className="rounded-2xl overflow-hidden border border-slate-800 bg-[#0b0f19]">
          {imgError ? (
            <div className="aspect-video flex flex-col items-center justify-center gap-2 bg-gradient-to-br from-slate-900 via-indigo-950/35 to-slate-950 text-slate-300 p-6 text-center">
              <UnfoldHorizontal className="w-10 h-10 text-[#A5B4FC]" />
              <span className="text-sm font-semibold">Desempaquetado paralelo de un contenedor hacia variables</span>
            </div>
          ) : (
            <img
              src="/images/php-array-destructuring.jpg"
              alt="Ilustración isométrica de un contenedor oscuro abriéndose y separando tres núcleos brillantes hacia zócalos independientes"
              referrerPolicy="no-referrer"
              onError={() => setImgError(true)}
              className="w-full h-auto aspect-video object-cover"
            />
          )}
        </div>
      </section>

      <section id="simulador-desestructurar" className="space-y-4">
        <div className="space-y-1">
          <h3 className="text-xl sm:text-2xl font-black text-white tracking-tight">
            Explora los 3 patrones de desestructuración
          </h3>
          <p className="text-xs sm:text-sm text-slate-400">
            Cambia el patrón para ver qué variable recibe cada valor.
          </p>
        </div>

        <div className="rounded-2xl border border-slate-800 bg-slate-950/90 p-5 sm:p-6 space-y-5">
          <div className="flex flex-wrap gap-2">
            {(["indexada", "salto", "asociativa"] as DestructMode[]).map((m) => (
              <button
                key={m}
                type="button"
                onClick={() => setMode(m)}
                className={`px-3.5 py-2 rounded-lg text-xs font-semibold transition-colors whitespace-nowrap ${
                  mode === m
                    ? "bg-[#4F5D95] text-white"
                    : "bg-slate-900 text-slate-300 border border-slate-800 hover:bg-slate-800"
                }`}
              >
                {MODES[m].label}
              </button>
            ))}
          </div>

          <pre className="p-4 rounded-xl bg-[#080d1a] border border-slate-800 font-mono text-xs sm:text-sm text-slate-200 overflow-x-auto leading-relaxed">
            <code>{`${current.source}\n${current.pattern}`}</code>
          </pre>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
            {current.bindings.map((b) => (
              <div
                key={`${mode}-${b.varName}`}
                className={`p-4 rounded-xl border space-y-1.5 ${
                  b.varName === "(omitido)"
                    ? "bg-[#0b0f19] border-dashed border-slate-700 opacity-60"
                    : "bg-indigo-950/30 border-[#777BB4]/50"
                }`}
              >
                <div className="flex items-center justify-between text-[11px] font-mono">
                  <span className="text-sky-300 font-bold">{b.varName}</span>
                  <span className="text-slate-500">{b.note}</span>
                </div>
                <div className="font-mono text-base font-black text-emerald-300">{b.value}</div>
              </div>
            ))}
          </div>

          <div className="pt-3 border-t border-slate-800/70 flex items-start gap-2.5 text-xs text-slate-300 leading-relaxed">
            <Sparkles className="w-4 h-4 text-[#A5B4FC] shrink-0 mt-0.5" />
            <span>{current.insight}</span>
          </div>
        </div>
      </section>
    </div>
  );
}
