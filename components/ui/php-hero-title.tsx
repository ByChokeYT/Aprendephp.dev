"use client";

import { useState, type MouseEvent } from "react";

export function PhpHeroTitle() {
  const [spotlight, setSpotlight] = useState({ x: 50, y: 50, active: false });

  const handleMouseMove = (e: MouseEvent<HTMLHeadingElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    if (!rect.width || !rect.height) return;
    setSpotlight({
      x: ((e.clientX - rect.left) / rect.width) * 100,
      y: ((e.clientY - rect.top) / rect.height) * 100,
      active: true,
    });
  };

  return (
    <div className="relative z-10 max-w-4xl mx-auto">
      {/* Subtle reactive aura behind the headline */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -inset-x-6 -inset-y-4 rounded-full transition-opacity duration-300"
        style={{
          opacity: spotlight.active ? 1 : 0.45,
          background: `radial-gradient(280px circle at ${spotlight.x}% ${spotlight.y}%, rgba(119, 123, 180, 0.24), rgba(56, 189, 248, 0.08) 42%, transparent 72%)`,
        }}
      />

      <h1
        onMouseMove={handleMouseMove}
        onMouseLeave={() => setSpotlight((s) => ({ ...s, active: false }))}
        className="relative text-3xl sm:text-5xl lg:text-[3.4rem] font-black tracking-tight text-white max-w-3xl mx-auto leading-[1.16] sm:leading-[1.14] select-none"
      >
        <span>Aprende </span>

        <span className="php-hero-word relative inline-flex items-baseline align-baseline mx-0.5 sm:mx-1 group">
          <span
            aria-hidden="true"
            className="font-mono text-[0.42em] sm:text-[0.38em] font-bold text-[#A5B4FC]/60 group-hover:text-emerald-400 transition-colors duration-300 mr-1 sm:mr-1.5 -translate-y-0.5 tracking-normal"
          >
            &lt;?php
          </span>

          <span className="relative inline-block">
            <span className="php-hero-shimmer font-black">PHP Moderno</span>

            {/* Crisp animated underline beam */}
            <span
              aria-hidden="true"
              className="php-hero-beam relative block h-[3px] w-full rounded-full bg-indigo-500/25 overflow-hidden mt-0.5 sm:mt-1"
            />
          </span>

          <span
            aria-hidden="true"
            className="php-hero-cursor inline-block w-[3px] sm:w-[4px] h-[0.78em] bg-sky-400/90 rounded-sm ml-1 translate-y-[0.06em]"
          />

          <span
            aria-hidden="true"
            className="font-mono text-[0.42em] sm:text-[0.38em] font-bold text-[#A5B4FC]/60 group-hover:text-emerald-400 transition-colors duration-300 ml-1 sm:ml-1.5 -translate-y-0.5 tracking-normal"
          >
            ?&gt;
          </span>
        </span>

        <span> de forma interactiva y práctica</span>
      </h1>
    </div>
  );
}
