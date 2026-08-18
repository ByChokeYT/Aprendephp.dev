"use client";

import { use } from "react";
import Link from "next/link";
import Image from "next/image";
import { PHPPlayground } from "@/components/editor/php-playground";
import { InteractiveFlowSimulator } from "@/components/lessons/interactive-flow-simulator";
import { CodeTransformationViewer } from "@/components/lessons/code-transformation-viewer";
import { LessonVideoPlayer } from "@/components/lessons/lesson-video-player";
import { InteractiveQuiz } from "@/components/lessons/interactive-quiz";
import { LessonNoteBox } from "@/components/lessons/lesson-note-box";
import {
  Terminal,
  ChevronLeft,
  ChevronRight,
  Trophy,
  Sparkles,
  ShieldCheck,
  Zap,
  ArrowLeft,
  BookOpen,
  HelpCircle,
  Video,
} from "lucide-react";

interface LessonPageProps {
  params: Promise<{
    moduleSlug: string;
    lessonSlug: string;
  }>;
}

const LESSON_DATA: Record<
  string,
  {
    title: string;
    moduleTitle: string;
    content: string;
    initialCode: string;
    solutionCode: string;
    xpReward: number;
    nextLesson?: { moduleSlug: string; lessonSlug: string; title: string };
    tableOfContents: Array<{ id: string; label: string }>;
  }
