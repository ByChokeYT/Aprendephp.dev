"use client";

import { useState } from "react";
import { GitMerge, CheckCircle2, XCircle, Sparkles } from "lucide-react";

export function PhpLogicGuide() {
  const [hasTicket, setHasTicket] = useState(true);
  const [isVip, setIsVip] = useState(false);
  const [isBanned, setIsBanned] = useState(false);

  const canEnterAnd = hasTicket && !isBanned;
  const canEnterVipOr = (hasTicket || isVip) && !isBanned;

  return (
    <div className="space-y-10 my-6">
      <section id="compuertas-logicas" className="space-y-5">
        <div className="space-y-2">
          <span className="inline-flex items-center gap-1.5 text-xs font-mono font-bold uppercase tracking-wider text-sky-300">
            <GitMerge className="w-3.5 h-3.5" />
            <span>Cómo decide un programa en la vida real</span>
          </span>
          <h2 className="text-2xl sm:text-3xl font-black text-white tracking-tight leading-tight">
            Combinar preguntas simples construye reglas inteligentes
          </h2>
          <p className="text-sm sm:text-base text-slate-300 leading-relaxed max-w-3xl">
            En la realidad casi nunca decides con una sola condición. Para dejar entrar a alguien a un concierto preguntas: <strong className="text-white">¿tiene entrada? Y ¿no está bloqueado?</strong> Con tres conectores (<code className="text-emerald-300 font-mono">&amp;&amp;</code>, <code className="text-amber-300 font-mono">||</code> y <code className="text-purple-300 font-mono">!</code>) puedes expresar cualquier regla de negocio humana.
          </p>
        </div>

        <div className="rounded-2xl overflow-hidden border border-slate-800/90 bg-[#0b0f19] shadow-2xl">
          <img
            src="/images/php-logic-gates.jpg"
            alt="Haces de luz azul, violeta y ámbar atravesando prismas lógicos hasta converger en verde esmeralda"
            referrerPolicy="no-referrer"
            className="w-full h-auto aspect-video object-cover"
          />
        </div>
      </section>

      {/* Simulador de acceso */}
      <section id="simulador-puertas" className="space-y-4">
        <div className="space-y-1">
          <h3 className="text-xl sm:text-2xl font-black text-white tracking-tight">
            Enciende y apaga las condiciones del control de acceso
          </h3>
          <p className="text-xs sm:text-sm text-slate-400">
            Mira cómo responden las expresiones booleanas en tiempo real.
          </p>
        </div>

        <div className="rounded-2xl border border-slate-800 bg-slate-950/85 p-4 sm:p-6 space-y-5 shadow-2xl">
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
            <button
              type="button"
              onClick={() => setHasTicket((v) => !v)}
              className={`p-3.5 rounded-xl border text-left transition-all space-y-1 ${
                hasTicket
                  ? "bg-emerald-950/30 border-emerald-500/40 text-emerald-200"
                  : "bg-slate-900/70 border-slate-800 text-slate-400"
              }`}
            >
              <span className="font-mono text-xs font-bold block">$tieneEntrada</span>
              <span className="text-xs font-semibold">{hasTicket ? "true (Sí tiene)" : "false (No tiene)"}</span>
            </button>

            <button
              type="button"
              onClick={() => setIsVip((v) => !v)}
              className={`p-3.5 rounded-xl border text-left transition-all space-y-1 ${
                isVip
                  ? "bg-amber-950/30 border-amber-500/40 text-amber-200"
                  : "bg-slate-900/70 border-slate-800 text-slate-400"
              }`}
            >
              <span className="font-mono text-xs font-bold block">$esVip</span>
              <span className="text-xs font-semibold">{isVip ? "true (Es VIP)" : "false (Normal)"}</span>
            </button>

            <button
              type="button"
              onClick={() => setIsBanned((v) => !v)}
              className={`p-3.5 rounded-xl border text-left transition-all space-y-1 ${
                isBanned
                  ? "bg-rose-950/30 border-rose-500/40 text-rose-200"
                  : "bg-slate-900/70 border-slate-800 text-slate-400"
              }`}
            >
              <span className="font-mono text-xs font-bold block">$bloqueado</span>
              <span className="text-xs font-semibold">{isBanned ? "true (Bloqueado)" : "false (Limpio)"}</span>
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-3 text-xs">
            <div className="p-4 rounded-xl bg-slate-900/80 border border-slate-800 space-y-2">
              <div className="flex items-center justify-between gap-2">
                <code className="font-mono text-[#A5B4FC] font-bold">$tieneEntrada &amp;&amp; !$bloqueado</code>
                {canEnterAnd ? (
                  <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
                ) : (
                  <XCircle className="w-4 h-4 text-rose-400 shrink-0" />
                )}
              </div>
              <p className="text-slate-300">
                Regla estricta: <strong className={canEnterAnd ? "text-emerald-300" : "text-rose-300"}>{canEnterAnd ? "Acceso permitido" : "Acceso denegado"}</strong>
              </p>
            </div>

            <div className="p-4 rounded-xl bg-slate-900/80 border border-slate-800 space-y-2">
              <div className="flex items-center justify-between gap-2">
                <code className="font-mono text-amber-300 font-bold">($tieneEntrada || $esVip) &amp;&amp; !$bloqueado</code>
                {canEnterVipOr ? (
                  <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
                ) : (
                  <XCircle className="w-4 h-4 text-rose-400 shrink-0" />
                )}
              </div>
              <p className="text-slate-300">
                Regla con VIP: <strong className={canEnterVipOr ? "text-emerald-300" : "text-rose-300"}>{canEnterVipOr ? "Acceso permitido" : "Acceso denegado"}</strong>
              </p>
            </div>
          </div>

          <div className="p-3.5 rounded-xl bg-indigo-950/30 border border-indigo-500/25 flex items-start gap-2.5 text-xs text-indigo-100 leading-relaxed">
            <Sparkles className="w-4 h-4 text-[#A5B4FC] shrink-0 mt-0.5" />
            <span>
              <strong>Cortocircuito inteligente:</strong> En <code className="text-white font-mono">A &amp;&amp; B</code>, si <code className="text-white font-mono">A</code> es falso, PHP ni siquiera evalúa <code className="text-white font-mono">B</code> porque ya sabe que el resultado final será falso. Eso ahorra trabajo y evita errores.
            </span>
          </div>
        </div>
      </section>
    </div>
  );
}
