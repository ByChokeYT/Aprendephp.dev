"use client";

import { use } from "react";
import Link from "next/link";
import { PHPPlayground } from "@/components/editor/php-playground";
import { Terminal, BookOpen, ChevronLeft, ChevronRight, Trophy, Sparkles, Cpu, Server, Globe, ListTree, ShieldCheck, Zap } from "lucide-react";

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
      { id: "recorrido", label: "El recorrido de una petición (5 pasos)" },
      { id: "ejemplo-simple", label: "Ejemplo: Código PHP vs Resultado HTML" },
      { id: "por-que-php", label: "¿Por qué PHP y no otro lenguaje?" },
      { id: "donde-vive", label: "¿Dónde vive el código en producción?" },
      { id: "primera-instruccion", label: "Tu primera instrucción: echo" },
      { id: "reto-practico", label: "Reto práctico interactivo" },
    ],
    content: `
### Definición

<div class="p-4 sm:p-5 rounded-2xl bg-gradient-to-r from-[#4F5D95]/15 via-purple-950/20 to-slate-900/50 border border-[#777BB4]/30 space-y-2.5 my-4">
  <div class="flex items-center gap-2">
    <span class="px-2.5 py-0.5 rounded-full bg-[#4F5D95]/30 text-[#A5B4FC] text-[11px] font-mono font-bold uppercase tracking-wider border border-[#777BB4]/30">
      Lado del Servidor (Backend)
    </span>
  </div>
  <p class="text-sm sm:text-base text-slate-200 font-medium leading-relaxed">
    <strong class="text-[#A5B4FC]">PHP (Hypertext Preprocessor)</strong> es un lenguaje de programación enfocado en desarrollo web dinámico cuya característica fundamental es que <span class="text-emerald-400 font-semibold underline decoration-emerald-500/40">se ejecuta 100% en el servidor</span>, no en el navegador del usuario.
  </p>
</div>

#### ⚖️ Comparativa clave de ejecución:

- <span class="text-amber-400 font-bold">JavaScript</span>: Corre en el **navegador del usuario** (*lado del cliente*). El usuario puede abrir las herramientas de desarrollador y leer todo el código fuente.
- <span class="text-[#A5B4FC] font-bold">PHP</span>: Corre en el **servidor web** (*lado del servidor, backend*). El usuario jamás ve una sola línea de tu código PHP, **únicamente recibe la respuesta final procesada**.

> **🛡️ Seguridad en el Servidor:** Esta diferencia es la razón por la que PHP se utiliza para **validar contraseñas**, **conectarse a bases de datos** o **procesar información confidencial** — toda la lógica queda oculta y protegida en el servidor.

---

### El recorrido completo de una petición

Vamos a seguir el camino completo de lo que pasa cuando entras a una página construida con PHP, paso a paso:

1. <span class="text-sky-400 font-bold">El navegador hace una petición</span>  
   Escribes una URL (ej. \`midominio.com/index.php\`) o haces clic en un enlace. El navegador crea una solicitud HTTP y la envía al servidor web.

2. <span class="text-[#A5B4FC] font-bold">El servidor web recibe la solicitud</span>  
   Softwares de servidor como <span class="text-sky-300 font-semibold">Apache</span> o <span class="text-emerald-300 font-semibold">Nginx</span> identifican que es un archivo \`.php\`. Saben que no pueden enviarlo directamente, sino que deben procesarlo primero.

3. <span class="text-purple-300 font-bold">El motor de PHP entra en acción</span>  
   El servidor le pasa el archivo al núcleo ejecutable de PHP llamado <span class="text-purple-400 font-mono font-bold">Zend Engine</span>. Se ejecutan las funciones, consultas a bases de datos (vía PDO) y lógica de negocio.

4. <span class="text-emerald-400 font-bold">PHP genera HTML puro</span>  
   **PHP no envía código PHP al navegador**. PHP compila y genera código HTML plano (texto), que es lo único que viaja de regreso.

5. <span class="text-orange-400 font-bold">El navegador renderiza la respuesta</span>  
   El navegador recibe el HTML y lo interpreta. Para el usuario no hay diferencia entre un HTML estático manual y uno generado dinámicamente por PHP.

---

### Un ejemplo simple para visualizarlo

Supongamos que escribes este código en tu servidor PHP:

\`\`\`php
<?php
$nombre = "Carlos";
echo "<h1>Hola, " . $nombre . "</h1>";
?>
\`\`\`

Lo que el usuario y el navegador **jamás ven** es la variable \`$nombre\` ni la instrucción \`echo\`. Lo único que viaja por internet al navegador es esto:

\`\`\`html
<h1>Hola, Carlos</h1>
\`\`\`

Toda la lógica desaparece tras el procesamiento. Esto garantiza que puedas almacenar **credenciales de bases de datos, claves API y validaciones complejas** sin riesgo de filtración en el navegador.

---

### ¿Por qué PHP y no otro lenguaje?

Existen múltiples alternativas backend como <span class="text-emerald-400 font-semibold">Node.js</span>, <span class="text-sky-400 font-semibold">Python</span>, <span class="text-rose-400 font-semibold">Ruby</span> o <span class="text-amber-400 font-semibold">Java</span>. PHP destaca por ventajas estratégicas:

- <span class="text-emerald-300 font-bold">Curva de entrada rápida</span>: Creación de páginas funcionales en minutos sin configuraciones abrumadoras.
- <span class="text-sky-300 font-bold">Diseñado para la Web</span>: Nació específicamente para combinar lógica con marcas HTML de forma natural.
- <span class="text-purple-300 font-bold">Ecosistema Gigante</span>: Gestor de paquetes con <span class="text-indigo-300 font-mono">Composer</span> y frameworks de nivel mundial como <span class="text-rose-400 font-bold">Laravel</span>.
- <span class="text-amber-300 font-bold">Potencia en Producción</span>: Alimenta el **78% de internet**, incluyendo plataformas masivas como Wikipedia y WordPress.

> **💡 PHP Moderno (8.0 en adelante):** PHP evolucionó drásticamente introduciendo compilación JIT (Just-In-Time), tipado estricto en parámetros, expresiones match y manejo de errores moderno. En este curso aprenderás exclusivamente **PHP 8.3 Moderno**.

---

### ¿Dónde vive el código PHP en un proyecto real?

En proyectos iniciales, la lógica PHP convive con HTML. En proyectos profesionales con <span class="text-rose-400 font-bold">Laravel</span>, el código se organiza en **arquitectura MVC (Modelo-Vista-Controlador)**. Sin embargo, la regla es universal: **el servidor procesa, el cliente solo recibe HTML**.

---

### Tu primera instrucción: \`echo\`

La instrucción \`echo\` es el comando fundamental para emitir respuestas hacia la salida del navegador.

**Reglas esenciales que debes memorizar:**
1. <span class="text-[#A5B4FC] font-semibold">Etiquetas PHP</span>: Abre con \`<?php\` y cierra con \`?>\` (se omite el cierre si el archivo contiene únicamente PHP).
2. <span class="text-rose-400 font-semibold">Punto y coma (;)</span>: Toda instrucción en PHP debe terminar obligatoriamente con \`;\`. Omitirlo provocará un error de sintaxis (\`Parse error\`).
3. <span class="text-emerald-400 font-semibold">Combinación con HTML</span>: Puedes imprimir texto o etiquetas HTML directamente.

Ejemplo básico de impresión:

\`\`\`php
<?php
echo "Hola, mundo";
\`\`\`

Impresión de etiquetas HTML dinámicas:

\`\`\`php
<?php
echo "<h1>Bienvenido a PHP</h1>";
\`\`\`

---

### Reto práctico

Modifica el código en el editor interactivo de abajo para que imprima exactamente el siguiente mensaje:

\`¡PHP es un lenguaje moderno y rápido!\`

*Recuerda: usa \`echo\`, coloca el texto entre comillas dobles, y finaliza la línea con punto y coma (\`;\`).*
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
    tableOfContents: [
      { id: "definicion", label: "Definición y Cliente vs Servidor" },
      { id: "recorrido", label: "El recorrido de una petición (5 pasos)" },
      { id: "ejemplo-simple", label: "Ejemplo: Código PHP vs Resultado HTML" },
      { id: "por-que-php", label: "¿Por qué PHP y no otro lenguaje?" },
      { id: "donde-vive", label: "¿Dónde vive el código en producción?" },
      { id: "primera-instruccion", label: "Tu primera instrucción: echo" },
      { id: "reto-practico", label: "Reto práctico interactivo" },
    ],
    content: `
