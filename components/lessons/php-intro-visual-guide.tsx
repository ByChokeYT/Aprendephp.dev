"use client";

import { useState } from "react";
import {
  UtensilsCrossed,
  Globe,
  ArrowLeftRight,
  ChefHat,
  ShieldCheck,
  Clock,
  Sparkles,
  Lock,
  Eye,
  Code2,
  Database,
  Server,
  Monitor,
  Layers,
} from "lucide-react";

const TIMELINE = [
  {
    year: "1994",
    title: "Un problema humano y real",
    desc: "Rasmus Lerdorf escribió unos pequeños scripts en C para saber quién visitaba su currículum online. No buscaba inventar un lenguaje mundial: solo resolver una necesidad concreta con elegancia.",
    accent: "text-amber-300 border-amber-500/30 bg-amber-500/10",
  },
  {
    year: "2004",
    title: "Nace la madurez (PHP 5)",
    desc: "Con el motor Zend Engine II y un modelo real de programación orientada a objetos, PHP pasó de scripts sueltos a sostener aplicaciones enteras de arquitectura seria.",
    accent: "text-sky-300 border-sky-500/30 bg-sky-500/10",
  },
  {
    year: "2015",
    title: "La revolución silenciosa (PHP 7)",
    desc: "Reescribir el núcleo duplicó la velocidad y redujo la memoria a la mitad. Fue la respuesta técnica más contundente a años de mitos sobre el rendimiento.",
    accent: "text-purple-300 border-purple-500/30 bg-purple-500/10",
  },
  {
    year: "Hoy",
    title: "PHP 8.3 moderno",
    desc: "Tipado estricto, expresiones match, enums respaldados, compilador JIT y un ecosistema de nivel mundial con Composer y Laravel.",
    accent: "text-emerald-300 border-emerald-500/30 bg-emerald-500/10",
  },
];

