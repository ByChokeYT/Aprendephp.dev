"use client";

import { useEffect, useState } from "react";
import "./globals.css";
import Image from "next/image";
import { Share2, Heart, CheckCircle2 } from "lucide-react";
import { Navbar } from "@/components/navigation/navbar";
import { CommandPalette } from "@/components/ui/command-palette";
import { InteractiveGridBackground } from "@/components/ui/interactive-grid-background";
import { PhpBootIntro } from "@/components/ui/php-boot-intro";

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const [isCommandPaletteOpen, setIsCommandPaletteOpen] = useState(false);
  const [copiedToast, setCopiedToast] = useState(false);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key.toLowerCase() === "k" && (e.metaKey || e.ctrlKey)) {
        e.preventDefault();
        setIsCommandPaletteOpen((prev) => !prev);
      }
    };
    document.addEventListener("keydown", handleKeyDown);
    return () => document.removeEventListener("keydown", handleKeyDown);
  }, []);

  const handleShare = async () => {
    if (typeof window === "undefined") return;
    try {
      await navigator.clipboard.writeText(window.location.href);
      setCopiedToast(true);
      setTimeout(() => setCopiedToast(false), 2200);
    } catch {
      // Fallback silencioso si el navegador bloquea el portapapeles
    }
  };

  return (
    <html lang="es" className="dark">
      <head>
        <title>Aprende PHP - Curso de PHP desde cero y paso a paso</title>
        <meta
          name="description"
          content="Curso interactivo de PHP moderno desde cero y paso a paso. Domina sintaxis básica, POO, patrones de diseño y desarrollo web con ejecutor en vivo."
        />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <link rel="icon" href="/php.webp" type="image/webp" />
        <link rel="shortcut icon" href="/php.webp" type="image/webp" />
        <link rel="apple-touch-icon" href="/php.webp" />
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link href="https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@400;500;600;700;800;900&display=swap" rel="stylesheet" />
      </head>
      <body className="min-h-screen bg-[#0b0f19] text-slate-100 flex flex-col selection:bg-indigo-500/30 selection:text-indigo-200 relative">
        {/* One-time PHP Entrance Reveal on Initial Load / Refresh */}
        <PhpBootIntro />

        {/* Global Interactive Blueprint Grid Background */}
        <InteractiveGridBackground />

        {/* Navigation Bar */}
        <Navbar onOpenCommandPalette={() => setIsCommandPaletteOpen(true)} />

        {/* Main Content Area */}
        <main className="relative z-10 flex-1 max-w-7xl w-full mx-auto px-3 sm:px-6 lg:px-8 py-4 sm:py-6">
          {children}
        </main>

        {/* Footer (Centrado & Personalizado con Iconos Vectoriales) */}
        <footer className="relative z-10 w-full border-t border-slate-800/80 py-8 text-center text-xs text-slate-400 glass-panel mt-16">
          <div className="max-w-4xl mx-auto px-4 flex flex-col items-center justify-center gap-3">
            <div className="flex items-center justify-center gap-2">
              <Image
                src="/php.webp"
                alt="PHP Logo"
                width={22}
                height={22}
                className="w-5.5 h-5.5 object-contain"
              />
              <span className="font-extrabold text-sm text-slate-200 tracking-tight font-sans">Aprende PHP</span>
            </div>

            <div className="flex flex-wrap items-center justify-center gap-3 text-xs font-semibold text-slate-400">
              <a
                href="https://discord.gg"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-1.5 hover:text-indigo-400 transition-colors"
              >
                <svg className="w-3.5 h-3.5 fill-current text-indigo-400" viewBox="0 0 24 24">
                  <path d="M20.317 4.37a19.791 19.791 0 0 0-4.885-1.515.074.074 0 0 0-.079.037c-.21.375-.444.864-.608 1.25a18.27 18.27 0 0 0-5.487 0 12.64 12.64 0 0 0-.617-1.25.077.077 0 0 0-.079-.037A19.736 19.736 0 0 0 3.677 4.37a.07.07 0 0 0-.032.027C.533 9.046-.32 13.58.099 18.057a.082.082 0 0 0 .031.057 19.9 19.9 0 0 0 5.993 3.03.078.078 0 0 0 .084-.028c.462-.63.874-1.295 1.226-1.994.021-.041.001-.09-.041-.106a13.107 13.107 0 0 1-1.872-.892.077.077 0 0 1-.008-.128 10.2 10.2 0 0 0 .372-.292.074.074 0 0 1 .077-.01c3.928 1.793 8.18 1.793 12.061 0a.074.074 0 0 1 .078.01c.12.098.246.198.373.292a.077.077 0 0 1-.006.127 12.299 12.299 0 0 1-1.873.892.077.077 0 0 0-.041.107c.36.698.772 1.362 1.225 1.993a.076.076 0 0 0 .084.028 19.839 19.839 0 0 0 6.002-3.03.077.077 0 0 0 .032-.054c.5-5.177-.838-9.674-3.549-13.66a.061.061 0 0 0-.031-.028zM8.02 15.33c-1.183 0-2.157-1.085-2.157-2.419 0-1.333.956-2.419 2.157-2.419 1.21 0 2.176 1.096 2.157 2.42 0 1.333-.956 2.418-2.157 2.418zm7.975 0c-1.183 0-2.157-1.085-2.157-2.419 0-1.333.955-2.419 2.157-2.419 1.21 0 2.176 1.096 2.157 2.42 0 1.333-.946 2.418-2.157 2.418z"/>
                </svg>
                <span>Discord</span>
              </a>

              <span className="text-slate-600">·</span>

              <button
                onClick={handleShare}
                className="flex items-center gap-1.5 hover:text-indigo-400 transition-colors"
              >
                {copiedToast ? (
                  <>
                    <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400" />
                    <span className="text-emerald-400">¡Copiado!</span>
                  </>
                ) : (
                  <>
                    <Share2 className="w-3.5 h-3.5 text-sky-400" />
                    <span>Compartir</span>
                  </>
                )}
              </button>

              <span className="text-slate-600">·</span>

              <div className="flex items-center gap-1 text-slate-400">
                <span>Hecho con</span>
                <Heart className="w-3.5 h-3.5 text-rose-500 fill-rose-500 animate-pulse" />
                <span>por</span>
                <span className="text-slate-200 font-bold">choke</span>
              </div>
            </div>
          </div>
        </footer>

        {/* Global Command Palette */}
        <CommandPalette
          isOpen={isCommandPaletteOpen}
          onClose={() => setIsCommandPaletteOpen(false)}
        />

        {/* Inline Share Toast */}
        {copiedToast && (
          <div className="fixed bottom-4 left-1/2 -translate-x-1/2 z-50 px-4 py-2 rounded-xl bg-slate-900 border border-emerald-500/40 text-emerald-300 text-xs font-semibold shadow-2xl flex items-center gap-2 whitespace-nowrap">
            <CheckCircle2 className="w-4 h-4 text-emerald-400" />
            <span>¡Enlace copiado al portapapeles!</span>
          </div>
        )}
      </body>
    </html>
  );
}
