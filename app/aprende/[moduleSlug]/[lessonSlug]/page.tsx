"use client";

import { use } from "react";
import Link from "next/link";
import { PHPPlayground } from "@/components/editor/php-playground";
import { Terminal, BookOpen, ChevronRight, Trophy, Sparkles, Cpu, Server, Globe } from "lucide-react";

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
  }
> = {
  "hola-mundo": {
    title: "¿Qué es PHP y cómo funciona?",
    moduleTitle: "01. Introducción",
    content: `
PHP (**Hypertext Preprocessor**) es un lenguaje de programación del lado del servidor (backend) especialmente diseñado para el desarrollo web dinámico y rápido.

---

### 🌐 ¿Cómo funciona la arquitectura de PHP?

1. **Petición del Navegador**: El usuario solicita una página web (por ejemplo \`index.php\`).
2. **Servidor Web**: Servidores como Apache o Nginx envían la solicitud al motor PHP.
3. **Zend Engine & JIT**: El motor ejecuta el código PHP en milisegundos, consulta la base de datos si es necesario y construye la respuesta.
4. **HTML Puro**: El navegador recibe únicamente código HTML plano listo para renderizar.

---

### ⚡ Puntos Fuertes de PHP 8.3:
- **78% de la Web**: Alimenta sitios gigantes como Facebook, Wikipedia y WordPress.
- **Compilador JIT**: Proporciona rendimiento de ultra alta velocidad.
- **Sintaxis Expresiva y Limpia**: Fácil de aprender pero extremadamente potente para arquitecturas complejas.

---

### 💻 Tu primera instrucción \`echo\`

La instrucción **\`echo\`** imprime texto en pantalla. En PHP, toda sentencia finaliza obligatoriamente con punto y coma (\`;\`).

\`\`\`php
<?php
echo "¡Hola! PHP ha procesado esta respuesta en el servidor.";
\`\`\`

---

### 🎯 Tu Reto Práctico:
Modifica el código en el editor interactivo de abajo para que imprima exactamente el siguiente mensaje:  
\`¡PHP es un lenguaje moderno y rápido!\`
    `,
    initialCode: `<?php
// Modifica la línea de abajo para superar el reto:
echo "¡Hola desde PHP!";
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
  "que-es-php": {
    title: "¿Qué es PHP y cómo funciona?",
    moduleTitle: "01. Introducción",
    content: `
PHP (**Hypertext Preprocessor**) es un lenguaje de programación del lado del servidor (backend) especialmente diseñado para el desarrollo web dinámico y rápido.

---

### 🌐 ¿Cómo funciona la arquitectura de PHP?

1. **Petición del Navegador**: El usuario solicita una página web (por ejemplo \`index.php\`).
2. **Servidor Web**: Servidores como Apache o Nginx envían la solicitud al motor PHP.
3. **Zend Engine & JIT**: El motor ejecuta el código PHP en milisegundos, consulta la base de datos si es necesario y construye la respuesta.
4. **HTML Puro**: El navegador recibe únicamente código HTML plano listo para renderizar.

---

### ⚡ Puntos Fuertes de PHP 8.3:
- **78% de la Web**: Alimenta sitios gigantes como Facebook, Wikipedia y WordPress.
- **Compilador JIT**: Proporciona rendimiento de ultra alta velocidad.
- **Sintaxis Expresiva y Limpia**: Fácil de aprender pero extremadamente potente para arquitecturas complejas.

---

### 💻 Tu primera instrucción \`echo\`

La instrucción **\`echo\`** imprime texto en pantalla. En PHP, toda sentencia finaliza obligatoriamente con punto y coma (\`;\`).

\`\`\`php
<?php
echo "¡Hola! PHP ha procesado esta respuesta en el servidor.";
\`\`\`

---

### 🎯 Tu Reto Práctico:
Modifica el código en el editor interactivo de abajo para que imprima exactamente el siguiente mensaje:  
\`¡PHP es un lenguaje moderno y rápido!\`
    `,
    initialCode: `<?php
// Modifica la línea de abajo para superar el reto:
echo "¡Hola desde PHP!";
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
    content: `
En PHP, todo el bloque de código debe ser delimitado entre las etiquetas **\`<?php\`** y **\`?>\`**.

---

### 📜 Estructura Estándar de Archivos PHP

\`\`\`php
<?php
// Escribe tu código PHP aquí
echo "Ejecución dentro de la etiqueta PHP";
?>
\`\`\`

> **💡 Consejo Profesional:** Si tu archivo **contiene solamente código PHP**, omite la etiqueta final \`?>\`. Esto previene fallos por espacios en blanco accidentales.

---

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

function formatLessonHtml(markdown: string) {
  return markdown
    .replace(/```php([\s\S]*?)```/g, '<pre class="bg-slate-950 p-4 rounded-xl border border-slate-800/80 font-mono text-xs text-[#A5B4FC] overflow-x-auto my-3 shadow-inner"><code>$1</code></pre>')
    .replace(/```([\s\S]*?)```/g, '<pre class="bg-slate-950 p-4 rounded-xl border border-slate-800/80 font-mono text-xs text-slate-200 overflow-x-auto my-3 shadow-inner"><code>$1</code></pre>')
    .replace(/`([^`]+)`/g, '<code class="text-[#A5B4FC] bg-slate-900/90 px-1.5 py-0.5 rounded font-mono text-xs border border-[#777BB4]/20">$1</code>')
    .replace(/^> (.*$)/gim, '<blockquote class="border-l-4 border-[#777BB4] bg-[#4F5D95]/10 p-3.5 rounded-r-xl text-slate-200 my-3 text-xs font-normal leading-relaxed">$1</blockquote>')
    .replace(/^### (.*$)/gim, '<h3 class="text-base font-bold text-white mt-5 mb-2 tracking-tight">$1</h3>')
    .replace(/^## (.*$)/gim, '<h2 class="text-lg font-black text-white mt-6 mb-3 tracking-tight">$1</h2>')
    .replace(/^---/gim, '<hr class="border-slate-800/80 my-4"/>')
    .replace(/\n\n/g, '<div class="h-2"></div>');
}

export default function LessonPage({ params }: LessonPageProps) {
  const resolvedParams = use(params);
  const lesson = LESSON_DATA[resolvedParams.lessonSlug] || LESSON_DATA["hola-mundo"];

  return (
    <div className="max-w-4xl mx-auto space-y-8 py-4 px-4 sm:px-6">
      {/* SECCIÓN SUPERIOR: NAVEGACIÓN, TÍTULO Y EXPLICACIÓN */}
      <div className="space-y-6">
        {/* Navigation Breadcrumb */}
        <div className="flex items-center gap-2 text-xs font-semibold text-slate-400">
          <Link href="/" className="hover:text-white transition-colors">
            Inicio
          </Link>
          <span>/</span>
          <span className="text-[#A5B4FC] font-mono">{lesson.moduleTitle}</span>
        </div>

        {/* Lesson Title & XP Badge */}
        <div className="space-y-3">
          <div className="flex items-center justify-between">
            <span className="px-3 py-1 rounded-full bg-[#4F5D95]/15 text-[#A5B4FC] border border-[#777BB4]/25 text-xs font-bold font-mono">
              Lección Práctica
            </span>

            <span className="px-3 py-1 rounded-full bg-amber-500/10 text-amber-400 border border-amber-500/20 text-xs font-bold flex items-center gap-1">
              <Trophy className="w-3.5 h-3.5 text-amber-400" /> +{lesson.xpReward} XP
            </span>
          </div>

          <h1 className="text-2xl sm:text-4xl font-black text-white tracking-tight leading-snug">
            {lesson.title}
          </h1>
        </div>

        {/* DIAGRAMA VISUAL DE ARQUITECTURA CLIENTE-SERVIDOR */}
        {resolvedParams.lessonSlug === "hola-mundo" || resolvedParams.lessonSlug === "que-es-php" ? (
          <div className="p-5 rounded-2xl bg-slate-900/60 border border-slate-800 space-y-3">
            <h4 className="text-xs font-bold text-indigo-300 uppercase tracking-wider flex items-center gap-1.5">
              <Cpu className="w-4 h-4 text-[#A5B4FC]" /> Flujo de Ejecución Cliente - Servidor PHP
            </h4>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 text-center text-xs">
              <div className="p-3 rounded-xl bg-slate-950/80 border border-slate-800 space-y-1">
                <Globe className="w-5 h-5 text-sky-400 mx-auto" />
                <span className="block font-bold text-slate-200">1. Navegador</span>
                <span className="text-[11px] text-slate-400 block">Solicita index.php</span>
              </div>
              <div className="p-3 rounded-xl bg-[#4F5D95]/20 border border-[#777BB4]/40 space-y-1">
                <Server className="w-5 h-5 text-[#A5B4FC] mx-auto" />
                <span className="block font-bold text-[#A5B4FC]">2. Servidor PHP</span>
                <span className="text-[11px] text-slate-300 block">Zend Engine procesa</span>
              </div>
              <div className="p-3 rounded-xl bg-slate-950/80 border border-slate-800 space-y-1">
                <Terminal className="w-5 h-5 text-emerald-400 mx-auto" />
                <span className="block font-bold text-slate-200">3. Resultado</span>
                <span className="text-[11px] text-slate-400 block">HTML Devuelto</span>
              </div>
            </div>
          </div>
        ) : null}

        {/* Markdown Content Box */}
        <div className="glass-panel p-6 sm:p-8 rounded-2xl border border-slate-800 text-sm text-slate-300 space-y-4 leading-relaxed prose prose-invert max-w-none">
          <div
            dangerouslySetInnerHTML={{
              __html: formatLessonHtml(lesson.content),
            }}
          />
        </div>
      </div>

      {/* SECCIÓN INFERIOR: PLAYGROUND INTERACTIVO (playground.php) DEBAJO DE TODO */}
      <div className="space-y-4 pt-4 border-t border-slate-800/80">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Terminal className="w-4 h-4 text-[#A5B4FC]" />
            <h3 className="text-sm font-bold text-white tracking-tight">
              Editor de código en vivo (playground.php)
            </h3>
          </div>
          <span className="text-[11px] font-mono text-slate-400">
            Entorno PHP 8.3 Wasm
          </span>
        </div>

        <PHPPlayground
          initialCode={lesson.initialCode}
          solutionCode={lesson.solutionCode}
          lessonTitle={lesson.title}
          lessonSlug={resolvedParams.lessonSlug}
        />
      </div>

      {/* ENLACE A SIGUIENTE LECCIÓN */}
      {lesson.nextLesson && (
        <div className="pt-2">
          <Link
            href={`/aprende/${lesson.nextLesson.moduleSlug}/${lesson.nextLesson.lessonSlug}`}
            className="flex items-center justify-between glass-panel p-4 sm:p-5 rounded-xl border border-slate-800 hover:border-[#777BB4]/50 transition-all text-xs sm:text-sm font-bold text-slate-200 group"
          >
            <span>Siguiente Lección: {lesson.nextLesson.title}</span>
            <ChevronRight className="w-4 h-4 text-[#A5B4FC] group-hover:translate-x-1 transition-transform" />
          </Link>
        </div>
      )}
    </div>
  );
}