export function PhpIntroVisualGuide() {
  const [inspectMode, setInspectMode] = useState<"server" | "browser">("server");

  return (
    <div className="space-y-12 my-6">
      {/* 1. LA ANALOGÍA DEL RESTAURANTE */}
      <section id="analogia-restaurante" className="space-y-5">
        <div className="space-y-2">
          <span className="inline-flex items-center gap-1.5 text-xs font-mono font-bold uppercase tracking-wider text-amber-300">
            <UtensilsCrossed className="w-3.5 h-3.5" />
            <span>Para entenderlo de verdad, no memorizarlo</span>
          </span>
          <h2 className="text-2xl sm:text-3xl font-black text-white tracking-tight leading-tight">
            Piensa en una página web como un buen restaurante
          </h2>
          <p className="text-sm sm:text-base text-slate-300 leading-relaxed max-w-3xl">
            Cuando te sientas a comer, no entras a la cocina a prender la estufa ni ves el cuaderno donde el chef guarda sus recetas secretas. Tú <strong className="text-white">pides un plato</strong>, ocurre un proceso invisible tras la puerta, y recibes el resultado servido en tu mesa. Así exactamente funciona <strong className="text-[#A5B4FC]">PHP</strong>.
          </p>
        </div>

        {/* Ilustración con etiquetas nítidas en español */}
        <div className="relative rounded-2xl overflow-hidden border border-slate-800/90 bg-[#0b0f19] shadow-2xl">
          <img
            src="/images/php-restaurant-analogy.jpg"
            alt="Analogía del restaurante: cliente en su mesa, ventanilla HTTP y cocina del servidor PHP"
            referrerPolicy="no-referrer"
            className="w-full h-auto aspect-video object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#0b0f19]/90 via-transparent to-transparent pointer-events-none" />

          {/* Etiquetas inferiores limpias sobre la imagen */}
          <div className="absolute bottom-3 left-3 right-3 grid grid-cols-3 gap-2 text-center">
            <div className="px-2 py-1.5 rounded-xl bg-slate-950/85 border border-amber-500/30 backdrop-blur-md">
              <span className="block text-[10px] sm:text-xs font-bold text-amber-300 truncate">1. Cliente</span>
              <span className="hidden sm:block text-[10px] text-slate-400">Navegador</span>
            </div>
            <div className="px-2 py-1.5 rounded-xl bg-slate-950/85 border border-indigo-500/30 backdrop-blur-md">
              <span className="block text-[10px] sm:text-xs font-bold text-[#A5B4FC] truncate">2. Ventanilla</span>
              <span className="hidden sm:block text-[10px] text-slate-400">Petición HTTP</span>
            </div>
            <div className="px-2 py-1.5 rounded-xl bg-slate-950/85 border border-emerald-500/30 backdrop-blur-md">
              <span className="block text-[10px] sm:text-xs font-bold text-emerald-300 truncate">3. Cocina PHP</span>
              <span className="hidden sm:block text-[10px] text-slate-400">Servidor privado</span>
            </div>
          </div>
        </div>

        {/* Desglose humano en 3 tarjetas */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div className="p-4 sm:p-5 rounded-2xl bg-slate-900/60 border border-slate-800/80 space-y-2">
            <div className="w-9 h-9 rounded-xl bg-amber-500/15 border border-amber-500/30 text-amber-300 flex items-center justify-center">
              <Globe className="w-4 h-4" />
            </div>
            <h3 className="text-sm font-bold text-white">El salón (Navegador)</h3>
            <p className="text-xs sm:text-[13px] text-slate-300 leading-relaxed">
              Es tu pantalla (Chrome, Safari, móvil). Ahí viven <strong className="text-white">HTML, CSS y JavaScript</strong>: lo visual, lo que puedes tocar e inspeccionar con F12.
            </p>
          </div>

          <div className="p-4 sm:p-5 rounded-2xl bg-slate-900/60 border border-slate-800/80 space-y-2">
            <div className="w-9 h-9 rounded-xl bg-indigo-500/15 border border-indigo-500/30 text-[#A5B4FC] flex items-center justify-center">
              <ArrowLeftRight className="w-4 h-4" />
            </div>
            <h3 className="text-sm font-bold text-white">La ventanilla (HTTP)</h3>
            <p className="text-xs sm:text-[13px] text-slate-300 leading-relaxed">
              Cada vez que abres una URL viaja una <strong className="text-white">comanda</strong> al servidor y, milisegundos después, vuelve el plato terminado en forma de HTML.
            </p>
          </div>

          <div className="p-4 sm:p-5 rounded-2xl bg-slate-900/60 border border-slate-800/80 space-y-2">
            <div className="w-9 h-9 rounded-xl bg-emerald-500/15 border border-emerald-500/30 text-emerald-300 flex items-center justify-center">
              <ChefHat className="w-4 h-4" />
            </div>
            <h3 className="text-sm font-bold text-white">La cocina (PHP)</h3>
            <p className="text-xs sm:text-[13px] text-slate-300 leading-relaxed">
              Aquí PHP consulta la base de datos, decide quién tiene permiso y cocina la respuesta. <strong className="text-emerald-300">Nadie afuera ve tus ingredientes ni tu receta.</strong>
            </p>
          </div>
        </div>
      </section>

      {/* 2. DIAGRAMA ARQUITECTÓNICO: LA FRONTERA DE SEGURIDAD */}
      <section id="diagrama-arquitectura" className="space-y-4">
        <div className="space-y-1.5">
          <span className="inline-flex items-center gap-1.5 text-xs font-mono font-bold uppercase tracking-wider text-emerald-400">
            <Layers className="w-3.5 h-3.5" />
            <span>Diagrama mental</span>
          </span>
          <h3 className="text-xl sm:text-2xl font-black text-white tracking-tight">
            La frontera invisible que protege tu código
          </h3>
          <p className="text-sm text-slate-300 leading-relaxed max-w-3xl">
            En arquitectura web existe una línea sagrada: lo que vive en el dispositivo del usuario (que cualquiera puede leer o modificar) y lo que permanece bajo tu control en el servidor.
          </p>
        </div>

        <div className="rounded-2xl border border-slate-800 bg-slate-950/80 p-4 sm:p-6 shadow-2xl space-y-4">
          <div className="grid grid-cols-1 lg:grid-cols-[1fr_auto_1.5fr] gap-4 items-stretch">
            {/* ZONA CLIENTE */}
            <div className="rounded-2xl border border-sky-500/30 bg-sky-950/15 p-4 flex flex-col justify-between gap-4">
              <div className="space-y-1">
                <span className="inline-flex items-center gap-1.5 px-2 py-0.5 rounded bg-sky-500/15 text-sky-300 text-[10px] font-mono font-bold uppercase">
                  <Eye className="w-3 h-3" />
                  <span>Zona pública · Cliente</span>
                </span>
                <p className="text-xs text-slate-400">Visible en F12 / Ver código fuente</p>
              </div>

              <div className="rounded-xl bg-slate-900/90 border border-slate-800 p-3.5 flex items-center gap-3">
                <div className="p-2.5 rounded-xl bg-sky-500/15 text-sky-300 shrink-0">
                  <Monitor className="w-5 h-5" />
                </div>
                <div className="min-w-0">
                  <div className="text-sm font-bold text-white">Navegador del usuario</div>
                  <div className="text-[11px] font-mono text-sky-300">HTML · CSS · JavaScript</div>
                </div>
              </div>
            </div>

            {/* FRONTERA HTTP */}
            <div className="flex lg:flex-col items-center justify-center gap-2 py-1 lg:px-2">
              <div className="h-px w-full lg:h-full lg:w-px border-t lg:border-t-0 lg:border-l border-dashed border-emerald-500/50" />
              <div className="px-2.5 py-1.5 rounded-xl bg-slate-900 border border-emerald-500/40 text-center shrink-0">
                <span className="flex items-center gap-1 text-[10px] font-mono font-bold text-emerald-300 whitespace-nowrap">
                  <ShieldCheck className="w-3.5 h-3.5" />
                  <span>Frontera HTTP</span>
                </span>
                <span className="block text-[9px] text-slate-400 font-mono">Solo cruza HTML</span>
              </div>
              <div className="h-px w-full lg:h-full lg:w-px border-t lg:border-t-0 lg:border-l border-dashed border-emerald-500/50" />
            </div>

            {/* ZONA SERVIDOR */}
            <div className="rounded-2xl border border-indigo-500/35 bg-indigo-950/15 p-4 flex flex-col justify-between gap-4">
              <div className="space-y-1">
                <span className="inline-flex items-center gap-1.5 px-2 py-0.5 rounded bg-indigo-500/20 text-[#A5B4FC] text-[10px] font-mono font-bold uppercase">
                  <Lock className="w-3 h-3" />
                  <span>Zona privada · Servidor</span>
                </span>
                <p className="text-xs text-slate-400">Oculto tras tu cortafuegos</p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
                <div className="rounded-xl bg-slate-900/90 border border-slate-800 p-3 text-center space-y-1.5">
                  <Server className="w-5 h-5 text-indigo-400 mx-auto" />
                  <div className="text-xs font-bold text-white">Nginx / Apache</div>
                  <div className="text-[10px] text-slate-400">Recibe la ruta .php</div>
                </div>

                <div className="rounded-xl bg-indigo-950/70 border border-indigo-500/40 p-3 text-center space-y-1.5">
                  <Code2 className="w-5 h-5 text-[#A5B4FC] mx-auto" />
                  <div className="text-xs font-bold text-white">Motor PHP 8.3</div>
                  <div className="text-[10px] text-indigo-200/80">Ejecuta tu lógica</div>
                </div>

                <div className="rounded-xl bg-slate-900/90 border border-slate-800 p-3 text-center space-y-1.5">
                  <Database className="w-5 h-5 text-emerald-400 mx-auto" />
                  <div className="text-xs font-bold text-white">Base de datos</div>
                  <div className="text-[10px] text-slate-400">Claves y registros</div>
                </div>
              </div>
            </div>
          </div>

          {/* Toggle rápido: ¿Qué viaja realmente por Internet? */}
          <div className="pt-4 border-t border-slate-800/80 space-y-3">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
              <span className="text-xs font-semibold text-slate-300">
                Haz la prueba: compara el mismo archivo en dos realidades
              </span>
              <div className="inline-flex p-1 rounded-xl bg-slate-900 border border-slate-800 self-start sm:self-auto">
                <button
                  type="button"
                  onClick={() => setInspectMode("server")}
                  className={`px-3 py-1.5 rounded-lg text-[11px] font-bold transition-colors ${
                    inspectMode === "server"
                      ? "bg-indigo-600 text-white"
                      : "text-slate-400 hover:text-white"
                  }`}
                >
                  En tu servidor
                </button>
                <button
                  type="button"
                  onClick={() => setInspectMode("browser")}
                  className={`px-3 py-1.5 rounded-lg text-[11px] font-bold transition-colors ${
                    inspectMode === "browser"
                      ? "bg-emerald-600 text-white"
                      : "text-slate-400 hover:text-white"
                  }`}
                >
                  En el navegador
                </button>
              </div>
            </div>

            {inspectMode === "server" ? (
              <div className="p-3.5 sm:p-4 rounded-xl bg-[#080d1a] border border-indigo-500/30 font-mono text-xs text-indigo-200 overflow-x-auto">
                <pre className="whitespace-pre-wrap">{`<?php
$claveSecreta = "sk_live_9842..."; // Nunca sale de aquí
$usuario = "Elena";
echo "<h2>Hola, $usuario</h2>";
?>`}</pre>
              </div>
            ) : (
              <div className="p-3.5 sm:p-4 rounded-xl bg-[#061410] border border-emerald-500/30 font-mono text-xs text-emerald-300 overflow-x-auto">
                <pre className="whitespace-pre-wrap">{`<h2>Hola, Elena</h2>`}</pre>
                <p className="font-sans text-[11px] text-emerald-200/80 mt-2">
                  Ni rastro de <code className="text-white">$claveSecreta</code>, ni del <code className="text-white">if</code>, ni de las etiquetas <code className="text-white">&lt;?php ?&gt;</code>.
                </p>
              </div>
            )}
          </div>
        </div>
      </section>

      {/* 3. HISTORIA HUMANA E INTELECTUAL: DE 1994 A HOY */}
      <section id="nota-programar" className="space-y-5">
        <div className="space-y-2">
          <span className="inline-flex items-center gap-1.5 text-xs font-mono font-bold uppercase tracking-wider text-[#A5B4FC]">
            <Clock className="w-3.5 h-3.5" />
            <span>Contexto e historia</span>
          </span>
          <h3 className="text-xl sm:text-2xl font-black text-white tracking-tight">
            De un pequeño diario de visitas en 1994 a sostener media web
          </h3>
          <p className="text-sm sm:text-base text-slate-300 leading-relaxed max-w-3xl">
            En tecnología solemos pensar que lo nuevo siempre desplaza a lo veterano. PHP demuestra lo contrario: <strong className="text-white">el pragmatismo bien diseñado sobrevive a las modas</strong>. Nació para resolver un problema humano y evolucionó escuchando a millones de desarrolladores.
          </p>
        </div>

        <div className="rounded-2xl overflow-hidden border border-slate-800/90 bg-[#0b0f19] shadow-2xl">
          <img
            src="/images/php-history-1994.jpg"
            alt="Evolución de PHP desde un escritorio de 1994 hasta la web moderna"
            referrerPolicy="no-referrer"
            className="w-full h-auto aspect-video object-cover"
          />
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3.5">
          {TIMELINE.map((item) => (
            <div
              key={item.year}
              className="p-4 rounded-2xl bg-slate-900/55 border border-slate-800/80 space-y-2 flex flex-col"
            >
              <span className={`self-start px-2.5 py-0.5 rounded-full text-xs font-mono font-bold border ${item.accent}`}>
                {item.year}
              </span>
              <h4 className="text-sm font-bold text-white leading-snug">{item.title}</h4>
              <p className="text-xs text-slate-300 leading-relaxed">{item.desc}</p>
            </div>
          ))}
        </div>

        <blockquote className="border-l-4 border-[#A5B4FC] bg-indigo-950/25 px-4 sm:px-5 py-3.5 rounded-r-2xl text-xs sm:text-sm text-slate-200 italic leading-relaxed">
          &ldquo;No disfruto programar solo por programar; disfruto resolver problemas reales de las personas.&rdquo;
          <span className="block not-italic font-mono text-[11px] text-[#A5B4FC] font-semibold mt-1">
            — Rasmus Lerdorf, creador de PHP
          </span>
        </blockquote>
      </section>

      {/* 4. DEL CÓDIGO AL HTML: VISUALIZACIÓN DEL MOTOR */}
      <section id="motor-transformacion" className="space-y-4">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-5 items-center rounded-2xl border border-indigo-500/25 bg-slate-900/45 p-4 sm:p-6">
          <div className="md:col-span-5 space-y-2.5">
            <span className="inline-flex items-center gap-1.5 text-xs font-mono font-bold uppercase tracking-wider text-purple-300">
              <Sparkles className="w-3.5 h-3.5" />
              <span>La idea central</span>
            </span>
            <h3 className="text-lg sm:text-xl font-black text-white tracking-tight leading-snug">
              PHP es un traductor silencioso entre tus datos y la pantalla
            </h3>
            <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
              Le entregas instrucciones crudas y datos dinámicos por un lado; el motor Zend procesa la lógica y emite tarjetas HTML limpias por el otro. Cuando entiendes esta tubería, todo el backend deja de parecer magia y se vuelve arquitectura lógica.
            </p>
          </div>
          <div className="md:col-span-7 rounded-xl overflow-hidden border border-slate-800 bg-[#0b0f19] shadow-xl">
            <img
              src="/images/php-echo-engine.jpg"
              alt="Prisma del motor PHP transformando código en tarjetas HTML limpias"
              referrerPolicy="no-referrer"
              className="w-full h-auto aspect-video object-cover"
            />
          </div>
        </div>
      </section>
    </div>
  );
}
