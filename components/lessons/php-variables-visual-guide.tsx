"use client";

import { useState } from "react";
import {
  Box,
  Lock,
  Sparkles,
  CheckCircle2,
  XCircle,
  Cpu,
  AlertTriangle,
  RefreshCw,
} from "lucide-react";

const CAFE_OPTIONS = [
  { name: "Espresso", price: 2.5, color: "text-amber-300" },
  { name: "Latte", price: 3.8, color: "text-sky-300" },
  { name: "Capuchino", price: 4.2, color: "text-purple-300" },
];

export function PhpVariablesVisualGuide() {
  const [selectedCafe, setSelectedCafe] = useState(0);
  const [triedMutateConst, setTriedMutateConst] = useState(false);

  const cafe = CAFE_OPTIONS[selectedCafe];
  const iva = 0.21;
  const total = (cafe.price * (1 + iva)).toFixed(2);

  return (
    <div className="space-y-12 my-6">
      {/* 1. ANALOGÍA VISUAL: CAJAS ABIERTAS VS BÓVEDA SELLADA */}
      <section id="cajas-y-boveda" className="space-y-5">
        <div className="space-y-2">
          <span className="inline-flex items-center gap-1.5 text-xs font-mono font-bold uppercase tracking-wider text-amber-300">
            <Box className="w-3.5 h-3.5" />
            <span>Modela la memoria en tu cabeza</span>
          </span>
          <h2 className="text-2xl sm:text-3xl font-black text-white tracking-tight leading-tight">
            Variables son cajas con etiqueta; constantes son reglas grabadas en piedra
          </h2>
          <p className="text-sm sm:text-base text-slate-300 leading-relaxed max-w-3xl">
            Un programa útil necesita recordar cosas mientras piensa: el nombre de quien te visita, el precio de un carrito o el porcentaje de impuestos. En PHP decides con intención qué datos <strong className="text-white">pueden cambiar</strong> (variables con <code className="text-sky-300 font-mono">$</code>) y cuáles <strong className="text-emerald-300">deben permanecer inalterables</strong> (constantes con <code className="text-emerald-300 font-mono">const</code>).
          </p>
        </div>

        <div className="relative rounded-2xl overflow-hidden border border-slate-800/90 bg-[#0b0f19] shadow-2xl">
          <img
            src="/images/php-variables-boxes.jpg"
            alt="Comparación visual: cajas de cristal intercambiables para variables y bóveda sellada para constantes"
            referrerPolicy="no-referrer"
            className="w-full h-auto aspect-video object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#0b0f19]/90 via-transparent to-transparent pointer-events-none" />
          <div className="absolute bottom-3 left-3 right-3 grid grid-cols-2 gap-2.5 text-center">
            <div className="px-2.5 py-1.5 rounded-xl bg-slate-950/85 border border-indigo-500/35 backdrop-blur-md">
              <span className="block text-[10px] sm:text-xs font-bold font-mono text-sky-300">$variable = &quot;cambia&quot;</span>
              <span className="hidden sm:block text-[10px] text-slate-400">Puedes reemplazar su contenido</span>
            </div>
            <div className="px-2.5 py-1.5 rounded-xl bg-slate-950/85 border border-emerald-500/35 backdrop-blur-md">
              <span className="block text-[10px] sm:text-xs font-bold font-mono text-emerald-300">const IVA = 0.21</span>
              <span className="hidden sm:block text-[10px] text-slate-400">Sellada por seguridad</span>
            </div>
          </div>
        </div>
      </section>

      {/* 2. LABORATORIO INTERACTIVO DE MEMORIA */}
      <section id="laboratorio-memoria" className="space-y-4">
        <div className="space-y-1.5">
          <span className="inline-flex items-center gap-1.5 text-xs font-mono font-bold uppercase tracking-wider text-sky-300">
            <Sparkles className="w-3.5 h-3.5" />
            <span>Laboratorio interactivo</span>
          </span>
          <h3 className="text-xl sm:text-2xl font-black text-white tracking-tight">
            Toca los valores y mira qué pasa en la memoria RAM
          </h3>
          <p className="text-sm text-slate-300 leading-relaxed max-w-3xl">
            Imagina que estás programando el ticket de una cafetería. El pedido del cliente cambia cada minuto, pero el impuesto fiscal no debería alterarse por accidente en medio del cálculo.
          </p>
        </div>

        <div className="rounded-2xl border border-slate-800 bg-slate-950/85 p-4 sm:p-6 shadow-2xl space-y-5">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
            {/* Variable mutable */}
            <div className="p-4 rounded-2xl bg-indigo-950/20 border border-indigo-500/30 space-y-3">
              <div className="flex items-center justify-between gap-2">
                <span className="inline-flex items-center gap-1.5 text-xs font-mono font-bold text-sky-300">
                  <RefreshCw className="w-3.5 h-3.5" />
                  <span>Variable mutable</span>
                </span>
                <code className="text-[11px] font-mono text-slate-400">$bebida</code>
              </div>

              <div className="flex flex-wrap gap-2">
                {CAFE_OPTIONS.map((item, idx) => (
                  <button
                    key={item.name}
                    type="button"
                    onClick={() => {
                      setSelectedCafe(idx);
                      setTriedMutateConst(false);
                    }}
                    className={`px-3 py-1.5 rounded-xl text-xs font-bold border transition-all ${
                      selectedCafe === idx
                        ? "bg-indigo-600 text-white border-indigo-400 shadow-md"
                        : "bg-slate-900 text-slate-300 border-slate-800 hover:border-slate-700"
                    }`}
                  >
                    {item.name} (${item.price.toFixed(2)})
                  </button>
                ))}
              </div>

              <div className="p-3.5 rounded-xl bg-[#080d1a] border border-slate-800 font-mono text-xs space-y-1">
                <div>
                  <span className="text-sky-300">$bebida</span> ={" "}
                  <span className="text-emerald-300">&quot;{cafe.name}&quot;</span>;
                </div>
                <div>
                  <span className="text-sky-300">$precio</span> ={" "}
                  <span className="text-amber-300">{cafe.price.toFixed(2)}</span>;
                </div>
              </div>
            </div>

            {/* Constante inmutable */}
            <div className="p-4 rounded-2xl bg-emerald-950/20 border border-emerald-500/30 space-y-3 flex flex-col justify-between">
              <div className="space-y-3">
                <div className="flex items-center justify-between gap-2">
                  <span className="inline-flex items-center gap-1.5 text-xs font-mono font-bold text-emerald-300">
                    <Lock className="w-3.5 h-3.5" />
                    <span>Constante sellada</span>
                  </span>
                  <code className="text-[11px] font-mono text-slate-400">IVA</code>
                </div>

                <div className="p-3.5 rounded-xl bg-[#061410] border border-emerald-500/25 font-mono text-xs">
                  <span className="text-pink-400 font-bold">const</span>{" "}
                  <span className="text-emerald-300 font-bold">IVA</span> ={" "}
                  <span className="text-amber-300">0.21</span>;
                </div>
              </div>

              <button
                type="button"
                onClick={() => setTriedMutateConst(true)}
                className="w-full px-3 py-2 rounded-xl bg-slate-900 hover:bg-rose-950/40 border border-slate-700 hover:border-rose-500/40 text-xs font-semibold text-slate-300 hover:text-rose-200 transition-colors"
              >
                Intentar cambiar IVA = 0.05
              </button>

              {triedMutateConst && (
                <div className="flex items-start gap-2 p-2.5 rounded-xl bg-rose-950/40 border border-rose-500/35 text-[11px] text-rose-200">
                  <AlertTriangle className="w-3.5 h-3.5 text-rose-400 shrink-0 mt-0.5" />
                  <span>
                    <strong>Parse error:</strong> PHP protege tu constante. Una vez definida, nadie (ni tú por descuido en la línea 400) puede sobrescribirla.
                  </span>
                </div>
              )}
            </div>
          </div>

          {/* Resultado calculado en vivo */}
          <div className="p-4 rounded-xl bg-slate-900/90 border border-slate-800 flex flex-col sm:flex-row sm:items-center justify-between gap-2">
            <div className="font-mono text-xs text-slate-300">
              <span className="text-pink-400">echo</span>{" "}
              <span className="text-emerald-300">&quot;Total por {cafe.name}: \${total}&quot;</span>;
            </div>
            <span className={`font-mono text-sm font-black ${cafe.color}`}>
              Total por {cafe.name}: ${total}
            </span>
          </div>
        </div>
      </section>

      {/* 3. CÓMO VIVEN EN LA MEMORIA RAM */}
      <section id="memoria-ram" className="space-y-4">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-5 items-center rounded-2xl border border-indigo-500/25 bg-slate-900/45 p-4 sm:p-6">
          <div className="md:col-span-5 space-y-2.5">
            <span className="inline-flex items-center gap-1.5 text-xs font-mono font-bold uppercase tracking-wider text-purple-300">
              <Cpu className="w-3.5 h-3.5" />
              <span>Perspectiva intelectual</span>
            </span>
            <h3 className="text-lg sm:text-xl font-black text-white tracking-tight leading-snug">
              Una variable no guarda magia: apunta a un estante temporal en RAM
            </h3>
            <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
              Cuando una petición llega al servidor, PHP reserva pequeños compartimentos en memoria RAM, ejecuta tus cálculos en milisegundos y —en cuanto envía el HTML— <strong className="text-white">libera todos esos estantes</strong> para atender al siguiente usuario. Por eso las variables no sobreviven solas de una recarga a otra.
            </p>
          </div>
          <div className="md:col-span-7 rounded-xl overflow-hidden border border-slate-800 bg-[#0b0f19] shadow-xl">
            <img
              src="/images/php-memory-ram.jpg"
              alt="Estantes de memoria RAM con esferas de datos conectadas por hilos de luz índigo"
              referrerPolicy="no-referrer"
              className="w-full h-auto aspect-video object-cover"
            />
          </div>
        </div>
      </section>

      {/* 4. REGLAS PARA NOMBRAR BIEN (BUENAS VS MALAS) */}
      <section id="reglas-nombres" className="space-y-4">
        <div className="space-y-1">
          <h3 className="text-xl sm:text-2xl font-black text-white tracking-tight">
            Nombrar bien es escribir para otros humanos
          </h3>
          <p className="text-sm text-slate-300 max-w-3xl">
            La computadora entiende cualquier nombre válido; quien sufrirá dentro de tres meses eres tú mismo (o tu equipo). PHP distingue mayúsculas y minúsculas (<code className="text-white font-mono">$edad !== $Edad</code>).
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs font-mono">
          <div className="p-4 rounded-2xl bg-emerald-950/15 border border-emerald-500/30 space-y-2.5">
            <div className="flex items-center gap-2 font-sans text-xs font-bold text-emerald-300">
              <CheckCircle2 className="w-4 h-4" />
              <span>Nombres claros y válidos</span>
            </div>
            <div className="space-y-1.5 text-emerald-200">
              <div>$nombreUsuario = &quot;Lucía&quot;;</div>
              <div>$totalCarrito = 49.90;</div>
              <div>const MAX_INTENTOS = 3;</div>
              <div>define(&quot;APP_NAME&quot;, &quot;Aprende PHP&quot;);</div>
            </div>
          </div>

          <div className="p-4 rounded-2xl bg-rose-950/15 border border-rose-500/30 space-y-2.5">
            <div className="flex items-center gap-2 font-sans text-xs font-bold text-rose-300">
              <XCircle className="w-4 h-4" />
              <span>Errores o malas prácticas</span>
            </div>
            <div className="space-y-1.5 text-rose-200">
              <div>$2nombre = &quot;Error&quot;; <span className="text-slate-400">// no inicia con número</span></div>
              <div>$precio total = 10; <span className="text-slate-400">// sin espacios</span></div>
              <div>$x1 = 49.90; <span className="text-slate-400">// ¿qué significa x1?</span></div>
              <div>$iva = 0.21; <span className="text-slate-400">// mejor const IVA</span></div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
