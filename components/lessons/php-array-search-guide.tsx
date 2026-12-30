"use client";

import { useState } from "react";
import { Search, CheckCircle2, XCircle, Sparkles } from "lucide-react";

const HAYSTACK = [
  { key: 0, label: '0', type: "int", raw: 0 },
  { key: 1, label: '"42"', type: "string", raw: "42" },
  { key: 2, label: '"admin"', type: "string", raw: "admin" },
];

type NeedleKey = "42_int" | "42_str" | "false_bool";

const NEEDLES: Record<NeedleKey, { label: string; value: number | string | boolean; type: string }> = {
  "42_int": { label: "42 (int)", value: 42, type: "int" },
  "42_str": { label: '"42" (string)', value: "42", type: "string" },
  false_bool: { label: "false (bool)", value: false, type: "bool" },
};

export function PhpArraySearchGuide() {
  const [needleKey, setNeedleKey] = useState<NeedleKey>("42_int");
  const [strict, setStrict] = useState(true);
  const [imgError, setImgError] = useState(false);

  const needle = NEEDLES[needleKey];

  const matchesItem = (item: (typeof HAYSTACK)[number]) => {
    if (strict) {
      return item.raw === needle.value;
    }
    if (typeof needle.value === "boolean") {
      return Boolean(item.raw) === needle.value;
    }
    return String(item.raw) === String(needle.value);
  };

  const found = HAYSTACK.find(matchesItem);

  return (
    <div className="space-y-10 my-6">
      <section id="busqueda-segura" className="space-y-5">
        <div className="space-y-2">
          <div className="flex items-center gap-2 text-xs font-medium text-[#A5B4FC]">
            <Search className="w-3.5 h-3.5" />
            <span>Comparación estricta al buscar valores</span>
          </div>
          <h2 className="text-2xl sm:text-3xl font-black text-white tracking-tight leading-tight text-balance">
            in_array y array_search: el tercer parámetro que evita bugs graves
          </h2>
          <p className="text-sm sm:text-base text-slate-300 leading-relaxed max-w-3xl">
            <code className="font-mono text-slate-200">in_array()</code> responde si un valor existe (<code className="font-mono text-emerald-300">bool</code>) y <code className="font-mono text-slate-200">array_search()</code> devuelve su clave (o <code className="font-mono text-rose-300">false</code> si no está). Por defecto ambos comparan de forma <strong className="text-amber-300">laxa (==)</strong>: activa siempre el tercer parámetro <code className="font-mono text-sky-300">true</code> para exigir igualdad de tipo y valor (<code className="font-mono text-sky-300">===</code>).
          </p>
        </div>

        <div className="rounded-2xl overflow-hidden border border-slate-800 bg-[#0b0f19]">
          {imgError ? (
            <div className="aspect-video flex flex-col items-center justify-center gap-2 bg-gradient-to-br from-slate-900 via-sky-950/30 to-slate-950 text-slate-300 p-6 text-center">
              <Search className="w-10 h-10 text-sky-400" />
              <span className="text-sm font-semibold">Escáner óptico de claves y valores en un array</span>
            </div>
          ) : (
            <img
              src="/images/php-array-search.jpg"
              alt="Escena isométrica de una fila de bloques oscuros escaneados por un haz azul que resalta una coincidencia exacta en verde"
              referrerPolicy="no-referrer"
              onError={() => setImgError(true)}
              className="w-full h-auto aspect-video object-cover"
            />
          )}
        </div>
      </section>

      <section id="simulador-busqueda" className="space-y-4">
        <div className="space-y-1">
          <h3 className="text-xl sm:text-2xl font-black text-white tracking-tight">
            Prueba el modo estricto vs laxo
          </h3>
          <p className="text-xs sm:text-sm text-slate-400">
            Array de prueba: <code className="font-mono text-slate-200">[0, &quot;42&quot;, &quot;admin&quot;]</code>
          </p>
        </div>

        <div className="rounded-2xl border border-slate-800 bg-slate-950/90 p-5 sm:p-6 space-y-5">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="flex flex-wrap gap-2">
              {(Object.keys(NEEDLES) as NeedleKey[]).map((k) => (
                <button
                  key={k}
                  type="button"
                  onClick={() => setNeedleKey(k)}
                  className={`px-3 py-2 rounded-lg text-xs font-semibold transition-colors whitespace-nowrap ${
                    needleKey === k
                      ? "bg-[#4F5D95] text-white"
                      : "bg-slate-900 text-slate-300 border border-slate-800 hover:bg-slate-800"
                  }`}
                >
                  Buscar {NEEDLES[k].label}
                </button>
              ))}
            </div>

            <button
              type="button"
              onClick={() => setStrict((s) => !s)}
              className={`px-3.5 py-2 rounded-lg text-xs font-semibold transition-colors whitespace-nowrap ${
                strict
                  ? "bg-emerald-600 text-white"
                  : "bg-amber-600 text-white"
              }`}
            >
              strict: {strict ? "true (===)" : "false (==)"}
            </button>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
            {HAYSTACK.map((item) => {
              const hit = found?.key === item.key;
              return (
                <div
                  key={item.key}
                  className={`p-4 rounded-xl border transition-all space-y-1.5 ${
                    hit
                      ? "bg-emerald-950/35 border-emerald-400 shadow-[0_0_20px_rgba(16,185,129,0.18)]"
                      : "bg-[#0b0f19] border-slate-800"
                  }`}
                >
                  <div className="flex items-center justify-between text-[11px] font-mono">
                    <span className="text-[#A5B4FC]">índice {item.key}</span>
                    <span className="text-slate-500">{item.type}</span>
                  </div>
                  <div className={`font-mono text-base font-black ${hit ? "text-emerald-300" : "text-slate-200"}`}>
                    {item.label}
                  </div>
                </div>
              );
            })}
          </div>

          <div
            className={`p-4 rounded-xl border flex flex-col sm:flex-row sm:items-center justify-between gap-2 font-mono text-xs sm:text-sm ${
              found
                ? "bg-emerald-950/25 border-emerald-500/40 text-emerald-200"
                : "bg-rose-950/25 border-rose-500/40 text-rose-200"
            }`}
          >
            <div className="flex items-center gap-2">
              {found ? (
                <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
              ) : (
                <XCircle className="w-4 h-4 text-rose-400 shrink-0" />
              )}
              <span>
                array_search({needle.type === "string" ? `"${needle.value}"` : String(needle.value)}, $datos, {strict ? "true" : "false"})
              </span>
            </div>
            <span className="font-bold">
              {found ? `→ clave ${found.key} (in_array = true)` : "→ false (no encontrado)"}
            </span>
          </div>

          <div className="pt-3 border-t border-slate-800/70 flex items-start gap-2.5 text-xs text-slate-300 leading-relaxed">
            <Sparkles className="w-4 h-4 text-[#A5B4FC] shrink-0 mt-0.5" />
            <span>
              <strong className="text-white">Trampa clásica con la clave 0:</strong> si <code className="font-mono text-sky-300">array_search()</code> devuelve el índice <code className="font-mono text-amber-300">0</code>, comprueba siempre con <code className="font-mono text-emerald-300">$pos !== false</code>. Si usas <code className="font-mono text-rose-300">if ($pos)</code>, PHP tratará el índice 0 como falso.
            </span>
          </div>
        </div>
      </section>
    </div>
  );
}
