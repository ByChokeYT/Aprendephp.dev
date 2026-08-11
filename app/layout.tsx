"use client";

import { useState } from "react";
import "./globals.css";
import { Navbar } from "@/components/navigation/navbar";
import { CommandPalette } from "@/components/ui/command-palette";

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const [isCommandPaletteOpen, setIsCommandPaletteOpen] = useState(false);

  return (
    <html lang="es" className="dark">
      <head>
        <title>🐘 Aprende PHP 8.3 — Plataforma Interactiva & Gamificada</title>
        <meta
          name="description"
          content="Aprende PHP 8.3 moderno desde cero hasta nivel profesional con lecciones interactivas, editor en vivo, tutor IA y galería de trofeos."
        />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <link rel="icon" href="/favicon.ico" />
      </head>
      <body className="min-h-screen bg-[#0b0f19] text-slate-100 flex flex-col selection:bg-indigo-500/30 selection:text-indigo-200">
        {/* Navigation Bar */}
        <Navbar onOpenCommandPalette={() => setIsCommandPaletteOpen(true)} />

        {/* Main Content Area */}
        <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-6">
          {children}
        </main>

        {/* Footer */}
        <footer className="w-full border-t border-slate-800/80 py-6 text-center text-xs text-slate-400 glass-panel mt-12">
          <div className="max-w-7xl mx-auto px-4 flex flex-col sm:flex-row items-center justify-between gap-4">
            <div className="flex items-center gap-2">
              <span className="text-lg">🐘</span>
              <span className="font-bold text-slate-300">Aprende PHP 8.3</span>
              <span className="text-slate-400">— Plataforma de comunidad</span>
            </div>
            <p className="text-slate-400">
              Inspirado en la excelencia técnica de aprendejavascript.dev
            </p>
          </div>
        </footer>

        {/* Global Command Palette */}
        <CommandPalette
          isOpen={isCommandPaletteOpen}
          onClose={() => setIsCommandPaletteOpen(false)}
        />
      </body>
    </html>
  );
}
