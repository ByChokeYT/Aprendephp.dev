"use client";

import { useState } from "react";
import { Repeat, Play, RotateCcw, StepForward, Sparkles } from "lucide-react";

export function PhpWhileGuide() {
  const [limite, setLimite] = useState(4);
  const [contador, setContador] = useState(1);
  const [historial, setHistorial] = useState<number[]>([]);
  const [imgError, setImgError] = useState(false);

  const condicionActiva = contador <= limite;

  const darPaso = () => {
    if (!condicionActiva) return;
    setHistorial((prev) => [...prev, contador]);
    setContador((c) => c + 1);
  };

  const ejecutarTodo = () => {
    const pasos: number[] = [];
    for (let i = 1; i <= limite; i++) pasos.push(i);
    setHistorial(pasos);
    setContador(limite + 1);
  };

  const reiniciar = (nuevoLimite?: number) => {
    if (typeof nuevoLimite === "number") setLimite(nuevoLimite);
    setContador(1);
    setHistorial([]);
  };

  return (
    <div className="space-y-10 my-6">
      <section id="orbita-while" className="space-y-5">
        <div className="space-y-2">
          <div className="flex items-center gap-2 text-xs font-medium text-[#A5B4FC]">
            <Repeat className="w-3.5 h-3.5" />
            <span>Repetición con aduana previa</span>
          </div>
          <h2 className="text-2xl sm:text-3xl font-black text-white tracking-tight leading-tight text-balance">
            Repetir mientras una condición siga siendo cierta
          </h2>
          <p className="text-sm sm:text-base text-slate-300 leading-relaxed max-w-3xl">
            Piensa en <code className="text-emerald-300 font-mono">while</code> como un sensor en la entrada de una pista circular: <strong className="text-white">antes de dar cada vuelta</strong>, pregunta si se cumple la condición. Si es falsa desde el inicio, no se da ni una sola vuelta.
          </p>
        </div>

        <div className="rounded-2xl overflow-hidden border border-slate-800 bg-[#0b0f19]">
          {imgError ? (
            <div className="aspect-video flex flex-col items-center justify-center gap-2 bg-gradient-to-br from-slate-900 via-indigo-950/40 to-slate-950 text-slate-300 p-6 text-center">
              <Repeat className="w-10 h-10 text-[#A5B4FC]" />
              <span className="text-sm font-semibold">Órbita controlada del bucle while</span>
            </div>
          ) : (
            <img
              src="/images/php-while-orbit.jpg"
              alt="Anillo metálico circular con un pulso de luz índigo atravesando un sensor óptico superior antes de volver a orbitar"
              referrerPolicy="no-referrer"
              onError={() => setImgError(true)}
              className="w-full h-auto aspect-video object-cover"
            />
          )}
        </div>
      </section>

      <section id="simulador-while" className="space-y-4">
        <div className="space-y-1">
          <h3 className="text-xl sm:text-2xl font-black text-white tracking-tight">
            Avanza vuelta a vuelta por el bucle while
          </h3>
          <p className="text-xs sm:text-sm text-slate-400">
            Cambia el límite o avanza manualmente para ver el instante exacto en que la condición se detiene.
          </p>
        </div>

        <div className="rounded-2xl border border-slate-800 bg-slate-950/90 p-5 sm:p-6 space-y-5">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div className="space-y-1.5 flex-1">
              <div className="flex items-center justify-between text-xs">
                <label htmlFor="while-limit" className="font-mono font-semibold text-slate-200">
                  Límite de vueltas ($limite)
                </label>
                <span className="font-mono tabular-nums font-bold text-white">{limite}</span>
              </div>
              <input
                id="while-limit"
                type="range"
                min={0}
                max={6}
                value={limite}
                onChange={(e) => reiniciar(Number(e.target.value))}
                className="w-full accent-[#777BB4] cursor-pointer"
              />
            </div>

            <div className="flex items-center gap-2 shrink-0">
              <button
                type="button"
                onClick={darPaso}
                disabled={!condicionActiva}
                className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg text-xs font-semibold bg-[#4F5D95] hover:bg-[#6271ab] text-white transition-colors disabled:opacity-40 whitespace-nowrap"
              >
                <StepForward className="w-3.5 h-3.5" />
                <span>Siguiente vuelta</span>
              </button>
              <button
                type="button"
                onClick={ejecutarTodo}
                disabled={!condicionActiva}
                className="inline-flex items-center gap-1.5 px-3 py-2 rounded-lg text-xs font-semibold bg-slate-800 hover:bg-slate-700 text-slate-200 transition-colors disabled:opacity-40 whitespace-nowrap"
              >
                <Play className="w-3.5 h-3.5" />
                <span>Ejecutar</span>
              </button>
              <button
                type="button"
                onClick={() => reiniciar()}
                aria-label="Reiniciar simulación"
                className="p-2 rounded-lg bg-slate-900 hover:bg-slate-800 text-slate-300 border border-slate-800 transition-colors"
              >
                <RotateCcw className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 text-xs font-mono">
            <div className="py-3 px-4 rounded-xl bg-slate-900/70 border border-slate-800 flex items-center justify-between">
              <span className="text-slate-400">$contador</span>
              <span className="text-white font-bold tabular-nums">{contador}</span>
            </div>
            <div className="py-3 px-4 rounded-xl bg-slate-900/70 border border-slate-800 flex items-center justify-between sm:col-span-2">
              <span className="text-slate-300">while ($contador &lt;= {limite})</span>
              <span className={`font-sans font-semibold ${condicionActiva ? "text-emerald-300" : "text-amber-300"}`}>
                {condicionActiva ? "Verdadero · entra" : "Falso · se detiene"}
              </span>
            </div>
          </div>

          <div className="pt-3 border-t border-slate-800 space-y-2">
            <span className="text-xs text-slate-400 block">
              Salida acumulada ({historial.length} {historial.length === 1 ? "ejecución" : "ejecuciones"})
            </span>
            <div className="min-h-10 font-mono text-sm text-emerald-300">
              {historial.length === 0 ? (
                <span className="text-slate-500 text-xs font-sans">
                  {limite === 0
                    ? "Con límite 0, la condición 1 <= 0 es falsa desde el inicio y no imprime nada."
                    : "Pulsa \"Siguiente vuelta\" o \"Ejecutar\" para recorrer el bucle."}
                </span>
              ) : (
                <span className="tabular-nums">{historial.join(" · ")}</span>
              )}
            </div>
          </div>

          <div className="pt-3 border-t border-slate-800/70 flex items-start gap-2.5 text-xs text-slate-300 leading-relaxed">
            <Sparkles className="w-4 h-4 text-[#A5B4FC] shrink-0 mt-0.5" />
            <span>
              <strong className="text-white">El peligro del bucle infinito:</strong> si olvidas actualizar la variable dentro del bloque (<code className="font-mono text-[#A5B4FC]">$contador++;</code>), la pregunta siempre responderá verdadero y el servidor quedará atrapado dando vueltas sin parar.
            </span>
          </div>
        </div>
      </section>
    </div>
  );
}
