"use client";

import Link from "next/link";
import { PHPPlayground } from "@/components/editor/php-playground";
import { Terminal, Trophy, Sparkles, Code, CheckCircle, Zap, Shield, BookOpen, ChevronRight, Flame } from "lucide-react";

export default function LandingPage() {
  return (
    <div className="space-y-16 py-4">
      {/* HERO SECTION */}
      <section className="relative flex flex-col items-center text-center pt-8 pb-12 space-y-8">
        {/* Glow effect background */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-indigo-600/20 rounded-full blur-[120px] pointer-events-none" />

        {/* Top Announcement Badge */}
        <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass-panel border border-indigo-500/30 text-xs font-semibold text-indigo-300 shadow-lg shadow-indigo-500/10">
          <Sparkles className="w-4 h-4 text-indigo-400 animate-spin-slow" />
          <span>¡Actualizado para PHP 8.3 con Match, Enums y Wasm!</span>
        </div>

        {/* Hero Title */}
        <h1 className="text-4xl sm:text-6xl lg:text-7xl font-black tracking-tight text-white max-w-4xl leading-tight">
          Aprende <span className="php-gradient-text">PHP Moderno</span> de forma interactiva y práctica
        </h1>

        {/* Subtitle */}
        <p className="text-base sm:text-xl text-slate-300 max-w-2xl font-medium leading-relaxed">
          Domina desde los fundamentos de PHP 8.3 hasta Programación Orientada a Objetos, patrones de diseño y frameworks como Laravel. Todo con ejecutor en vivo y trofeos coleccionables.
        </p>

        {/* Call to action buttons */}
        <div className="flex flex-col sm:flex-row items-center gap-4 pt-2">
          <Link
            href="/aprende/01-fundamentos/hola-mundo"
            className="flex items-center gap-3 px-8 py-4 rounded-2xl bg-gradient-to-r from-indigo-500 via-purple-600 to-sky-500 text-white font-extrabold text-base shadow-xl shadow-indigo-500/25 hover:scale-105 hover:shadow-indigo-500/40 transition-all"
          >
            <Terminal className="w-5 h-5" />
            <span>Comenzar Lección Gratis</span>
            <ChevronRight className="w-5 h-5" />
          </Link>

          <Link
            href="/logros"
            className="flex items-center gap-3 px-8 py-4 rounded-2xl glass-panel border border-slate-700 text-slate-200 font-bold text-base hover:bg-slate-800/80 hover:border-slate-600 transition-all"
          >
            <Trophy className="w-5 h-5 text-amber-400" />
            <span>Ver Trofeos y Logros</span>
          </Link>
        </div>

        {/* Quick Features Row */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 pt-6 max-w-4xl w-full text-left">
          <div className="glass-panel p-4 rounded-2xl border border-slate-800">
            <Zap className="w-5 h-5 text-indigo-400 mb-2" />
            <h4 className="font-bold text-sm text-white">0ms Latencia</h4>
            <p className="text-xs text-slate-400">Ejecución en navegador con WebAssembly.</p>
          </div>

          <div className="glass-panel p-4 rounded-2xl border border-slate-800">
            <Trophy className="w-5 h-5 text-amber-400 mb-2" />
            <h4 className="font-bold text-sm text-white">Gamificado</h4>
            <p className="text-xs text-slate-400">Gana XP y colecciona medallas de rareza.</p>
          </div>

          <div className="glass-panel p-4 rounded-2xl border border-slate-800">
            <Shield className="w-5 h-5 text-emerald-400 mb-2" />
            <h4 className="font-bold text-sm text-white">Strict Types</h4>
            <p className="text-xs text-slate-400">Buenas prácticas y código tipado.</p>
          </div>

          <div className="glass-panel p-4 rounded-2xl border border-slate-800">
            <Code className="w-5 h-5 text-purple-400 mb-2" />
            <h4 className="font-bold text-sm text-white">PHP 8.3 Ready</h4>
            <p className="text-xs text-slate-400">Match, Enums, Attributes y Fibers.</p>
          </div>
        </div>
      </section>

      {/* LIVE INTERACTIVE DEMO */}
      <section className="space-y-6">
        <div className="text-center space-y-2">
          <h2 className="text-2xl sm:text-3xl font-extrabold text-white">
            ⚡ Pruebalo ahora mismo en vivo
          </h2>
          <p className="text-sm text-slate-400 max-w-xl mx-auto">
            Escribe código PHP directamente en el editor y presiona Ejecutar para ver el resultado sin instalar nada.
          </p>
        </div>

        <div className="max-w-4xl mx-auto">
          <PHPPlayground
            initialCode={`<?php\n// ¡Bienvenido a Aprende PHP 8.3!\n$nombre = "Estudiante";\n$nivel = "avanzado";\n\n$mensaje = match ($nivel) {\n    "principiante" => "Iniciando el camino 🐘",\n    "avanzado" => "¡Dominando PHP 8.3 al máximo nivel! 🚀",\n    default => "Explorando la plataforma"\n};\n\necho "Hola {$nombre}, " . $mensaje;\n`}
            solutionCode={`<?php\n// ¡Bienvenido a Aprende PHP 8.3!\n$nombre = "Estudiante";\n$nivel = "avanzado";\n\n$mensaje = match ($nivel) {\n    "principiante" => "Iniciando el camino 🐘",\n    "avanzado" => "¡Dominando PHP 8.3 al máximo nivel! 🚀",\n    default => "Explorando la plataforma"\n};\n\necho "Hola {$nombre}, " . $mensaje;\n`}
            lessonTitle="Demostración de PHP 8.3"
          />
        </div>
      </section>

      {/* MODULES ROADMAP */}
      <section className="space-y-8 pt-6">
        <div className="text-center space-y-2">
          <h2 className="text-2xl sm:text-3xl font-extrabold text-white">
            📚 Módulos y Ruta de Aprendizaje
          </h2>
          <p className="text-sm text-slate-400 max-w-xl mx-auto">
            Paso a paso, desde los cimientos hasta patrones avanzados de desarrollo web.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-5xl mx-auto">
          {/* Module 1 */}
          <Link
            href="/aprende/01-fundamentos/hola-mundo"
            className="group glass-panel p-6 rounded-2xl border border-slate-800 hover:border-indigo-500/50 transition-all duration-300"
          >
            <div className="flex items-center justify-between mb-4">
              <span className="px-3 py-1 rounded-full bg-indigo-500/10 text-indigo-400 border border-indigo-500/20 text-xs font-bold font-mono">
                Módulo 01
              </span>
              <span className="text-xs font-semibold text-emerald-400 flex items-center gap-1">
                <CheckCircle className="w-3.5 h-3.5" /> 2 Lecciones
              </span>
            </div>
            <h3 className="text-xl font-extrabold text-white group-hover:text-indigo-400 transition-colors">
              Fundamentos de PHP 8.3
            </h3>
            <p className="text-xs text-slate-400 mt-2 leading-relaxed">
              Sintaxis básica, tipos escalares estrictos, estructuras de control y la nueva instrucción <code className="text-indigo-300">match</code>.
            </p>
          </Link>

          {/* Module 2 */}
          <div className="glass-panel p-6 rounded-2xl border border-slate-800 opacity-90">
            <div className="flex items-center justify-between mb-4">
              <span className="px-3 py-1 rounded-full bg-purple-500/10 text-purple-400 border border-purple-500/20 text-xs font-bold font-mono">
                Módulo 02
              </span>
              <span className="text-xs font-semibold text-slate-500">Próximamente</span>
            </div>
            <h3 className="text-xl font-extrabold text-white">
              Programación Orientada a Objetos (POO)
            </h3>
            <p className="text-xs text-slate-400 mt-2 leading-relaxed">
              Clases, Constructor Promotion, Readonly Properties, Attributes y Enums respaldados.
            </p>
          </div>
        </div>
      </section>

      {/* GAMIFICATION BANNER */}
      <section className="glass-card-glow p-8 sm:p-12 rounded-3xl text-center space-y-6 max-w-5xl mx-auto">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-amber-500/20 text-amber-300 text-xs font-bold border border-amber-400/30">
          <Trophy className="w-4 h-4 text-amber-400" />
          <span>Sistema de Medallas Personalizadas</span>
        </div>

        <h2 className="text-3xl sm:text-4xl font-black text-white">
          Desbloquea trofeos mientras mejoras tu código
        </h2>

        <p className="text-sm sm:text-base text-slate-300 max-w-2xl mx-auto">
          Consigue puntos de experiencia (XP), mantén tu racha diaria activa y desbloquea insignias exclusivas de Bronce, Plata, Oro y Diamante.
        </p>

        <div className="pt-2">
          <Link
            href="/logros"
            className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-amber-500 text-slate-950 font-black text-sm hover:bg-amber-400 transition-colors shadow-lg shadow-amber-500/20"
          >
            <span>Explorar la Galería de Trofeos</span>
            <ChevronRight className="w-4 h-4" />
          </Link>
        </div>
      </section>
    </div>
  );
}
