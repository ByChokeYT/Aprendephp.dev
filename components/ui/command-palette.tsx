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
    const down = (e: KeyboardEvent) => {
      if (e.key === "k" && (e.metaKey || e.ctrlKey)) {
        e.preventDefault();
        if (isOpen) {
          onClose();
        } else {
          // Open handled by parent or toggle
        }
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
    <div className="fixed inset-0 z-50 bg-slate-950/80 backdrop-blur-md flex items-start justify-center pt-20 px-4">
      <div
        className="fixed inset-0"
        onClick={onClose}
        aria-hidden="true"
      />

      <div className="relative w-full max-w-xl bg-slate-900 border border-indigo-500/30 rounded-2xl shadow-2xl shadow-indigo-950/50 overflow-hidden z-10">
        <Command label="Command Palette" className="w-full">
          <div className="flex items-center border-b border-slate-800 px-4 py-3">
            <SearchIcon className="w-5 h-5 text-indigo-400 mr-3" />
            <Command.Input
              placeholder="Buscar lecciones, temas de PHP 8 o trofeos... (Esc para salir)"
              className="w-full bg-transparent text-slate-100 placeholder-slate-500 text-sm focus:outline-none"
            />
          </div>

          <Command.List className="max-h-80 overflow-y-auto p-2 space-y-1">
            <Command.Empty className="p-4 text-center text-sm text-slate-400">
              No se encontraron lecciones ni trofeos.
            </Command.Empty>

            <Command.Group heading="Lecciones Populares" className="text-xs font-semibold text-indigo-400 px-3 py-1.5 uppercase tracking-wider">
              <Command.Item
                onSelect={() => navigateTo("/aprende/01-fundamentos/hola-mundo")}
                className="flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium text-slate-200 hover:bg-indigo-600/20 hover:text-indigo-300 cursor-pointer transition-colors"
              >
                <Terminal className="w-4 h-4 text-indigo-400" />
                <span>1. ¡Hola Elefante! (Tu primer script)</span>
              </Command.Item>

              <Command.Item
                onSelect={() => navigateTo("/aprende/01-fundamentos/match-expression")}
                className="flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium text-slate-200 hover:bg-indigo-600/20 hover:text-indigo-300 cursor-pointer transition-colors"
              >
                <Code className="w-4 h-4 text-purple-400" />
                <span>2. La poderosa expresión match</span>
              </Command.Item>
            </Command.Group>

            <Command.Group heading="Secciones de la Plataforma" className="text-xs font-semibold text-indigo-400 px-3 py-1.5 uppercase tracking-wider pt-2">
              <Command.Item
                onSelect={() => navigateTo("/logros")}
                className="flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium text-slate-200 hover:bg-amber-500/20 hover:text-amber-300 cursor-pointer transition-colors"
              >
                <Trophy className="w-4 h-4 text-amber-400" />
                <span>Galería de Trofeos & Medallas</span>
              </Command.Item>
            </Command.Group>
          </Command.List>

          <div className="border-t border-slate-800 px-4 py-2 flex items-center justify-between text-[11px] text-slate-500 bg-slate-950/50">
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
