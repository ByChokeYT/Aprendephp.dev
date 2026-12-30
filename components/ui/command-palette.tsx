"use client";

import { useEffect, useState } from "react";
import { Command } from "cmdk";
import { useRouter } from "next/navigation";
import { Terminal, Trophy, Sparkles, BookOpen, Flame, Code } from "lucide-react";

interface CommandPaletteProps {
  isOpen: boolean;
  onClose: () => void;
}

export function CommandPalette({ isOpen, onClose }: CommandPaletteProps) {
  const router = useRouter();

  useEffect(() => {
    if (!isOpen) return;
    const down = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        e.preventDefault();
        onClose();
      }
    };

    document.addEventListener("keydown", down);
    return () => document.removeEventListener("keydown", down);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const navigateTo = (path: string) => {
    router.push(path);
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 bg-slate-950/80 backdrop-blur-md flex items-start justify-center pt-10 sm:pt-20 px-3 sm:px-4">
      <div
        className="fixed inset-0"
        onClick={onClose}
        aria-hidden="true"
      />

      <div className="relative w-full max-w-xl bg-slate-900 border border-indigo-500/30 rounded-2xl shadow-2xl shadow-indigo-950/50 overflow-hidden z-10">
        <Command label="Command Palette" className="w-full">
          <div className="flex items-center border-b border-slate-800 px-3.5 sm:px-4 py-3 gap-2.5">
            <SearchIcon className="w-5 h-5 text-indigo-400 shrink-0" />
            <Command.Input
              autoFocus
              placeholder="Buscar lecciones o trofeos..."
              className="w-full bg-transparent text-slate-100 placeholder-slate-500 text-sm focus:outline-none"
            />
            <button
              type="button"
              onClick={onClose}
              aria-label="Cerrar buscador"
              className="sm:hidden px-2 py-1 rounded-lg text-xs font-semibold text-slate-400 hover:text-white bg-slate-800/80 shrink-0"
            >
              Cerrar
            </button>
          </div>

          <Command.List className="max-h-[60vh] sm:max-h-80 overflow-y-auto p-2 space-y-1">
            <Command.Empty className="p-4 text-center text-sm text-slate-400">
              No se encontraron lecciones ni trofeos.
            </Command.Empty>

            <Command.Group heading="Lecciones Disponibles" className="text-xs font-semibold text-indigo-400 px-3 py-1.5 uppercase tracking-wider">
              <Command.Item
                onSelect={() => navigateTo("/aprende/01-fundamentos/hola-mundo")}
                className="flex items-center gap-3 px-3 py-3 sm:py-2.5 rounded-xl text-sm font-medium text-slate-200 hover:bg-indigo-600/20 hover:text-indigo-300 cursor-pointer transition-colors"
              >
                <Terminal className="w-4 h-4 text-indigo-400 shrink-0" />
                <span>1. ¿Qué es PHP y cómo funciona?</span>
              </Command.Item>

              <Command.Item
                onSelect={() => navigateTo("/aprende/01-fundamentos/la-consola-y-etiquetas-php")}
                className="flex items-center gap-3 px-3 py-3 sm:py-2.5 rounded-xl text-sm font-medium text-slate-200 hover:bg-indigo-600/20 hover:text-indigo-300 cursor-pointer transition-colors"
              >
                <Code className="w-4 h-4 text-purple-400 shrink-0" />
                <span>2. La consola y etiquetas &lt;?php ?&gt;</span>
              </Command.Item>

              <Command.Item
                onSelect={() => navigateTo("/aprende/01-fundamentos/variables-y-constantes")}
                className="flex items-center gap-3 px-3 py-3 sm:py-2.5 rounded-xl text-sm font-medium text-slate-200 hover:bg-indigo-600/20 hover:text-indigo-300 cursor-pointer transition-colors"
              >
                <BookOpen className="w-4 h-4 text-emerald-400 shrink-0" />
                <span>3. Variables y Constantes</span>
              </Command.Item>

              <Command.Item
                onSelect={() => navigateTo("/aprende/01-fundamentos/tipos-de-datos-escalares")}
                className="flex items-center gap-3 px-3 py-3 sm:py-2.5 rounded-xl text-sm font-medium text-slate-200 hover:bg-indigo-600/20 hover:text-indigo-300 cursor-pointer transition-colors"
              >
                <Sparkles className="w-4 h-4 text-sky-400 shrink-0" />
                <span>4. Tipos de datos escalares</span>
              </Command.Item>

              <Command.Item
                onSelect={() => navigateTo("/aprende/01-fundamentos/operadores-de-comparacion")}
                className="flex items-center gap-3 px-3 py-3 sm:py-2.5 rounded-xl text-sm font-medium text-slate-200 hover:bg-indigo-600/20 hover:text-indigo-300 cursor-pointer transition-colors"
              >
                <Code className="w-4 h-4 text-amber-400 shrink-0" />
                <span>5. Operadores de comparación</span>
              </Command.Item>

              <Command.Item
                onSelect={() => navigateTo("/aprende/01-fundamentos/operadores-logicos")}
                className="flex items-center gap-3 px-3 py-3 sm:py-2.5 rounded-xl text-sm font-medium text-slate-200 hover:bg-indigo-600/20 hover:text-indigo-300 cursor-pointer transition-colors"
              >
                <Flame className="w-4 h-4 text-purple-400 shrink-0" />
                <span>6. Operadores lógicos</span>
              </Command.Item>

              <Command.Item
                onSelect={() => navigateTo("/aprende/01-fundamentos/comentarios-y-buenas-practicas")}
                className="flex items-center gap-3 px-3 py-3 sm:py-2.5 rounded-xl text-sm font-medium text-slate-200 hover:bg-indigo-600/20 hover:text-indigo-300 cursor-pointer transition-colors"
              >
                <BookOpen className="w-4 h-4 text-amber-300 shrink-0" />
                <span>7. Comentarios y buenas prácticas</span>
              </Command.Item>

              <Command.Item
                onSelect={() => navigateTo("/aprende/01-fundamentos/echo-y-print")}
                className="flex items-center gap-3 px-3 py-3 sm:py-2.5 rounded-xl text-sm font-medium text-slate-200 hover:bg-indigo-600/20 hover:text-indigo-300 cursor-pointer transition-colors"
              >
                <Terminal className="w-4 h-4 text-emerald-400 shrink-0" />
                <span>8. Echo y Print</span>
              </Command.Item>

              <Command.Item
                onSelect={() => navigateTo("/aprende/01-fundamentos/null-y-isset")}
                className="flex items-center gap-3 px-3 py-3 sm:py-2.5 rounded-xl text-sm font-medium text-slate-200 hover:bg-indigo-600/20 hover:text-indigo-300 cursor-pointer transition-colors"
              >
                <Sparkles className="w-4 h-4 text-indigo-400 shrink-0" />
                <span>9. null y isset()</span>
              </Command.Item>
            </Command.Group>

            <Command.Group heading="Módulo 02: Estructuras de control" className="text-xs font-semibold text-indigo-400 px-3 py-1.5 uppercase tracking-wider pt-2">
              <Command.Item
                onSelect={() => navigateTo("/aprende/02-estructuras-de-control/condicional-if-else")}
                className="flex items-center gap-3 px-3 py-3 sm:py-2.5 rounded-xl text-sm font-medium text-slate-200 hover:bg-indigo-600/20 hover:text-indigo-300 cursor-pointer transition-colors"
              >
                <Code className="w-4 h-4 text-emerald-400 shrink-0" />
                <span>10. Condicional if / else</span>
              </Command.Item>

              <Command.Item
                onSelect={() => navigateTo("/aprende/02-estructuras-de-control/bucles-con-while")}
                className="flex items-center gap-3 px-3 py-3 sm:py-2.5 rounded-xl text-sm font-medium text-slate-200 hover:bg-indigo-600/20 hover:text-indigo-300 cursor-pointer transition-colors"
              >
                <Flame className="w-4 h-4 text-sky-400 shrink-0" />
                <span>11. Bucles con while</span>
              </Command.Item>

              <Command.Item
                onSelect={() => navigateTo("/aprende/02-estructuras-de-control/bucles-con-do-while")}
                className="flex items-center gap-3 px-3 py-3 sm:py-2.5 rounded-xl text-sm font-medium text-slate-200 hover:bg-indigo-600/20 hover:text-indigo-300 cursor-pointer transition-colors"
              >
                <Flame className="w-4 h-4 text-amber-400 shrink-0" />
                <span>12. Bucles con do while</span>
              </Command.Item>

              <Command.Item
                onSelect={() => navigateTo("/aprende/02-estructuras-de-control/expresiones-y-declaraciones")}
                className="flex items-center gap-3 px-3 py-3 sm:py-2.5 rounded-xl text-sm font-medium text-slate-200 hover:bg-indigo-600/20 hover:text-indigo-300 cursor-pointer transition-colors"
              >
                <BookOpen className="w-4 h-4 text-purple-400 shrink-0" />
                <span>13. Expresiones y Declaraciones</span>
              </Command.Item>

              <Command.Item
                onSelect={() => navigateTo("/aprende/02-estructuras-de-control/bucles-con-for")}
                className="flex items-center gap-3 px-3 py-3 sm:py-2.5 rounded-xl text-sm font-medium text-slate-200 hover:bg-indigo-600/20 hover:text-indigo-300 cursor-pointer transition-colors"
              >
                <Terminal className="w-4 h-4 text-indigo-400 shrink-0" />
                <span>14. Bucles con for</span>
              </Command.Item>

              <Command.Item
                onSelect={() => navigateTo("/aprende/02-estructuras-de-control/switch-y-match")}
                className="flex items-center gap-3 px-3 py-3 sm:py-2.5 rounded-xl text-sm font-medium text-slate-200 hover:bg-indigo-600/20 hover:text-indigo-300 cursor-pointer transition-colors"
              >
                <Sparkles className="w-4 h-4 text-emerald-400 shrink-0" />
                <span>15. Condiciones con Switch y Match</span>
              </Command.Item>
            </Command.Group>

            <Command.Group heading="Módulo 03: Funciones" className="text-xs font-semibold text-indigo-400 px-3 py-1.5 uppercase tracking-wider pt-2">
              <Command.Item
                onSelect={() => navigateTo("/aprende/03-funciones/tu-primera-funcion")}
                className="flex items-center gap-3 px-3 py-3 sm:py-2.5 rounded-xl text-sm font-medium text-slate-200 hover:bg-indigo-600/20 hover:text-indigo-300 cursor-pointer transition-colors"
              >
                <Code className="w-4 h-4 text-sky-400 shrink-0" />
                <span>16. Tu primera función</span>
              </Command.Item>

              <Command.Item
                onSelect={() => navigateTo("/aprende/03-funciones/parametros-y-tipado-estricto")}
                className="flex items-center gap-3 px-3 py-3 sm:py-2.5 rounded-xl text-sm font-medium text-slate-200 hover:bg-indigo-600/20 hover:text-indigo-300 cursor-pointer transition-colors"
              >
                <Sparkles className="w-4 h-4 text-emerald-400 shrink-0" />
                <span>17. Parámetros y Tipado estricto</span>
              </Command.Item>

              <Command.Item
                onSelect={() => navigateTo("/aprende/03-funciones/parametros-con-nombre")}
                className="flex items-center gap-3 px-3 py-3 sm:py-2.5 rounded-xl text-sm font-medium text-slate-200 hover:bg-indigo-600/20 hover:text-indigo-300 cursor-pointer transition-colors"
              >
                <BookOpen className="w-4 h-4 text-indigo-400 shrink-0" />
                <span>18. Parámetros con nombre</span>
              </Command.Item>

              <Command.Item
                onSelect={() => navigateTo("/aprende/03-funciones/funciones-anonimas-y-closures")}
                className="flex items-center gap-3 px-3 py-3 sm:py-2.5 rounded-xl text-sm font-medium text-slate-200 hover:bg-indigo-600/20 hover:text-indigo-300 cursor-pointer transition-colors"
              >
                <Code className="w-4 h-4 text-purple-400 shrink-0" />
                <span>19. Funciones anónimas y Closures</span>
              </Command.Item>

              <Command.Item
                onSelect={() => navigateTo("/aprende/03-funciones/funciones-flecha")}
                className="flex items-center gap-3 px-3 py-3 sm:py-2.5 rounded-xl text-sm font-medium text-slate-200 hover:bg-indigo-600/20 hover:text-indigo-300 cursor-pointer transition-colors"
              >
                <Flame className="w-4 h-4 text-amber-400 shrink-0" />
                <span>20. Funciones flecha (fn)</span>
              </Command.Item>

              <Command.Item
                onSelect={() => navigateTo("/aprende/03-funciones/scope-ambito-de-variables")}
                className="flex items-center gap-3 px-3 py-3 sm:py-2.5 rounded-xl text-sm font-medium text-slate-200 hover:bg-indigo-600/20 hover:text-indigo-300 cursor-pointer transition-colors"
              >
                <Terminal className="w-4 h-4 text-emerald-400 shrink-0" />
                <span>21. Scope (Ámbito de variables)</span>
              </Command.Item>
            </Command.Group>

            <Command.Group heading="Módulo 04: Arrays" className="text-xs font-semibold text-indigo-400 px-3 py-1.5 uppercase tracking-wider pt-2">
              <Command.Item
                onSelect={() => navigateTo("/aprende/04-arrays/que-son-los-arrays")}
                className="flex items-center gap-3 px-3 py-3 sm:py-2.5 rounded-xl text-sm font-medium text-slate-200 hover:bg-indigo-600/20 hover:text-indigo-300 cursor-pointer transition-colors"
              >
                <Code className="w-4 h-4 text-indigo-400 shrink-0" />
                <span>22. ¿Qué son los Arrays en PHP?</span>
              </Command.Item>

              <Command.Item
                onSelect={() => navigateTo("/aprende/04-arrays/metodos-array-map-filter-reduce")}
                className="flex items-center gap-3 px-3 py-3 sm:py-2.5 rounded-xl text-sm font-medium text-slate-200 hover:bg-indigo-600/20 hover:text-indigo-300 cursor-pointer transition-colors"
              >
                <Sparkles className="w-4 h-4 text-sky-400 shrink-0" />
                <span>23. Métodos (array_map, filter, reduce)</span>
              </Command.Item>

              <Command.Item
                onSelect={() => navigateTo("/aprende/04-arrays/iteracion-con-foreach")}
                className="flex items-center gap-3 px-3 py-3 sm:py-2.5 rounded-xl text-sm font-medium text-slate-200 hover:bg-indigo-600/20 hover:text-indigo-300 cursor-pointer transition-colors"
              >
                <Flame className="w-4 h-4 text-emerald-400 shrink-0" />
                <span>24. Iteración y Recorrido con foreach</span>
              </Command.Item>

              <Command.Item
                onSelect={() => navigateTo("/aprende/04-arrays/buscar-en-arrays")}
                className="flex items-center gap-3 px-3 py-3 sm:py-2.5 rounded-xl text-sm font-medium text-slate-200 hover:bg-indigo-600/20 hover:text-indigo-300 cursor-pointer transition-colors"
              >
                <BookOpen className="w-4 h-4 text-sky-400 shrink-0" />
                <span>25. Buscar en Arrays (in_array, array_search)</span>
              </Command.Item>

              <Command.Item
                onSelect={() => navigateTo("/aprende/04-arrays/ordenar-arrays")}
                className="flex items-center gap-3 px-3 py-3 sm:py-2.5 rounded-xl text-sm font-medium text-slate-200 hover:bg-indigo-600/20 hover:text-indigo-300 cursor-pointer transition-colors"
              >
                <Code className="w-4 h-4 text-amber-400 shrink-0" />
                <span>26. Ordenar Arrays</span>
              </Command.Item>

              <Command.Item
                onSelect={() => navigateTo("/aprende/04-arrays/desestructuracion-de-arrays")}
                className="flex items-center gap-3 px-3 py-3 sm:py-2.5 rounded-xl text-sm font-medium text-slate-200 hover:bg-indigo-600/20 hover:text-indigo-300 cursor-pointer transition-colors"
              >
                <Terminal className="w-4 h-4 text-emerald-400 shrink-0" />
                <span>27. Desestructuración de Arrays</span>
              </Command.Item>
            </Command.Group>

            <Command.Group heading="Secciones de la Plataforma" className="text-xs font-semibold text-indigo-400 px-3 py-1.5 uppercase tracking-wider pt-2">
              <Command.Item
                onSelect={() => navigateTo("/logros")}
                className="flex items-center gap-3 px-3 py-3 sm:py-2.5 rounded-xl text-sm font-medium text-slate-200 hover:bg-amber-500/20 hover:text-amber-300 cursor-pointer transition-colors"
              >
                <Trophy className="w-4 h-4 text-amber-400 shrink-0" />
                <span>Galería de Trofeos &amp; Medallas</span>
              </Command.Item>
            </Command.Group>
          </Command.List>

          <div className="hidden sm:flex border-t border-slate-800 px-4 py-2 items-center justify-between text-[11px] text-slate-500 bg-slate-950/50">
            <span>Usa <kbd className="px-1 py-0.5 bg-slate-800 rounded border border-slate-700 text-slate-300">↑</kbd> <kbd className="px-1 py-0.5 bg-slate-800 rounded border border-slate-700 text-slate-300">↓</kbd> para navegar</span>
            <span>Presiona <kbd className="px-1 py-0.5 bg-slate-800 rounded border border-slate-700 text-slate-300">ESC</kbd> para cerrar</span>
          </div>
        </Command>
      </div>
    </div>
  );
}

function SearchIcon(props: React.SVGProps<SVGSVGElement>) {
  return (
    <svg
      {...props}
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      viewBox="0 0 24 24"
    >
      <circle cx="11" cy="11" r="8" />
      <line x1="21" y1="21" x2="16.65" y2="16.65" />
    </svg>
  );
}
