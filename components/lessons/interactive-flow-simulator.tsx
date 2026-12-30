"use client";

import { useState } from "react";
import { Globe, Server, Cpu, FileCode2, Eye, ChevronRight, RotateCcw, CheckCircle2, ShieldCheck, Zap } from "lucide-react";

interface Step {
  id: number;
  title: string;
  subtitle: string;
  actor: "Navegador" | "Servidor Web" | "Zend Engine (PHP)" | "Generador HTML" | "Navegador (Cliente)";
  icon: any;
  color: string;
  borderColor: string;
  badgeBg: string;
  description: string;
  codeSnippet?: {
    label: string;
    lang: "http" | "php" | "html";
    code: string;
  };
  keyTakeaway: string;
}

const STEPS: Step[] = [
  {
    id: 1,
    title: "1. El Navegador envía la Petición",
    subtitle: "Petición HTTP del Cliente al Servidor",
    actor: "Navegador",
    icon: Globe,
    color: "text-sky-400",
    borderColor: "border-sky-500/40",
    badgeBg: "bg-sky-500/20 text-sky-300 border-sky-500/30",
    description:
      "Escribes una URL en el navegador (ej: https://midominio.com/index.php) o haces clic en un botón. El navegador prepara un mensaje en formato HTTP y lo envía por internet hacia la IP del servidor.",
    codeSnippet: {
      label: "Solicitud HTTP saliente",
      lang: "http",
      code: "GET /index.php HTTP/1.1\nHost: midominio.com\nUser-Agent: Mozilla/5.0 ...",
    },
    keyTakeaway: "En este punto, el cliente sólo ha pedido un archivo; aún no hay contenido procesado.",
  },
  {
    id: 2,
    title: "2. El Servidor Web intercepta la Petición",
    subtitle: "Apache / Nginx identifica el archivo .php",
    actor: "Servidor Web",
    icon: Server,
    color: "text-indigo-400",
    borderColor: "border-indigo-500/40",
    badgeBg: "bg-indigo-500/20 text-indigo-300 border-indigo-500/30",
    description:
      "El servidor web (Apache o Nginx) recibe la solicitud. Al detectar la extensión '.php', sabe que NO puede enviar ese archivo tal cual al usuario, por lo que se lo delega al intérprete de PHP.",
    codeSnippet: {
      label: "Filtro de servidor Nginx / Apache",
      lang: "php",
      code: "# Si termina en .php -> Pasar a PHP-FPM / Zend Engine\nlocation ~ \\.php$ {\n  fastcgi_pass unix:/run/php/php8.3-fpm.sock;\n}",
    },
    keyTakeaway: "El servidor nunca envía archivos .php directamente al cliente por motivos de seguridad.",
  },
  {
    id: 3,
    title: "3. El Motor Zend de PHP se ejecuta",
    subtitle: "Zend Engine procesa la lógica en el Servidor",
    actor: "Zend Engine (PHP)",
    icon: Cpu,
    color: "text-purple-400",
    borderColor: "border-purple-500/40",
    badgeBg: "bg-purple-500/20 text-purple-300 border-purple-500/30",
    description:
      "El núcleo de PHP (Zend Engine 4) lee el archivo de arriba abajo. Asigna variables, evalúa condicionales, consulta bases de datos (vía PDO) y ejecuta funciones secretas.",
    codeSnippet: {
      label: "Código PHP ejecutándose en el servidor (Invisible al cliente)",
      lang: "php",
      code: "<?php\n$usuario = \"Carlos\";\n$rol = \"Administrador\";\n$fecha = date(\"Y-m-d\");\necho \"<h1>Bienvenido $usuario ($rol)</h1>\";\n?>",
    },
    keyTakeaway: "Toda la lógica de negocio y claves de base de datos permanecen ocultas en esta fase.",
  },
  {
    id: 4,
    title: "4. PHP genera la respuesta HTML",
    subtitle: "Compilación de PHP a HTML puro",
    actor: "Generador HTML",
    icon: FileCode2,
    color: "text-emerald-400",
    borderColor: "border-emerald-500/40",
    badgeBg: "bg-emerald-500/20 text-emerald-300 border-emerald-500/30",
    description:
      "Toda la sintaxis PHP desaparece. El motor recopila el texto y las etiquetas producidas por 'echo' o 'print' y emite una estructura HTML limpia sin rastro de PHP.",
    codeSnippet: {
      label: "HTML resultante generado por el servidor",
      lang: "html",
      code: "<h1>Bienvenido Carlos (Administrador)</h1>",
    },
    keyTakeaway: "PHP es como una fábrica: recibe materia prima (código PHP) y entrega el producto final (HTML).",
  },
  {
    id: 5,
    title: "5. El Navegador renderiza el Resultado",
    subtitle: "El usuario ve la página web final",
    actor: "Navegador (Cliente)",
    icon: Eye,
    color: "text-amber-400",
    borderColor: "border-amber-500/40",
    badgeBg: "bg-amber-500/20 text-amber-300 border-amber-500/30",
    description:
      "El navegador recibe únicamente el HTML plano. Si el usuario hace 'Ver código fuente' (Ctrl + U), NUNCA verá etiquetas <?php ?> ni variables, únicamente el HTML procesado.",
    codeSnippet: {
      label: "Lo que ve el usuario en las DevTools del navegador",
      lang: "html",
      code: "<!DOCTYPE html>\n<html>\n  <body>\n    <h1>Bienvenido Carlos (Administrador)</h1>\n  </body>\n</html>",
    },
    keyTakeaway: "¡El cliente no puede ver el código fuente PHP, garantizando máxima seguridad!",
  },
];

