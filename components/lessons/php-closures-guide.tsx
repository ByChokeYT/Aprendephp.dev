"use client";

import { useState } from "react";
import { Lock, Sparkles } from "lucide-react";

export function PhpClosuresGuide() {
  const [ivaInicial, setIvaInicial] = useState(21);
  const [ivaDespues, setIvaDespues] = useState(10);
  const [precio, setPrecio] = useState(100);
  const [imgError, setImgError] = useState(false);

  const totalCapturado = Math.round(precio * (1 + ivaInicial / 100) * 100) / 100;

  return (
    <div className="space-y-10 my-6">
      <section id="capsula-closure" className="space-y-5">
        <div className="space-y-2">
          <div className="flex items-center gap-2 text-xs font-medium text-[#A5B4FC]">
            <Lock className="w-3.5 h-3.5" />
            <span>Funciones como valores de primera clase</span>
          </div>
          <h2 className="text-2xl sm:text-3xl font-black text-white tracking-tight leading-tight text-balance">
            Closures: una función que lleva su propia mochila de memoria
          </h2>
          <p className="text-sm sm:text-base text-slate-300 leading-relaxed max-w-3xl">
            En PHP puedes guardar una función sin nombre dentro de una variable y pasarla a otras funciones (por ejemplo, en <code className="font-mono text-sky-300">array_map</code> o middleware). Cuando necesita recordar una variable externa del momento en que nació, la encapsula explícitamente con <code className="font-mono text-purple-300">use ($variable)</code>.
          </p>
        </div>

        <div className="rounded-2xl overflow-hidden border border-slate-800 bg-[#0b0f19]">
          {imgError ? (
            <div className="aspect-video flex flex-col items-center justify-center gap-2 bg-gradient-to-br from-slate-900 via-indigo-950/40 to-slate-950 text-slate-300 p-6 text-center">
              <Lock className="w-10 h-10 text-[#A5B4FC]" />
              <span className="text-sm font-semibold">Closure encapsulando memoria externa</span>
            </div>
          ) : (
            <img
              src="/images/php-closures-capsule.jpg"
              alt="Cápsula esférica de vidrio esmerilado que guarda dos cristales índigo en su interior dentro de un anillo metálico"
              referrerPolicy="no-referrer"
              onError={() => setImgError(true)}
              className="w-full h-auto aspect-video object-cover"
            />
          )}
        </div>
      </section>

      <section id="simulador-closure" className="space-y-4">
        <div className="space-y-1">
          <h3 className="text-xl sm:text-2xl font-black text-white tracking-tight">
            Comprueba qué guarda <code className="font-mono text-purple-300">use ($iva)</code> por valor
          </h3>
          <p className="text-xs sm:text-sm text-slate-400">
            Cambia <code className="font-mono text-slate-200">$iva</code> después de crear el closure: la cápsula conserva una foto del valor original.
          </p>
        </div>

        <div className="rounded-2xl border border-slate-800 bg-slate-950/90 p-5 sm:p-6 space-y-5">
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <div className="space-y-1.5">
              <div className="flex justify-between text-xs">
                <label htmlFor="iva-init" className="text-indigo-300 font-mono">$iva al nacer</label>
                <span className="font-mono tabular-nums text-white">{ivaInicial}%</span>
              </div>
              <input
                id="iva-init"
                type="range"
                min={0}
                max={25}
                value={ivaInicial}
                onChange={(e) => setIvaInicial(Number(e.target.value))}
                className="w-full accent-indigo-400 cursor-pointer"
              />
            </div>

            <div className="space-y-1.5">
              <div className="flex justify-between text-xs">
                <label htmlFor="iva-later" className="text-amber-300 font-mono">$iva cambiado después</label>
                <span className="font-mono tabular-nums text-white">{ivaDespues}%</span>
              </div>
              <input
                id="iva-later"
                type="range"
                min={0}
                max={25}
                value={ivaDespues}
                onChange={(e) => setIvaDespues(Number(e.target.value))}
                className="w-full accent-amber-400 cursor-pointer"
              />
            </div>

            <div className="space-y-1.5">
              <div className="flex justify-between text-xs">
                <label htmlFor="closure-price" className="text-sky-300 font-mono">$precio</label>
                <span className="font-mono tabular-nums text-white">{precio} €</span>
              </div>
              <input
                id="closure-price"
                type="range"
                min={10}
                max={500}
                step={10}
                value={precio}
                onChange={(e) => setPrecio(Number(e.target.value))}
                className="w-full accent-sky-400 cursor-pointer"
              />
            </div>
          </div>

          <pre className="p-4 rounded-xl bg-[#080d1a] border border-slate-800 font-mono text-xs sm:text-sm text-slate-200 overflow-x-auto leading-relaxed">
            <code>{`$iva = ${ivaInicial};\n$conIva = function (float $p) use ($iva): float {\n    return $p * (1 + $iva / 100);\n};\n$iva = ${ivaDespues}; // Fuera cambió, pero la cápsula recuerda ${ivaInicial}%\necho $conIva(${precio}); // → ${totalCapturado}`}</code>
          </pre>

          <div className="pt-3 border-t border-slate-800 flex flex-col sm:flex-row sm:items-center justify-between gap-2 text-xs sm:text-sm">
            <span className="text-slate-400">Resultado real devuelto por el closure</span>
            <span className="font-mono font-bold text-emerald-300 tabular-nums">
              {totalCapturado} € (usando {ivaInicial}%)
            </span>
          </div>

          <div className="pt-3 border-t border-slate-800/70 flex items-start gap-2.5 text-xs text-slate-300 leading-relaxed">
            <Sparkles className="w-4 h-4 text-[#A5B4FC] shrink-0 mt-0.5" />
            <span>
              <strong className="text-white">¿Y si quisieras modificarla?</strong> Al escribir <code className="font-mono text-[#A5B4FC]">use (&amp;$contador)</code> con referencia, el closure comparte la variable real en lugar de una copia. Úsalo con moderación porque dificulta rastrear mutaciones.
            </span>
          </div>
        </div>
      </section>
    </div>
  );
}
