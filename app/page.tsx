"use client";

import Link from "next/link";
import { PHPPlayground } from "@/components/editor/php-playground";
import { Terminal, Trophy, Sparkles, Code, CheckCircle, Zap, Shield, BookOpen, ChevronRight, Flame, Github, GitBranch, Layers, Box, Database, Code2 } from "lucide-react";

export default function LandingPage() {
  return (
    <div className="space-y-16 py-4">
      {/* HERO SECTION — EFECTO AMBIENTAL PHP LIBRE Y ABIERTO */}
      <section className="relative flex flex-col items-center text-center pt-6 pb-8 space-y-5 max-w-4xl mx-auto">
        {/* Efecto de Luz Ambiental PHP en el fondo (Sin cuadros cerrados) */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[550px] sm:w-[700px] h-[220px] bg-gradient-to-r from-[#4F5D95]/30 via-[#777BB4]/25 to-[#4F5D95]/30 blur-[90px] pointer-events-none rounded-full" />

        {/* Hero Title */}
        <h1 className="relative z-10 text-3xl sm:text-5xl font-black tracking-tight text-white max-w-3xl leading-tight">
          Aprende <span className="text-[#8892bf] font-black drop-shadow-sm">PHP Moderno</span> de forma interactiva y práctica
        </h1>

        {/* Subtitle */}
        <p className="relative z-10 text-sm sm:text-base text-slate-300 max-w-xl font-normal leading-relaxed">
          Curso gratuito con ejercicios prácticos paso a paso. Sin registro obligatorio, sin costes ocultos.
        </p>

        {/* 3 PESTAÑAS HERMOSAS Y MINIMALISTAS */}
        <div className="flex flex-wrap items-center justify-center gap-2.5 pt-1">
          <div className="flex items-center gap-2 px-4 py-2 rounded-full bg-slate-900/90 border border-slate-800 text-xs font-semibold text-slate-200 shadow-sm hover:border-[#777BB4]/40 transition-all">
            <BookOpen className="w-3.5 h-3.5 text-[#8892bf]" />
            <span>+55 clases</span>
          </div>

          <div className="flex items-center gap-2 px-4 py-2 rounded-full bg-slate-900/90 border border-slate-800 text-xs font-semibold text-slate-200 shadow-sm hover:border-[#777BB4]/40 transition-all">
            <Terminal className="w-3.5 h-3.5 text-emerald-400" />
            <span>Ejercicios prácticos</span>
          </div>

          <div className="flex items-center gap-2 px-4 py-2 rounded-full bg-slate-900/90 border border-slate-800 text-xs font-semibold text-slate-200 shadow-sm hover:border-[#777BB4]/40 transition-all">
            <Sparkles className="w-3.5 h-3.5 text-amber-400" />
            <span>100% Gratuito</span>
          </div>
        </div>

        {/* MENSAJE DE INICIO DE SESIÓN */}
        <p className="text-xs font-semibold text-slate-400 pt-3 relative z-10">
          Inicia sesión para guardar tu progreso
        </p>

        {/* BOTONES DE LOGIN CON GOOGLE Y GITHUB */}
        <div className="flex flex-col sm:flex-row items-center justify-center gap-3 pt-1 relative z-10">
          <button
            onClick={() => alert("Inicio de sesión con Google en desarrollo.")}
            className="flex items-center gap-2.5 px-5 py-2.5 rounded-xl bg-slate-100 hover:bg-white text-slate-950 font-bold text-xs shadow-sm transition-all hover:scale-[1.02]"
          >
            <svg className="w-4 h-4" viewBox="0 0 24 24">
              <path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"/>
              <path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"/>
              <path fill="#FBBC05" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.06H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.94l2.85-2.22.81-.63z"/>
              <path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.06l3.66 2.84c.87-2.6 3.3-4.52 6.16-4.52z"/>
            </svg>
            <span>Continuar con Google</span>
          </button>

          <button
            onClick={() => alert("Inicio de sesión con GitHub en desarrollo.")}
            className="flex items-center gap-2.5 px-5 py-2.5 rounded-xl bg-slate-900 border border-slate-800 hover:border-slate-700 text-slate-200 hover:text-white font-semibold text-xs shadow-sm transition-all hover:scale-[1.02]"
          >
            <Github className="w-4 h-4 text-white" />
            <span>Continuar con GitHub</span>
          </button>
        </div>
      </section>

      {/* RUTA COMPLETA DE TEMAS DE PHP (DISEÑO COMPACTO Y MINIMALISTA) */}
      <section className="pt-4 pb-16 max-w-5xl mx-auto px-4 sm:px-6">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-5">
          {/* SECCIÓN 01: INTRODUCCIÓN */}
          <div className="relative p-5 rounded-2xl bg-transparent border border-transparent hover:border-[#777BB4]/60 hover:bg-slate-900/80 hover:shadow-[0_0_25px_rgba(119,123,180,0.18)] hover:-translate-y-1 transition-all duration-300 overflow-hidden group cursor-pointer space-y-3">
            <span className="absolute top-3.5 right-4 text-4xl font-black text-slate-800/30 group-hover:text-[#A5B4FC]/20 transition-colors duration-300 select-none pointer-events-none font-mono">
              01
            </span>

            <div className="space-y-3 relative z-10">
              {/* Header: Icono + Título Compacto */}
              <div className="flex items-center gap-2.5">
                <BookOpen className="w-4 h-4 text-[#A5B4FC] shrink-0" />
                <h3 className="text-sm font-bold text-[#A5B4FC] tracking-tight">
                  Introducción
                </h3>
              </div>

              {/* Subtítulo / Descripción Compacta */}
              <p className="text-[11px] text-slate-400 font-normal leading-snug max-w-[85%]">
                Definición, historia y primeros pasos con PHP.
              </p>

              {/* Lista de Lecciones Compacta */}
              <ul className="space-y-1.5 pt-1">
                <li>
                  <Link href="/aprende/01-fundamentos/hola-mundo" className="flex items-center gap-2 text-[12px] font-medium text-slate-300 hover:text-white transition-colors group/item">
                    <ChevronRight className="w-3 h-3 text-slate-500 group-hover/item:text-[#A5B4FC] transition-colors shrink-0" />
                    <span>¿Qué es PHP y cómo funciona?</span>
                  </Link>
                </li>
                <li>
                  <Link href="/aprende/01-fundamentos/hola-mundo" className="flex items-center gap-2 text-[12px] font-medium text-slate-300 hover:text-white transition-colors group/item">
                    <ChevronRight className="w-3 h-3 text-slate-500 group-hover/item:text-[#A5B4FC] transition-colors shrink-0" />
                    <span>La consola y etiquetas &lt;?php ?&gt;</span>
                  </Link>
                </li>
                <li>
                  <span className="flex items-center gap-2 text-[12px] font-medium text-slate-400">
                    <ChevronRight className="w-3 h-3 text-slate-600 shrink-0" />
                    <span>Variables y Constantes</span>
                  </span>
                </li>
                <li>
                  <span className="flex items-center gap-2 text-[12px] font-medium text-slate-400">
                    <ChevronRight className="w-3 h-3 text-slate-600 shrink-0" />
                    <span>Tipos de datos escalares</span>
                  </span>
                </li>
                <li>
                  <span className="flex items-center gap-2 text-[12px] font-medium text-slate-400">
                    <ChevronRight className="w-3 h-3 text-slate-600 shrink-0" />
                    <span>Operadores de comparación</span>
                  </span>
                </li>
                <li>
                  <span className="flex items-center gap-2 text-[12px] font-medium text-slate-400">
                    <ChevronRight className="w-3 h-3 text-slate-600 shrink-0" />
                    <span>Operadores lógicos</span>
                  </span>
                </li>
                <li>
                  <span className="flex items-center gap-2 text-[12px] font-medium text-slate-400">
                    <ChevronRight className="w-3 h-3 text-slate-600 shrink-0" />
                    <span>Comentarios y buenas prácticas</span>
                  </span>
                </li>
                <li>
                  <span className="flex items-center gap-2 text-[12px] font-medium text-slate-400">
                    <ChevronRight className="w-3 h-3 text-slate-600 shrink-0" />
                    <span>Echo y Print</span>
                  </span>
                </li>
                <li>
                  <span className="flex items-center gap-2 text-[12px] font-medium text-slate-400">
                    <ChevronRight className="w-3 h-3 text-slate-600 shrink-0" />
                    <span>null y isset()</span>
                  </span>
                </li>
              </ul>
            </div>
          </div>

          {/* SECCIÓN 02: ESTRUCTURAS DE CONTROL */}
          <div className="relative p-5 rounded-2xl bg-transparent border border-transparent hover:border-[#777BB4]/60 hover:bg-slate-900/80 hover:shadow-[0_0_25px_rgba(119,123,180,0.18)] hover:-translate-y-1 transition-all duration-300 overflow-hidden group cursor-pointer space-y-3">
            <span className="absolute top-3.5 right-4 text-4xl font-black text-slate-800/30 group-hover:text-[#A5B4FC]/20 transition-colors duration-300 select-none pointer-events-none font-mono">
              02
            </span>

            <div className="space-y-3 relative z-10">
              {/* Header: Icono + Título Compacto */}
              <div className="flex items-center gap-2.5">
                <GitBranch className="w-4 h-4 text-[#A5B4FC] shrink-0" />
                <h3 className="text-sm font-bold text-[#A5B4FC] tracking-tight">
                  Estructuras de control
                </h3>
              </div>

              {/* Subtítulo / Descripción Compacta */}
              <p className="text-[11px] text-slate-400 font-normal leading-snug max-w-[85%]">
                Condicionales y bucles para controlar el flujo de tu código.
              </p>

              {/* Lista de Lecciones Compacta */}
              <ul className="space-y-1.5 pt-1">
                <li>
                  <span className="flex items-center gap-2 text-[12px] font-medium text-slate-400">
                    <ChevronRight className="w-3 h-3 text-slate-600 shrink-0" />
                    <span>Condicional if / else</span>
                  </span>
                </li>
                <li>
                  <span className="flex items-center gap-2 text-[12px] font-medium text-slate-400">
                    <ChevronRight className="w-3 h-3 text-slate-600 shrink-0" />
                    <span>Bucles con while</span>
                  </span>
                </li>
                <li>
                  <span className="flex items-center gap-2 text-[12px] font-medium text-slate-400">
                    <ChevronRight className="w-3 h-3 text-slate-600 shrink-0" />
                    <span>Bucles con do while</span>
                  </span>
                </li>
                <li>
                  <span className="flex items-center gap-2 text-[12px] font-medium text-slate-400">
                    <ChevronRight className="w-3 h-3 text-slate-600 shrink-0" />
                    <span>Expresiones y Declaraciones</span>
                  </span>
                </li>
                <li>
                  <span className="flex items-center gap-2 text-[12px] font-medium text-slate-400">
                    <ChevronRight className="w-3 h-3 text-slate-600 shrink-0" />
                    <span>Bucles con for</span>
                  </span>
                </li>
                <li>
                  <span className="flex items-center gap-2 text-[12px] font-medium text-slate-400">
                    <ChevronRight className="w-3 h-3 text-slate-600 shrink-0" />
                    <span>Condiciones con Switch y Match</span>
                  </span>
                </li>
              </ul>
            </div>
          </div>

          {/* SECCIÓN 03: FUNCIONES */}
          <div className="relative p-5 rounded-2xl bg-transparent border border-transparent hover:border-[#777BB4]/60 hover:bg-slate-900/80 hover:shadow-[0_0_25px_rgba(119,123,180,0.18)] hover:-translate-y-1 transition-all duration-300 overflow-hidden group cursor-pointer space-y-3">
            <span className="absolute top-3.5 right-4 text-4xl font-black text-slate-800/30 group-hover:text-[#A5B4FC]/20 transition-colors duration-300 select-none pointer-events-none font-mono">
              03
            </span>

            <div className="space-y-3 relative z-10">
              {/* Header: Icono + Título Compacto */}
              <div className="flex items-center gap-2.5">
                <Code2 className="w-4 h-4 text-[#A5B4FC] shrink-0" />
                <h3 className="text-sm font-bold text-[#A5B4FC] tracking-tight">
                  Funciones
                </h3>
              </div>

              {/* Subtítulo / Descripción Compacta */}
              <p className="text-[11px] text-slate-400 font-normal leading-snug max-w-[85%]">
                Bloques de código reutilizables con parámetros y diferentes sintaxis.
              </p>

              {/* Lista de Lecciones Compacta */}
              <ul className="space-y-1.5 pt-1">
                <li>
                  <span className="flex items-center gap-2 text-[12px] font-medium text-slate-400">
                    <ChevronRight className="w-3 h-3 text-slate-600 shrink-0" />
                    <span>Tu primera función</span>
                  </span>
                </li>
                <li>
                  <span className="flex items-center gap-2 text-[12px] font-medium text-slate-400">
                    <ChevronRight className="w-3 h-3 text-slate-600 shrink-0" />
                    <span>Parámetros y Tipado estricto</span>
                  </span>
                </li>
                <li>
                  <span className="flex items-center gap-2 text-[12px] font-medium text-slate-400">
                    <ChevronRight className="w-3 h-3 text-slate-600 shrink-0" />
                    <span>Parámetros con nombre</span>
                  </span>
                </li>
                <li>
                  <span className="flex items-center gap-2 text-[12px] font-medium text-slate-400">
                    <ChevronRight className="w-3 h-3 text-slate-600 shrink-0" />
                    <span>Funciones anónimas y Closures</span>
                  </span>
                </li>
                <li>
                  <span className="flex items-center gap-2 text-[12px] font-medium text-slate-400">
                    <ChevronRight className="w-3 h-3 text-slate-600 shrink-0" />
                    <span>Funciones flecha (fn)</span>
                  </span>
                </li>
                <li>
                  <span className="flex items-center gap-2 text-[12px] font-medium text-slate-400">
                    <ChevronRight className="w-3 h-3 text-slate-600 shrink-0" />
                    <span>Scope (Ámbito de variables)</span>
                  </span>
                </li>
              </ul>
            </div>
          </div>

          {/* SECCIÓN 04: ARRAYS */}
          <div className="relative p-5 rounded-2xl bg-transparent border border-transparent hover:border-[#777BB4]/60 hover:bg-slate-900/80 hover:shadow-[0_0_25px_rgba(119,123,180,0.18)] hover:-translate-y-1 transition-all duration-300 overflow-hidden group cursor-pointer space-y-3">
            <span className="absolute top-3.5 right-4 text-4xl font-black text-slate-800/30 group-hover:text-[#A5B4FC]/20 transition-colors duration-300 select-none pointer-events-none font-mono">
              04
            </span>

            <div className="space-y-3 relative z-10">
              {/* Header: Icono + Título Compacto */}
              <div className="flex items-center gap-2.5">
                <Layers className="w-4 h-4 text-[#A5B4FC] shrink-0" />
                <h3 className="text-sm font-bold text-[#A5B4FC] tracking-tight">
                  Arrays
                </h3>
              </div>

              {/* Subtítulo / Descripción Compacta */}
              <p className="text-[11px] text-slate-400 font-normal leading-snug max-w-[85%]">
                Almacena y manipula colecciones de datos indexados y asociativos.
              </p>

              {/* Lista de Lecciones Compacta */}
              <ul className="space-y-1.5 pt-1">
                <li>
                  <span className="flex items-center gap-2 text-[12px] font-medium text-slate-400">
                    <ChevronRight className="w-3 h-3 text-slate-600 shrink-0" />
                    <span>¿Qué son los Arrays en PHP?</span>
                  </span>
                </li>
                <li>
                  <span className="flex items-center gap-2 text-[12px] font-medium text-slate-400">
                    <ChevronRight className="w-3 h-3 text-slate-600 shrink-0" />
                    <span>Métodos de manipulación (array_map, filter)</span>
                  </span>
                </li>
                <li>
                  <span className="flex items-center gap-2 text-[12px] font-medium text-slate-400">
                    <ChevronRight className="w-3 h-3 text-slate-600 shrink-0" />
                    <span>Iteración y Recorrido con foreach</span>
                  </span>
                </li>
                <li>
                  <span className="flex items-center gap-2 text-[12px] font-medium text-slate-400">
                    <ChevronRight className="w-3 h-3 text-slate-600 shrink-0" />
                    <span>Buscar en Arrays (in_array, array_search)</span>
                  </span>
                </li>
                <li>
                  <span className="flex items-center gap-2 text-[12px] font-medium text-slate-400">
                    <ChevronRight className="w-3 h-3 text-slate-600 shrink-0" />
                    <span>Ordenar Arrays</span>
                  </span>
                </li>
                <li>
                  <span className="flex items-center gap-2 text-[12px] font-medium text-slate-400">
                    <ChevronRight className="w-3 h-3 text-slate-600 shrink-0" />
                    <span>Desestructuración de Arrays</span>
                  </span>
                </li>
              </ul>
            </div>
          </div>

          {/* SECCIÓN 05: OBJETOS (POO) */}
          <div className="relative p-5 rounded-2xl bg-transparent border border-transparent hover:border-[#777BB4]/60 hover:bg-slate-900/80 hover:shadow-[0_0_25px_rgba(119,123,180,0.18)] hover:-translate-y-1 transition-all duration-300 overflow-hidden group cursor-pointer space-y-3">
            <span className="absolute top-3.5 right-4 text-4xl font-black text-slate-800/30 group-hover:text-[#A5B4FC]/20 transition-colors duration-300 select-none pointer-events-none font-mono">
              05
            </span>

            <div className="space-y-3 relative z-10">
              {/* Header: Icono + Título Compacto */}
              <div className="flex items-center gap-2.5">
                <Box className="w-4 h-4 text-[#A5B4FC] shrink-0" />
                <h3 className="text-sm font-bold text-[#A5B4FC] tracking-tight">
                  Objetos (POO)
                </h3>
              </div>

              {/* Subtítulo / Descripción Compacta */}
              <p className="text-[11px] text-slate-400 font-normal leading-snug max-w-[85%]">
                Agrupa datos y comportamientos para modelar entidades.
              </p>

              {/* Lista de Lecciones Compacta */}
              <ul className="space-y-1.5 pt-1">
                <li>
                  <span className="flex items-center gap-2 text-[12px] font-medium text-slate-400">
                    <ChevronRight className="w-3 h-3 text-slate-600 shrink-0" />
                    <span>Clases y Objetos</span>
                  </span>
                </li>
                <li>
                  <span className="flex items-center gap-2 text-[12px] font-medium text-slate-400">
                    <ChevronRight className="w-3 h-3 text-slate-600 shrink-0" />
                    <span>Promoción de propiedades en Constructor</span>
                  </span>
                </li>
                <li>
                  <span className="flex items-center gap-2 text-[12px] font-medium text-slate-400">
                    <ChevronRight className="w-3 h-3 text-slate-600 shrink-0" />
                    <span>Herencia e Interfaces</span>
                  </span>
                </li>
                <li>
                  <span className="flex items-center gap-2 text-[12px] font-medium text-slate-400">
                    <ChevronRight className="w-3 h-3 text-slate-600 shrink-0" />
                    <span>Traits y Enums respaldados</span>
                  </span>
                </li>
              </ul>
            </div>
          </div>

          {/* SECCIÓN 06: BASES DE DATOS & LARAVEL */}
          <div className="relative p-5 rounded-2xl bg-transparent border border-transparent hover:border-[#777BB4]/60 hover:bg-slate-900/80 hover:shadow-[0_0_25px_rgba(119,123,180,0.18)] hover:-translate-y-1 transition-all duration-300 overflow-hidden group cursor-pointer space-y-3">
            <span className="absolute top-3.5 right-4 text-4xl font-black text-slate-800/30 group-hover:text-[#A5B4FC]/20 transition-colors duration-300 select-none pointer-events-none font-mono">
              06
            </span>

            <div className="space-y-3 relative z-10">
              {/* Header: Icono + Título Compacto */}
              <div className="flex items-center gap-2.5">
                <Database className="w-4 h-4 text-[#A5B4FC] shrink-0" />
                <h3 className="text-sm font-bold text-[#A5B4FC] tracking-tight">
                  Bases de datos & Laravel
                </h3>
              </div>

              {/* Subtítulo / Descripción Compacta */}
              <p className="text-[11px] text-slate-400 font-normal leading-snug max-w-[85%]">
                PDO, Prepared statements, Composer y arquitectura MVC.
              </p>

              {/* Lista de Lecciones Compacta */}
              <ul className="space-y-1.5 pt-1">
                <li>
                  <span className="flex items-center gap-2 text-[12px] font-medium text-slate-400">
                    <ChevronRight className="w-3 h-3 text-slate-600 shrink-0" />
                    <span>Conexión segura con PDO</span>
                  </span>
                </li>
                <li>
                  <span className="flex items-center gap-2 text-[12px] font-medium text-slate-400">
                    <ChevronRight className="w-3 h-3 text-slate-600 shrink-0" />
                    <span>Prepared statements (Anti SQLi)</span>
                  </span>
                </li>
                <li>
                  <span className="flex items-center gap-2 text-[12px] font-medium text-slate-400">
                    <ChevronRight className="w-3 h-3 text-slate-600 shrink-0" />
                    <span>Autoloading PSR-4 y Composer</span>
                  </span>
                </li>
                <li>
                  <span className="flex items-center gap-2 text-[12px] font-medium text-slate-400">
                    <ChevronRight className="w-3 h-3 text-slate-600 shrink-0" />
                    <span>Introducción a Laravel & MVC</span>
                  </span>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* SECCIÓN PRÓXIMAMENTE MÁS... */}
      <section className="pb-16 max-w-5xl mx-auto px-4 sm:px-6">
        <div className="p-6 sm:p-7 rounded-2xl bg-slate-900/40 border border-dashed border-slate-800/80 hover:border-[#777BB4]/50 transition-all duration-300 text-center space-y-2 group cursor-pointer">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#4F5D95]/15 border border-[#777BB4]/25 text-[#A5B4FC] text-xs font-mono mb-1">
            <Sparkles className="w-3.5 h-3.5 text-[#A5B4FC] animate-pulse" />
            <span>Actualización continua</span>
          </div>
          <h4 className="text-base font-bold text-white tracking-tight">
            Próximamente más...
          </h4>
          <p className="text-xs text-slate-400 font-normal max-w-md mx-auto">
            Más contenido se irá añadiendo en las próximas semanas
          </p>
        </div>
      </section>
    </div>
  );
}