> = {
  "hola-mundo": {
    title: "¿Qué es PHP y cómo funciona?",
    moduleTitle: "01. Introducción",
    tableOfContents: [
      { id: "definicion", label: "Definición y Cliente vs Servidor" },
      { id: "nota-programar", label: "Historia de PHP y Rasmus Lerdorf" },
      { id: "recorrido", label: "Simulador del Recorrido (5 pasos)" },
      { id: "transformacion", label: "Transformación Servidor vs Cliente" },
      { id: "ventajas", label: "¿Por qué PHP y no otro lenguaje?" },
      { id: "etiquetas-php", label: "Tu primera instrucción: echo" },
      { id: "examen-interactivo", label: "Examen Interactivo" },
      { id: "reto-practico", label: "Reto Práctico (Playground)" },
    ],
    content: `
<div id="definicion" class="space-y-4">

### Definición

<p class="text-base sm:text-lg text-slate-200 leading-relaxed font-normal my-3">
  <strong class="text-white font-black">PHP (Hypertext Preprocessor)</strong> es el motor de más del 78% de la web mundial. Su característica fundamental es que <span class="text-emerald-400 font-bold underline decoration-emerald-500/40">se ejecuta 100% en el servidor</span>, produciendo HTML limpio antes de enviarlo al navegador del usuario.
</p>

#### ⚖️ Comparativa de Ejecución:

- **JavaScript**: Corre en el **navegador del usuario** (*lado del cliente*). El usuario puede presionar F12 y leer o alterar todo el código.
- **PHP**: Corre en el **servidor web** (*lado del servidor*). El usuario jamás ve una sola línea de tu código fuente PHP, **sólo recibe el resultado final en HTML**.

> **🛡️ Seguridad Garantizada:** Gracias a esta separación, en PHP puedes conectar bases de datos, almacenar tokens secretos y validar contraseñas sin ningún riesgo de filtración hacia el cliente.

</div>

<div id="ventajas" class="space-y-4 pt-4">

### ¿Por qué PHP y no otro lenguaje?

JavaScript es el único lenguaje que todos los navegadores web entienden de forma nativa en el frontend. Sin embargo, para el **servidor (backend)**, PHP destaca por ventajas estratégicas únicas:

- **Curva de Aprendizaje Rápida**: Creación de aplicaciones completas en minutos sin configuraciones complejas ni bundlers pesados.
- **Nacido para la Web**: Fue diseñado desde el primer día para combinarse de forma intuitiva con HTML.
- **Ecosistema Gigante**: Gestor de paquetes profesional con **Composer** y frameworks de clase mundial como **Laravel**.
- **Potencia en Producción**: Alimenta plataformas masivas como Wikipedia, WordPress y Mailchimp.

> **💡 PHP 8.3 Moderno:** PHP evolucionó enormemente introduciendo compilador JIT (Just-In-Time), tipado estricto, expresiones match y rendimiento ultrasónico. En este curso aprenderás exclusivamente **PHP 8.3**.

</div>

<div id="etiquetas-php" class="space-y-4 pt-4">

### Tu primera instrucción en PHP: \`echo\`

La instrucción \`echo\` es la herramienta fundamental para imprimir texto y HTML desde el servidor hacia el cliente.

**Reglas esenciales que debes memorizar:**

1. **Etiquetas de Apertura y Cierre**: Todo código PHP inicia con \`<?php\` y finaliza con \`?>\`. *(Si el archivo sólo tiene PHP, la etiqueta final se omite)*.
2. **Punto y Coma (;) Obligatorio**: Cada instrucción en PHP DEBE terminar con punto y coma (\`;\`). Omitirlo generará un \`Parse error\`.
3. **Impresión de HTML**: Puedes usar \`echo\` para emitir etiquetas HTML completas como \`<h1>\`, \`<div>\` o \`<span>\`.

#### Ejemplo 1: Mensaje en texto plano
\`\`\`php
<?php
echo "¡Hola, bienvenido a PHP 8.3!";
?>
\`\`\`

#### Ejemplo 2: Emisión de etiqueta HTML dinámica
\`\`\`php
<?php
$usuario = "Carlos";
echo "<h1>Bienvenido, " . $usuario . "</h1>";
?>
\`\`\`

</div>
`,
    initialCode: `<?php
// 🎯 RETO PRÁCTICO:
// Usa la instrucción 'echo' para imprimir el mensaje exacto:
// ¡PHP es un lenguaje moderno y rápido!

// Escribe tu código PHP aquí abajo:

`,
    solutionCode: `<?php
echo "¡PHP es un lenguaje moderno y rápido!";
`,
    xpReward: 25,
    nextLesson: {
      moduleSlug: "01-fundamentos",
      lessonSlug: "la-consola-y-etiquetas-php",
      title: "La consola y etiquetas <?php ?>",
    },
  },
  "la-consola-y-etiquetas-php": {
    title: "La consola y etiquetas <?php ?>",
    moduleTitle: "01. Introducción",
    tableOfContents: [
      { id: "etiquetas", label: "Etiquetas PHP <?php ?>" },
      { id: "consola", label: "Ejecución en consola" },
      { id: "examen-interactivo", label: "Examen Interactivo" },
      { id: "reto-practico", label: "Reto práctico" },
    ],
    content: `
En PHP, todo el bloque de código debe ser delimitado entre las etiquetas **\`<?php\`** y **\`?>\`**.

### 📜 Estructura Estándar de Archivos PHP

\`\`\`php
<?php
// Escribe tu código PHP aquí
echo "Ejecución dentro de la etiqueta PHP";
?>
\`\`\`

> **💡 Consejo Profesional:** Si tu archivo **contiene solamente código PHP**, omite la etiqueta final \`?>\`. Esto previene fallos por espacios en blanco accidentales.

### 🎯 Tu Reto Práctico:
Cambia la instrucción en el editor de abajo para imprimir:  
\`Consola PHP 8.3 activada\`
    `,
    initialCode: `<?php
echo "Probando consola...";
`,
    solutionCode: `<?php
echo "Consola PHP 8.3 activada";
`,
    xpReward: 30,
    nextLesson: {
      moduleSlug: "01-fundamentos",
      lessonSlug: "hola-mundo",
      title: "¿Qué es PHP y cómo funciona?",
    },
  },
};

LESSON_DATA["que-es-php"] = LESSON_DATA["hola-mundo"];

function escapeHtml(str: string) {
  return str
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#039;");
}