### Definición

<div class="p-4 sm:p-5 rounded-2xl bg-gradient-to-r from-[#4F5D95]/15 via-purple-950/20 to-slate-900/50 border border-[#777BB4]/30 space-y-2.5 my-4">
  <div class="flex items-center gap-2">
    <span class="px-2.5 py-0.5 rounded-full bg-[#4F5D95]/30 text-[#A5B4FC] text-[11px] font-mono font-bold uppercase tracking-wider border border-[#777BB4]/30">
      Lado del Servidor (Backend)
    </span>
  </div>
  <p class="text-sm sm:text-base text-slate-200 font-medium leading-relaxed">
    <strong class="text-[#A5B4FC]">PHP (Hypertext Preprocessor)</strong> es un lenguaje de programación enfocado en desarrollo web dinámico cuya característica fundamental es que <span class="text-emerald-400 font-semibold underline decoration-emerald-500/40">se ejecuta 100% en el servidor</span>, no en el navegador del usuario.
  </p>
</div>

#### ⚖️ Comparativa clave de ejecución:

- <span class="text-amber-400 font-bold">JavaScript</span>: Corre en el **navegador del usuario** (*lado del cliente*). El usuario puede abrir las herramientas de desarrollador y leer todo el código fuente.
- <span class="text-[#A5B4FC] font-bold">PHP</span>: Corre en el **servidor web** (*lado del servidor, backend*). El usuario jamás ve una sola línea de tu código PHP, **únicamente recibe la respuesta final procesada**.

