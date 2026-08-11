"use client";

import { use } from "react";
import Link from "next/link";
import { PHPPlayground } from "@/components/editor/php-playground";
import { Terminal, BookOpen, ChevronLeft, ChevronRight, CheckCircle2, Trophy, Sparkles } from "lucide-react";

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
    title: "1. ¡Hola Elefante! Tu primer script de PHP",
    moduleTitle: "Fundamentos de PHP 8.3",
    content: `
PHP es un lenguaje expresivo, moderno y versátil utilizado por millones de desarrolladores en todo el mundo.

En esta primera lección aprenderás a imprimir texto por pantalla usando la instrucción **echo**.

### ¿Cómo funciona \`echo\`?
La sentencia \`echo\` envía texto a la salida estándar o al navegador:

\`\`\`php
<?php
echo "¡Hola Elefante!";
\`\`\`

> **Nota:** Todas las instrucciones en PHP terminan obligatoriamente con un punto y coma (\`;\`).

### 🎯 Tu Desafío:
Modifica el código en el editor para que imprima exactamente el mensaje:  
\`¡Aprende PHP 8.3 es genial!\`
    `,
    initialCode: `<?php\n// Modifica la siguiente línea:\necho "¡Hola mundo!";\n`,
    solutionCode: `<?php\necho "¡Aprende PHP 8.3 es genial!";\n`,
    xpReward: 25,
    nextLesson: {
      moduleSlug: "01-fundamentos",
      lessonSlug: "match-expression",
      title: "La poderosa expresión match",
    },
  },
  "match-expression": {
    title: "2. La poderosa expresión match",
    moduleTitle: "Fundamentos de PHP 8.3",
    content: `
La instrucción **\`match\`** fue introducida en PHP 8.0 para sustituir la estructura tradicional \`switch\` por una alternativa más concisa y segura.

### Características clave de \`match\`:
- Retorna un valor directamente que puede ser asignado a una variable.
- Realiza comparaciones estrictas de tipo (\`===\`).
- No requiere la palabra clave \`break\`.

\`\`\`php
<?php
$codigo = 200;

$resultado = match ($codigo) {
    200 => "OK",
    404 => "No encontrado",
    default => "Desconocido",
};

echo $resultado;
\`\`\`
    `,
    initialCode: `<?php\n$nivel = "avanzado";\n\n$resultado = match ($nivel) {\n    "principiante" => "Iniciando el viaje 🐘",\n    "avanzado" => "¡Dominando PHP 8! 🚀",\n    default => "Nivel no identificado"\n};\n\necho $resultado;\n`,
    solutionCode: `<?php\n$nivel = "avanzado";\n$resultado = match ($nivel) {\n    "principiante" => "Iniciando el viaje 🐘",\n    "avanzado" => "¡Dominando PHP 8! 🚀",\n    default => "Nivel no identificado"\n};\necho $resultado;\n`,
    xpReward: 50,
  },
};

function formatLessonHtml(markdown: string) {
  return markdown
    .replace(/```php([\s\S]*?)```/g, '<pre class="bg-slate-950 p-4 rounded-xl border border-slate-800 font-mono text-xs text-indigo-300 overflow-x-auto my-3"><code>$1</code></pre>')
    .replace(/```([\s\S]*?)```/g, '<pre class="bg-slate-950 p-4 rounded-xl border border-slate-800 font-mono text-xs text-slate-200 overflow-x-auto my-3"><code>$1</code></pre>')
    .replace(/`([^`]+)`/g, '<code class="text-indigo-300 bg-slate-900 px-1.5 py-0.5 rounded font-mono text-xs border border-indigo-500/20">$1</code>')
    .replace(/^> (.*$)/gim, '<blockquote class="border-l-4 border-indigo-500 bg-indigo-500/10 p-3 rounded-r-xl text-indigo-200 my-3 text-xs">$1</blockquote>')
    .replace(/^### (.*$)/gim, '<h3 class="text-lg font-bold text-white mt-4 mb-2">$1</h3>')
    .replace(/^## (.*$)/gim, '<h2 class="text-xl font-extrabold text-white mt-6 mb-3">$1</h2>')
    .replace(/\n\n/g, '<div class="h-2"></div>');
}

export default function LessonPage({ params }: LessonPageProps) {
  const resolvedParams = use(params);
  const lesson = LESSON_DATA[resolvedParams.lessonSlug] || LESSON_DATA["hola-mundo"];

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 py-4">
      {/* Left Column: Lesson Content */}
      <div className="lg:col-span-5 space-y-6">
        {/* Navigation Breadcrumb */}
        <div className="flex items-center gap-2 text-xs font-semibold text-slate-400">
          <Link href="/" className="hover:text-white transition-colors">
            Inicio
          </Link>
          <span>/</span>
          <span className="text-indigo-400 font-mono">{lesson.moduleTitle}</span>
        </div>

        {/* Lesson Title & XP Badge */}
        <div className="space-y-2">
          <div className="flex items-center justify-between">
            <span className="px-3 py-1 rounded-full bg-indigo-500/10 text-indigo-400 border border-indigo-500/20 text-xs font-bold font-mono">
              Lección Práctica
            </span>

            <span className="px-3 py-1 rounded-full bg-amber-500/10 text-amber-400 border border-amber-500/20 text-xs font-bold flex items-center gap-1">
              <Trophy className="w-3.5 h-3.5" /> +{lesson.xpReward} XP
            </span>
          </div>

          <h1 className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight leading-snug">
            {lesson.title}
          </h1>
        </div>

        {/* Markdown Content Box */}
        <div className="glass-panel p-6 rounded-2xl border border-slate-800 text-sm text-slate-300 space-y-4 leading-relaxed prose prose-invert max-w-none">
          <div
            dangerouslySetInnerHTML={{
              __html: formatLessonHtml(lesson.content),
            }}
          />
        </div>

        {/* Next Lesson Link */}
        {lesson.nextLesson && (
          <div className="pt-2">
            <Link
              href={`/aprende/${lesson.nextLesson.moduleSlug}/${lesson.nextLesson.lessonSlug}`}
              className="flex items-center justify-between glass-panel p-4 rounded-xl border border-slate-800 hover:border-indigo-500/50 transition-all text-xs font-bold text-slate-200 group"
            >
              <span>Siguiente: {lesson.nextLesson.title}</span>
              <ChevronRight className="w-4 h-4 text-indigo-400 group-hover:translate-x-1 transition-transform" />
            </Link>
          </div>
        )}
      </div>

      {/* Right Column: Monaco PHP Playground */}
      <div className="lg:col-span-7 flex flex-col justify-start">
        <div className="sticky top-20">
          <PHPPlayground
            initialCode={lesson.initialCode}
            solutionCode={lesson.solutionCode}
            lessonTitle={lesson.title}
            lessonSlug={resolvedParams.lessonSlug}
          />
        </div>
      </div>
    </div>
  );
}
