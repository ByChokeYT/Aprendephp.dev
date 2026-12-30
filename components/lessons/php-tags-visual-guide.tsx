"use client";

import { useState } from "react";
import {
  Code2,
  Terminal,
  Sparkles,
  CheckCircle2,
  AlertTriangle,
  Play,
  Layers,
  ShieldAlert,
  ChevronRight,
} from "lucide-react";

const CLI_COMMANDS = [
  {
    cmd: "php -v",
    label: "Ver versión",
    output: `PHP 8.3.14 (cli) (built: Nov 2024)
Copyright (c) The PHP Group
Zend Engine v4.3.14, with Zend OPcache`,
    note: "Confirma que PHP está instalado y qué versión estás ejecutando en tu máquina.",
  },
  {
    cmd: "php hola.php",
    label: "Ejecutar script",
    output: `Consola PHP 8.3 activada`,
    note: "Corre tu archivo directamente en la terminal sin necesidad de abrir un navegador.",
  },
  {
    cmd: "php -S localhost:8000",
    label: "Servidor local",
    output: `[Sun] PHP 8.3.14 Development Server (http://localhost:8000) started
[Sun] Accepted · [200]: GET /index.php`,
    note: "Levanta un servidor web listo para probar páginas reales en segundos.",
  },
];

export function PhpTagsVisualGuide() {
  const [fileMode, setFileMode] = useState<"pure" | "mixed">("mixed");
  const [selectedCmd, setSelectedCmd] = useState(0);

  const activeCmd = CLI_COMMANDS[selectedCmd];

  return (
    <div className="space-y-12 my-6">
      {/* 1. ANALOGÍA: ISLAS PHP DENTRO DE UN OCÉANO HTML */}
      <section id="islas-php" className="space-y-5">
        <div className="space-y-2">
          <span className="inline-flex items-center gap-1.5 text-xs font-mono font-bold uppercase tracking-wider text-[#A5B4FC]">
            <Layers className="w-3.5 h-3.5" />
            <span>La idea mental correcta</span>
          </span>
          <h2 className="text-2xl sm:text-3xl font-black text-white tracking-tight leading-tight">
            Las etiquetas <code className="text-[#A5B4FC] font-mono">&lt;?php ?&gt;</code> son islas pensantes dentro del HTML
          </h2>
          <p className="text-sm sm:text-base text-slate-300 leading-relaxed max-w-3xl">
            Un archivo <code className="text-indigo-300 font-mono">.php</code> no es tan rígido como muchos creen: por defecto, el motor lee todo como texto o HTML normal, <strong className="text-white">hasta que encuentra <code className="text-[#A5B4FC] font-mono">&lt;?php</code></strong>. En ese instante se enciende la mente del servidor; cuando aparece <code className="text-[#A5B4FC] font-mono">?&gt;</code>, vuelve a descansar y sigue entregando HTML.
          </p>
        </div>

        <div className="relative rounded-2xl overflow-hidden border border-slate-800/90 bg-[#0b0f19] shadow-2xl">
          <img
            src="/images/php-tags-island.jpg"
            alt="Islas de código PHP iluminadas sobre un documento HTML plano"
            referrerPolicy="no-referrer"
            className="w-full h-auto aspect-video object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#0b0f19]/90 via-transparent to-transparent pointer-events-none" />
          <div className="absolute bottom-3 left-3 right-3 flex flex-wrap items-center justify-between gap-2">
            <span className="px-3 py-1 rounded-xl bg-slate-950/85 border border-slate-700/80 text-[11px] font-mono text-slate-300 backdrop-blur-md">
              Superficie tranquila = <strong className="text-white">HTML directo</strong>
            </span>
            <span className="px-3 py-1 rounded-xl bg-slate-950/85 border border-indigo-500/40 text-[11px] font-mono text-[#A5B4FC] backdrop-blur-md">
              Islas encendidas = <strong className="text-emerald-300">&lt;?php ... ?&gt;</strong>
            </span>
          </div>
        </div>

        {/* Toggle interactivo: Archivo mixto vs Archivo puro PHP */}
        <div className="rounded-2xl border border-slate-800 bg-slate-950/80 p-4 sm:p-6 space-y-4">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <div>
              <h3 className="text-sm sm:text-base font-bold text-white">
                ¿Cuándo se cierra <code className="text-[#A5B4FC] font-mono">?&gt;</code> y cuándo se omite?
              </h3>
              <p className="text-xs text-slate-400">
                Alterna entre los dos tipos de archivos reales que usarás todos los días.
              </p>
            </div>
            <div className="inline-flex p-1 rounded-xl bg-slate-900 border border-slate-800 self-start sm:self-auto">
              <button
                type="button"
                onClick={() => setFileMode("mixed")}
                className={`px-3 py-1.5 rounded-lg text-[11px] font-bold transition-colors ${
                  fileMode === "mixed"
                    ? "bg-indigo-600 text-white"
                    : "text-slate-400 hover:text-white"
                }`}
              >
                HTML + PHP
              </button>
              <button
                type="button"
                onClick={() => setFileMode("pure")}
                className={`px-3 py-1.5 rounded-lg text-[11px] font-bold transition-colors ${
                  fileMode === "pure"
                    ? "bg-emerald-600 text-white"
                    : "text-slate-400 hover:text-white"
                }`}
              >
                Solo PHP (PSR-12)
              </button>
            </div>
          </div>

          {fileMode === "mixed" ? (
            <div className="space-y-3">
              <div className="p-4 rounded-xl bg-[#080d1a] border border-indigo-500/30 font-mono text-xs overflow-x-auto text-slate-200">
                <pre className="whitespace-pre-wrap">{`<header>
  <h1><?php echo "Hola, visitante"; ?></h1>
  <p>Fecha: <?= date("Y") ?></p>
</header>`}</pre>
              </div>
              <div className="flex items-start gap-2.5 p-3 rounded-xl bg-indigo-950/30 border border-indigo-500/25 text-xs text-indigo-200">
                <CheckCircle2 className="w-4 h-4 text-indigo-400 shrink-0 mt-0.5" />
                <span>
                  Aquí <strong>sí debes cerrar</strong> con <code className="text-white font-mono">?&gt;</code> para decirle al servidor: &ldquo;listo, el resto vuelve a ser HTML&rdquo;.
                </span>
              </div>
            </div>
          ) : (
            <div className="space-y-3">
              <div className="p-4 rounded-xl bg-[#061410] border border-emerald-500/30 font-mono text-xs overflow-x-auto text-emerald-200">
                <pre className="whitespace-pre-wrap">{`<?php
declare(strict_types=1);

echo "Consola PHP 8.3 activada";
// Sin etiqueta de cierre ?> al final`}</pre>
              </div>
              <div className="flex items-start gap-2.5 p-3 rounded-xl bg-amber-950/30 border border-amber-500/30 text-xs text-amber-200">
                <ShieldAlert className="w-4 h-4 text-amber-400 shrink-0 mt-0.5" />
                <span>
                  <strong>¿Por qué omitirla es de profesionales?</strong> Porque un simple espacio en blanco o salto de línea accidental después de <code className="text-white font-mono">?&gt;</code> se envía al navegador antes de tiempo y rompe redirecciones o cookies con el clásico error <em>Headers already sent</em>.
                </span>
              </div>
            </div>
          )}
        </div>
      </section>

      {/* 2. COMPARATIVA DE LAS 3 ETIQUETAS */}
      <section id="etiquetas" className="space-y-4">
        <div className="space-y-1">
          <span className="inline-flex items-center gap-1.5 text-xs font-mono font-bold uppercase tracking-wider text-purple-300">
            <Code2 className="w-3.5 h-3.5" />
            <span>Las 3 formas que verás en el mundo real</span>
          </span>
          <h3 className="text-xl sm:text-2xl font-black text-white tracking-tight">
            No todas las aperturas valen lo mismo
          </h3>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div className="p-4 rounded-2xl bg-slate-900/60 border border-emerald-500/35 space-y-2.5">
            <div className="flex items-center justify-between gap-2">
              <code className="text-sm font-mono font-bold text-emerald-300">&lt;?php ... ?&gt;</code>
              <span className="px-2 py-0.5 rounded-full text-[10px] font-bold bg-emerald-500/15 text-emerald-300 border border-emerald-500/30">
                Recomendada
              </span>
            </div>
            <p className="text-xs text-slate-300 leading-relaxed">
              Funciona en <strong>cualquier servidor del planeta</strong>, sin importar su configuración. Es la estándar para escribir lógica real.
            </p>
          </div>

          <div className="p-4 rounded-2xl bg-slate-900/60 border border-indigo-500/35 space-y-2.5">
            <div className="flex items-center justify-between gap-2">
              <code className="text-sm font-mono font-bold text-[#A5B4FC]">&lt;?= $valor ?&gt;</code>
              <span className="px-2 py-0.5 rounded-full text-[10px] font-bold bg-indigo-500/15 text-[#A5B4FC] border border-indigo-500/30">
                Atajo limpio
              </span>
            </div>
            <p className="text-xs text-slate-300 leading-relaxed">
              Equivale exactamente a <code className="text-white font-mono">&lt;?php echo $valor; ?&gt;</code>. Siempre está activa desde PHP 5.4 y es ideal en plantillas HTML.
            </p>
          </div>

          <div className="p-4 rounded-2xl bg-slate-900/60 border border-rose-500/35 space-y-2.5">
            <div className="flex items-center justify-between gap-2">
              <code className="text-sm font-mono font-bold text-rose-300">&lt;? ... ?&gt;</code>
              <span className="px-2 py-0.5 rounded-full text-[10px] font-bold bg-rose-500/15 text-rose-300 border border-rose-500/30 inline-flex items-center gap-1">
                <AlertTriangle className="w-3 h-3" />
                Evitar
              </span>
            </div>
            <p className="text-xs text-slate-300 leading-relaxed">
              Etiqueta corta obsoleta: choca con archivos XML y viene desactivada por defecto en la mayoría de servidores modernos.
            </p>
          </div>
        </div>
      </section>

      {/* 3. CONSOLA INTERACTIVA (PHP CLI) */}
      <section id="consola" className="space-y-5">
        <div className="space-y-2">
          <span className="inline-flex items-center gap-1.5 text-xs font-mono font-bold uppercase tracking-wider text-emerald-400">
            <Terminal className="w-3.5 h-3.5" />
            <span>Más allá del navegador</span>
          </span>
          <h3 className="text-xl sm:text-2xl font-black text-white tracking-tight">
            La consola: hablar directo con PHP sin intermediarios
          </h3>
          <p className="text-sm sm:text-base text-slate-300 leading-relaxed max-w-3xl">
            Muchos principiantes descubren tarde que <strong className="text-white">PHP no necesita un navegador para pensar</strong>. Desde la terminal (CLI) puedes probar ideas en milisegundos, correr tareas nocturnas, procesar archivos gigantes o levantar tu propio servidor local.
          </p>
        </div>

        <div className="rounded-2xl overflow-hidden border border-slate-800/90 bg-[#0b0f19] shadow-2xl">
          <img
            src="/images/php-cli-terminal.jpg"
            alt="Consola de terminal ejecutando PHP en línea de comandos"
            referrerPolicy="no-referrer"
            className="w-full h-auto aspect-video object-cover"
          />
        </div>

        {/* Simulador CLI interactivo */}
        <div className="rounded-2xl border border-slate-800 bg-slate-950 overflow-hidden shadow-2xl">
          <div className="px-3.5 sm:px-4 py-2.5 bg-slate-900/90 border-b border-slate-800 flex flex-wrap items-center justify-between gap-2">
            <span className="text-xs font-mono text-slate-300 font-semibold flex items-center gap-1.5">
              <Sparkles className="w-3.5 h-3.5 text-emerald-400" />
              <span>Prueba un comando real</span>
            </span>

            <div className="flex flex-wrap items-center gap-1.5">
              {CLI_COMMANDS.map((item, idx) => (
                <button
                  key={item.cmd}
                  type="button"
                  onClick={() => setSelectedCmd(idx)}
                  className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-lg text-[11px] font-mono font-bold transition-colors ${
                    selectedCmd === idx
                      ? "bg-emerald-600 text-white"
                      : "bg-slate-800 text-slate-300 hover:bg-slate-700"
                  }`}
                >
                  <Play className="w-2.5 h-2.5 fill-current" />
                  <span>{item.label}</span>
                </button>
              ))}
            </div>
          </div>

          <div className="p-4 sm:p-5 font-mono text-xs sm:text-[13px] space-y-3 overflow-x-auto">
            <div className="flex items-center gap-2 text-slate-200">
              <ChevronRight className="w-4 h-4 text-emerald-400 shrink-0" />
              <span className="text-emerald-300 font-bold">{activeCmd.cmd}</span>
            </div>
            <pre className="text-slate-300 whitespace-pre-wrap pl-6 border-l border-slate-800 leading-relaxed">
              {activeCmd.output}
            </pre>
            <p className="font-sans text-xs text-indigo-200/90 bg-indigo-950/30 border border-indigo-500/25 rounded-xl px-3.5 py-2.5">
              <strong className="text-white">¿Para qué sirve?</strong> {activeCmd.note}
            </p>
          </div>
        </div>
      </section>
    </div>
  );
}
