"use client";

import { useState } from "react";
import { Box, ArrowRight, Sparkles } from "lucide-react";

export function PhpFirstFunctionGuide() {
  const [nombre, setNombre] = useState("Elena");
  const [plan, setPlan] = useState<"Básico" | "Pro">("Pro");
  const [imgError, setImgError] = useState(false);

  const salida = `Hola ${nombre}, plan ${plan} activo`;

  return (
    <div className="space-y-10 my-6">
      <section id="maquina-funcion" className="space-y-5">
        <div className="space-y-2">
          <div className="flex items-center gap-2 text-xs font-medium text-[#A5B4FC]">
            <Box className="w-3.5 h-3.5" />
            <span>Encapsular lógica reutilizable</span>
          </div>
          <h2 className="text-2xl sm:text-3xl font-black text-white tracking-tight leading-tight text-balance">
            Una función es una caja de ingeniería con contrato claro
          </h2>
          <p className="text-sm sm:text-base text-slate-300 leading-relaxed max-w-3xl">
            En ingeniería de software evitamos repetir las mismas líneas en diez archivos distintos (<strong className="text-white">principio DRY</strong>: <em>Don&apos;t Repeat Yourself</em>). Una función recibe <strong className="text-sky-300">entradas</strong> (parámetros), ejecuta una única responsabilidad bien definida y devuelve una <strong className="text-emerald-300">salida</strong> predecible con <code className="font-mono text-pink-300">return</code>.
          </p>
        </div>

        <div className="rounded-2xl overflow-hidden border border-slate-800 bg-[#0b0f19]">
          {imgError ? (
            <div className="aspect-video flex flex-col items-center justify-center gap-2 bg-gradient-to-br from-slate-900 via-indigo-950/40 to-slate-950 text-slate-300 p-6 text-center">
              <Box className="w-10 h-10 text-[#A5B4FC]" />
              <span className="text-sm font-semibold">Entrada, transformación y retorno</span>
            </div>
          ) : (
            <img
              src="/images/php-first-function.jpg"
              alt="Unidad modular metálica que recibe esferas de datos azules a la izquierda y emite prismas verdes transformados a la derecha"
              referrerPolicy="no-referrer"
              onError={() => setImgError(true)}
              className="w-full h-auto aspect-video object-cover"
            />
          )}
        </div>
      </section>

      <section id="simulador-funcion" className="space-y-4">
        <div className="space-y-1">
          <h3 className="text-xl sm:text-2xl font-black text-white tracking-tight">
            Alimenta la función y observa su valor de retorno
          </h3>
          <p className="text-xs sm:text-sm text-slate-400">
            Cambia los argumentos sin tocar el interior de la función: la lógica se reutiliza intacta.
          </p>
        </div>

        <div className="rounded-2xl border border-slate-800 bg-slate-950/90 p-5 sm:p-6 space-y-5">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="space-y-1.5">
              <label htmlFor="fn-name-input" className="text-xs font-mono text-sky-300 block">
                $nombre
              </label>
              <input
                id="fn-name-input"
                type="text"
                value={nombre}
                onChange={(e) => setNombre(e.target.value || "Invitado")}
                maxLength={24}
                className="w-full px-3.5 py-2 rounded-lg bg-slate-900 border border-slate-700 text-sm text-white font-mono focus:outline-none focus:border-[#777BB4]"
              />
            </div>

            <div className="space-y-1.5">
              <span className="text-xs font-mono text-sky-300 block">$plan</span>
              <div className="inline-flex p-1 rounded-lg bg-slate-900 border border-slate-800 gap-1">
                {(["Básico", "Pro"] as const).map((p) => (
                  <button
                    key={p}
                    type="button"
                    onClick={() => setPlan(p)}
                    className={`px-4 py-1.5 rounded-md text-xs font-semibold transition-colors whitespace-nowrap ${
                      plan === p ? "bg-[#4F5D95] text-white" : "text-slate-400 hover:text-white"
                    }`}
                  >
                    {p}
                  </button>
                ))}
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-12 gap-3 items-center text-xs font-mono">
            <div className="md:col-span-4 py-3 px-4 rounded-xl bg-slate-900/80 border border-sky-500/30 text-sky-200 truncate">
              (&quot;{nombre}&quot;, &quot;{plan}&quot;)
            </div>
            <div className="hidden md:flex md:col-span-1 justify-center text-slate-500">
              <ArrowRight className="w-4 h-4" />
            </div>
            <div className="md:col-span-3 py-3 px-4 rounded-xl bg-slate-900 border border-indigo-500/40 text-center text-[#A5B4FC] font-semibold">
              crearBienvenida()
            </div>
            <div className="hidden md:flex md:col-span-1 justify-center text-slate-500">
              <ArrowRight className="w-4 h-4" />
            </div>
            <div className="md:col-span-3 py-3 px-4 rounded-xl bg-emerald-950/35 border border-emerald-500/40 text-emerald-300 break-words">
              {salida}
            </div>
          </div>

          <div className="pt-3 border-t border-slate-800/70 flex items-start gap-2.5 text-xs text-slate-300 leading-relaxed">
            <Sparkles className="w-4 h-4 text-[#A5B4FC] shrink-0 mt-0.5" />
            <span>
              <strong className="text-white">Diferencia profesional entre <code className="font-mono text-pink-300">return</code> y <code className="font-mono text-sky-300">echo</code>:</strong> una función que <strong className="text-white">retorna</strong> su valor se puede probar, guardar en variables, transformar o reutilizar en una API. Una función que solo hace <code className="font-mono text-sky-300">echo</code> acopla la lógica a la pantalla.
            </span>
          </div>
        </div>
      </section>
    </div>
  );
}