export function InteractiveFlowSimulator() {
  const [activeStep, setActiveStep] = useState(0);

  const currentStep = STEPS[activeStep];
  const IconComponent = currentStep.icon;

  const handleNext = () => {
    setActiveStep((prev) => (prev + 1) % STEPS.length);
  };

  const handleReset = () => {
    setActiveStep(0);
  };

  return (
    <div className="w-full my-8 space-y-5">
      {/* HEADER */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-slate-800/80 pb-3">
        <div className="space-y-1">
          <div className="flex items-center gap-2">
            <span className="text-xs text-indigo-400 font-mono font-bold uppercase tracking-wider flex items-center gap-1.5">
              <Zap className="w-3.5 h-3.5 text-emerald-400" />
              <span>Simulador Interactivo 5 Pasos</span>
            </span>
          </div>
          <h3 className="text-xl sm:text-2xl font-black text-white tracking-tight">
            El recorrido de una petición PHP en tiempo real
          </h3>
        </div>

        <button
          onClick={handleReset}
          className="self-start sm:self-auto flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-slate-900 hover:bg-slate-800 text-slate-400 hover:text-white text-xs font-semibold transition-colors border border-slate-800"
        >
          <RotateCcw className="w-3.5 h-3.5" />
          <span>Reiniciar flujo</span>
        </button>
      </div>

      {/* PROGRESS STEPPER BAR (SWIPEABLE ON MOBILE) */}
      <div className="flex overflow-x-auto snap-x snap-mandatory sm:grid sm:grid-cols-5 gap-2 pb-1 sm:pb-0 no-scrollbar select-none">
        {STEPS.map((step, idx) => {
          const isActive = idx === activeStep;
          const isPassed = idx < activeStep;
          const StepIcon = step.icon;

          return (
            <button
              key={step.id}
              onClick={() => setActiveStep(idx)}
              className={`min-w-[88px] snap-start sm:min-w-0 p-2.5 sm:p-3 rounded-xl text-left transition-all duration-200 flex flex-col items-center sm:items-start gap-1.5 shrink-0 group relative ${
                isActive
                  ? "bg-indigo-950/60 text-white border border-indigo-500/50 shadow-md"
                  : isPassed
                  ? "bg-slate-900/60 text-slate-300 border border-emerald-500/30"
                  : "bg-slate-900/30 text-slate-500 border border-slate-800/60 hover:text-slate-300"
              }`}
            >
              <div className="flex items-center justify-between w-full">
                <div
                  className={`p-1.5 rounded-lg ${
                    isActive
                      ? "bg-indigo-500/20 text-indigo-300"
                      : isPassed
                      ? "bg-emerald-500/20 text-emerald-400"
                      : "bg-slate-800/60 text-slate-500"
                  }`}
                >
                  <StepIcon className="w-4 h-4" />
                </div>
                <span className="font-mono text-[10px] font-bold text-slate-500">
                  0{step.id}
                </span>
              </div>

              <span
                className={`text-[11px] font-bold leading-tight line-clamp-1 ${
                  isActive ? "text-white" : "text-slate-400"
                }`}
              >
                Paso {step.id}
              </span>

              {/* Indicator bar */}
              <div
                className={`h-1 w-full rounded-full transition-all mt-1 ${
                  isActive
                    ? "bg-indigo-500"
                    : isPassed
                    ? "bg-emerald-500"
                    : "bg-slate-800"
                }`}
              />
            </button>
          );
        })}
      </div>

      {/* ACTIVE STEP DETAILS (CLEAN EMBEDDED VIEW) */}
      <div className="p-4 sm:p-5 rounded-2xl bg-slate-900/50 border border-slate-800/80 space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div className="flex items-center gap-3">
            <div className={`p-2.5 sm:p-3 rounded-xl bg-slate-900 border border-slate-800 ${currentStep.color}`}>
              <IconComponent className="w-5 h-5 sm:w-6 sm:h-6" />
            </div>
            <div>
              <span className={`inline-block px-2 py-0.5 rounded text-[10px] font-mono font-bold uppercase ${currentStep.badgeBg} border`}>
                Actor: {currentStep.actor}
              </span>
              <h4 className="text-base sm:text-lg font-black text-white mt-0.5">
                {currentStep.title}
              </h4>
            </div>
          </div>

          <button
            onClick={handleNext}
            className="w-full sm:w-auto flex items-center justify-center gap-2 px-4 py-2 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white text-xs font-bold transition-all shadow-md shadow-indigo-500/20 active:scale-95"
          >
            <span>{activeStep === STEPS.length - 1 ? "Volver al Paso 1" : "Siguiente Paso"}</span>
            <ChevronRight className="w-4 h-4" />
          </button>
        </div>

        <p className="text-xs sm:text-sm text-slate-300 font-normal leading-relaxed">
          {currentStep.description}
        </p>

        {/* CODE SNIPPET VISUALIZER */}
        {currentStep.codeSnippet && (
          <div className="space-y-1.5 pt-2">
            <span className="text-[11px] font-mono text-slate-400 font-semibold flex items-center gap-1.5">
              <FileCode2 className="w-3.5 h-3.5 text-indigo-400" />
              <span>{currentStep.codeSnippet.label}</span>
            </span>
            <div className="p-4 rounded-xl bg-slate-900 border border-slate-800 font-mono text-xs overflow-x-auto text-slate-200">
              <pre className="whitespace-pre-wrap">{currentStep.codeSnippet.code}</pre>
            </div>
          </div>
        )}

        {/* KEY TAKEAWAY BANNER */}
        <div className="p-3.5 rounded-xl bg-indigo-950/40 border border-indigo-500/30 flex items-start gap-2.5 text-xs text-indigo-200">
          <ShieldCheck className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
          <div>
            <strong className="text-white font-bold block">Conclusión Clave:</strong>
            <span>{currentStep.keyTakeaway}</span>
          </div>
        </div>
      </div>

      {/* EXPLICACIÓN DETALLADA DIDÁCTICA DEL RECORRIDO */}
      <div className="pt-6 border-t border-slate-800/80 space-y-4">
        <h4 className="text-lg sm:text-2xl font-black text-white tracking-tight border-l-4 border-indigo-500 pl-3.5 flex items-center gap-2">
          <span>🧠 Desglose Pedagógico: ¿Para qué sirve y cómo funciona cada paso?</span>
        </h4>

        <p className="text-sm sm:text-base text-slate-200 leading-relaxed font-normal">
          Comprender este flujo es la base fundamental del desarrollo web backend. Saber en qué actor del sistema se ejecuta cada instrucción te permite identificar con precisión dónde colocar la seguridad, dónde consultar la base de datos y por qué tus contraseñas jamás deben exponerse en el cliente.
        </p>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs sm:text-sm pt-2">
          <div className="p-4 rounded-xl bg-slate-900/60 border border-slate-800 space-y-2">
            <span className="text-xs font-mono font-bold text-sky-400 uppercase tracking-wider block">
              Paso 1: Solicitud HTTP del Navegador
            </span>
            <p className="text-slate-300 leading-relaxed font-normal">
              <strong>¿Para qué sirve?</strong> Para iniciar la comunicación. El cliente solicita una URL o envía un formulario con datos hacia la IP del servidor.
            </p>
          </div>

          <div className="p-4 rounded-xl bg-slate-900/60 border border-slate-800 space-y-2">
            <span className="text-xs font-mono font-bold text-indigo-400 uppercase tracking-wider block">
              Paso 2: Intercepción del Servidor Web (Nginx/Apache)
            </span>
            <p className="text-slate-300 leading-relaxed font-normal">
              <strong>¿Para qué sirve?</strong> Para filtrar archivos. Si termina en <code className="text-indigo-300 bg-slate-950 px-1 py-0.5 rounded">.php</code>, el servidor no puede enviarlo plano; lo deriva al motor intérprete de PHP.
            </p>
          </div>

          <div className="p-4 rounded-xl bg-slate-900/60 border border-slate-800 space-y-2">
            <span className="text-xs font-mono font-bold text-purple-400 uppercase tracking-wider block">
              Paso 3: Ejecución en Zend Engine (Motor PHP)
            </span>
            <p className="text-slate-300 leading-relaxed font-normal">
              <strong>¿Para qué sirve?</strong> Para procesar la lógica de negocio. PHP calcula operaciones, valida sesiones y consulta datos de la base de datos tras el cortafuegos.
            </p>
          </div>

          <div className="p-4 rounded-xl bg-slate-900/60 border border-slate-800 space-y-2">
            <span className="text-xs font-mono font-bold text-emerald-400 uppercase tracking-wider block">
              Pasos 4 y 5: Compilación a HTML y Renderizado
            </span>
            <p className="text-slate-300 leading-relaxed font-normal">
              <strong>¿Para qué sirve?</strong> Para entregar el resultado final. Todo el código PHP desaparece y el usuario recibe solo HTML seguro listo para mostrarse en pantalla.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
