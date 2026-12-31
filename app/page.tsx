"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { useGameStore } from "@/lib/store/use-game-store";
import { PhpHeroTitle } from "@/components/ui/php-hero-title";
import { Terminal, Trophy, Sparkles, Code, CheckCircle, Zap, Shield, BookOpen, ChevronRight, Flame, Github, GitBranch, Layers, Box, Database, Code2, ShieldAlert, Globe } from "lucide-react";

export default function LandingPage() {
  const [mounted, setMounted] = useState(false);
  const { completedLessons } = useGameStore();

  useEffect(() => {
    setMounted(true);
  }, []);

  const isDone = (slug: string) =>
    mounted &&
    (completedLessons.includes(slug) ||
      (slug === "hola-mundo" && completedLessons.includes("que-es-php")));
  return (
    <div className="space-y-12 sm:space-y-16 py-2 sm:py-4">
      {/* HERO SECTION — EFECTO AMBIENTAL PHP LIBRE Y ABIERTO */}
      <section className="relative flex flex-col items-center text-center pt-4 sm:pt-6 pb-6 sm:pb-8 space-y-5 max-w-4xl mx-auto overflow-hidden px-1">
        {/* Efecto de Luz Ambiental PHP en el fondo (Sin cuadros cerrados) */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full max-w-[700px] h-[220px] bg-gradient-to-r from-[#4F5D95]/30 via-[#777BB4]/25 to-[#4F5D95]/30 blur-[90px] pointer-events-none rounded-full" />

        {/* Hero Title */}
        <div className="php-enter php-delay-1 relative z-10 w-full">
          <PhpHeroTitle />
        </div>

        {/* Subtitle */}
        <p className="php-enter php-delay-2 relative z-10 text-sm sm:text-base text-slate-300 max-w-xl font-normal leading-relaxed">
          Curso gratuito con ejercicios prácticos paso a paso. Sin registro obligatorio, sin costes ocultos.
        </p>

        {/* 3 PESTAÑAS HERMOSAS Y MINIMALISTAS */}
        <div className="php-enter php-delay-3 relative z-10 flex flex-wrap items-center justify-center gap-2 sm:gap-3 pt-1 sm:pt-2">
          <div className="flex items-center gap-2 px-3 sm:px-3.5 py-1.5 rounded-full bg-slate-900/80 border border-slate-800 text-slate-300 text-xs font-medium">
            <CheckCircle className="w-3.5 h-3.5 text-indigo-400" />
            <span>+55 clases</span>
          </div>
          <div className="flex items-center gap-2 px-3 sm:px-3.5 py-1.5 rounded-full bg-slate-900/80 border border-slate-800 text-slate-300 text-xs font-medium">
            <Zap className="w-3.5 h-3.5 text-indigo-400" />
            <span>Ejercicios prácticos</span>
          </div>
          <div className="flex items-center gap-2 px-3 sm:px-3.5 py-1.5 rounded-full bg-slate-900/80 border border-slate-800 text-slate-300 text-xs font-medium">
            <Shield className="w-3.5 h-3.5 text-indigo-400" />
            <span>100% Gratuito</span>
          </div>
        </div>

        {/* CTA principal + acceso rápido */}
        <div className="php-enter php-delay-4 relative z-10 pt-3 sm:pt-4 flex flex-col items-center gap-3 w-full max-w-md sm:max-w-none">
          <Link
            href="/aprende/01-fundamentos/hola-mundo"
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3 rounded-xl bg-gradient-to-r from-[#4F5D95] to-indigo-600 hover:from-[#5d6cae] hover:to-indigo-500 text-white text-sm font-bold shadow-lg shadow-indigo-500/20 transition-all"
          >
            <span>Empezar con la Lección 1</span>
            <ChevronRight className="w-4 h-4" />
          </Link>

          <span className="text-[11px] text-slate-400 font-medium pt-1">
            Inicio de sesión próximamente para sincronizar tu progreso
          </span>
          <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-2.5 sm:gap-3 w-full sm:w-auto">
            <button
              type="button"
              disabled
              title="Próximamente"
              className="flex items-center justify-center gap-2.5 px-4 py-2.5 rounded-xl bg-slate-900/70 border border-slate-800 text-xs font-medium text-slate-400 cursor-not-allowed shadow-md"
            >
              <svg className="w-4 h-4 shrink-0" viewBox="0 0 24 24">
                <path fill="#EA4335" d="M12 5c1.6 0 3 .6 4.1 1.6l3.1-3.1C17.3 1.7 14.8 1 12 1 7.5 1 3.7 3.6 1.9 7.3l3.7 2.9C6.5 7.4 9 5 12 5z"/>
                <path fill="#4285F4" d="M23.5 12.3c0-.8-.1-1.6-.2-2.3H12v4.5h6.5c-.3 1.5-1.1 2.8-2.4 3.7l3.7 2.9c2.2-2 3.7-5 3.7-8.8z"/>
                <path fill="#FBBC05" d="M5.6 14.8c-.2-.7-.4-1.5-.4-2.3s.2-1.6.4-2.3L1.9 7.3C.7 9.7 0 10.8 0 12.5s.7 2.8 1.9 5.2l3.7-2.9z"/>
                <path fill="#34A853" d="M12 23c3.2 0 6-1.1 8-3l-3.7-2.9c-1.1.7-2.5 1.2-4.3 1.2-3 0-5.5-2.4-6.4-5.2L1.9 16C3.7 19.7 7.5 23 12 23z"/>
              </svg>
              <span>Continuar con Google</span>
            </button>
            <button
              type="button"
              disabled
              title="Próximamente"
              className="flex items-center justify-center gap-2.5 px-4 py-2.5 rounded-xl bg-slate-900/70 border border-slate-800 text-xs font-medium text-slate-400 cursor-not-allowed shadow-md"
            >
              <Github className="w-4 h-4 text-slate-300 shrink-0" />
              <span>Continuar con GitHub</span>
            </button>
          </div>
        </div>
      </section>

      {/* RUTA COMPLETA DE TEMAS DE PHP (8 MÓDULOS COMPLETOS DETALLADOS POR EL USUARIO) */}
      <section className="pt-2 sm:pt-4 pb-12 sm:pb-16 max-w-5xl mx-auto px-1 sm:px-6">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-5">
          {/* MÓDULO 01: INTRODUCCIÓN */}
          <div className="php-enter php-delay-4 relative p-5 rounded-2xl bg-slate-900/30 sm:bg-transparent border border-slate-800/60 sm:border-transparent hover:border-[#777BB4]/60 hover:bg-slate-900/80 hover:shadow-[0_0_25px_rgba(119,123,180,0.18)] hover:-translate-y-1 transition-all duration-300 overflow-hidden group space-y-3">
            <span className="absolute top-3.5 right-4 text-4xl font-black text-slate-800/30 group-hover:text-[#A5B4FC]/20 transition-colors duration-300 select-none pointer-events-none font-mono">
              01
            </span>

            <div className="space-y-3 relative z-10">
              <div className="flex items-center gap-2.5">
                <BookOpen className="w-4 h-4 text-[#A5B4FC] shrink-0" />
                <h3 className="text-sm font-bold text-[#A5B4FC] tracking-tight">
                  Introducción
                </h3>
              </div>

              <p className="text-[11px] text-slate-400 font-normal leading-snug max-w-[85%]">
                Definición, historia y primeros pasos con PHP.
              </p>

              <ul className="space-y-1 pt-1">
                {[
                  { slug: "hola-mundo", label: "¿Qué es PHP y cómo funciona?" },
                  { slug: "la-consola-y-etiquetas-php", label: "La consola y etiquetas <?php ?>" },
                  { slug: "variables-y-constantes", label: "Variables y Constantes" },
                  { slug: "tipos-de-datos-escalares", label: "Tipos de datos escalares" },
                  { slug: "operadores-de-comparacion", label: "Operadores de comparación" },
                  { slug: "operadores-logicos", label: "Operadores lógicos" },
                  { slug: "comentarios-y-buenas-practicas", label: "Comentarios y buenas prácticas" },
                  { slug: "echo-y-print", label: "Echo y Print" },
                  { slug: "null-y-isset", label: "null y isset()" },
                ].map((item) => (
                  <li key={item.slug}>
                    <Link
                      href={`/aprende/01-fundamentos/${item.slug}`}
                      className="flex items-center gap-2 py-1.5 sm:py-1 text-[13px] sm:text-[12px] font-medium text-white hover:text-[#A5B4FC] transition-colors group/item"
                    >
                      {isDone(item.slug) ? (
                        <CheckCircle className="w-3.5 h-3.5 text-emerald-400 shrink-0" />
                      ) : (
                        <ChevronRight className="w-3.5 h-3.5 text-[#A5B4FC] shrink-0" />
                      )}
                      <span>{item.label}</span>
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* MÓDULO 02: ESTRUCTURAS DE CONTROL */}
          <div className="php-enter php-delay-5 relative p-5 rounded-2xl bg-slate-900/30 sm:bg-transparent border border-slate-800/60 sm:border-transparent hover:border-[#777BB4]/60 hover:bg-slate-900/80 hover:shadow-[0_0_25px_rgba(119,123,180,0.18)] hover:-translate-y-1 transition-all duration-300 overflow-hidden group space-y-3">
            <span className="absolute top-3.5 right-4 text-4xl font-black text-slate-800/30 group-hover:text-[#A5B4FC]/20 transition-colors duration-300 select-none pointer-events-none font-mono">
              02
            </span>

            <div className="space-y-3 relative z-10">
              <div className="flex items-center gap-2.5">
                <GitBranch className="w-4 h-4 text-[#A5B4FC] shrink-0" />
                <h3 className="text-sm font-bold text-[#A5B4FC] tracking-tight">
                  Estructuras de control
                </h3>
              </div>

              <p className="text-[11px] text-slate-400 font-normal leading-snug max-w-[85%]">
                Condicionales y bucles para controlar el flujo de tu código.
              </p>

              <ul className="space-y-1 pt-1">
                {[
                  { slug: "condicional-if-else", label: "Condicional if / else" },
                  { slug: "bucles-con-while", label: "Bucles con while" },
                  { slug: "bucles-con-do-while", label: "Bucles con do while" },
                  { slug: "expresiones-y-declaraciones", label: "Expresiones y Declaraciones" },
                  { slug: "bucles-con-for", label: "Bucles con for" },
                  { slug: "switch-y-match", label: "Condiciones con Switch y Match" },
                ].map((item) => (
                  <li key={item.slug}>
                    <Link
                      href={`/aprende/02-estructuras-de-control/${item.slug}`}
                      className="flex items-center gap-2 py-1.5 sm:py-1 text-[13px] sm:text-[12px] font-medium text-white hover:text-[#A5B4FC] transition-colors group/item"
                    >
                      {isDone(item.slug) ? (
                        <CheckCircle className="w-3.5 h-3.5 text-emerald-400 shrink-0" />
                      ) : (
                        <ChevronRight className="w-3.5 h-3.5 text-[#A5B4FC] shrink-0" />
                      )}
                      <span>{item.label}</span>
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* MÓDULO 03: FUNCIONES */}
          <div className="php-enter php-delay-6 relative p-5 rounded-2xl bg-slate-900/30 sm:bg-transparent border border-slate-800/60 sm:border-transparent hover:border-[#777BB4]/60 hover:bg-slate-900/80 hover:shadow-[0_0_25px_rgba(119,123,180,0.18)] hover:-translate-y-1 transition-all duration-300 overflow-hidden group space-y-3">
            <span className="absolute top-3.5 right-4 text-4xl font-black text-slate-800/30 group-hover:text-[#A5B4FC]/20 transition-colors duration-300 select-none pointer-events-none font-mono">
              03
            </span>

            <div className="space-y-3 relative z-10">
              <div className="flex items-center gap-2.5">
                <Code2 className="w-4 h-4 text-[#A5B4FC] shrink-0" />
                <h3 className="text-sm font-bold text-[#A5B4FC] tracking-tight">
                  Funciones
                </h3>
              </div>

              <p className="text-[11px] text-slate-400 font-normal leading-snug max-w-[85%]">
                Bloques de código reutilizables con parámetros y diferentes sintaxis.
              </p>

              <ul className="space-y-1 pt-1">
                {[
                  { slug: "tu-primera-funcion", label: "Tu primera función" },
                  { slug: "parametros-y-tipado-estricto", label: "Parámetros y Tipado estricto" },
                  { slug: "parametros-con-nombre", label: "Parámetros con nombre" },
                  { slug: "funciones-anonimas-y-closures", label: "Funciones anónimas y Closures" },
                  { slug: "funciones-flecha", label: "Funciones flecha (fn)" },
                  { slug: "scope-ambito-de-variables", label: "Scope (Ámbito de variables)" },
                ].map((item) => (
                  <li key={item.slug}>
                    <Link
                      href={`/aprende/03-funciones/${item.slug}`}
                      className="flex items-center gap-2 py-1.5 sm:py-1 text-[13px] sm:text-[12px] font-medium text-white hover:text-[#A5B4FC] transition-colors group/item"
                    >
                      {isDone(item.slug) ? (
                        <CheckCircle className="w-3.5 h-3.5 text-emerald-400 shrink-0" />
                      ) : (
                        <ChevronRight className="w-3.5 h-3.5 text-[#A5B4FC] shrink-0" />
                      )}
                      <span>{item.label}</span>
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* MÓDULO 04: ARRAYS */}
          <div className="php-enter php-delay-7 relative p-5 rounded-2xl bg-slate-900/30 sm:bg-transparent border border-slate-800/60 sm:border-transparent hover:border-[#777BB4]/60 hover:bg-slate-900/80 hover:shadow-[0_0_25px_rgba(119,123,180,0.18)] hover:-translate-y-1 transition-all duration-300 overflow-hidden group space-y-3">
            <span className="absolute top-3.5 right-4 text-4xl font-black text-slate-800/30 group-hover:text-[#A5B4FC]/20 transition-colors duration-300 select-none pointer-events-none font-mono">
              04
            </span>

            <div className="space-y-3 relative z-10">
              <div className="flex items-center gap-2.5">
                <Layers className="w-4 h-4 text-[#A5B4FC] shrink-0" />
                <h3 className="text-sm font-bold text-[#A5B4FC] tracking-tight">
                  Arrays
                </h3>
              </div>

              <p className="text-[11px] text-slate-400 font-normal leading-snug max-w-[85%]">
                Almacena y manipula colecciones de datos indexados y asociativos.
              </p>

              <ul className="space-y-1 pt-1">
                {[
                  { slug: "que-son-los-arrays", label: "¿Qué son los Arrays en PHP?" },
                  { slug: "metodos-array-map-filter-reduce", label: "Métodos de manipulación (array_map, filter, reduce)" },
                  { slug: "iteracion-con-foreach", label: "Iteración y Recorrido con foreach" },
                  { slug: "buscar-en-arrays", label: "Buscar en Arrays (in_array, array_search)" },
                  { slug: "ordenar-arrays", label: "Ordenar Arrays" },
                  { slug: "desestructuracion-de-arrays", label: "Desestructuración de Arrays" },
                ].map((item) => (
                  <li key={item.slug}>
                    <Link
                      href={`/aprende/04-arrays/${item.slug}`}
                      className="flex items-center gap-2 py-1.5 sm:py-1 text-[13px] sm:text-[12px] font-medium text-white hover:text-[#A5B4FC] transition-colors group/item"
                    >
                      {isDone(item.slug) ? (
                        <CheckCircle className="w-3.5 h-3.5 text-emerald-400 shrink-0" />
                      ) : (
                        <ChevronRight className="w-3.5 h-3.5 text-[#A5B4FC] shrink-0" />
                      )}
                      <span>{item.label}</span>
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* MÓDULO 05: OBJETOS (POO) */}
          <div className="php-enter php-delay-8 relative p-5 rounded-2xl bg-transparent border border-transparent hover:border-[#777BB4]/60 hover:bg-slate-900/80 hover:shadow-[0_0_25px_rgba(119,123,180,0.18)] hover:-translate-y-1 transition-all duration-300 overflow-hidden group space-y-3">
            <span className="absolute top-3.5 right-4 text-4xl font-black text-slate-800/30 group-hover:text-[#A5B4FC]/20 transition-colors duration-300 select-none pointer-events-none font-mono">
              05
            </span>

            <div className="space-y-3 relative z-10">
              <div className="flex items-center gap-2.5">
                <Box className="w-4 h-4 text-[#A5B4FC] shrink-0" />
                <h3 className="text-sm font-bold text-[#A5B4FC] tracking-tight">
                  Objetos (POO)
                </h3>
              </div>

              <p className="text-[11px] text-slate-400 font-normal leading-snug max-w-[85%]">
                Agrupa datos y comportamientos para modelar entidades.
              </p>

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
                    <span>Encapsulación (public, private, protected)</span>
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
                    <span>Métodos y propiedades estáticas</span>
                  </span>
                </li>
                <li>
                  <span className="flex items-center gap-2 text-[12px] font-medium text-slate-400">
                    <ChevronRight className="w-3 h-3 text-slate-600 shrink-0" />
                    <span>Traits y Enums respaldados</span>
                  </span>
                </li>
                <li>
                  <span className="flex items-center gap-2 text-[12px] font-medium text-slate-400">
                    <ChevronRight className="w-3 h-3 text-slate-600 shrink-0" />
                    <span>Clases abstractas</span>
                  </span>
                </li>
                <li>
                  <span className="flex items-center gap-2 text-[12px] font-medium text-slate-400">
                    <ChevronRight className="w-3 h-3 text-slate-600 shrink-0" />
                    <span>Namespaces (organización de código)</span>
                  </span>
                </li>
              </ul>
            </div>
          </div>

          {/* MÓDULO 06: MANEJO DE ERRORES */}
          <div className="php-enter php-delay-9 relative p-5 rounded-2xl bg-transparent border border-transparent hover:border-[#777BB4]/60 hover:bg-slate-900/80 hover:shadow-[0_0_25px_rgba(119,123,180,0.18)] hover:-translate-y-1 transition-all duration-300 overflow-hidden group space-y-3">
            <span className="absolute top-3.5 right-4 text-4xl font-black text-slate-800/30 group-hover:text-[#A5B4FC]/20 transition-colors duration-300 select-none pointer-events-none font-mono">
              06
            </span>

            <div className="space-y-3 relative z-10">
              <div className="flex items-center gap-2.5">
                <ShieldAlert className="w-4 h-4 text-[#A5B4FC] shrink-0" />
                <h3 className="text-sm font-bold text-[#A5B4FC] tracking-tight">
                  Manejo de errores
                </h3>
              </div>

              <p className="text-[11px] text-slate-400 font-normal leading-snug max-w-[85%]">
                Detecta y controla fallos antes de que rompan tu aplicación.
              </p>

              <ul className="space-y-1.5 pt-1">
                <li>
                  <span className="flex items-center gap-2 text-[12px] font-medium text-slate-400">
                    <ChevronRight className="w-3 h-3 text-slate-600 shrink-0" />
                    <span>Try / Catch / Finally</span>
                  </span>
                </li>
                <li>
                  <span className="flex items-center gap-2 text-[12px] font-medium text-slate-400">
                    <ChevronRight className="w-3 h-3 text-slate-600 shrink-0" />
                    <span>Excepciones personalizadas</span>
                  </span>
                </li>
                <li>
                  <span className="flex items-center gap-2 text-[12px] font-medium text-slate-400">
                    <ChevronRight className="w-3 h-3 text-slate-600 shrink-0" />
                    <span>Tipos de errores en PHP (Warning, Fatal Error, Exception)</span>
                  </span>
                </li>
              </ul>
            </div>
          </div>

          {/* MÓDULO 07: WEB Y FORMULARIOS */}
          <div className="php-enter php-delay-10 relative p-5 rounded-2xl bg-transparent border border-transparent hover:border-[#777BB4]/60 hover:bg-slate-900/80 hover:shadow-[0_0_25px_rgba(119,123,180,0.18)] hover:-translate-y-1 transition-all duration-300 overflow-hidden group space-y-3">
            <span className="absolute top-3.5 right-4 text-4xl font-black text-slate-800/30 group-hover:text-[#A5B4FC]/20 transition-colors duration-300 select-none pointer-events-none font-mono">
              07
            </span>

            <div className="space-y-3 relative z-10">
              <div className="flex items-center gap-2.5">
                <Globe className="w-4 h-4 text-[#A5B4FC] shrink-0" />
                <h3 className="text-sm font-bold text-[#A5B4FC] tracking-tight">
                  Web y formularios
                </h3>
              </div>

              <p className="text-[11px] text-slate-400 font-normal leading-snug max-w-[85%]">
                Conecta PHP con el navegador: recibe y procesa datos del usuario.
              </p>

              <ul className="space-y-1.5 pt-1">
                <li>
                  <span className="flex items-center gap-2 text-[12px] font-medium text-slate-400">
                    <ChevronRight className="w-3 h-3 text-slate-600 shrink-0" />
                    <span>Superglobales: $_GET, $_POST, $_REQUEST</span>
                  </span>
                </li>
                <li>
                  <span className="flex items-center gap-2 text-[12px] font-medium text-slate-400">
                    <ChevronRight className="w-3 h-3 text-slate-600 shrink-0" />
                    <span>Formularios HTML + validación en PHP</span>
                  </span>
                </li>
                <li>
                  <span className="flex items-center gap-2 text-[12px] font-medium text-slate-400">
                    <ChevronRight className="w-3 h-3 text-slate-600 shrink-0" />
                    <span>Sesiones ($_SESSION)</span>
                  </span>
                </li>
                <li>
                  <span className="flex items-center gap-2 text-[12px] font-medium text-slate-400">
                    <ChevronRight className="w-3 h-3 text-slate-600 shrink-0" />
                    <span>Cookies</span>
                  </span>
                </li>
                <li>
                  <span className="flex items-center gap-2 text-[12px] font-medium text-slate-400">
                    <ChevronRight className="w-3 h-3 text-slate-600 shrink-0" />
                    <span>Subida de archivos ($_FILES)</span>
                  </span>
                </li>
              </ul>
            </div>
          </div>

          {/* MÓDULO 08: BASES DE DATOS & LARAVEL */}
          <div className="php-enter php-delay-11 relative p-5 rounded-2xl bg-transparent border border-transparent hover:border-[#777BB4]/60 hover:bg-slate-900/80 hover:shadow-[0_0_25px_rgba(119,123,180,0.18)] hover:-translate-y-1 transition-all duration-300 overflow-hidden group space-y-3">
            <span className="absolute top-3.5 right-4 text-4xl font-black text-slate-800/30 group-hover:text-[#A5B4FC]/20 transition-colors duration-300 select-none pointer-events-none font-mono">
              08
            </span>

            <div className="space-y-3 relative z-10">
              <div className="flex items-center gap-2.5">
                <Database className="w-4 h-4 text-[#A5B4FC] shrink-0" />
                <h3 className="text-sm font-bold text-[#A5B4FC] tracking-tight">
                  Bases de datos & Laravel
                </h3>
              </div>

              <p className="text-[11px] text-slate-400 font-normal leading-snug max-w-[85%]">
                PDO, Prepared statements, Composer y arquitectura MVC.
              </p>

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
                    <span>CRUD completo con PDO</span>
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
