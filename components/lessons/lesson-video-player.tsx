"use client";

import { useState, useRef, useEffect } from "react";
import {
  Play,
  Pause,
  Volume2,
  VolumeX,
  Maximize2,
  Subtitles,
  Settings,
  Download,
  PictureInPicture2,
  RotateCcw,
  Sparkles,
  Server,
  Terminal,
  Globe,
  Cpu,
} from "lucide-react";

interface LessonVideoPlayerProps {
  title?: string;
  durationInSeconds?: number;
}

export function LessonVideoPlayer({
  title = "¿Qué es PHP y cómo funciona?",
  durationInSeconds = 89, // 1:29
}: LessonVideoPlayerProps) {
  const [isPlaying, setIsPlaying] = useState(false);
  const [currentTime, setCurrentTime] = useState(0);
  const [isMuted, setIsMuted] = useState(false);
  const [showSubtitles, setShowSubtitles] = useState(true);
  const [isFullscreen, setIsFullscreen] = useState(false);
  const [playbackRate, setPlaybackRate] = useState(1);
  const [showSettings, setShowSettings] = useState(false);
  const [notice, setNotice] = useState<string | null>(null);
  const containerRef = useRef<HTMLDivElement>(null);
  const animationRef = useRef<number | null>(null);

  const showNotice = (msg: string) => {
    setNotice(msg);
    setTimeout(() => setNotice(null), 2200);
  };

  // Subtitles / Captions based on timestamp
  const getSubtitleText = (time: number) => {
    if (time < 5) return "¡Hola a todos! Bienvenidos al curso de PHP 8.3.";
    if (time < 15) return "JavaScript corre en el navegador del cliente. PHP se ejecuta 100% en el servidor web.";
    if (time < 28) return "Cuando un usuario solicita una página .php, Apache o Nginx delega la petición al motor PHP Zend Engine.";
    if (time < 45) return "El motor ejecuta la lógica, procesa variables y realiza consultas a bases de datos de forma ultra segura.";
    if (time < 65) return "Posteriormente, PHP transforma y emite únicamente HTML puro sin exponer jamás tu código fuente.";
    if (time < 80) return "El cliente recibe la respuesta final rendering HTML. ¡Tus contraseñas y claves API permanecen totalmente secretas!";
    return "¡En la siguiente lección escribiremos nuestras primeras instrucciones PHP!";
  };

  useEffect(() => {
    if (isPlaying) {
      const startTime = Date.now() - currentTime * 1000;
      const updateTimer = () => {
        const elapsed = (Date.now() - startTime) / 1000 * playbackRate;
        if (elapsed >= durationInSeconds) {
          setCurrentTime(durationInSeconds);
          setIsPlaying(false);
        } else {
          setCurrentTime(elapsed);
          animationRef.current = requestAnimationFrame(updateTimer);
        }
      };
      animationRef.current = requestAnimationFrame(updateTimer);
    } else if (animationRef.current) {
      cancelAnimationFrame(animationRef.current);
    }

    return () => {
      if (animationRef.current) cancelAnimationFrame(animationRef.current);
    };
  }, [isPlaying, playbackRate, durationInSeconds]);

  const togglePlay = () => {
    if (currentTime >= durationInSeconds) {
      setCurrentTime(0);
    }
    setIsPlaying(!isPlaying);
  };

  const handleSeek = (e: React.ChangeEvent<HTMLInputElement>) => {
    const newTime = parseFloat(e.target.value);
    setCurrentTime(newTime);
  };

  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = Math.floor(seconds % 60);
    return `${mins.toString().padStart(2, "0")}:${secs.toString().padStart(2, "0")}`;
  };

  const toggleFullscreen = () => {
    if (!containerRef.current) return;
    if (!document.fullscreenElement) {
      containerRef.current.requestFullscreen().catch(() => {});
      setIsFullscreen(true);
    } else {
      document.exitFullscreen().catch(() => {});
      setIsFullscreen(false);
    }
  };

  const currentSubtitle = getSubtitleText(currentTime);

  return (
    <div
      ref={containerRef}
      className="relative rounded-2xl overflow-hidden border border-[#777BB4]/40 bg-slate-950 shadow-2xl group transition-all"
    >
      {/* VIDEO SCREEN CANVAS MOCKUP */}
      <div className="relative w-full aspect-video bg-gradient-to-br from-slate-950 via-[#131b2e] to-slate-950 flex flex-col items-center justify-center p-6 select-none overflow-hidden">
        {/* Animated background glow */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-[#4F5D95]/20 blur-[100px] rounded-full pointer-events-none" />

        {/* Dynamic Graphic in Center of Video */}
        <div className="relative z-10 flex flex-col items-center gap-4 text-center">
          <div className="relative flex items-center justify-center w-24 h-24 sm:w-28 sm:h-28 rounded-3xl bg-slate-900/90 border border-[#777BB4]/40 shadow-2xl group-hover:scale-105 transition-transform duration-300">
            <div className="absolute -top-2 -right-2 px-2 py-0.5 rounded-full bg-emerald-500 text-[10px] font-mono font-black text-slate-950 animate-pulse">
              LIVE PHP 8.3
            </div>
            {isPlaying ? (
              <div className="flex items-center gap-1.5 px-3">
                <span className="w-2 h-8 bg-indigo-400 rounded-full animate-bounce delay-75" />
                <span className="w-2 h-12 bg-purple-400 rounded-full animate-bounce delay-150" />
                <span className="w-2 h-6 bg-emerald-400 rounded-full animate-bounce delay-100" />
                <span className="w-2 h-10 bg-sky-400 rounded-full animate-bounce delay-200" />
              </div>
            ) : (
              <div
                onClick={togglePlay}
                className="w-16 h-16 rounded-full bg-[#4F5D95]/80 hover:bg-[#4F5D95] text-white flex items-center justify-center cursor-pointer shadow-lg hover:scale-110 transition-all pl-1"
              >
                <Play className="w-8 h-8 fill-current" />
              </div>
            )}
          </div>

          <div className="space-y-1">
            <h4 className="text-base sm:text-xl font-black text-white tracking-tight">
              {title}
            </h4>
            <p className="text-xs text-slate-400 font-mono flex items-center justify-center gap-2">
              <span className="flex items-center gap-1 text-emerald-400">
                <Server className="w-3.5 h-3.5" />
                <span>Backend Executing</span>
              </span>
              <span>•</span>
              <span>Explicación Visual Interactiva</span>
            </p>
          </div>
        </div>

        {/* SUBTITLES OVERLAY */}
        {showSubtitles && (
          <div className="absolute bottom-16 left-4 right-4 text-center z-20 pointer-events-none">
            <span className="inline-block px-4 py-2 rounded-xl bg-slate-950/85 text-white font-semibold text-xs sm:text-sm border border-slate-800 shadow-2xl backdrop-blur-md max-w-xl transition-all leading-relaxed">
              {currentSubtitle}
            </span>
          </div>
        )}

        {/* TOP WATERMARK & BADGE */}
        <div className="absolute top-4 left-4 right-4 flex items-center justify-between z-10">
          <div className="flex items-center gap-2 px-3 py-1 rounded-full bg-slate-900/80 border border-slate-800 backdrop-blur-md">
            <span className="w-2 h-2 rounded-full bg-emerald-400 animate-ping" />
            <span className="text-[11px] font-mono font-bold text-slate-200">
              AprendePHP Visual Player
            </span>
          </div>

          <button
            onClick={() => showNotice("Descarga sin conexión disponible próximamente.")}
            className="flex items-center gap-1.5 px-3 py-1 rounded-full bg-slate-900/80 hover:bg-slate-800 border border-slate-800 text-xs text-slate-300 font-medium transition-colors"
          >
            <Download className="w-3.5 h-3.5" />
            <span className="hidden sm:inline">Descargar vídeo</span>
          </button>
        </div>

        {notice && (
          <div className="absolute top-14 right-4 z-30 px-3 py-1.5 rounded-lg bg-slate-900/95 border border-indigo-500/40 text-indigo-200 text-xs font-medium shadow-xl">
            {notice}
          </div>
        )}
      </div>

      {/* VIDEO PLAYER CONTROLS BAR */}
      <div className="bg-slate-950 border-t border-slate-800/80 p-3 sm:p-4 space-y-3">
        {/* TIMELINE / PROGRESS BAR */}
        <div className="relative flex items-center group/timeline">
          <input
            type="range"
            min={0}
            max={durationInSeconds}
            step={0.1}
            value={currentTime}
            onChange={handleSeek}
            className="w-full h-1.5 bg-slate-800 rounded-lg appearance-none cursor-pointer accent-[#777BB4] hover:h-2 transition-all"
          />
          <div
            className="absolute left-0 top-0 bottom-0 bg-gradient-to-r from-indigo-500 to-purple-500 rounded-lg pointer-events-none h-1.5 group-hover/timeline:h-2 transition-all"
            style={{ width: `${(currentTime / durationInSeconds) * 100}%` }}
          />
        </div>

        {/* CONTROLS ROW */}
        <div className="flex flex-wrap items-center justify-between gap-2 text-slate-300 text-xs">
          {/* LEFT: PLAY/PAUSE & TIME */}
          <div className="flex items-center gap-3">
            <button
              onClick={togglePlay}
              className="p-2 rounded-xl bg-slate-900 hover:bg-slate-800 border border-slate-800 text-white transition-colors"
              title={isPlaying ? "Pausar" : "Reproducir"}
            >
              {isPlaying ? (
                <Pause className="w-4 h-4" />
              ) : (
                <Play className="w-4 h-4 fill-current" />
              )}
            </button>

            <button
              onClick={() => setCurrentTime(0)}
              className="p-2 rounded-xl bg-slate-900 hover:bg-slate-800 border border-slate-800 text-slate-400 hover:text-white transition-colors"
              title="Reiniciar"
            >
              <RotateCcw className="w-3.5 h-3.5" />
            </button>

            <div className="font-mono text-xs text-slate-400 font-semibold">
              <span className="text-white">{formatTime(currentTime)}</span>
              <span className="mx-1">/</span>
              <span>{formatTime(durationInSeconds)}</span>
            </div>
          </div>

          {/* RIGHT: SUBTITLES, SETTINGS, PIP, FULLSCREEN */}
          <div className="flex items-center gap-1.5 sm:gap-2">
            {/* SUBTITLES TOGGLE */}
            <button
              onClick={() => setShowSubtitles(!showSubtitles)}
              className={`flex items-center gap-1 px-2.5 py-1.5 rounded-xl border text-xs font-semibold transition-all ${
                showSubtitles
                  ? "bg-indigo-500/20 text-indigo-300 border-indigo-500/40"
                  : "bg-slate-900 text-slate-400 border-slate-800 hover:text-slate-200"
              }`}
              title="Activar / Desactivar Subtítulos"
            >
              <Subtitles className="w-4 h-4" />
              <span className="hidden sm:inline">Subtítulos</span>
            </button>

            {/* SPEED / SETTINGS TOGGLE */}
            <div className="relative">
              <button
                onClick={() => setShowSettings(!showSettings)}
                className={`p-2 rounded-xl border transition-all ${
                  showSettings
                    ? "bg-indigo-500/20 text-indigo-300 border-indigo-500/40"
                    : "bg-slate-900 text-slate-400 border-slate-800 hover:text-slate-200"
                }`}
                title="Configuración de velocidad"
              >
                <Settings className="w-4 h-4" />
              </button>

              {showSettings && (
                <div className="absolute right-0 bottom-12 w-44 rounded-2xl bg-slate-900 border border-slate-800 p-2 shadow-2xl z-30 space-y-1 text-xs">
                  <div className="px-2 py-1 text-[10px] font-mono font-bold text-slate-400 uppercase border-b border-slate-800">
                    Velocidad
                  </div>
                  {[0.75, 1, 1.25, 1.5, 2].map((rate) => (
                    <button
                      key={rate}
                      onClick={() => {
                        setPlaybackRate(rate);
                        setShowSettings(false);
                      }}
                      className={`w-full text-left px-2.5 py-1.5 rounded-lg flex items-center justify-between font-mono ${
                        playbackRate === rate
                          ? "bg-indigo-500/20 text-indigo-300 font-bold"
                          : "hover:bg-slate-800 text-slate-300"
                      }`}
                    >
                      <span>{rate}x</span>
                      {playbackRate === rate && <Sparkles className="w-3 h-3 text-indigo-400" />}
                    </button>
                  ))}
                </div>
              )}
            </div>

            {/* PICTURE IN PICTURE MOCK */}
            <button
              onClick={() => showNotice("Modo Picture-in-Picture disponible próximamente.")}
              className="p-2 rounded-xl bg-slate-900 hover:bg-slate-800 border border-slate-800 text-slate-400 hover:text-slate-200 transition-colors"
              title="Picture in Picture"
            >
              <PictureInPicture2 className="w-4 h-4" />
            </button>

            {/* FULLSCREEN TOGGLE */}
            <button
              onClick={toggleFullscreen}
              className="p-2 rounded-xl bg-slate-900 hover:bg-slate-800 border border-slate-800 text-slate-400 hover:text-slate-200 transition-colors"
              title="Pantalla Completa"
            >
              <Maximize2 className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