function highlightPhpCode(code: string) {
  let text = escapeHtml(code.trim());

  const comments: string[] = [];
  const strings: string[] = [];

  text = text.replace(/(\/\/[^\n]*|#[^\n]*)/g, (match) => {
    comments.push(`<span class="text-slate-400 italic font-mono">${match}</span>`);
    return `___CMT_${comments.length - 1}___`;
  });

  text = text.replace(/(&quot;[\s\S]*?&quot;|&#039;[\s\S]*?&#039;|"[^"]*"|'[^']*')/g, (match) => {
    strings.push(`<span class="text-emerald-300 font-mono font-medium">${match}</span>`);
    return `___STR_${strings.length - 1}___`;
  });

  text = text.replace(/(&lt;\?php|\?&gt;|&lt;\?=)/gi, '<span class="text-purple-400 font-extrabold font-mono">$1</span>');

  text = text.replace(/(\$[a-zA-Z_\x7f-\xff][a-zA-Z0-9_\x7f-\xff]*)/g, '<span class="text-sky-300 font-bold font-mono">$1</span>');

  text = text.replace(/\b(echo|print|if|else|elseif|return|function|class|public|private|protected|static|use|namespace|switch|case|break|default|match|true|false|null|new|extends|implements)\b/g, '<span class="text-pink-400 font-black font-mono">$1</span>');

  text = text.replace(/\b(\d+)\b/g, '<span class="text-amber-400 font-bold font-mono">$1</span>');

  strings.forEach((str, i) => {
    text = text.replace(`___STR_${i}___`, str);
  });
  comments.forEach((cmt, i) => {
    text = text.replace(`___CMT_${i}___`, cmt);
  });

  return text;
}

