"use client";

import { useState } from "react";
import { Scale, CheckCircle2, XCircle, Sparkles } from "lucide-react";

const COMPARISONS = [
  {
    id: "num-str",
    label: '5 vs "5"',
    left: "5 (int)",
    right: '"5" (string)',
    loose: true,
    strict: false,
    why: 'Con == PHP convierte el texto "5" en número 5 y dice verdadero. Con === exige el mismo valor Y el mismo tipo: falso.',
  },
  {
    id: "zero-false",
    label: "0 vs false",
    left: "0 (int)",
    right: "false (bool)",
    loose: true,
    strict: false,
    why: "La igualdad laxa considera el cero equivalente a falso. En un login o búsqueda de índice 0, usar == puede provocar errores silenciosos.",
  },
  {
    id: "same-int",
    label: "42 vs 42",
    left: "42 (int)",
    right: "42 (int)",
    loose: true,
    strict: true,
    why: "Mismo valor y mismo tipo: ambas balanzas coinciden en verdadero.",
  },
];

export function PhpComparisonGuide() {
  const [selected, setSelected] = useState(0);
  const item = COMPARISONS[selected];

  return (
    <div className="space-y-10 my-6">
      <section id="balanza-estricta" className="space-y-5">
        <div className="space-y-2">
          <span className="inline-flex items-center gap-1.5 text-xs font-mono font-bold uppercase tracking-wider text-amber-300">
            <Scale className="w-3.5 h-3.5" />
            <span>Pensamiento crítico en cada condición</span>
          </span>
          <h2 className="text-2xl sm:text-3xl font-black text-white tracking-tight leading-tight">
            Parecer iguales no es lo mismo que ser idénticos
          </h2>
          <p className="text-sm sm:text-base text-slate-300 leading-relaxed max-w-3xl">
            En la vida cotidiana, un billete fotocopiado se <em>parece</em> a uno real, pero en el banco solo importa la autenticidad. En PHP ocurre lo mismo: <code className="text-amber-300 font-mono">==</code> compara solo apariencia (convierte tipos automáticamente), mientras que <code className="text-emerald-300 font-mono">===</code> exige identidad exacta en <strong className="text-white">valor y tipo</strong>.
          </p>
        </div>

        <div className="rounded-2xl overflow-hidden border border-slate-800/90 bg-[#0b0f19] shadow-2xl">
          <img
            src="/images/php-comparison-scale.jpg"
            alt="Balanza arquitectónica de cristal comparando dos cubos idénticos en equilibrio"
            referrerPolicy="no-referrer"
            className="w-full h-auto aspect-video object-cover"
          />
        </div>
      </section>

      {/* Laboratorio == vs === */}
      <section id="duelo-igualdad" className="space-y-4">
        <div className="space-y-1">
          <h3 className="text-xl sm:text-2xl font-black text-white tracking-tight">
            Prueba la balanza: <code className="text-amber-300 font-mono">==</code> contra <code className="text-emerald-300 font-mono">===</code>
          </h3>
          <p className="text-xs sm:text-sm text-slate-400">
            Elige un caso real y observa cómo cambia el veredicto de PHP.
          </p>
        </div>

        <div className="rounded-2xl border border-slate-800 bg-slate-950/85 p-4 sm:p-6 space-y-5 shadow-2xl">
          <div className="flex flex-wrap gap-2">
            {COMPARISONS.map((c, idx) => (
              <button
                key={c.id}
                type="button"
                onClick={() => setSelected(idx)}
                className={`px-3.5 py-2 rounded-xl text-xs font-mono font-bold border transition-all ${
                  selected === idx
                    ? "bg-indigo-600 text-white border-indigo-400 shadow-md"
                    : "bg-slate-900 text-slate-300 border-slate-800 hover:border-slate-700"
                }`}
              >
                {c.label}
              </button>
            ))}
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div className="p-4 rounded-xl bg-amber-950/15 border border-amber-500/30 space-y-2">
              <div className="flex items-center justify-between">
                <span className="text-xs font-mono font-bold text-amber-300">Igualdad flexible (==)</span>
                {item.loose ? (
                  <CheckCircle2 className="w-4 h-4 text-emerald-400" />
                ) : (
                  <XCircle className="w-4 h-4 text-rose-400" />
                )}
              </div>
              <div className="font-mono text-xs text-slate-300">
                {item.left} == {item.right} →{" "}
                <strong className={item.loose ? "text-emerald-300" : "text-rose-300"}>
                  {String(item.loose)}
                </strong>
              </div>
            </div>

            <div className="p-4 rounded-xl bg-emerald-950/15 border border-emerald-500/30 space-y-2">
              <div className="flex items-center justify-between">
                <span className="text-xs font-mono font-bold text-emerald-300">Igualdad estricta (===)</span>
                {item.strict ? (
                  <CheckCircle2 className="w-4 h-4 text-emerald-400" />
                ) : (
                  <XCircle className="w-4 h-4 text-rose-400" />
                )}
              </div>
              <div className="font-mono text-xs text-slate-300">
                {item.left} === {item.right} →{" "}
                <strong className={item.strict ? "text-emerald-300" : "text-rose-300"}>
                  {String(item.strict)}
                </strong>
              </div>
            </div>
          </div>

          <div className="p-3.5 rounded-xl bg-indigo-950/30 border border-indigo-500/25 flex items-start gap-2.5 text-xs text-indigo-100 leading-relaxed">
            <Sparkles className="w-4 h-4 text-[#A5B4FC] shrink-0 mt-0.5" />
            <span>{item.why}</span>
          </div>
        </div>
      </section>

      {/* Tabla rápida de operadores */}
      <section id="tabla-comparadores" className="grid grid-cols-2 sm:grid-cols-4 gap-3 text-xs">
        {[
          { op: "===", desc: "Idéntico (valor y tipo)" },
          { op: "!==", desc: "Diferente estricto" },
          { op: "< / >", desc: "Menor o mayor que" },
          { op: "<=>", desc: "Nave espacial (-1, 0, 1)" },
        ].map((row) => (
          <div key={row.op} className="p-3.5 rounded-xl bg-slate-900/60 border border-slate-800 space-y-1">
            <code className="text-sm font-mono font-black text-[#A5B4FC]">{row.op}</code>
            <p className="text-[11px] text-slate-300 leading-snug">{row.desc}</p>
          </div>
        ))}
      </section>
    </div>
  );
}
