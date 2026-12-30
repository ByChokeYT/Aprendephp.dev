"use client";

import { Server, Eye, Sparkles } from "lucide-react";

interface Scenario {
  id: string;
  name: string;
  serverPhp: string;
  clientHtml: string;
  renderedPreview: string;
  explanation: string;
}

const SCENARIOS: Scenario[] = [
  {
    id: "saludo",
    name: "Caso 1: Saludo Dinámico con Variable",
    serverPhp: `<?php\n$nombre = "Carlos";\necho "<h1>Hola, " . $nombre . "</h1>";\n?>`,
    clientHtml: `<h1>Hola, Carlos</h1>`,
    renderedPreview: `<h1 style="font-size:1.25rem; font-weight:bold; color:#818cf8; margin:0;">Hola, Carlos</h1>`,
    explanation: "La variable $nombre se resuelve en el servidor. El cliente NUNCA ve la variable, solo la palabra 'Carlos' incrustada en el HTML.",
  },
  {
    id: "admin",
    name: "Caso 2: Validación de Seguridad (Admin)",
    serverPhp: `<?php\n$esAdmin = true;\nif ($esAdmin) {\n  echo "<p class='admin'>Panel Secreto de Control</p>";\n} else {\n  echo "<p>Acceso denegado</p>";\n}\n?>`,
    clientHtml: `<p class="admin">Panel Secreto de Control</p>`,
    renderedPreview: `<p style="padding:6px 10px; background:#064e3b; color:#34d399; border-radius:6px; font-weight:bold; margin:0;">Panel Secreto de Control</p>`,
    explanation: "El bloque 'else' y la condición '$esAdmin' desaparecen por completo. El cliente jamás sabrá las reglas o lógica interna empleada.",
  },
  {
    id: "calculo",
    name: "Caso 3: Operaciones Matemáticas Secretas",
    serverPhp: `<?php\n$precio = 100;\n$descuento = 20;\n$total = $precio - $descuento;\necho "<span>Total a pagar: $" . $total . "</span>";\n?>`,
    clientHtml: `<span>Total a pagar: $80</span>`,
    renderedPreview: `<span style="font-family:monospace; font-weight:bold; color:#f59e0b; background:#451a03; padding:4px 10px; border-radius:6px;">Total a pagar: $80</span>`,
    explanation: "Las fórmulas matemáticas y el descuento se calculan en el backend. El usuario solo ve el total final ($80).",
  },
];

export function CodeTransformationViewer() {
  return (
    <div className="w-full my-8 space-y-6">
      {/* HEADER */}
      <div className="border-b border-slate-800/80 pb-3 space-y-1">
        <div className="flex items-center gap-2">
          <span className="text-xs text-purple-400 font-mono font-bold uppercase tracking-wider flex items-center gap-1.5">
            <Eye className="w-3.5 h-3.5 text-purple-400" />
            <span>Demostración Visual de Transformación</span>
          </span>
        </div>
        <h3 className="text-xl sm:text-2xl font-black text-white tracking-tight">
          ¿Qué se escribe en el Servidor vs Qué recibe el Navegador?
        </h3>
      </div>

      {/* ALL 3 SCENARIOS STACKED VERTICALLY (UNO ENCIMA DEL OTRO) */}
      <div className="space-y-6">
        {SCENARIOS.map((item, idx) => (
          <div
            key={item.id}
            className="p-4 sm:p-5 rounded-2xl bg-slate-900/50 border border-slate-800/80 space-y-4 shadow-md"
          >
            {/* TITLE & BADGE */}
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-slate-800/60 pb-2">
              <h4 className="text-base sm:text-lg font-black text-white flex items-center gap-2">
                <span className="w-6 h-6 rounded-lg bg-purple-500/20 text-purple-300 font-mono text-xs flex items-center justify-center font-bold">
                  0{idx + 1}
                </span>
                <span>{item.name}</span>
              </h4>

              <div className="flex items-center gap-1.5 text-xs text-purple-300 font-medium">
                <Sparkles className="w-3.5 h-3.5 text-purple-400 shrink-0" />
                <span>{item.explanation}</span>
              </div>
            </div>

            {/* SIDE BY SIDE COMPARISON */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs">
              {/* SERVER PHP CODE */}
              <div className="space-y-1.5">
                <div className="flex items-center justify-between text-[11px] font-mono font-bold text-indigo-400">
                  <span className="flex items-center gap-1.5">
                    <Server className="w-3.5 h-3.5" />
                    <span>1. Lado del Servidor (PHP Privado)</span>
                  </span>
                </div>
                <div className="p-3 rounded-xl bg-slate-950 border border-indigo-500/30 font-mono text-xs text-[#A5B4FC] overflow-x-auto">
                  <pre className="whitespace-pre-wrap">{item.serverPhp}</pre>
                </div>
              </div>

              {/* CLIENT HTML OUTPUT */}
              <div className="space-y-1.5">
                <div className="flex items-center justify-between text-[11px] font-mono font-bold text-emerald-400">
                  <span className="flex items-center gap-1.5">
                    <Eye className="w-3.5 h-3.5" />
                    <span>2. Lado del Cliente (HTML Público)</span>
                  </span>
                </div>
                <div className="p-3 rounded-xl bg-slate-950 border border-emerald-500/30 font-mono text-xs text-emerald-300 overflow-x-auto">
                  <pre className="whitespace-pre-wrap">{item.clientHtml}</pre>
                </div>
              </div>
            </div>

            {/* RENDERED PREVIEW */}
            <div className="pt-2 border-t border-slate-800/60 flex flex-col sm:flex-row sm:items-center gap-2 sm:gap-3 text-xs">
              <span className="text-slate-400 font-mono font-semibold shrink-0">
                Resultado visual en pantalla:
              </span>
              <div
                className="p-2.5 bg-slate-950 border border-slate-800 rounded-lg text-slate-100 flex-1 overflow-x-auto"
                dangerouslySetInnerHTML={{ __html: item.renderedPreview }}
              />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