> **🛡️ Seguridad en el Servidor:** Esta diferencia es la razón por la que PHP se utiliza para **validar contraseñas**, **conectarse a bases de datos** o **procesar información confidencial** — toda la lógica queda oculta y protegida en el servidor.

---

### El recorrido completo de una petición

Vamos a seguir el camino completo de lo que pasa cuando entras a una página construida con PHP, paso a paso:

1. <span class="text-sky-400 font-bold">El navegador hace una petición</span>  
   Escribes una URL (ej. \`midominio.com/index.php\`) o haces clic en un enlace. El navegador crea una solicitud HTTP y la envía al servidor web.

2. <span class="text-[#A5B4FC] font-bold">El servidor web recibe la solicitud</span>  
   Softwares de servidor como <span class="text-sky-300 font-semibold">Apache</span> o <span class="text-emerald-300 font-semibold">Nginx</span> identifican que es un archivo \`.php\`. Saben que no pueden enviarlo directamente, sino que deben procesarlo primero.

3. <span class="text-purple-300 font-bold">El motor de PHP entra en acción</span>  
   El servidor le pasa el archivo al núcleo ejecutable de PHP llamado <span class="text-purple-400 font-mono font-bold">Zend Engine</span>. Se ejecutan las funciones, consultas a bases de datos (vía PDO) y lógica de negocio.

4. <span class="text-emerald-400 font-bold">PHP genera HTML puro</span>  
   **PHP no envía código PHP al navegador**. PHP compila y genera código HTML plano (texto), que es lo único que viaja de regreso.

5. <span class="text-orange-400 font-bold">El navegador renderiza la respuesta</span>  
   El navegador recibe el HTML y lo interpreta. Para el usuario no hay diferencia entre un HTML estático manual y uno generado dinámicamente por PHP.

---

### Un ejemplo simple para visualizarlo

Supongamos que escribes este código en tu servidor PHP:

\`\`\`php
<?php
$nombre = "Carlos";
echo "<h1>Hola, " . $nombre . "</h1>";
?>
\`\`\`

Lo que el usuario y el navegador **jamás ven** es la variable \`$nombre\` ni la instrucción \`echo\`. Lo único que viaja por internet al navegador es esto:

\`\`\`html
<h1>Hola, Carlos</h1>
\`\`\`

Toda la lógica desaparece tras el procesamiento. Esto garantiza que puedas almacenar **credenciales de bases de datos, claves API y validaciones complejas** sin riesgo de filtración en el navegador.

---

### ¿Por qué PHP y no otro lenguaje?

Existen múltiples alternativas backend como <span class="text-emerald-400 font-semibold">Node.js</span>, <span class="text-sky-400 font-semibold">Python</span>, <span class="text-rose-400 font-semibold">Ruby</span> o <span class="text-amber-400 font-semibold">Java</span>. PHP destaca por ventajas estratégicas:

- <span class="text-emerald-300 font-bold">Curva de entrada rápida</span>: Creación de páginas funcionales en minutos sin configuraciones abrumadoras.
- <span class="text-sky-300 font-bold">Diseñado para la Web</span>: Nació específicamente para combinar lógica con marcas HTML de forma natural.
- <span class="text-purple-300 font-bold">Ecosistema Gigante</span>: Gestor de paquetes con <span class="text-indigo-300 font-mono">Composer</span> y frameworks de nivel mundial como <span class="text-rose-400 font-bold">Laravel</span>.
- <span class="text-amber-300 font-bold">Potencia en Producción</span>: Alimenta el **78% de internet**, incluyendo plataformas masivas como Wikipedia y WordPress.

> **💡 PHP Moderno (8.0 en adelante):** PHP evolucionó drásticamente introduciendo compilación JIT (Just-In-Time), tipado estricto en parámetros, expresiones match y manejo de errores moderno. En este curso aprenderás exclusivamente **PHP 8.3 Moderno**.

---

### ¿Dónde vive el código PHP en un proyecto real?

En proyectos iniciales, la lógica PHP convive con HTML. En proyectos profesionales con <span class="text-rose-400 font-bold">Laravel</span>, el código se organiza en **arquitectura MVC (Modelo-Vista-Controlador)**. Sin embargo, la regla es universal: **el servidor procesa, el cliente solo recibe HTML**.

---

### Tu primera instrucción: \`echo\`

La instrucción \`echo\` es el comando fundamental para emitir respuestas hacia la salida del navegador.

**Reglas esenciales que debes memorizar:**
1. <span class="text-[#A5B4FC] font-semibold">Etiquetas PHP</span>: Abre con \`<?php\` y cierra con \`?>\` (se omite el cierre si el archivo contiene únicamente PHP).
2. <span class="text-rose-400 font-semibold">Punto y coma (;)</span>: Toda instrucción en PHP debe terminar obligatoriamente con \`;\`. Omitirlo provocará un error de sintaxis (\`Parse error\`).
3. <span class="text-emerald-400 font-semibold">Combinación con HTML</span>: Puedes imprimir texto o etiquetas HTML directamente.

Ejemplo básico de impresión:

\`\`\`php
<?php
echo "Hola, mundo";
\`\`\`

Impresión de etiquetas HTML dinámicas:

\`\`\`php
<?php
echo "<h1>Bienvenido a PHP</h1>";
\`\`\`

---

### Reto práctico

Modifica el código en el editor interactivo de abajo para que imprima exactamente el siguiente mensaje:

\`¡PHP es un lenguaje moderno y rápido!\`

*Recuerda: usa \`echo\`, coloca el texto entre comillas dobles, y finaliza la línea con punto y coma (\`;\`).*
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
    tableOfContents: [
      { id: "etiquetas", label: "Etiquetas PHP" },
      { id: "consola", label: "Ejecución en consola" },
      { id: "reto-practico", label: "Reto práctico" },
    ],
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
    .replace(/```php([\s\S]*?)```/g, '<pre class="bg-slate-950 p-4 rounded-xl border border-slate-800/80 font-mono text-xs text-[#A5B4FC] overflow-x-auto my-4 shadow-sm"><code>$1</code></pre>')
    .replace(/```html([\s\S]*?)```/g, '<pre class="bg-slate-950 p-4 rounded-xl border border-slate-800/80 font-mono text-xs text-emerald-300 overflow-x-auto my-4 shadow-sm"><code>$1</code></pre>')
    .replace(/```([\s\S]*?)```/g, '<pre class="bg-slate-950 p-4 rounded-xl border border-slate-800/80 font-mono text-xs text-slate-200 overflow-x-auto my-4 shadow-sm"><code>$1</code></pre>')
    .replace(/`([^`]+)`/g, '<code class="text-[#A5B4FC] bg-slate-900/90 px-1.5 py-0.5 rounded font-mono text-xs border border-[#777BB4]/20">$1</code>')
    .replace(/^> (.*$)/gim, '<blockquote class="border-l-4 border-[#777BB4] bg-[#4F5D95]/15 p-4 rounded-r-xl text-slate-200 my-4 text-xs sm:text-sm font-normal leading-relaxed">$1</blockquote>')
    .replace(/^### (.*$)/gim, '<h3 class="text-base font-bold text-white mt-7 mb-3 tracking-tight flex items-center gap-2">$1</h3>')
    .replace(/^## (.*$)/gim, '<h2 class="text-lg font-black text-white mt-8 mb-4 tracking-tight border-b border-slate-800/60 pb-2">$1</h2>')
    .replace(/\*\*(.*?)\*\*/g, '<strong class="text-indigo-200 font-bold bg-[#4F5D95]/15 px-1.5 py-0.5 rounded border border-[#777BB4]/25">$1</strong>')
    .replace(/^---/gim, '<hr class="border-slate-800/60 my-6"/>')
    .replace(/\n\n/g, '<div class="h-2"></div>');
}

export default function LessonPage({ params }: LessonPageProps) {
  const resolvedParams = use(params);
  const lesson = LESSON_DATA[resolvedParams.lessonSlug] || LESSON_DATA["hola-mundo"];

  return (
    <div className="max-w-7xl mx-auto py-6 px-4 sm:px-6">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
        {/* CONTENIDO PRINCIPAL (FLUIDO Y SIN CAJAS RECARGADAS) */}
        <div className="lg:col-span-8 xl:col-span-9 space-y-8">
          {/* TÍTULO CLEAN */}
          <div>
            <h1 className="text-2xl sm:text-4xl font-black text-white tracking-tight leading-snug">
              {lesson.title}
            </h1>
          </div>

          {/* DIAGRAMA CLIENTE-SERVIDOR MINIMALISTA */}
          {resolvedParams.lessonSlug === "hola-mundo" || resolvedParams.lessonSlug === "que-es-php" ? (
            <div className="space-y-3 pt-1 pb-2">
              <span className="text-[11px] font-mono uppercase tracking-wider text-[#A5B4FC] block font-semibold">
                Flujo de Ejecución Cliente - Servidor
              </span>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                <div className="p-3.5 rounded-xl bg-slate-900/30 border border-slate-800/60 flex items-center gap-3">
                  <Globe className="w-5 h-5 text-sky-400 shrink-0" />
                  <div>
                    <span className="block text-xs font-bold text-slate-200">1. Navegador</span>
                    <span className="text-[10px] text-slate-400 block">Petición HTTP</span>
                  </div>
                </div>
                <div className="p-3.5 rounded-xl bg-[#4F5D95]/10 border border-[#777BB4]/30 flex items-center gap-3">
                  <Server className="w-5 h-5 text-[#A5B4FC] shrink-0" />
                  <div>
                    <span className="block text-xs font-bold text-[#A5B4FC]">2. Servidor PHP</span>
                    <span className="text-[10px] text-slate-300 block">Zend Engine procesa</span>
                  </div>
                </div>
                <div className="p-3.5 rounded-xl bg-slate-900/30 border border-slate-800/60 flex items-center gap-3">
                  <Terminal className="w-5 h-5 text-emerald-400 shrink-0" />
                  <div>
                    <span className="block text-xs font-bold text-slate-200">3. Resultado</span>
                    <span className="text-[10px] text-slate-400 block">HTML devuelto al cliente</span>
                  </div>
                </div>
              </div>
            </div>
          ) : null}

          {/* TEXTO DE LA LECCIÓN COMPLETO */}
          <div className="text-slate-300 space-y-4 text-sm sm:text-base leading-relaxed prose prose-invert max-w-none">
            <div
              dangerouslySetInnerHTML={{
                __html: formatLessonHtml(lesson.content),
              }}
            />
          </div>

          {/* EDITOR INTERACTIVO (playground.php) AL FINAL DEL CONTENIDO */}
          <div className="space-y-4 pt-6 border-t border-slate-800/60">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <Terminal className="w-4 h-4 text-[#A5B4FC]" />
                <h3 className="text-sm font-bold text-white tracking-tight">
                  playground.php
                </h3>
              </div>
              <span className="text-[11px] font-mono text-slate-500">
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
        </div>

        {/* BARRA LATERAL DERECHA (MINIMALISTA CON LÍNEA GUÍA) */}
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