function formatLessonHtml(markdown: string) {
  return markdown
    .replace(/```php([\s\S]*?)```/g, (_, code) => {
      const highlighted = highlightPhpCode(code);
      return `
        <div class="my-6 rounded-2xl overflow-hidden border border-indigo-500/30 bg-[#080d1a] shadow-2xl">
          <div class="flex items-center justify-between px-4 py-2 bg-slate-900/90 border-b border-slate-800 text-[11px] font-mono text-slate-400">
            <div class="flex items-center gap-1.5">
              <span class="w-2.5 h-2.5 rounded-full bg-rose-500/80"></span>
              <span class="w-2.5 h-2.5 rounded-full bg-amber-500/80"></span>
              <span class="w-2.5 h-2.5 rounded-full bg-emerald-500/80"></span>
              <span class="ml-2 text-indigo-300 font-bold">script.php</span>
            </div>
            <span class="px-2 py-0.5 rounded bg-indigo-500/20 text-indigo-300 font-bold border border-indigo-500/30">PHP 8.3</span>
          </div>
          <pre class="p-4 sm:p-5 font-mono text-xs sm:text-sm leading-relaxed overflow-x-auto text-slate-100"><code>${highlighted}</code></pre>
        </div>
      `;
    })
    .replace(/```html([\s\S]*?)```/g, (_, code) => {
      return `
        <div class="my-6 rounded-2xl overflow-hidden border border-emerald-500/30 bg-[#061410] shadow-2xl">
          <div class="flex items-center justify-between px-4 py-2 bg-slate-900/90 border-b border-slate-800 text-[11px] font-mono text-slate-400">
            <span class="text-emerald-400 font-bold">HTML Output</span>
            <span class="px-2 py-0.5 rounded bg-emerald-500/20 text-emerald-300 font-bold border border-emerald-500/30">HTML5</span>
          </div>
          <pre class="p-4 sm:p-5 font-mono text-xs sm:text-sm text-emerald-300 overflow-x-auto leading-relaxed"><code>${escapeHtml(code.trim())}</code></pre>
        </div>
      `;
    })
    .replace(/```([\s\S]*?)```/g, (_, code) => {
      return `
        <div class="my-6 rounded-2xl overflow-hidden border border-slate-800 bg-slate-950 shadow-xl">
          <pre class="p-4 sm:p-5 font-mono text-xs sm:text-sm text-slate-200 overflow-x-auto leading-relaxed"><code>${escapeHtml(code.trim())}</code></pre>
        </div>
      `;
    })
    .replace(/`([^`]+)`/g, (_, code) => {
      return `<code class="text-[#A5B4FC] bg-indigo-950/60 px-2 py-0.5 rounded-md font-mono text-xs sm:text-sm font-semibold border border-indigo-500/30 shadow-xs">${escapeHtml(code)}</code>`;
    })
    .replace(/^\s*####\s*(.*$)/gim, '<h4 class="text-lg sm:text-xl font-extrabold text-indigo-300 mt-8 mb-3 tracking-tight flex items-center gap-2.5">$1</h4>')
    .replace(/^\s*###\s*(.*$)/gim, '<h3 class="text-2xl sm:text-3xl font-black text-white mt-10 mb-4 tracking-tight border-l-4 border-indigo-500 pl-3.5 flex items-center gap-3">$1</h3>')
    .replace(/^\s*##\s*(.*$)/gim, '<h2 class="text-3xl sm:text-4xl font-black text-white mt-12 mb-6 tracking-tight border-b-2 border-indigo-500/60 pb-3 flex items-center gap-3">$1</h2>')
    .replace(/^\s*>\s*(.*$)/gim, '<blockquote class="border-l-4 border-indigo-400 bg-gradient-to-r from-indigo-950/50 via-purple-950/20 to-slate-900/40 p-4 sm:p-5 rounded-r-2xl text-slate-200 my-6 text-base sm:text-lg font-medium leading-relaxed shadow-lg">$1</blockquote>')
    .replace(/\*\*(.*?)\*\*/g, '<strong class="text-white font-black">$1</strong>')
    .replace(/\*(.*?)\*/g, '<em class="text-slate-300 italic font-medium">$1</em>')
    .replace(/^\s*-\s*(.*$)/gim, '<li class="ml-6 list-disc text-slate-200 my-2.5 text-base sm:text-lg leading-relaxed font-normal">$1</li>')
    .replace(/^\s*---.*$/gim, '<div class="h-6"></div>')
    .replace(/\n\n/g, '<div class="h-4"></div>');
}

export default function LessonPage({ params }: LessonPageProps) {
  const resolvedParams = use(params);
  const lesson = LESSON_DATA[resolvedParams.lessonSlug] || LESSON_DATA["hola-mundo"];
  const isIntroLesson = resolvedParams.lessonSlug === "hola-mundo" || resolvedParams.lessonSlug === "que-es-php";

  return (
    <div className="max-w-7xl mx-auto py-4 sm:py-6 px-4 sm:px-6 space-y-6">
      {/* HEADER NAVIGATION & BREADCRUMBS */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-slate-800/80 pb-4">
        <div className="flex items-center gap-3">
          <Link
            href="/"
            className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-slate-900 hover:bg-slate-800 text-slate-300 hover:text-white text-xs font-semibold border border-slate-800 transition-colors"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            <span>Volver a la portada / Curso</span>
          </Link>

          <span className="text-slate-600 hidden sm:inline">•</span>

          <div className="flex items-center gap-2 text-xs font-mono text-[#A5B4FC]">
            <span>{lesson.moduleTitle}</span>
            <span>/</span>
            <span className="text-slate-400">Lección Interactiva</span>
          </div>
        </div>

        <div className="flex items-center gap-2">
          <span className="px-3 py-1 rounded-full bg-indigo-500/20 text-indigo-300 text-xs font-mono font-bold border border-indigo-500/30 flex items-center gap-1.5">
            <Trophy className="w-3.5 h-3.5 text-amber-400" />
            <span>+{lesson.xpReward} XP</span>
          </span>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
        {/* CONTENIDO PRINCIPAL */}
        <div className="lg:col-span-8 xl:col-span-9 space-y-8">
          {/* TÍTULO CLEAN */}
          <div className="space-y-3">
            <h1 className="text-2xl sm:text-5xl font-black text-white tracking-tight leading-tight">
              {lesson.title}
            </h1>

            {/* MOBILE QUICK NAVIGATION ACCORDION (SOLO EN CELULAR) */}
            <details className="lg:hidden group rounded-2xl bg-slate-900/90 border border-indigo-500/30 p-3.5 space-y-2 shadow-lg">
              <summary className="flex items-center justify-between font-mono text-xs font-bold text-indigo-300 cursor-pointer list-none select-none">
                <div className="flex items-center gap-2">
                  <BookOpen className="w-4 h-4 text-indigo-400" />
                  <span>📌 Índice rápido de la lección</span>
                </div>
                <span className="text-slate-500 group-open:rotate-180 transition-transform">▼</span>
              </summary>
              <div className="pt-2 border-t border-slate-800 space-y-2 text-xs font-medium">
                {lesson.tableOfContents.map((item, idx) => (
                  <a
                    key={item.id}
                    href={`#${item.id}`}
                    className="flex items-center gap-2 text-slate-300 hover:text-white py-1 transition-colors"
                  >
                    <span className="w-1.5 h-1.5 rounded-full bg-indigo-400" />
                    <span>{item.label}</span>
                  </a>
                ))}
              </div>
            </details>
          </div>

          {/* NOTA CONCEPTUAL: HISTORIA Y CREADOR DE PHP */}
          {isIntroLesson && (
            <div id="nota-programar">
              <LessonNoteBox
                title="¿Cómo nació PHP y quién fue su creador?"
                badge="Historia de PHP & Rasmus Lerdorf"
                variant="indigo"
              >
                <p>
                  En <strong className="text-[#A5B4FC] font-bold">1994</strong>, el programador danés-canadiense <strong className="text-white font-black">Rasmus Lerdorf</strong> creó un conjunto de herramientas en lenguaje C para registrar las visitas a su currículum en línea. Llamó a este proyecto <em>"Personal Home Page Tools"</em> (PHP). Con los años, la comunidad adoptó el lenguaje y evolucionó hacia <strong className="text-emerald-400 font-bold">PHP (Hypertext Preprocessor)</strong>, convirtiéndose en el motor backend que impulsa plataformas masivas como Wikipedia, WordPress y más del 78% de la web mundial.
                </p>
              </LessonNoteBox>
            </div>
          )}

          {/* SIMULADOR INTERACTIVO 5 PASOS */}
          {isIntroLesson && (
            <div id="recorrido">
              <InteractiveFlowSimulator />
            </div>
          )}

          {/* VISOR DE TRANSFORMACIÓN SERVIDOR VS CLIENTE */}
          {isIntroLesson && (
            <div id="transformacion">
              <CodeTransformationViewer />
            </div>
          )}

          {/* SECCIÓN DE SEGURIDAD CON IMAGEN ILUSTRATIVA (FLUIDO SIN CUADROS) */}
          {isIntroLesson && (
            <div className="my-8 grid grid-cols-1 md:grid-cols-12 gap-6 items-center border-l-4 border-emerald-500 pl-4 py-2">
              <div className="md:col-span-7 space-y-2">
                <div className="inline-flex items-center gap-2 text-xs font-mono font-bold text-emerald-400">
                  <ShieldCheck className="w-4 h-4 text-emerald-400" />
                  <span>Seguridad Absoluta en Backend</span>
                </div>
                <h3 className="text-xl sm:text-2xl font-black text-white tracking-tight">
                  ¿Por qué tu código PHP nunca se filtra?
                </h3>
                <p className="text-sm sm:text-base text-slate-200 leading-relaxed font-normal">
                  A diferencia de JavaScript (que se envía íntegro al navegador), PHP procesa todo tras el cortafuegos del servidor. Las variables con credenciales, tokens de API y consultas a bases de datos son <strong className="text-emerald-300 font-bold">100% invisibles e inaccesibles</strong> para los usuarios finales.
                </p>
              </div>
              <div className="md:col-span-5 relative rounded-2xl overflow-hidden border border-emerald-500/30 bg-slate-900 shadow-xl">
                <Image
                  src="/images/php_security_shield.png"
                  alt="Seguridad Backend PHP"
                  width={600}
                  height={400}
                  className="w-full h-44 object-cover object-center"
                />
              </div>
            </div>
          )}

          {/* TEXTO Y EXPLICACIONES DE LA LECCIÓN */}
          <div className="text-slate-300 space-y-4 text-sm sm:text-base leading-relaxed prose prose-invert max-w-none">
            <div
              dangerouslySetInnerHTML={{
                __html: formatLessonHtml(lesson.content),
              }}
            />
          </div>

          {/* EXAMEN INTERACTIVO DE EVALUACIÓN */}
          <div id="examen-interactivo">
            <InteractiveQuiz xpReward={lesson.xpReward} />
          </div>

          {/* EDITOR INTERACTIVO (playground.php) AL FINAL DEL CONTENIDO */}
          <div id="reto-practico" className="space-y-4 pt-8 border-t border-slate-800/80">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
              <div className="space-y-1">
                <div className="flex items-center gap-2">
                  <Terminal className="w-5 h-5 text-indigo-400" />
                  <h3 className="text-xl sm:text-2xl font-black text-white tracking-tight">
                    🎯 Reto Práctico: Escribe tu primera instrucción PHP
                  </h3>
                </div>
                <p className="text-xs sm:text-sm text-slate-300 font-normal">
                  Escribe tu código dentro de <code className="text-indigo-300 font-mono">playground.php</code> y haz clic en <strong>Ejecutar</strong> para evaluar tu solución.
                </p>
              </div>

              <span className="self-start sm:self-auto px-3 py-1 rounded-full bg-emerald-500/20 text-emerald-300 text-xs font-mono font-bold border border-emerald-500/30 shrink-0">
                🏆 +25 XP Recompensa
              </span>
            </div>

            {/* CONSIGNA CLARA DEL RETO */}
            <div className="p-4 rounded-xl bg-slate-900/60 border border-slate-800 space-y-2">
              <span className="text-xs font-mono font-bold text-indigo-400 uppercase tracking-wider block">
                📋 Consigna para el alumno:
              </span>
              <p className="text-sm text-slate-200 leading-relaxed">
                Utilizando la instrucción <code className="text-indigo-300 font-mono">echo</code> aprendida en esta lección, escribe el código PHP para imprimir en pantalla el siguiente texto exacto:
              </p>
              <div className="p-3 rounded-lg bg-slate-950 border border-slate-800 font-mono text-xs text-emerald-300 font-bold select-all">
                ¡PHP es un lenguaje moderno y rápido!
              </div>
              <p className="text-xs text-slate-400 font-normal">
                <em>💡 Consejo: Inicia tu instrucción con <code className="text-indigo-300 font-mono">echo</code>, encierra el texto entre comillas dobles y finaliza obligatoriamente con punto y coma <code className="text-indigo-300 font-mono">;</code>.</em>
              </p>
            </div>

            <PHPPlayground
              initialCode={lesson.initialCode}
              solutionCode={lesson.solutionCode}
              lessonTitle={lesson.title}
              lessonSlug={resolvedParams.lessonSlug}
            />
          </div>
        </div>

        {/* BARRA LATERAL DERECHA */}
        <div className="lg:col-span-4 xl:col-span-3">
          <div className="sticky top-20 border-l border-slate-800/80 pl-6 space-y-8">
            {/* SECCIÓN 1: EN ESTA LECCIÓN */}
            <div className="space-y-3">
              <span className="text-[11px] font-mono font-bold uppercase tracking-wider text-slate-400 block">
                En esta lección
              </span>

              <ul className="space-y-2 text-xs font-medium">
                {lesson.tableOfContents.map((item, idx) => (
                  <li key={item.id}>
                    <a
                      href={`#${item.id}`}
                      className={`flex items-center gap-2 transition-colors ${
                        idx === 0 ? "text-[#A5B4FC] font-semibold" : "text-slate-400 hover:text-slate-200"
                      }`}
                    >
                      <span className={`w-1.5 h-1.5 rounded-full ${idx === 0 ? "bg-[#A5B4FC]" : "bg-slate-700"}`} />
                      <span>{item.label}</span>
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            {/* SECCIÓN 2: NAVEGACIÓN ANTERIOR / SIGUIENTE */}
            <div className="space-y-4 pt-4 border-t border-slate-800/60">
              <span className="text-[11px] font-mono font-bold uppercase tracking-wider text-slate-400 block">
                Navegación
              </span>

              <div className="space-y-3 text-xs">
                {/* ANTERIOR */}
                <div className="space-y-0.5">
                  <span className="text-[10px] font-semibold text-slate-500 uppercase tracking-wider block">
                    ← Anterior
                  </span>
                  <Link
                    href="/"
                    className="font-medium text-slate-300 hover:text-[#A5B4FC] transition-colors block leading-snug"
                  >
                    Inicio / Temario
                  </Link>
                </div>

                {/* SIGUIENTE */}
                <div className="space-y-0.5 pt-2">
                  <span className="text-[10px] font-semibold text-[#A5B4FC] uppercase tracking-wider block">
                    Siguiente →
                  </span>
                  <Link
                    href={lesson.nextLesson ? `/aprende/${lesson.nextLesson.moduleSlug}/${lesson.nextLesson.lessonSlug}` : "#"}
                    className="font-bold text-white hover:text-[#A5B4FC] transition-colors block leading-snug"
                  >
                    {lesson.nextLesson ? lesson.nextLesson.title : "La consola y etiquetas <?php ?>"}
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
