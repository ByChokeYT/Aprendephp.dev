"use client";

import { useState } from "react";
import { Shapes, Sparkles, Search, Info } from "lucide-react";

const SCALAR_TYPES = [
  {
    key: "string",
    title: "string (Texto)",
    example: '"Hola PHP"',
    dump: 'string(8) "Hola PHP"',
    color: "text-emerald-300",
    border: "border-emerald-500/40",
    bg: "bg-emerald-950/20",
    analogy: "Un hilo de caracteres: nombres, correos, frases o etiquetas HTML.",
    tip: "Entre comillas dobles puedes interpolar variables; entre simples se mantiene literal.",
  },
  {
    key: "int",
    title: "int (Entero)",
    example: "42",
    dump: "int(42)",
    color: "text-[#A5B4FC]",
    border: "border-indigo-500/40",
    bg: "bg-indigo-950/20",
    analogy: "Unidades exactas sin decimales: edades, años, contadores de visitas o IDs.",
    tip: "En PHP 8 puedes escribir 1_000_000 con guiones bajos para leer cifras grandes sin errores.",
  },
  {
    key: "float",
    title: "float (Decimal)",
    example: "19.99",
    dump: "float(19.99)",
    color: "text-amber-300",
    border: "border-amber-500/40",
    bg: "bg-amber-950/20",
    analogy: "Magnitudes continuas: precios, promedios, distancias o temperaturas.",
    tip: "Ojo en finanzas: los decimales binarios redondean detalles mínimos; usa centavos enteros o BCMath para dinero real.",
  },
  {
    key: "bool",
    title: "bool (Booleano)",
    example: "true",
    dump: "bool(true)",
    color: "text-sky-300",
    border: "border-sky-500/40",
    bg: "bg-sky-950/20",
    analogy: "Un interruptor de luz: solo existen dos estados posibles, encendido (true) o apagado (false).",
    tip: "Al usar echo con false, PHP no imprime nada; con true imprime 1. Para depurar usa siempre var_dump().",
  },
];

export function PhpScalarTypesGuide() {
  const [activeIdx, setActiveIdx] = useState(0);
  const current = SCALAR_TYPES[activeIdx];

  return (
    <div className="space-y-10 my-6">
      <section id="los-4-atomos" className="space-y-5">
        <div className="space-y-2">
          <span className="inline-flex items-center gap-1.5 text-xs font-mono font-bold uppercase tracking-wider text-emerald-300">
            <Shapes className="w-3.5 h-3.5" />
            <span>Los 4 átomos de la información</span>
          </span>
          <h2 className="text-2xl sm:text-3xl font-black text-white tracking-tight leading-tight">
            No todo dato pesa igual ni significa lo mismo
          </h2>
          <p className="text-sm sm:text-base text-slate-300 leading-relaxed max-w-3xl">
            Para un humano, <code className="text-emerald-300 font-mono">&quot;10&quot;</code> y <code className="text-[#A5B4FC] font-mono">10</code> parecen iguales. Para un ingeniero (y para PHP 8.3 con tipado estricto), uno es un <strong className="text-white">dibujo de texto</strong> y el otro es una <strong className="text-white">cantidad matemática</strong>. Toda aplicación enorme está construida con solo cuatro tipos escalares.
          </p>
        </div>

        <div className="relative rounded-2xl overflow-hidden border border-slate-800/90 bg-[#0b0f19] shadow-2xl">
          <img
            src="/images/php-scalar-types.jpg"
            alt="Cuatro vitrinas de cristal representando string, int, float y bool"
            referrerPolicy="no-referrer"
            className="w-full h-auto aspect-video object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#0b0f19]/90 via-transparent to-transparent pointer-events-none" />
          <div className="absolute bottom-3 left-3 right-3 grid grid-cols-4 gap-1.5 sm:gap-2 text-center">
            {SCALAR_TYPES.map((t, idx) => (
              <button
                key={t.key}
                type="button"
                onClick={() => setActiveIdx(idx)}
                className={`px-1.5 sm:px-2.5 py-1.5 rounded-xl border backdrop-blur-md transition-all text-[10px] sm:text-xs font-mono font-bold ${
                  activeIdx === idx
                    ? `bg-slate-900/95 ${t.border} ${t.color} scale-[1.03]`
                    : "bg-slate-950/75 border-slate-800 text-slate-400 hover:text-white"
                }`}
              >
                {t.key}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Inspector interactivo de var_dump */}
      <section id="inspector-vardump" className="space-y-4">
        <div className="space-y-1">
          <span className="inline-flex items-center gap-1.5 text-xs font-mono font-bold uppercase tracking-wider text-[#A5B4FC]">
            <Search className="w-3.5 h-3.5" />
            <span>Rayos X con var_dump()</span>
          </span>
          <h3 className="text-xl sm:text-2xl font-black text-white tracking-tight">
            Toca un tipo para inspeccionar su alma en PHP
          </h3>
        </div>

        <div className={`rounded-2xl border p-4 sm:p-6 space-y-4 transition-all ${current.border} ${current.bg}`}>
          <div className="flex flex-wrap gap-2">
            {SCALAR_TYPES.map((t, idx) => (
              <button
                key={t.key}
                type="button"
                onClick={() => setActiveIdx(idx)}
                className={`px-3 py-1.5 rounded-xl text-xs font-bold border transition-all ${
                  activeIdx === idx
                    ? "bg-slate-900 text-white border-white/25 shadow-md"
                    : "bg-slate-950/60 text-slate-400 border-slate-800 hover:text-white"
                }`}
              >
                {t.title}
              </button>
            ))}
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-3 text-xs font-mono">
            <div className="p-3.5 rounded-xl bg-slate-950 border border-slate-800 space-y-1">
              <span className="font-sans text-[11px] text-slate-400 block">Código PHP</span>
              <div className="text-slate-100">
                <span className="text-sky-300">$dato</span> = <span className={current.color}>{current.example}</span>;
              </div>
              <div className="text-slate-100">
                <span className="text-pink-400">var_dump</span>(<span className="text-sky-300">$dato</span>);
              </div>
            </div>

            <div className="p-3.5 rounded-xl bg-slate-950 border border-slate-800 space-y-1">
              <span className="font-sans text-[11px] text-slate-400 block">Radiografía exacta</span>
              <div className={`font-bold text-sm ${current.color}`}>{current.dump}</div>
              <span className="font-sans text-[11px] text-slate-400 block">Tipo + longitud/valor real</span>
            </div>
          </div>

          <div className="space-y-2 text-xs sm:text-sm text-slate-200 leading-relaxed">
            <p className="flex items-start gap-2">
              <Sparkles className={`w-4 h-4 shrink-0 mt-0.5 ${current.color}`} />
              <span><strong>Analogía humana:</strong> {current.analogy}</span>
            </p>
            <p className="flex items-start gap-2 text-slate-300">
              <Info className="w-4 h-4 shrink-0 mt-0.5 text-slate-400" />
              <span><strong>Detalle de experiencia:</strong> {current.tip}</span>
            </p>
          </div>
        </div>
      </section>
    </div>
  );
}
