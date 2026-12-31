"use client";

import { use } from "react";
import Link from "next/link";
import Image from "next/image";
import { PHPPlayground } from "@/components/editor/php-playground";
import { InteractiveFlowSimulator } from "@/components/lessons/interactive-flow-simulator";
import { CodeTransformationViewer } from "@/components/lessons/code-transformation-viewer";
import { InteractiveQuiz, Question } from "@/components/lessons/interactive-quiz";
import { PhpIntroVisualGuide } from "@/components/lessons/php-intro-visual-guide";
import { PhpTagsVisualGuide } from "@/components/lessons/php-tags-visual-guide";
import { PhpVariablesVisualGuide } from "@/components/lessons/php-variables-visual-guide";
import { PhpScalarTypesGuide } from "@/components/lessons/php-scalar-types-guide";
import { PhpComparisonGuide } from "@/components/lessons/php-comparison-guide";
import { PhpLogicGuide } from "@/components/lessons/php-logic-guide";
import { PhpCommentsGuide } from "@/components/lessons/php-comments-guide";
import { PhpEchoPrintGuide } from "@/components/lessons/php-echo-print-guide";
import { PhpNullIssetGuide } from "@/components/lessons/php-null-isset-guide";
import { PhpIfElseGuide } from "@/components/lessons/php-if-else-guide";
import { PhpWhileGuide } from "@/components/lessons/php-while-guide";
import { PhpDoWhileGuide } from "@/components/lessons/php-do-while-guide";
import { PhpExpressionsGuide } from "@/components/lessons/php-expressions-guide";
import { PhpForGuide } from "@/components/lessons/php-for-guide";
import { PhpSwitchMatchGuide } from "@/components/lessons/php-switch-match-guide";
import { PhpFirstFunctionGuide } from "@/components/lessons/php-first-function-guide";
import { PhpStrictTypesGuide } from "@/components/lessons/php-strict-types-guide";
import { PhpNamedArgsGuide } from "@/components/lessons/php-named-args-guide";
import { PhpClosuresGuide } from "@/components/lessons/php-closures-guide";
import { PhpArrowFunctionsGuide } from "@/components/lessons/php-arrow-functions-guide";
import { PhpScopeGuide } from "@/components/lessons/php-scope-guide";
import { PhpArraysGuide } from "@/components/lessons/php-arrays-guide";
import { PhpArrayPipelineGuide } from "@/components/lessons/php-array-pipeline-guide";
import { PhpForeachGuide } from "@/components/lessons/php-foreach-guide";
import { PhpArraySearchGuide } from "@/components/lessons/php-array-search-guide";
import { PhpArraySortingGuide } from "@/components/lessons/php-array-sorting-guide";
import { PhpArrayDestructuringGuide } from "@/components/lessons/php-array-destructuring-guide";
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
    challengeTitle: string;
    challengePrompt: string;
    challengeExpected: string;
    challengeHint: string;
    xpReward: number;
    prevLesson?: { href: string; title: string };
    nextLesson?: { moduleSlug: string; lessonSlug: string; title: string };
    quizQuestions?: Question[];
    tableOfContents: Array<{ id: string; label: string }>;
  }
> = {
  "hola-mundo": {
    title: "¿Qué es PHP y cómo funciona?",
    moduleTitle: "01. Introducción",
    tableOfContents: [
      { id: "analogia-restaurante", label: "Analogía del restaurante" },
      { id: "diagrama-arquitectura", label: "Frontera Cliente vs Servidor" },
      { id: "nota-programar", label: "De 1994 a PHP 8.3" },
      { id: "recorrido", label: "Simulador del Recorrido (5 pasos)" },
      { id: "transformacion", label: "Transformación Servidor vs Cliente" },
      { id: "definicion", label: "Concepto y ventajas de PHP" },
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
    challengeTitle: "Reto Práctico: Escribe tu primera instrucción PHP",
    challengePrompt: "Utilizando la instrucción echo aprendida en esta lección, escribe el código PHP para imprimir en pantalla el siguiente texto exacto:",
    challengeExpected: "¡PHP es un lenguaje moderno y rápido!",
    challengeHint: "Inicia tu instrucción con echo, encierra el texto entre comillas dobles y finaliza obligatoriamente con punto y coma (;).",
    xpReward: 25,
    prevLesson: { href: "/", title: "Inicio / Temario" },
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
      { id: "islas-php", label: "Islas PHP en un documento HTML" },
      { id: "etiquetas", label: "Las 3 formas de apertura" },
      { id: "consola", label: "La consola (PHP CLI)" },
      { id: "examen-interactivo", label: "Examen Interactivo" },
      { id: "reto-practico", label: "Reto práctico" },
    ],
    content: `
### Reglas de oro antes de escribir tu próximo archivo

- **Usa siempre \`<?php\`**: garantiza compatibilidad en cualquier servidor.
- **Cierra con \`?>\` solo si vuelves a HTML**: en archivos puros PHP omítela (PSR-12).
- **Prueba ideas rápido con \`php archivo.php\`**: la consola es tu laboratorio más veloz.

> **💡 Tip profesional:** Cuando necesites imprimir una sola variable dentro de una plantilla HTML, usa la forma elegante \`<?= $titulo ?>\`. Es más limpia y fácil de leer.
    `,
    initialCode: `<?php
echo "Probando consola...";
`,
    solutionCode: `<?php
echo "Consola PHP 8.3 activada";
`,
    challengeTitle: "Reto Práctico: Etiquetas y salida por consola",
    challengePrompt: "Modifica la instrucción echo dentro del editor para imprimir en consola el siguiente texto exacto:",
    challengeExpected: "Consola PHP 8.3 activada",
    challengeHint: "Mantén la etiqueta de apertura <?php al inicio, cambia el texto dentro de las comillas y conserva el punto y coma (;).",
    xpReward: 30,
    prevLesson: {
      href: "/aprende/01-fundamentos/hola-mundo",
      title: "¿Qué es PHP y cómo funciona?",
    },
    nextLesson: {
      moduleSlug: "01-fundamentos",
      lessonSlug: "variables-y-constantes",
      title: "Variables y Constantes",
    },
    quizQuestions: [
      {
        id: 1,
        question: "¿Qué etiqueta abre un bloque de código PHP?",
        options: ["<php>", "<?php", "<script php>"],
        correctIndex: 1,
        explanation: "Todo bloque estándar en PHP inicia con la etiqueta <?php.",
      },
      {
        id: 2,
        question: "Si un archivo contiene únicamente código PHP, ¿es recomendable omitir ?> al final?",
        options: ["Sí, evita espacios en blanco accidentales en la salida", "No, siempre da un error fatal"],
        correctIndex: 0,
        explanation: "El estándar PSR-12 recomienda omitir la etiqueta de cierre ?> en archivos que solo contienen PHP.",
      },
      {
        id: 3,
        question: "¿Qué comando ejecuta un archivo PHP directamente desde la terminal?",
        options: ["run hola.php", "php hola.php", "open php hola.php"],
        correctIndex: 1,
        explanation: "Con php hola.php ejecutas el script directamente mediante el intérprete CLI sin necesitar navegador.",
      },
    ],
  },
  "variables-y-constantes": {
    title: "Variables y Constantes",
    moduleTitle: "01. Introducción",
    tableOfContents: [
      { id: "cajas-y-boveda", label: "Cajas vs bóveda sellada" },
      { id: "laboratorio-memoria", label: "Laboratorio interactivo de memoria" },
      { id: "memoria-ram", label: "Cómo viven en RAM" },
      { id: "reglas-nombres", label: "Cómo nombrar bien" },
      { id: "sintaxis-variables", label: "Sintaxis rápida en PHP 8.3" },
      { id: "examen-interactivo", label: "Examen Interactivo" },
      { id: "reto-practico", label: "Reto Práctico (Playground)" },
    ],
    content: `
<div id="sintaxis-variables" class="space-y-4">

### Sintaxis rápida en PHP 8.3

#### Variables (mutables)
\`\`\`php
<?php
$lenguaje = "PHP 8.3";
$version = 8.3;
$activo = true;

echo "Aprendiendo $lenguaje";
\`\`\`

#### Constantes (inmutables)
\`\`\`php
<?php
const MONEDA = "EUR";
const MAX_USUARIOS = 100;

echo MONEDA;
\`\`\`

> **🧠 Detalle intelectual:** Las comillas dobles (\`"..."\`) interpretan variables dentro del texto (\`"Hola $nombre"\`). Las comillas simples (\`'...' \`) lo tratan todo como texto literal y son ligeramente más directas cuando no interpolas datos.

</div>
    `,
    initialCode: `<?php
// 🎯 RETO PRÁCTICO:
// Crea la variable $lenguaje con valor "PHP 8.3"
// y usa echo con comillas dobles para imprimir:
// Aprendiendo PHP 8.3

$lenguaje = "PHP";
echo "Aprendiendo $lenguaje";
`,
    solutionCode: `<?php
$lenguaje = "PHP 8.3";
echo "Aprendiendo $lenguaje";
`,
    challengeTitle: "Reto Práctico: Tu primera variable interpolada",
    challengePrompt: "Actualiza el valor de la variable $lenguaje para que, al ejecutarse el echo con comillas dobles, imprima el texto exacto:",
    challengeExpected: "Aprendiendo PHP 8.3",
    challengeHint: "Cambia \"PHP\" por \"PHP 8.3\" en la variable $lenguaje y deja el echo con comillas dobles para que interpole el valor.",
    xpReward: 35,
    prevLesson: {
      href: "/aprende/01-fundamentos/la-consola-y-etiquetas-php",
      title: "La consola y etiquetas <?php ?>",
    },
    nextLesson: {
      moduleSlug: "01-fundamentos",
      lessonSlug: "tipos-de-datos-escalares",
      title: "Tipos de datos escalares",
    },
    quizQuestions: [
      {
        id: 1,
        question: "¿Qué símbolo obligatorio inicia toda variable en PHP?",
        options: ["@", "$", "#"],
        correctIndex: 1,
        explanation: "En PHP todas las variables comienzan con el signo dólar ($), por ejemplo $usuario o $total.",
      },
      {
        id: 2,
        question: "¿Qué diferencia principal hay entre una variable y una constante?",
        options: [
          "La constante no puede cambiar su valor una vez definida",
          "Las variables solo guardan números",
          "Las constantes solo funcionan en la consola",
        ],
        correctIndex: 0,
        explanation: "Las constantes protegen reglas o valores fijos (como IVA o el nombre de la app) impidiendo que se sobrescriban por accidente.",
      },
      {
        id: 3,
        question: "¿Qué imprime echo 'Hola $nombre'; si $nombre = 'Ana'?",
        options: ["Hola Ana", "Hola $nombre", "Error de sintaxis"],
        correctIndex: 1,
        explanation: "Las comillas simples no interpolan variables; para obtener 'Hola Ana' necesitas comillas dobles: echo \"Hola $nombre\";.",
      },
    ],
  },
  "tipos-de-datos-escalares": {
    title: "Tipos de datos escalares",
    moduleTitle: "01. Introducción",
    tableOfContents: [
      { id: "los-4-atomos", label: "Los 4 átomos de la información" },
      { id: "inspector-vardump", label: "Rayos X con var_dump()" },
      { id: "ejemplo-escalares", label: "Ejemplo en PHP 8.3" },
      { id: "examen-interactivo", label: "Examen Interactivo" },
      { id: "reto-practico", label: "Reto Práctico (Playground)" },
    ],
    content: `
<div id="ejemplo-escalares" class="space-y-4">

### Los 4 tipos juntos en acción

\`\`\`php
<?php
$curso = "PHP 8.3";   // string
$clases = 55;         // int
$calificacion = 4.9;  // float
$gratuito = true;     // bool

echo "$curso tiene $clases clases";
\`\`\`

> **💡 Tip de ingeniería:** Cuando tengas dudas sobre qué tipo real guarda una variable, usa \`var_dump($variable);\`. Te dice el tipo y valor exactos sin disfraces.

</div>
    `,
    initialCode: `<?php
// 🎯 RETO PRÁCTICO:
// Ajusta $tipo para que se imprima exactamente:
// Tipo escalar: string

$tipo = "int";
echo "Tipo escalar: $tipo";
`,
    solutionCode: `<?php
$tipo = "string";
echo "Tipo escalar: $tipo";
`,
    challengeTitle: "Reto Práctico: Declara el tipo escalar correcto",
    challengePrompt: "Cambia la variable $tipo para que la salida sea exactamente:",
    challengeExpected: "Tipo escalar: string",
    challengeHint: 'Asigna "string" a $tipo manteniendo las comillas dobles en echo.',
    xpReward: 30,
    prevLesson: {
      href: "/aprende/01-fundamentos/variables-y-constantes",
      title: "Variables y Constantes",
    },
    nextLesson: {
      moduleSlug: "01-fundamentos",
      lessonSlug: "operadores-de-comparacion",
      title: "Operadores de comparación",
    },
    quizQuestions: [
      {
        id: 1,
        question: "¿Qué tipo de dato escalar representa un precio como 19.99?",
        options: ["int", "float", "string"],
        correctIndex: 1,
        explanation: "Los números con parte decimal se representan con el tipo float (o double).",
      },
      {
        id: 2,
        question: "¿Qué función muestra el tipo y el valor exacto de una variable?",
        options: ["echo()", "var_dump()", "print()"],
        correctIndex: 1,
        explanation: "var_dump() es la herramienta fundamental para depurar porque revela tipo, longitud y valor real.",
      },
      {
        id: 3,
        question: "¿Cuántos valores posibles tiene el tipo bool?",
        options: ["Dos: true y false", "Tres: true, false y null", "Cualquier número"],
        correctIndex: 0,
        explanation: "Un booleano representa estrictamente un interruptor de dos estados: true o false.",
      },
    ],
  },
  "operadores-de-comparacion": {
    title: "Operadores de comparación",
    moduleTitle: "01. Introducción",
    tableOfContents: [
      { id: "balanza-estricta", label: "Parecer iguales vs ser idénticos" },
      { id: "duelo-igualdad", label: "Laboratorio == vs ===" },
      { id: "tabla-comparadores", label: "Tabla rápida de operadores" },
      { id: "examen-interactivo", label: "Examen Interactivo" },
      { id: "reto-practico", label: "Reto Práctico (Playground)" },
    ],
    content: `
### Regla de oro en PHP moderno

\`\`\`php
<?php
var_dump(5 == "5");   // bool(true)  -> flexible (riesgoso)
var_dump(5 === "5");  // bool(false) -> estricto (recomendado)
var_dump(5 !== "5");  // bool(true)
\`\`\`

> **🛡️ Hábito profesional:** Usa siempre \`===\` y \`!==\` por defecto. Solo recurre a \`==\` si tienes una razón consciente y explícita.
    `,
    initialCode: `<?php
// 🎯 RETO PRÁCTICO:
// Cambia $operador para mostrar cuál verifica valor Y tipo:
// Usa siempre ===

$operador = "==";
echo "Usa siempre $operador";
`,
    solutionCode: `<?php
$operador = "===";
echo "Usa siempre $operador";
`,
    challengeTitle: "Reto Práctico: Elige el comparador estricto",
    challengePrompt: "Actualiza $operador para imprimir el consejo exacto:",
    challengeExpected: "Usa siempre ===",
    challengeHint: 'Cambia "==" por "===" en la variable $operador.',
    xpReward: 30,
    prevLesson: {
      href: "/aprende/01-fundamentos/tipos-de-datos-escalares",
      title: "Tipos de datos escalares",
    },
    nextLesson: {
      moduleSlug: "01-fundamentos",
      lessonSlug: "operadores-logicos",
      title: "Operadores lógicos",
    },
    quizQuestions: [
      {
        id: 1,
        question: '¿Qué devuelve la expresión 10 === "10" en PHP?',
        options: ["true", "false", "10"],
        correctIndex: 1,
        explanation: "=== exige mismo valor y mismo tipo. Un int y un string no son idénticos.",
      },
      {
        id: 2,
        question: "¿Qué valores posibles devuelve el operador nave espacial (<=>)?",
        options: ["true o false", "-1, 0 o 1", "0 o 1"],
        correctIndex: 1,
        explanation: "<=> devuelve -1 si el izquierdo es menor, 0 si son iguales y 1 si el izquierdo es mayor.",
      },
      {
        id: 3,
        question: "¿Qué operador comprueba si dos valores son diferentes en valor O tipo?",
        options: ["!=", "!==", "==="],
        correctIndex: 1,
        explanation: "!== es la versión estricta de desigualdad y evita conversiones automáticas inesperadas.",
      },
    ],
  },
  "operadores-logicos": {
    title: "Operadores lógicos",
    moduleTitle: "01. Introducción",
    tableOfContents: [
      { id: "compuertas-logicas", label: "Reglas compuestas" },
      { id: "simulador-puertas", label: "Simulador de acceso" },
      { id: "resumen-logicos", label: "&&, || y ! en código" },
      { id: "examen-interactivo", label: "Examen Interactivo" },
      { id: "reto-practico", label: "Reto Práctico (Playground)" },
    ],
    content: `
<div id="resumen-logicos" class="space-y-4">

### Precedencia clara y legible

\`\`\`php
<?php
$tieneEntrada = true;
$esVip = false;
$bloqueado = false;

$puedeEntrar = ($tieneEntrada || $esVip) && !$bloqueado;
\`\`\`

> **💡 Consejo de claridad:** Usa paréntesis cuando mezcles \`&&\` y \`||\`. Así nadie tiene que memorizar tablas de precedencia para leer tu intención.

</div>
    `,
    initialCode: `<?php
// 🎯 RETO PRÁCTICO:
// Cambia $estado para imprimir:
// Acceso permitido

$estado = "denegado";
echo "Acceso $estado";
`,
    solutionCode: `<?php
$estado = "permitido";
echo "Acceso $estado";
`,
    challengeTitle: "Reto Práctico: Controla el veredicto lógico",
    challengePrompt: "Cambia la variable $estado para reflejar que ambas condiciones se cumplieron:",
    challengeExpected: "Acceso permitido",
    challengeHint: 'Asigna "permitido" a la variable $estado.',
    xpReward: 30,
    prevLesson: {
      href: "/aprende/01-fundamentos/operadores-de-comparacion",
      title: "Operadores de comparación",
    },
    nextLesson: {
      moduleSlug: "01-fundamentos",
      lessonSlug: "comentarios-y-buenas-practicas",
      title: "Comentarios y buenas prácticas",
    },
    quizQuestions: [
      {
        id: 1,
        question: "¿Cuándo devuelve true el operador && (Y)?",
        options: [
          "Cuando al menos una condición es true",
          "Solo cuando ambas condiciones son true",
          "Cuando ambas son false",
        ],
        correctIndex: 1,
        explanation: "&& exige que todas las condiciones conectadas sean verdaderas.",
      },
      {
        id: 2,
        question: "¿Qué hace el operador ! (negación)?",
        options: ["Suma dos booleanos", "Invierte el valor booleano", "Compara tipos"],
        correctIndex: 1,
        explanation: "! convierte true en false y false en true.",
      },
      {
        id: 3,
        question: "¿Para qué sirven los paréntesis al combinar && y ||?",
        options: [
          "Son obligatorios o PHP falla",
          "Hacen explícito el orden de evaluación y mejoran la lectura humana",
          "Aceleran la base de datos",
        ],
        correctIndex: 1,
        explanation: "Los paréntesis evitan confusiones y dejan cristalina la lógica para cualquier lector.",
      },
    ],
  },
  "comentarios-y-buenas-practicas": {
    title: "Comentarios y buenas prácticas",
    moduleTitle: "01. Introducción",
    tableOfContents: [
      { id: "escribir-para-humanos", label: "Escribir para humanos" },
      { id: "que-vs-porque", label: "El qué vs el porqué" },
      { id: "phpdoc-ejemplo", label: "Ejemplo de PHPDoc" },
      { id: "examen-interactivo", label: "Examen Interactivo" },
      { id: "reto-practico", label: "Reto Práctico (Playground)" },
    ],
    content: `
<div id="phpdoc-ejemplo" class="space-y-4">

### Cómo luce un bloque PHPDoc limpio

\`\`\`php
<?php
/**
 * Calcula el total aplicando un descuento de fidelidad.
 *
 * @param float $precio Precio base sin impuestos
 */
// El cliente premium conserva su tarifa anterior al cambio de plan
$total = $precio * 0.90;
\`\`\`

- **Prefiere nombres claros** antes que llenar todo de comentarios.
- **No dejes código muerto comentado**: para eso existe Git.
- **Explica decisiones y excepciones**, no obviedades.

</div>
    `,
    initialCode: `<?php
// 🎯 RETO PRÁCTICO:
// Escribe una nota útil con // y haz echo de:
// Código claro para humanos

echo "Código...";
`,
    solutionCode: `<?php
// Imprime el lema central del desarrollo mantenible
echo "Código claro para humanos";
`,
    challengeTitle: "Reto Práctico: Mensaje de código limpio",
    challengePrompt: "Cambia el texto del echo (puedes añadir tu propio comentario //) para imprimir:",
    challengeExpected: "Código claro para humanos",
    challengeHint: 'Escribe echo "Código claro para humanos"; sin olvidar el punto y coma.',
    xpReward: 30,
    prevLesson: {
      href: "/aprende/01-fundamentos/operadores-logicos",
      title: "Operadores lógicos",
    },
    nextLesson: {
      moduleSlug: "01-fundamentos",
      lessonSlug: "echo-y-print",
      title: "Echo y Print",
    },
    quizQuestions: [
      {
        id: 1,
        question: "¿Qué debe explicar principalmente un buen comentario?",
        options: [
          "Cada símbolo de la línea de código",
          "El porqué de una decisión o regla de negocio",
          "La hora exacta en que se escribió",
        ],
        correctIndex: 1,
        explanation: "El código ya muestra el qué; un buen comentario aporta el contexto y el motivo humano detrás.",
      },
      {
        id: 2,
        question: "¿Los comentarios PHP se envían al navegador del usuario?",
        options: ["Sí, aparecen en F12", "No, el servidor los ignora al ejecutar", "Solo los de varias líneas"],
        correctIndex: 1,
        explanation: "A diferencia de los comentarios HTML (<!-- -->), los comentarios PHP nunca salen del servidor.",
      },
      {
        id: 3,
        question: "¿Qué formato se usa para documentar funciones y tipos en editores modernos?",
        options: ["PHPDoc (/** ... */)", "Comentarios con //!", "Etiquetas <doc>"],
        correctIndex: 0,
        explanation: "PHPDoc permite a IDEs y herramientas de análisis estático entender tipos y contratos.",
      },
    ],
  },
  "echo-y-print": {
    title: "Echo y Print",
    moduleTitle: "01. Introducción",
    tableOfContents: [
      { id: "dos-formas-de-hablar", label: "echo vs print" },
      { id: "comparativa-echo-print", label: "Comparativa interactiva" },
      { id: "examen-interactivo", label: "Examen Interactivo" },
      { id: "reto-practico", label: "Reto Práctico (Playground)" },
    ],
    content: `
### Resumen rápido

- **\`echo\`**: no retorna valor, admite varios argumentos separados por coma y es el estándar diario.
- **\`print\`**: siempre retorna \`1\` y solo acepta un argumento.

\`\`\`php
<?php
echo "Hola PHP";
print "También funciona print";
\`\`\`
    `,
    initialCode: `<?php
// 🎯 RETO PRÁCTICO:
// Usa print (o echo) para imprimir exactamente:
// Salida enviada con éxito

print "Probando...";
`,
    solutionCode: `<?php
print "Salida enviada con éxito";
`,
    challengeTitle: "Reto Práctico: Usa print para emitir una respuesta",
    challengePrompt: "Edita la instrucción print en el editor para imprimir:",
    challengeExpected: "Salida enviada con éxito",
    challengeHint: 'Mantén print y cambia el texto a "Salida enviada con éxito".',
    xpReward: 30,
    prevLesson: {
      href: "/aprende/01-fundamentos/comentarios-y-buenas-practicas",
      title: "Comentarios y buenas prácticas",
    },
    nextLesson: {
      moduleSlug: "01-fundamentos",
      lessonSlug: "null-y-isset",
      title: "null y isset()",
    },
    quizQuestions: [
      {
        id: 1,
        question: "¿Qué valor devuelve siempre la construcción print?",
        options: ["0", "1", "No devuelve nada"],
        correctIndex: 1,
        explanation: "print siempre retorna 1, lo que permite usarlo dentro de expresiones.",
      },
      {
        id: 2,
        question: "¿Cuál acepta múltiples argumentos separados por coma?",
        options: ["echo", "print", "Ninguno"],
        correctIndex: 0,
        explanation: "Solo echo permite escribir echo 'Hola ', $nombre, '!';.",
      },
      {
        id: 3,
        question: "¿Cuál es la opción más habitual en proyectos PHP modernos?",
        options: ["echo", "print", "Ambos al mismo tiempo"],
        correctIndex: 0,
        explanation: "echo es la convención mayoritaria en PHP por simplicidad y soporte de múltiples argumentos.",
      },
    ],
  },
  "null-y-isset": {
    title: "null y isset()",
    moduleTitle: "01. Introducción",
    tableOfContents: [
      { id: "presencia-vs-ausencia", label: "Cero vs null" },
      { id: "detector-isset", label: "Detector interactivo" },
      { id: "coalescencia", label: "Operador ?? en PHP 8.3" },
      { id: "examen-interactivo", label: "Examen Interactivo" },
      { id: "reto-practico", label: "Reto Práctico (Playground)" },
    ],
    content: `
<div id="coalescencia" class="space-y-4">

### El atajo más elegante de PHP moderno: \`??\`

Antes había que escribir un \`if (isset(...))\` largo para dar un valor por defecto. Hoy lo resuelves en una línea legible:

\`\`\`php
<?php
$nombre = null;
echo $nombre ?? "Invitado"; // Imprime: Invitado
\`\`\`

> **🎉 ¡Felicidades!** Al completar esta lección habrás terminado el **100% del Módulo 01: Introducción**.

</div>
    `,
    initialCode: `<?php
// 🎯 RETO PRÁCTICO:
// $nombre vale null. Usa el operador ?? para imprimir "Invitado"
// sin modificar la línea de $nombre = null;

$nombre = null;
echo $nombre ?? "Invitado";
`,
    solutionCode: `<?php
$nombre = null;
echo $nombre ?? "Invitado";
`,
    challengeTitle: "Reto Final del Módulo 01: Operador de fusión nula (??)",
    challengePrompt: "Ejecuta el código con el operador ?? para comprobar cómo PHP devuelve un valor seguro cuando una variable es null:",
    challengeExpected: "Invitado",
    challengeHint: 'Mantén $nombre = null; y usa echo $nombre ?? "Invitado";.',
    xpReward: 50,
    prevLesson: {
      href: "/aprende/01-fundamentos/echo-y-print",
      title: "Echo y Print",
    },
    nextLesson: {
      moduleSlug: "02-estructuras-de-control",
      lessonSlug: "condicional-if-else",
      title: "Condicional if / else",
    },
    quizQuestions: [
      {
        id: 1,
        question: '¿Qué devuelve isset($edad) si $edad = 0?',
        options: ["true", "false", "null"],
        correctIndex: 0,
        explanation: "0 es un valor definido y distinto de null, por eso isset($edad) devuelve true.",
      },
      {
        id: 2,
        question: "¿Qué devuelve isset($nombre) si $nombre = null?",
        options: ["true", "false", "Error fatal"],
        correctIndex: 1,
        explanation: "isset() devuelve false cuando la variable no existe o vale exactamente null.",
      },
      {
        id: 3,
        question: '¿Qué imprime $usuario = null; echo $usuario ?? "Anónimo";?',
        options: ["null", "Anónimo", "Vacío"],
        correctIndex: 1,
        explanation: "El operador de fusión nula (??) devuelve el valor de la derecha cuando la izquierda no está definida o es null.",
      },
    ],
  },
  "condicional-if-else": {
    title: "Condicional if / else",
    moduleTitle: "02. Estructuras de control",
    tableOfContents: [
      { id: "bifurcacion-if", label: "Bifurcación en el camino" },
      { id: "simulador-if", label: "Simulador de ramas" },
      { id: "sintaxis-if", label: "Sintaxis en PHP 8.3" },
      { id: "examen-interactivo", label: "Examen Interactivo" },
      { id: "reto-practico", label: "Reto Práctico (Playground)" },
    ],
    content: `
<div id="sintaxis-if" class="space-y-4">

### Sintaxis completa con \`if\`, \`elseif\` y \`else\`

\`\`\`php
<?php
$edad = 20;

if ($edad >= 18) {
    echo "Acceso permitido";
} elseif ($edad >= 13) {
    echo "Acceso con tutor";
} else {
    echo "Acceso denegado";
}
\`\`\`

- **\`if\`**: evalúa la primera condición; si es verdadera, ejecuta su bloque y salta el resto.
- **\`elseif\`**: permite probar condiciones intermedias en orden.
- **\`else\`**: funciona como plan de respaldo si ninguna condición anterior se cumplió.

> **Consejo práctico:** Cuando tengas reglas sencillas con dos salidas cortas, el operador ternario \`$estado = $edad >= 18 ? "Mayor" : "Menor";\` deja el código aún más directo.

</div>
    `,
    initialCode: `<?php
// Cambia $edad para que el condicional permita el acceso
$edad = 15;

if ($edad >= 18) {
    echo "Acceso permitido";
} else {
    echo "Acceso denegado";
}
`,
    solutionCode: `<?php
$edad = 20;

if ($edad >= 18) {
    echo "Acceso permitido";
} else {
    echo "Acceso denegado";
}
`,
    challengeTitle: "Reto Práctico: Abre la compuerta con if / else",
    challengePrompt: "Modifica el valor de $edad para que PHP elija la rama del if e imprima:",
    challengeExpected: "Acceso permitido",
    challengeHint: "Asigna un número igual o mayor que 18 a $edad (por ejemplo, 20).",
    xpReward: 35,
    prevLesson: {
      href: "/aprende/01-fundamentos/null-y-isset",
      title: "null y isset()",
    },
    nextLesson: {
      moduleSlug: "02-estructuras-de-control",
      lessonSlug: "bucles-con-while",
      title: "Bucles con while",
    },
    quizQuestions: [
      {
        id: 1,
        question: "Si la condición de un if es verdadera, ¿PHP evalúa también los elseif siguientes?",
        options: ["Sí, siempre", "No, salta al final del bloque condicional", "Solo si usa else"],
        correctIndex: 1,
        explanation: "PHP ejecuta únicamente la primera rama cuya condición resulte verdadera.",
      },
      {
        id: 2,
        question: "¿Qué palabra clave se usa en PHP para encadenar una segunda condición?",
        options: ["elif", "elseif", "else when"],
        correctIndex: 1,
        explanation: "En PHP la forma estándar (recomendada por PSR-12) es elseif en una sola palabra.",
      },
      {
        id: 3,
        question: "¿Qué bloque se ejecuta si ni if ni elseif se cumplen?",
        options: ["else", "default", "break"],
        correctIndex: 0,
        explanation: "El bloque else actúa como caso de respaldo cuando todas las condiciones anteriores son falsas.",
      },
    ],
  },
  "bucles-con-while": {
    title: "Bucles con while",
    moduleTitle: "02. Estructuras de control",
    tableOfContents: [
      { id: "orbita-while", label: "Repetición con aduana previa" },
      { id: "simulador-while", label: "Simulador vuelta a vuelta" },
      { id: "sintaxis-while", label: "Ejemplo en PHP 8.3" },
      { id: "examen-interactivo", label: "Examen Interactivo" },
      { id: "reto-practico", label: "Reto Práctico (Playground)" },
    ],
    content: `
<div id="sintaxis-while" class="space-y-4">

### Anatomía de un \`while\` seguro

\`\`\`php
<?php
$contador = 1;

while ($contador <= 3) {
    echo "Vuelta $contador\\n";
    $contador++;
}
\`\`\`

- **Antes de entrar**: comprueba si la condición es \`true\`.
- **Dentro del bloque**: realiza la tarea y **avanza el estado** (\`$contador++\`).
- **Cuándo usarlo**: ideal cuando no sabes cuántas vueltas harán falta (por ejemplo, leer líneas de un archivo hasta llegar al final).

</div>
    `,
    initialCode: `<?php
// Ajusta el límite del while para imprimir: 1 2 3
$i = 1;
while ($i <= 2) {
    echo "$i ";
    $i++;
}
`,
    solutionCode: `<?php
$i = 1;
while ($i <= 3) {
    echo "$i ";
    $i++;
}
`,
    challengeTitle: "Reto Práctico: Controla el conteo del bucle while",
    challengePrompt: "Cambia la condición del while para que imprima exactamente los números del 1 al 3 separados por espacio:",
    challengeExpected: "1 2 3",
    challengeHint: "Actualiza while ($i <= 2) a while ($i <= 3) conservando $i++; dentro del bloque.",
    xpReward: 35,
    prevLesson: {
      href: "/aprende/02-estructuras-de-control/condicional-if-else",
      title: "Condicional if / else",
    },
    nextLesson: {
      moduleSlug: "02-estructuras-de-control",
      lessonSlug: "bucles-con-do-while",
      title: "Bucles con do while",
    },
    quizQuestions: [
      {
        id: 1,
        question: "¿Cuántas veces se ejecuta while (false) { echo 'Hola'; }?",
        options: ["1 vez", "0 veces", "Infinitas veces"],
        correctIndex: 1,
        explanation: "while revisa la condición antes de entrar; si es falsa desde el inicio, nunca ejecuta el bloque.",
      },
      {
        id: 2,
        question: "¿Qué ocurre si olvidas incrementar el contador dentro de while ($i <= 5)?",
        options: ["PHP lo corrige solo", "Se produce un bucle infinito", "Imprime solo 5"],
        correctIndex: 1,
        explanation: "Si la condición nunca pasa a falsa, el ciclo sigue ejecutándose hasta agotar el tiempo límite.",
      },
      {
        id: 3,
        question: "¿Qué instrucción detiene un while antes de tiempo?",
        options: ["stop;", "break;", "skip;"],
        correctIndex: 1,
        explanation: "break; rompe el bucle de inmediato y continúa con la línea posterior a la llave de cierre.",
      },
    ],
  },
  "bucles-con-do-while": {
    title: "Bucles con do while",
    moduleTitle: "02. Estructuras de control",
    tableOfContents: [
      { id: "diferencia-do-while", label: "Primero actúas, luego compruebas" },
      { id: "duelo-while-dowhile", label: "Duelo: while vs do...while" },
      { id: "sintaxis-do-while", label: "Ejemplo en PHP 8.3" },
      { id: "examen-interactivo", label: "Examen Interactivo" },
      { id: "reto-practico", label: "Reto Práctico (Playground)" },
    ],
    content: `
<div id="sintaxis-do-while" class="space-y-4">

### Sintaxis de \`do ... while\`

\`\`\`php
<?php
$intentos = 10;

do {
    echo "Intento $intentos";
    $intentos++;
} while ($intentos <= 5);
\`\`\`

Aunque \`10 <= 5\` es falso desde el primer instante, PHP imprime **\`Intento 10\`** una vez antes de detenerse. Recuerda cerrar siempre la línea con punto y coma (\`;\`).

</div>
    `,
    initialCode: `<?php
// Ejecuta el bloque para comprobar que do...while corre al menos 1 vez
$intento = 10;
do {
    echo "Intento $intento";
    $intento++;
} while ($intento <= 5);
`,
    solutionCode: `<?php
$intento = 10;
do {
    echo "Intento $intento";
    $intento++;
} while ($intento <= 5);
`,
    challengeTitle: "Reto Práctico: Comprueba la primera pasada garantizada",
    challengePrompt: "Ejecuta el script (o prueba cambiar $intento) para confirmar qué imprime do...while cuando la condición nace falsa:",
    challengeExpected: "Intento 10",
    challengeHint: "Mantén $intento = 10; y pulsa Ejecutar: verás que el bloque se ejecuta una vez antes de evaluar 11 <= 5.",
    xpReward: 35,
    prevLesson: {
      href: "/aprende/02-estructuras-de-control/bucles-con-while",
      title: "Bucles con while",
    },
    nextLesson: {
      moduleSlug: "02-estructuras-de-control",
      lessonSlug: "expresiones-y-declaraciones",
      title: "Expresiones y Declaraciones",
    },
    quizQuestions: [
      {
        id: 1,
        question: "¿Cuál es el mínimo de ejecuciones de un bucle do...while?",
        options: ["0 veces", "1 vez", "2 veces"],
        correctIndex: 1,
        explanation: "La condición se evalúa al final, por lo que el bloque siempre corre al menos una vez.",
      },
      {
        id: 2,
        question: "¿Qué signo obligatorio va al cierre de while ($cond) en un do...while?",
        options: ["Dos puntos (:)", "Punto y coma (;)", "Ninguno"],
        correctIndex: 1,
        explanation: "La sintaxis requiere do { ... } while ($cond); con punto y coma final.",
      },
      {
        id: 3,
        question: "¿En qué caso práctico brilla do...while?",
        options: [
          "Recorrer una lista vacía",
          "Mostrar un menú o pedir confirmación al menos una vez",
          "Definir constantes globales",
        ],
        correctIndex: 1,
        explanation: "Siempre que necesites realizar una primera acción antes de preguntar si repetirla.",
      },
    ],
  },
  "expresiones-y-declaraciones": {
    title: "Expresiones y Declaraciones",
    moduleTitle: "02. Estructuras de control",
    tableOfContents: [
      { id: "expresion-vs-declaracion", label: "Expresiones vs declaraciones" },
      { id: "clasificador-codigo", label: "Inspector interactivo" },
      { id: "ejemplo-expresiones", label: "Cómo encajan en PHP 8.3" },
      { id: "examen-interactivo", label: "Examen Interactivo" },
      { id: "reto-practico", label: "Reto Práctico (Playground)" },
    ],
    content: `
<div id="ejemplo-expresiones" class="space-y-4">

### Cómo combinarlas con elegancia

\`\`\`php
<?php
$base = 40;              // declaración de asignación
$total = $base + 10;     // '$base + 10' es una expresión que vale 50

if ($total >= 50) {      // declaración condicional; '$total >= 50' es expresión
    echo "Total: $total";
}
\`\`\`

> **En PHP moderno** esta distinción explica por qué \`match\` es tan potente: al ser una **expresión**, puedes guardarla directo en una variable o devolverla con \`return\`.

</div>
    `,
    initialCode: `<?php
// Completa el valor de $bonus para que la expresión $base + $bonus valga 50
$base = 40;
$bonus = 0;
$total = $base + $bonus;
echo "Total: $total";
`,
    solutionCode: `<?php
$base = 40;
$bonus = 10;
$total = $base + $bonus;
echo "Total: $total";
`,
    challengeTitle: "Reto Práctico: Evalúa una expresión aritmética",
    challengePrompt: "Ajusta $bonus para que la expresión $base + $bonus produzca exactamente:",
    challengeExpected: "Total: 50",
    challengeHint: "Cambia $bonus = 0; por $bonus = 10; para que $total sea 50.",
    xpReward: 35,
    prevLesson: {
      href: "/aprende/02-estructuras-de-control/bucles-con-do-while",
      title: "Bucles con do while",
    },
    nextLesson: {
      moduleSlug: "02-estructuras-de-control",
      lessonSlug: "bucles-con-for",
      title: "Bucles con for",
    },
    quizQuestions: [
      {
        id: 1,
        question: "¿Qué caracteriza a una expresión en PHP?",
        options: [
          "Siempre lleva llaves {}",
          "Se evalúa y produce un valor",
          "Solo sirve dentro de bucles",
        ],
        correctIndex: 1,
        explanation: "Una expresión (como 5 + 3 o $edad >= 18) siempre se reduce a un valor concreto.",
      },
      {
        id: 2,
        question: "¿Cuál de los siguientes ejemplos es una expresión?",
        options: ["if ($a > 0) {}", "for ($i = 0; $i < 3; $i++) {}", "$a + 10"],
        correctIndex: 2,
        explanation: "$a + 10 produce un número; if y for son declaraciones de control de flujo.",
      },
      {
        id: 3,
        question: "¿Qué ventaja tiene que match sea una expresión en PHP 8?",
        options: [
          "Se puede asignar directamente a una variable ($x = match ...)",
          "Reemplaza por completo a las variables",
          "Se ejecuta en el navegador",
        ],
        correctIndex: 0,
        explanation: "Al devolver un valor, puedes asignar, imprimir o retornar el resultado de match directamente.",
      },
    ],
  },
  "bucles-con-for": {
    title: "Bucles con for",
    moduleTitle: "02. Estructuras de control",
    tableOfContents: [
      { id: "anatomia-for", label: "Las tres coordenadas del for" },
      { id: "constructor-for", label: "Constructor interactivo" },
      { id: "sintaxis-for", label: "Ejemplo en PHP 8.3" },
      { id: "examen-interactivo", label: "Examen Interactivo" },
      { id: "reto-practico", label: "Reto Práctico (Playground)" },
    ],
    content: `
<div id="sintaxis-for" class="space-y-4">

### El bucle \`for\` con \`continue\` y \`break\`

\`\`\`php
<?php
for ($i = 1; $i <= 5; $i++) {
    if ($i === 3) {
        continue; // salta el número 3
    }
    echo "$i ";
}
// Salida: 1 2 4 5
\`\`\`

- **Inicio** (\`$i = 1\`): se ejecuta una sola vez al comenzar.
- **Condición** (\`$i <= 5\`): se revisa antes de cada vuelta.
- **Incremento** (\`$i++\`): se ejecuta al final de cada iteración.

</div>
    `,
    initialCode: `<?php
// Extiende el bucle for para contar hasta 5
for ($i = 1; $i <= 3; $i++) {
    echo "$i-";
}
`,
    solutionCode: `<?php
for ($i = 1; $i <= 5; $i++) {
    echo "$i-";
}
`,
    challengeTitle: "Reto Práctico: Calibra el límite de un for",
    challengePrompt: "Actualiza la condición del bucle for para imprimir exactamente:",
    challengeExpected: "1-2-3-4-5-",
    challengeHint: "Cambia $i <= 3 por $i <= 5 dentro de los paréntesis del for.",
    xpReward: 40,
    prevLesson: {
      href: "/aprende/02-estructuras-de-control/expresiones-y-declaraciones",
      title: "Expresiones y Declaraciones",
    },
    nextLesson: {
      moduleSlug: "02-estructuras-de-control",
      lessonSlug: "switch-y-match",
      title: "Condiciones con Switch y Match",
    },
    quizQuestions: [
      {
        id: 1,
        question: "¿Cuántas veces se ejecuta la parte de inicialización en un for?",
        options: ["Una vez al principio", "En cada vuelta", "Solo al final"],
        correctIndex: 0,
        explanation: "La expresión inicial ($i = 1) corre únicamente antes de la primera iteración.",
      },
      {
        id: 2,
        question: "¿Qué hace la instrucción continue; dentro de un bucle?",
        options: [
          "Termina el bucle por completo",
          "Salta el resto de la vuelta actual y pasa a la siguiente",
          "Reinicia el contador a 0",
        ],
        correctIndex: 1,
        explanation: "continue omite las líneas restantes de esa iteración y continúa con el incremento y la siguiente comprobación.",
      },
      {
        id: 3,
        question: "¿Qué operador separa las 3 partes del encabezado de un for?",
        options: ["Coma (,)", "Punto y coma (;)", "Dos puntos (:)"],
        correctIndex: 1,
        explanation: "En PHP es for (inicio; condición; incremento).",
      },
    ],
  },
  "switch-y-match": {
    title: "Condiciones con Switch y Match",
    moduleTitle: "02. Estructuras de control",
    tableOfContents: [
      { id: "enrutador-match", label: "De switch a match" },
      { id: "duelo-switch-match", label: "Duelo interactivo" },
      { id: "ejemplo-switch-match", label: "Código lado a lado" },
      { id: "examen-interactivo", label: "Examen Interactivo" },
      { id: "reto-practico", label: "Reto Práctico (Playground)" },
    ],
    content: `
<div id="ejemplo-switch-match" class="space-y-4">

### \`switch\` clásico vs \`match\` de PHP 8.3

#### Clásico con \`switch\`
\`\`\`php
<?php
switch ($codigo) {
    case 200:
        $mensaje = "OK";
        break;
    case 404:
        $mensaje = "No encontrado";
        break;
    default:
        $mensaje = "Error";
}
\`\`\`

#### Moderno con \`match\`
\`\`\`php
<?php
$mensaje = match ($codigo) {
    200 => "OK",
    404 => "No encontrado",
    default => "Error",
};
echo $mensaje;
\`\`\`

> **Felicidades:** Al completar el reto práctico de esta lección terminarás el **Módulo 02: Estructuras de control** y desbloquearás la medalla **Match Master**.

</div>
    `,
    initialCode: `<?php
// Cambia $codigo para que match devuelva "OK"
$codigo = 404;

$mensaje = match ($codigo) {
    200 => "OK",
    404 => "No encontrado",
    default => "Error",
};

echo $mensaje;
`,
    solutionCode: `<?php
$codigo = 200;

$mensaje = match ($codigo) {
    200 => "OK",
    404 => "No encontrado",
    default => "Error",
};

echo $mensaje;
`,
    challengeTitle: "Reto Final del Módulo 02: Expresión match",
    challengePrompt: "Actualiza $codigo para que la expresión match devuelva e imprima:",
    challengeExpected: "OK",
    challengeHint: "Cambia $codigo = 404; por $codigo = 200; y ejecuta para desbloquear Match Master.",
    xpReward: 50,
    prevLesson: {
      href: "/aprende/02-estructuras-de-control/bucles-con-for",
      title: "Bucles con for",
    },
    nextLesson: {
      moduleSlug: "03-funciones",
      lessonSlug: "tu-primera-funcion",
      title: "Tu primera función",
    },
    quizQuestions: [
      {
        id: 1,
        question: "¿Qué tipo de comparación utiliza la expresión match en PHP 8?",
        options: ["Flexible (==)", "Estricta (===)", "No compara tipos ni valores"],
        correctIndex: 1,
        explanation: "match siempre usa comparación estricta (===), evitando sorpresas entre 1 y '1'.",
      },
      {
        id: 2,
        question: "¿Qué ocurre en switch si olvidas escribir break; al final de un case?",
        options: [
          "Nada, PHP lo detiene solo",
          "Continúa ejecutando los casos siguientes (fall-through)",
          "Borra la variable",
        ],
        correctIndex: 1,
        explanation: "Sin break;, switch sigue cayendo hacia abajo y ejecuta también las instrucciones de los siguientes case.",
      },
      {
        id: 3,
        question: "¿Qué pasa en match si ningún brazo coincide y no hay rama default?",
        options: [
          "Devuelve null en silencio",
          "Lanza un UnhandledMatchError",
          "Toma el primer caso",
        ],
        correctIndex: 1,
        explanation: "match es exhaustivo por diseño: si ningún caso coincide y falta default, lanza UnhandledMatchError.",
      },
    ],
  },
  "tu-primera-funcion": {
    title: "Tu primera función",
    moduleTitle: "03. Funciones",
    tableOfContents: [
      { id: "maquina-funcion", label: "Caja de ingeniería" },
      { id: "simulador-funcion", label: "Simulador entrada → salida" },
      { id: "sintaxis-funcion", label: "Firma y retorno en PHP 8.3" },
      { id: "examen-interactivo", label: "Examen Interactivo" },
      { id: "reto-practico", label: "Reto Práctico (Playground)" },
    ],
    content: `
<div id="sintaxis-funcion" class="space-y-4">

### Cómo se diseña una función limpia en PHP 8.3

\`\`\`php
<?php
function saludar(string $nombre): string {
    return "Hola, $nombre";
}

echo saludar("Elena");
\`\`\`

- **Responsabilidad única**: cada función debería resolver una tarea concreta y clara.
- **Nombre verbal**: \`calcularTotal()\`, \`validarCorreo()\`, \`formatearFecha()\`.
- **Prefiere \`return\` sobre \`echo\`**: separa la lógica de negocio de la presentación.

</div>
    `,
    initialCode: `<?php
// Haz que la función saludar devuelva: "Hola, PHP 8.3"
function saludar(string $nombre): string {
    return "Hola, $nombre";
}

echo saludar("Mundo");
`,
    solutionCode: `<?php
function saludar(string $nombre): string {
    return "Hola, $nombre";
}

echo saludar("PHP 8.3");
`,
    challengeTitle: "Reto Práctico: Invoca tu primera función",
    challengePrompt: "Cambia el argumento al llamar a saludar() para imprimir exactamente:",
    challengeExpected: "Hola, PHP 8.3",
    challengeHint: 'Mantén la función intacta y llama a echo saludar("PHP 8.3");.',
    xpReward: 40,
    prevLesson: {
      href: "/aprende/02-estructuras-de-control/switch-y-match",
      title: "Condiciones con Switch y Match",
    },
    nextLesson: {
      moduleSlug: "03-funciones",
      lessonSlug: "parametros-y-tipado-estricto",
      title: "Parámetros y Tipado estricto",
    },
    quizQuestions: [
      {
        id: 1,
        question: "¿Por qué suele ser mejor usar return en lugar de echo dentro de una función?",
        options: [
          "Porque echo no funciona dentro de funciones",
          "Porque permite reutilizar, probar y combinar el resultado en otras partes",
          "Porque return omite el punto y coma",
        ],
        correctIndex: 1,
        explanation: "Devolver el valor mantiene la lógica desacoplada de la salida en pantalla.",
      },
      {
        id: 2,
        question: "¿Qué indica ': string' después de los paréntesis en una función PHP 8?",
        options: [
          "El nombre de la variable global",
          "El tipo de dato que la función promete devolver",
          "Que solo acepta texto sin espacios",
        ],
        correctIndex: 1,
        explanation: "Es la declaración de tipo de retorno: garantiza qué tipo devolverá la función.",
      },
      {
        id: 3,
        question: "¿Qué sucede en PHP inmediatamente después de ejecutar return?",
        options: [
          "La función termina y devuelve el valor indicado",
          "Continúa leyendo las líneas de abajo",
          "Reinicia los parámetros",
        ],
        correctIndex: 0,
        explanation: "return finaliza de inmediato la ejecución de la función actual.",
      },
    ],
  },
  "parametros-y-tipado-estricto": {
    title: "Parámetros y Tipado estricto",
    moduleTitle: "03. Funciones",
    tableOfContents: [
      { id: "contratos-tipado", label: "Contratos estrictos" },
      { id: "lab-strict-types", label: "Modo flexible vs estricto" },
      { id: "ejemplo-strict", label: "Ejemplo en PHP 8.3" },
      { id: "examen-interactivo", label: "Examen Interactivo" },
      { id: "reto-practico", label: "Reto Práctico (Playground)" },
    ],
    content: `
<div id="ejemplo-strict" class="space-y-4">

### Cómo blindar tus funciones con \`strict_types=1\`

\`\`\`php
<?php
declare(strict_types=1);

function sumar(int $a, int $b): int {
    return $a + $b;
}

echo sumar(12, 8); // 20
// sumar("12", 8); -> TypeError en modo estricto
\`\`\`

- **Parámetros opcionales**: añade valores por defecto al final (\`float $iva = 0.21\`).
- **Tipos anulables**: usa \`?string\` cuando un parámetro pueda recibir \`null\`.

> **Tip de carrera:** Casi todos los proyectos profesionales modernos en Symfony y Laravel declaran \`declare(strict_types=1);\` en sus clases de dominio.

</div>
    `,
    initialCode: `<?php
declare(strict_types=1);

// Corrige el primer argumento para que sea un int real y devuelva 20
function sumar(int $a, int $b): int {
    return $a + $b;
}

echo sumar("12", 8);
`,
    solutionCode: `<?php
declare(strict_types=1);

function sumar(int $a, int $b): int {
    return $a + $b;
}

echo sumar(12, 8);
`,
    challengeTitle: "Reto Práctico: Respeta el contrato de strict_types",
    challengePrompt: "Primero pulsa Ejecutar para ver el TypeError real; luego corrige el primer argumento a int para obtener:",
    challengeExpected: "20",
    challengeHint: 'Quita las comillas en "12" para pasar el entero 12: echo sumar(12, 8);.',
    xpReward: 45,
    prevLesson: {
      href: "/aprende/03-funciones/tu-primera-funcion",
      title: "Tu primera función",
    },
    nextLesson: {
      moduleSlug: "03-funciones",
      lessonSlug: "parametros-con-nombre",
      title: "Parámetros con nombre",
    },
    quizQuestions: [
      {
        id: 1,
        question: "¿Dónde debe colocarse declare(strict_types=1); en un archivo PHP?",
        options: [
          "Dentro de cada función",
          "En la primera instrucción después de <?php",
          "Al final del archivo",
        ],
        correctIndex: 1,
        explanation: "PHP exige que declare(strict_types=1); sea la primera declaración del archivo.",
      },
      {
        id: 2,
        question: "Con strict_types=1, ¿qué ocurre si llamas a sumar('10', 5) cuando espera int?",
        options: [
          "Convierte '10' a 10 en silencio",
          "Lanza un TypeError",
          "Devuelve '105'",
        ],
        correctIndex: 1,
        explanation: "El modo estricto prohíbe conversiones implícitas y reporta el error de tipo al instante.",
      },
      {
        id: 3,
        question: "¿Qué significa el signo ? delante de un tipo como ?string?",
        options: [
          "Que el parámetro es opcional sin valor",
          "Que acepta tanto string como null",
          "Que convierte números a texto",
        ],
        correctIndex: 1,
        explanation: "?string indica un tipo nullable: acepta un string válido o null.",
      },
    ],
  },
  "parametros-con-nombre": {
    title: "Parámetros con nombre",
    moduleTitle: "03. Funciones",
    tableOfContents: [
      { id: "argumentos-con-nombre", label: "Claridad en la llamada" },
      { id: "comparativa-llamadas", label: "Posicional vs con nombre" },
      { id: "ejemplo-named", label: "Ejemplo en PHP 8.3" },
      { id: "examen-interactivo", label: "Examen Interactivo" },
      { id: "reto-practico", label: "Reto Práctico (Playground)" },
    ],
    content: `
<div id="ejemplo-named" class="space-y-4">

### Reordenar y saltar parámetros opcionales

\`\`\`php
<?php
function formatearPrecio(
    float $cantidad,
    string $moneda = "EUR",
    string $sufijo = ""
): string {
    return "$cantidad $moneda$sufijo";
}

echo formatearPrecio(sufijo: " + IVA", cantidad: 99);
// Salida: 99 EUR + IVA
\`\`\`

> **Buena práctica:** Combina argumentos posicionales al inicio con argumentos con nombre para los parámetros opcionales o booleanos al final.

</div>
    `,
    initialCode: `<?php
function envio(string $ciudad, float $peso = 1.0, bool $express = false): string {
    $tipo = $express ? "Express" : "Estándar";
    return "$ciudad ($tipo)";
}

// Cambia express a true usando parámetros con nombre
echo envio(express: false, ciudad: "Madrid");
`,
    solutionCode: `<?php
function envio(string $ciudad, float $peso = 1.0, bool $express = false): string {
    $tipo = $express ? "Express" : "Estándar";
    return "$ciudad ($tipo)";
}

echo envio(express: true, ciudad: "Madrid");
`,
    challengeTitle: "Reto Práctico: Llama sin depender del orden",
    challengePrompt: "Actualiza el argumento con nombre express para que PHP salte $peso e imprima exactamente:",
    challengeExpected: "Madrid (Express)",
    challengeHint: 'Cambia express: false por express: true manteniendo ciudad: "Madrid".',
    xpReward: 40,
    prevLesson: {
      href: "/aprende/03-funciones/parametros-y-tipado-estricto",
      title: "Parámetros y Tipado estricto",
    },
    nextLesson: {
      moduleSlug: "03-funciones",
      lessonSlug: "funciones-anonimas-y-closures",
      title: "Funciones anónimas y Closures",
    },
    quizQuestions: [
      {
        id: 1,
        question: "¿Qué ventaja principal ofrecen los parámetros con nombre en PHP 8?",
        options: [
          "Permiten omitir el signo $ en la definición",
          "Hacen legible la llamada, permiten reordenar y saltar valores por defecto",
          "Hacen que la función no necesite return",
        ],
        correctIndex: 1,
        explanation: "Cada argumento se identifica por su nombre, evitando errores de posición y booleanos misteriosos.",
      },
      {
        id: 2,
        question: "¿Qué signo separa el nombre del parámetro y su valor en la llamada?",
        options: ["=", "=>", ":"],
        correctIndex: 2,
        explanation: "En PHP 8 se usa dos puntos (:), por ejemplo ciudad: 'Madrid'.",
      },
      {
        id: 3,
        question: "¿Por qué hay que tener cuidado al renombrar parámetros en una librería pública?",
        options: [
          "Porque puede romper las llamadas de usuarios que usan parámetros con nombre",
          "Porque PHP prohíbe renombrar parámetros",
          "Porque afecta a las bases de datos",
        ],
        correctIndex: 0,
        explanation: "Los nombres de parámetros pasan a formar parte del contrato público de la función.",
      },
    ],
  },
  "funciones-anonimas-y-closures": {
    title: "Funciones anónimas y Closures",
    moduleTitle: "03. Funciones",
    tableOfContents: [
      { id: "capsula-closure", label: "Mochila de memoria" },
      { id: "simulador-closure", label: "Simulador de use ($var)" },
      { id: "ejemplo-closure", label: "Ejemplo en PHP 8.3" },
      { id: "examen-interactivo", label: "Examen Interactivo" },
      { id: "reto-practico", label: "Reto Práctico (Playground)" },
    ],
    content: `
<div id="ejemplo-closure" class="space-y-4">

### Capturar contexto externo con \`use (...)\`

\`\`\`php
<?php
$descuento = 20;

$aplicar = function (float $precio) use ($descuento): float {
    return $precio - ($precio * $descuento / 100);
};

$descuento = 50; // No altera el closure ya creado
echo $aplicar(100); // 80
\`\`\`

- **Recuerda el punto y coma (\`;\`)** tras la llave de cierre porque se trata de una asignación a variable.
- **Snapshot por valor**: \`use ($descuento)\` congela una copia del valor en el instante en que se define la función.

</div>
    `,
    initialCode: `<?php
// Ajusta $factor para que el closure devuelva 40 al llamarlo con 10
$factor = 2;

$escalar = function (int $n) use ($factor): int {
    return $n * $factor;
};

$factor = 99; // No afecta al valor capturado por use($factor)
echo $escalar(10);
`,
    solutionCode: `<?php
$factor = 4;

$escalar = function (int $n) use ($factor): int {
    return $n * $factor;
};

$factor = 99;
echo $escalar(10);
`,
    challengeTitle: "Reto Práctico: Congela una variable con use()",
    challengePrompt: "Cambia el valor inicial de $factor para que el closure capture ese valor y devuelva exactamente:",
    challengeExpected: "40",
    challengeHint: "Cambia $factor = 2; por $factor = 4;. Observa que $factor = 99; después no modifica el resultado.",
    xpReward: 45,
    prevLesson: {
      href: "/aprende/03-funciones/parametros-con-nombre",
      title: "Parámetros con nombre",
    },
    nextLesson: {
      moduleSlug: "03-funciones",
      lessonSlug: "funciones-flecha",
      title: "Funciones flecha (fn)",
    },
    quizQuestions: [
      {
        id: 1,
        question: "¿Para qué sirve la cláusula use ($var) en una función anónima?",
        options: [
          "Para importar una clase externa",
          "Para capturar una variable del ámbito exterior dentro del closure",
          "Para declarar una constante global",
        ],
        correctIndex: 1,
        explanation: "use ($var) copia el valor de la variable exterior para que el closure pueda recordarla.",
      },
      {
        id: 2,
        question: "Si $x cambia después de crear un closure con use ($x), ¿qué valor ve el closure?",
        options: [
          "El valor que tenía cuando se creó (copia por valor)",
          "Siempre null",
          "Siempre 0",
        ],
        correctIndex: 0,
        explanation: "Por defecto use ($x) captura una foto por valor en el momento de creación.",
      },
      {
        id: 3,
        question: "¿Qué signo obligatorio debe ir después de la llave '}' al guardar un closure en una variable?",
        options: ["Punto y coma (;)", "Dos puntos (:)", "Ninguno"],
        correctIndex: 0,
        explanation: "$fn = function () { ... }; es una instrucción de asignación y requiere punto y coma final.",
      },
    ],
  },
  "funciones-flecha": {
    title: "Funciones flecha (fn)",
    moduleTitle: "03. Funciones",
    tableOfContents: [
      { id: "sintaxis-flecha", label: "Una línea, captura automática" },
      { id: "refactor-flecha", label: "Closure vs fn()" },
      { id: "ejemplo-flecha", label: "Ejemplo en PHP 8.3" },
      { id: "examen-interactivo", label: "Examen Interactivo" },
      { id: "reto-practico", label: "Reto Práctico (Playground)" },
    ],
    content: `
<div id="ejemplo-flecha" class="space-y-4">

### El estándar moderno para callbacks cortos

\`\`\`php
<?php
$prefijo = "ID-";
$etiquetar = fn(int $id): string => "$prefijo$id";

echo $etiquetar(42); // ID-42
\`\`\`

Las funciones flecha capturan \`$prefijo\` **sin escribir \`use ($prefijo)\`**, siempre por valor y limitadas a **una sola expresión** que se retorna automáticamente.

</div>
    `,
    initialCode: `<?php
$impuesto = 10;
// Completa la función flecha para sumar $impuesto al precio recibido
$calcular = fn(int $precio): int => $precio;

echo $calcular(50);
`,
    solutionCode: `<?php
$impuesto = 10;
$calcular = fn(int $precio): int => $precio + $impuesto;

echo $calcular(50);
`,
    challengeTitle: "Reto Práctico: Captura automática con fn()",
    challengePrompt: "Edita la expresión tras => para que la función flecha sume $impuesto al precio y devuelva:",
    challengeExpected: "60",
    challengeHint: "Escribe fn(int $precio): int => $precio + $impuesto; (no hace falta escribir use).",
    xpReward: 40,
    prevLesson: {
      href: "/aprende/03-funciones/funciones-anonimas-y-closures",
      title: "Funciones anónimas y Closures",
    },
    nextLesson: {
      moduleSlug: "03-funciones",
      lessonSlug: "scope-ambito-de-variables",
      title: "Scope (Ámbito de variables)",
    },
    quizQuestions: [
      {
        id: 1,
        question: "¿Necesita una función flecha (fn) escribir use ($x) para leer una variable externa?",
        options: [
          "Sí, igual que un closure clásico",
          "No, captura automáticamente por valor",
          "No puede leer variables externas",
        ],
        correctIndex: 1,
        explanation: "PHP captura automáticamente por valor las variables del ámbito exterior usadas en la expresión.",
      },
      {
        id: 2,
        question: "¿Cuántas expresiones puede contener el cuerpo de una función flecha en PHP?",
        options: ["Una sola expresión (se retorna implícitamente)", "Hasta 10 líneas", "Ilimitadas"],
        correctIndex: 0,
        explanation: "Si necesitas múltiples instrucciones, debes usar una función anónima clásica con llaves {}.",
      },
      {
        id: 3,
        question: "¿Puede una función flecha modificar directamente una variable exterior por referencia?",
        options: ["Sí, siempre", "No, la captura es siempre por valor", "Solo si es string"],
        correctIndex: 1,
        explanation: "Al capturar solo por valor, fn() evita efectos secundarios sobre el estado externo.",
      },
    ],
  },
  "scope-ambito-de-variables": {
    title: "Scope (Ámbito de variables)",
    moduleTitle: "03. Funciones",
    tableOfContents: [
      { id: "habitaciones-scope", label: "Cámaras aisladas" },
      { id: "simulador-scope", label: "Comparativa de ámbitos" },
      { id: "ejemplo-scope", label: "Diseño limpio en PHP 8.3" },
      { id: "examen-interactivo", label: "Examen Interactivo" },
      { id: "reto-practico", label: "Reto Práctico (Playground)" },
    ],
    content: `
<div id="ejemplo-scope" class="space-y-4">

### El antídoto contra el estado global oculto

\`\`\`php
<?php
$moneda = "USD";

function formatear(float $monto, string $moneda): string {
    return "$monto $moneda";
}

echo formatear(25, $moneda); // 25 USD
\`\`\`

- **Local**: nace al entrar en la función y se libera al salir.
- **Global**: vive fuera de las funciones y **no** entra automáticamente.
- **Recomendación profesional**: pasa siempre los datos explícitamente como parámetros en vez de depender de \`global\`.

> **Felicidades:** Al completar este reto terminarás el **100% del Módulo 03: Funciones**.

</div>
    `,
    initialCode: `<?php
$moneda = "EUR";

// Pasa $moneda como argumento para respetar el ámbito aislado
function formatear(int $monto, string $divisa): string {
    return "$monto $divisa";
}

echo formatear(100, "USD");
`,
    solutionCode: `<?php
$moneda = "EUR";

function formatear(int $monto, string $divisa): string {
    return "$monto $divisa";
}

echo formatear(100, $moneda);
`,
    challengeTitle: "Reto Final del Módulo 03: Dependencias explícitas",
    challengePrompt: "En lugar de pasar un texto fijo, pasa la variable global $moneda como segundo argumento para imprimir:",
    challengeExpected: "100 EUR",
    challengeHint: "Cambia formatear(100, \"USD\") por formatear(100, $moneda).",
    xpReward: 50,
    prevLesson: {
      href: "/aprende/03-funciones/funciones-flecha",
      title: "Funciones flecha (fn)",
    },
    nextLesson: {
      moduleSlug: "04-arrays",
      lessonSlug: "que-son-los-arrays",
      title: "¿Qué son los Arrays en PHP?",
    },
    quizQuestions: [
      {
        id: 1,
        question: "Por defecto, ¿una función PHP puede leer una variable definida fuera de ella?",
        options: [
          "Sí, igual que en JavaScript",
          "No, cada función tiene su propio ámbito local aislado",
          "Solo si empieza por mayúscula",
        ],
        correctIndex: 1,
        explanation: "PHP aísla las funciones para evitar colisiones y efectos secundarios entre módulos.",
      },
      {
        id: 2,
        question: "¿Cuál es la mejor forma de compartir un valor con una función?",
        options: [
          "Declararla con global dentro de todas las funciones",
          "Pasarla explícitamente como parámetro",
          "Copiarla en un archivo temporal",
        ],
        correctIndex: 1,
        explanation: "Los parámetros explícitos hacen que el código sea claro, predecible y fácil de testear.",
      },
      {
        id: 3,
        question: "¿Qué tipo de variables de PHP sí son accesibles en cualquier ámbito sin usar global?",
        options: ["Las superglobales ($_GET, $_POST, $_SESSION...)", "Todas las de tipo int", "Las que tienen nombres cortos"],
        correctIndex: 0,
        explanation: "Las superglobales están disponibles en todo el script por diseño del lenguaje.",
      },
    ],
  },
  "que-son-los-arrays": {
    title: "¿Qué son los Arrays en PHP?",
    moduleTitle: "04. Arrays",
    tableOfContents: [
      { id: "anatomia-array", label: "Anatomía: HashTable ordenada" },
      { id: "inspector-hash", label: "Indexado vs Asociativo" },
      { id: "sintaxis-arrays", label: "Operaciones y Spread (...)" },
      { id: "trampas-arrays", label: "Trampas reales: huecos y JSON" },
      { id: "examen-interactivo", label: "Examen Interactivo" },
      { id: "reto-practico", label: "Reto Práctico (Playground)" },
    ],
    content: `
<div id="sintaxis-arrays" class="space-y-4">

### Operaciones esenciales y sintaxis moderna (PHP 8.1+)

\`\`\`php
<?php
// Array indexado (claves 0, 1, 2...)
$stack = ["PHP", "MySQL"];
$stack[] = "Redis"; // Inserta al final en O(1)

// Array asociativo (ideal para respuestas JSON o filas de BD)
$perfil = [
    "nombre" => "Ana",
    "rol" => "Backend",
    "nivel" => 3,
];

// Spread operator (...) para combinar sin mutar el original
$extras = ["Docker", "Nginx"];
$infra = [...$stack, ...$extras];

echo $perfil["nombre"] . " domina " . count($infra) . " tecnologías";
\`\`\`

- **\`$arr[] = $valor;\`**: la forma más rápida e idiomática de añadir al final (más rápida que \`array_push()\` para un solo elemento).
- **\`count($arr)\`**: devuelve el total de entradas en tiempo constante **O(1)** porque Zend Engine guarda el contador en la cabecera.
- **\`[...$a, ...$b]\`**: combina arrays de forma limpia y legible (soporta claves de texto desde **PHP 8.1**).
- **\`implode(", ", $arr)\`** y **\`explode(",", $texto)\`**: convierten entre array y texto al instante.

#### Arrays multidimensionales (el pan de cada día en APIs)

\`\`\`php
<?php
$usuarios = [
    ["id" => 1, "nombre" => "Ana", "activo" => true],
    ["id" => 2, "nombre" => "Luis", "activo" => false],
];

echo $usuarios[0]["nombre"]; // Ana
\`\`\`

</div>

<div id="trampas-arrays" class="space-y-4">

### Trampas reales que sorprenden en producción

\`\`\`php
<?php
$items = ["a", "b", "c"];
unset($items[1]); // Borra "b", pero NO reindexa: claves [0, 2]

// json_encode() lo convierte en OBJETO {"0":"a","2":"c"} en vez de lista!
$comoLista = array_values($items); // Reindexa a [0, 1] -> ["a","c"]

// En PHP 8.1+ puedes comprobar si es una lista secuencial real:
// array_is_list($items)     -> false
// array_is_list($comoLista) -> true
\`\`\`

- **\`unset($arr[1])\`** deja un hueco en los índices; usa **\`array_values($arr)\`** antes de serializar a JSON si tu frontend espera un array \`[...]\`.
- **\`isset($arr["clave"])\`** devuelve \`false\` si el valor es **\`null\`**, aunque la clave exista. Usa **\`array_key_exists("clave", $arr)\`** cuando \`null\` sea un valor válido.

> **Nota técnica:** PHP mantiene siempre el orden exacto de inserción tanto en arrays indexados como asociativos. Además usa **Copy-on-Write**: pasar un array grande a una función no copia la memoria hasta que alguien lo modifica.

</div>
    `,
    initialCode: `<?php
$herramientas = ["PHP", "SQL"];
// Añade "Git" al final del array usando $herramientas[] = ...

echo implode(" - ", $herramientas);
`,
    solutionCode: `<?php
$herramientas = ["PHP", "SQL"];
$herramientas[] = "Git";

echo implode(" - ", $herramientas);
`,
    challengeTitle: "Reto: Añade una herramienta al stack",
    challengePrompt: "Agrega el valor \"Git\" al final de $herramientas para que la salida unida con implode sea exactamente:",
    challengeExpected: "PHP - SQL - Git",
    challengeHint: "Escribe $herramientas[] = \"Git\"; antes del echo.",
    xpReward: 40,
    prevLesson: {
      href: "/aprende/03-funciones/scope-ambito-de-variables",
      title: "Scope (Ámbito de variables)",
    },
    nextLesson: {
      moduleSlug: "04-arrays",
      lessonSlug: "metodos-array-map-filter-reduce",
      title: "Métodos de manipulación (array_map, filter, reduce)",
    },
    quizQuestions: [
      {
        id: 1,
        question: "Internamente, ¿qué estructura de datos usa PHP para todos los arrays?",
        options: [
          "Un array estático de tamaño fijo en C",
          "Una tabla hash ordenada (HashTable)",
          "Una lista simplemente enlazada sin claves",
        ],
        correctIndex: 1,
        explanation: "La HashTable ordenada de Zend Engine permite claves enteras y de texto preservando el orden de inserción.",
      },
      {
        id: 2,
        question: "¿Qué hace la instrucción $lista[] = 'PHP';?",
        options: [
          "Borra todo el contenido de $lista",
          "Añade 'PHP' al final con el siguiente índice entero disponible",
          "Ordena el array alfabéticamente",
        ],
        correctIndex: 1,
        explanation: "Los corchetes vacíos son la forma idiomática y más rápida de insertar al final en PHP.",
      },
      {
        id: 3,
        question: "¿Qué función devuelve la cantidad de elementos de un array?",
        options: ["length($arr)", "size($arr)", "count($arr)"],
        correctIndex: 2,
        explanation: "count($arr) devuelve el número de entradas del array en tiempo constante O(1).",
      },
    ],
  },
  "metodos-array-map-filter-reduce": {
    title: "Métodos de manipulación (array_map, filter, reduce)",
    moduleTitle: "04. Arrays",
    tableOfContents: [
      { id: "pipeline-funcional", label: "Línea de montaje funcional" },
      { id: "simulador-pipeline", label: "Enciende cada estación" },
      { id: "resumen-metodos", label: "Orden de argumentos" },
      { id: "casos-pipeline", label: "Patrones reales y trucos" },
      { id: "examen-interactivo", label: "Examen Interactivo" },
      { id: "reto-practico", label: "Reto Práctico (Playground)" },
    ],
    content: `
<div id="resumen-metodos" class="space-y-4">

### Tres funciones puras para dominar colecciones

\`\`\`php
<?php
$precios = [10, 25, 40, 8, 60];

$dobles = array_map(fn($p) => $p * 2, $precios);
$altos = array_filter($dobles, fn($p) => $p >= 50);
$total = array_reduce($altos, fn($acc, $p) => $acc + $p, 0);

echo $total; // 250
\`\`\`

- **\`array_map($fn, $arr)\`**: transforma cada elemento y devuelve un array de **igual tamaño**. El callback va **primero**.
- **\`array_filter($arr, $fn)\`**: conserva solo los elementos cuyo callback devuelve \`true\`. El array va **primero**.
- **\`array_reduce($arr, $fn, $inicial)\`**: acumula toda la colección en **un único valor final**. El array va **primero**.

</div>

<div id="casos-pipeline" class="space-y-4">

### Trucos profesionales en PHP 8.3

- **Callbacks por nombre:** cuando ya existe una función nativa o propia, pásala como string sin envolverla en un arrow function:

\`\`\`php
<?php
$nombres = ["  ana ", " luis", "SOFIA  "];

// Limpia espacios y convierte a mayúsculas
$limpios = array_map("trim", $nombres);
$mayus = array_map("strtoupper", $limpios);

echo implode(", ", $mayus); // ANA, LUIS, SOFIA
\`\`\`

- **Limpiar valores vacíos en una línea:** llamar a \`array_filter($arr)\` **sin callback** descarta automáticamente \`null\`, \`""\`, \`false\`, \`0\` y \`[]\`.
- **Cuidado con las claves al filtrar:** \`array_filter()\` conserva las claves originales (\`[0 => 20, 3 => 60]\`). Si vas a devolver ese array en una API JSON, envuélvelo en **\`array_values(array_filter(...))\`**.
- **¿Cuándo preferir \`array_reduce\`?** Cuando quieres construir un resultado distinto a la lista original: un total monetario, una cadena HTML, o agrupar elementos en un nuevo diccionario asociativo.

> **Ventaja de arquitectura:** Ninguna de las tres modifica el array original; tu código es declarativo, fácil de leer y libre de efectos secundarios ocultos.

</div>
    `,
    initialCode: `<?php
$precios = [10, 20, 30, 5];

// 1. Filtra los precios >= 15 usando array_filter y fn($p) => ...
$filtrados = $precios;

// 2. Suma los precios filtrados usando array_reduce
$total = array_reduce($filtrados, fn($acc, $p) => $acc + $p, 0);

echo $total;
`,
    solutionCode: `<?php
$precios = [10, 20, 30, 5];

$filtrados = array_filter($precios, fn($p) => $p >= 15);
$total = array_reduce($filtrados, fn($acc, $p) => $acc + $p, 0);

echo $total;
`,
    challengeTitle: "Reto: Filtra y suma en un pipeline",
    challengePrompt: "Aplica array_filter sobre $precios para quedarte solo con los valores >= 15 y deja que array_reduce calcule el total:",
    challengeExpected: "50",
    challengeHint: "Sustituye $filtrados = $precios; por $filtrados = array_filter($precios, fn($p) => $p >= 15);",
    xpReward: 45,
    prevLesson: {
      href: "/aprende/04-arrays/que-son-los-arrays",
      title: "¿Qué son los Arrays en PHP?",
    },
    nextLesson: {
      moduleSlug: "04-arrays",
      lessonSlug: "iteracion-con-foreach",
      title: "Iteración y Recorrido con foreach",
    },
    quizQuestions: [
      {
        id: 1,
        question: "¿Qué función recibe el callback como PRIMER argumento?",
        options: ["array_map($fn, $array)", "array_filter($array, $fn)", "array_reduce($array, $fn, $init)"],
        correctIndex: 0,
        explanation: "Por razones históricas en PHP, array_map coloca el callback primero, mientras filter y reduce colocan el array primero.",
      },
      {
        id: 2,
        question: "¿Cuál de estas funciones reduce un array completo a un solo valor (por ejemplo, una suma)?",
        options: ["array_map", "array_filter", "array_reduce"],
        correctIndex: 2,
        explanation: "array_reduce aplica una función acumuladora sobre cada elemento hasta producir un único resultado.",
      },
      {
        id: 3,
        question: "¿Modifica array_filter() el array original?",
        options: [
          "Sí, elimina elementos in-place",
          "No, devuelve un nuevo array con los elementos que pasan la condición",
          "Solo si tiene más de 10 elementos",
        ],
        correctIndex: 1,
        explanation: "array_filter es no destructiva y conserva las claves originales en el nuevo array devuelto.",
      },
    ],
  },
  "iteracion-con-foreach": {
    title: "Iteración y Recorrido con foreach",
    moduleTitle: "04. Arrays",
    tableOfContents: [
      { id: "cinta-foreach", label: "Por qué usar foreach" },
      { id: "simulador-foreach", label: "Avanza el puntero paso a paso" },
      { id: "ejemplo-foreach", label: "Recorrido con clave y valor" },
      { id: "foreach-avanzado", label: "Control de flujo y referencias" },
      { id: "examen-interactivo", label: "Examen Interactivo" },
      { id: "reto-practico", label: "Reto Práctico (Playground)" },
    ],
    content: `
<div id="ejemplo-foreach" class="space-y-4">

### Sintaxis limpia para listas y diccionarios

\`\`\`php
<?php
$productos = [
    "CPU" => 250,
    "RAM" => 80,
    "SSD" => 110,
];

foreach ($productos as $nombre => $precio) {
    echo "$nombre: $precio ";
}
\`\`\`

- Usa **\`foreach ($arr as $valor)\`** cuando solo necesitas cada elemento.
- Usa **\`foreach ($arr as $clave => $valor)\`** cuando también necesitas identificar su clave.
- A diferencia de un \`for\` clásico, **no falla** si el array tiene claves de texto o índices con huecos tras un \`unset()\`.

</div>

<div id="foreach-avanzado" class="space-y-4">

### Control de flujo y el famoso bug de las referencias

\`\`\`php
<?php
$usuarios = ["Ana", "Bot", "Carlos"];

foreach ($usuarios as $nombre) {
    if ($nombre === "Bot") {
        continue; // Salta esta iteración y sigue con la siguiente
    }
    echo "$nombre ";
}
// Salida: Ana Carlos
\`\`\`

- **\`continue;\`** omite el elemento actual y pasa al siguiente (ideal para filtrar con claridad).
- **\`break;\`** detiene el bucle al instante (ahorra trabajo cuando ya encontraste lo que buscabas).
- **\`foreach ($filas as [$id, $nombre])\`**: puedes desestructurar sub-arrays directamente en la cabecera del bucle.

> **Bug clásico en entrevistas:** Si usas referencia (**\`foreach ($nums as &$n)\`**) para modificar el array original, **siempre** escribe **\`unset($n);\`** justo después del bucle. Si no lo haces, la variable \`$n\` queda apuntando al último elemento y puede sobrescribirlo por accidente en el siguiente \`foreach\`.

</div>
    `,
    initialCode: `<?php
$puntajes = [
    "Ana" => 10,
    "Luis" => 15,
];

$suma = 0;
// Recorre $puntajes con foreach y acumula cada $valor en $suma

echo $suma;
`,
    solutionCode: `<?php
$puntajes = [
    "Ana" => 10,
    "Luis" => 15,
];

$suma = 0;
foreach ($puntajes as $nombre => $valor) {
    $suma += $valor;
}

echo $suma;
`,
    challengeTitle: "Reto: Suma los puntajes con foreach",
    challengePrompt: "Recorre el array asociativo $puntajes usando foreach, suma cada puntuación a $suma e imprime el resultado:",
    challengeExpected: "25",
    challengeHint: "Escribe foreach ($puntajes as $valor) { $suma += $valor; }",
    xpReward: 40,
    prevLesson: {
      href: "/aprende/04-arrays/metodos-array-map-filter-reduce",
      title: "Métodos de manipulación (array_map, filter, reduce)",
    },
    nextLesson: {
      moduleSlug: "04-arrays",
      lessonSlug: "buscar-en-arrays",
      title: "Buscar en Arrays (in_array, array_search)",
    },
    quizQuestions: [
      {
        id: 1,
        question: "¿Por qué suele preferirse foreach sobre for para recorrer arrays en PHP?",
        options: [
          "Porque solo funciona con números",
          "Porque recorre claves numéricas, huecos y claves de texto sin errores de índice",
          "Porque es más largo de escribir",
        ],
        correctIndex: 1,
        explanation: "foreach sigue el orden interno de la tabla hash sin asumir índices consecutivos 0..n-1.",
      },
      {
        id: 2,
        question: "¿Cómo obtienes tanto la clave como el valor en cada iteración?",
        options: [
          "foreach ($arr as $k => $v)",
          "foreach ($k, $v in $arr)",
          "foreach ($arr => $k : $v)",
        ],
        correctIndex: 0,
        explanation: "El operador => separa la variable de clave y la variable de valor en el encabezado de foreach.",
      },
      {
        id: 3,
        question: "¿Qué palabra clave detiene inmediatamente un foreach?",
        options: ["stop;", "break;", "skip;"],
        correctIndex: 1,
        explanation: "break; sale del bucle en ese instante; continue; salta a la siguiente iteración.",
      },
    ],
  },
  "buscar-en-arrays": {
    title: "Buscar en Arrays (in_array, array_search)",
    moduleTitle: "04. Arrays",
    tableOfContents: [
      { id: "busqueda-segura", label: "Comparación estricta" },
      { id: "simulador-busqueda", label: "Simulador estricto vs laxo" },
      { id: "ejemplo-busqueda", label: "Patrón !== false" },
      { id: "elegir-buscador", label: "¿Qué buscador usar y rendimiento?" },
      { id: "examen-interactivo", label: "Examen Interactivo" },
      { id: "reto-practico", label: "Reto Práctico (Playground)" },
    ],
    content: `
<div id="ejemplo-busqueda" class="space-y-4">

### El patrón correcto en producción

\`\`\`php
<?php
$roles = ["admin", "editor", "lector"];

if (in_array("editor", $roles, true)) {
    echo "Tiene permiso";
}

$pos = array_search("admin", $roles, true);
if ($pos !== false) {
    echo " encontrado en índice $pos";
}
\`\`\`

- **\`in_array($aguja, $pajar, true)\`**: devuelve \`true\` o \`false\`.
- **\`array_search($aguja, $pajar, true)\`**: devuelve la **clave exacta** si existe o \`false\` si no.
- **Compara siempre con \`!== false\`**, porque la clave \`0\` es un resultado válido que en comparación laxa parece falso.

</div>

<div id="elegir-buscador" class="space-y-4">

### Cómo elegir la herramienta correcta (y evitar búsquedas lentas)

- **Buscar por VALOR (\`in_array\`, \`array_search\`)**: recorre el array elemento a elemento — complejidad **O(n)**. Perfecto para listas pequeñas (roles, estados, extensiones permitidas).
- **Buscar por CLAVE (\`array_key_exists\`, \`isset\`)**: usa la función hash interna — complejidad **O(1)** instantánea, incluso con 100.000 elementos.
- **Diferencia clave con \`null\`:**

\`\`\`php
<?php
$config = ["debug" => null, "env" => "prod"];

// isset($config["debug"])           -> false (porque vale null)
// array_key_exists("debug", $config) -> true (la clave SÍ existe)
\`\`\`

> **Tip de rendimiento:** Si vas a comprobar miles de IDs con \`in_array()\`, conviértelos una sola vez en claves de un mapa (\`["id_1" => true, ...]\`) y consulta con \`isset()\` para pasar de **O(n)** a **O(1)**.

</div>
    `,
    initialCode: `<?php
$codigos = ["PHP", "SQL", "CSS"];

// Busca la posición exacta de "PHP" usando array_search(..., ..., true)
$pos = array_search("SQL", $codigos, true);

if ($pos !== false) {
    echo "Indice: $pos";
} else {
    echo "No encontrado";
}
`,
    solutionCode: `<?php
$codigos = ["PHP", "SQL", "CSS"];

$pos = array_search("PHP", $codigos, true);

if ($pos !== false) {
    echo "Indice: $pos";
} else {
    echo "No encontrado";
}
`,
    challengeTitle: "Reto: Encuentra la clave 0 sin caer en la trampa",
    challengePrompt: "Cambia la búsqueda a \"PHP\" manteniendo el modo estricto true y la comprobación !== false para imprimir:",
    challengeExpected: "Indice: 0",
    challengeHint: "Sustituye \"SQL\" por \"PHP\" dentro de array_search().",
    xpReward: 40,
    prevLesson: {
      href: "/aprende/04-arrays/iteracion-con-foreach",
      title: "Iteración y Recorrido con foreach",
    },
    nextLesson: {
      moduleSlug: "04-arrays",
      lessonSlug: "ordenar-arrays",
      title: "Ordenar Arrays",
    },
    quizQuestions: [
      {
        id: 1,
        question: "¿Qué logra pasar true como tercer argumento a in_array() y array_search()?",
        options: [
          "Ordena el array antes de buscar",
          "Activa comparación estricta de valor y tipo (===)",
          "Ignora mayúsculas y minúsculas",
        ],
        correctIndex: 1,
        explanation: "Con strict = true evitas falsos positivos como que '0' coincida con false o '42' con 42.",
      },
      {
        id: 2,
        question: "Si array_search() encuentra el elemento en la posición 0, ¿cómo debes verificarlo?",
        options: ["if ($pos)", "if ($pos !== false)", "if ($pos > 0)"],
        correctIndex: 1,
        explanation: "Tanto if ($pos) como if ($pos > 0) fallarán cuando la clave encontrada sea 0.",
      },
      {
        id: 3,
        question: "¿Qué devuelve array_search() cuando el valor NO está en el array?",
        options: ["-1", "null", "false"],
        correctIndex: 2,
        explanation: "A diferencia de JavaScript (-1), PHP devuelve el booleano false.",
      },
    ],
  },
  "ordenar-arrays": {
    title: "Ordenar Arrays",
    moduleTitle: "04. Arrays",
    tableOfContents: [
      { id: "ordenamiento-php", label: "Ordenación in-place" },
      { id: "simulador-ordenar", label: "sort vs asort vs ksort" },
      { id: "familia-sort", label: "Referencia rápida" },
      { id: "ordenamiento-custom", label: "usort y el operador <=>" },
      { id: "examen-interactivo", label: "Examen Interactivo" },
      { id: "reto-practico", label: "Reto Práctico (Playground)" },
    ],
    content: `
<div id="familia-sort" class="space-y-4">

### La familia de funciones de ordenación en PHP

\`\`\`php
<?php
$numeros = [42, 7, 19, 3];
sort($numeros); // Modifica $numeros in-place y devuelve true

echo implode(", ", $numeros); // 3, 7, 19, 42
\`\`\`

- **\`sort($arr)\` / \`rsort($arr)\`**: ordena por valor y **reindexa** a \`0, 1, 2...\`.
- **\`asort($arr)\` / \`arsort($arr)\`**: ordena por valor **conservando** las claves.
- **\`ksort($arr)\` / \`krsort($arr)\`**: ordena por **clave** conservando sus valores.
- **Regla mnemotécnica:** \`a\` = *associative* (mantiene claves), \`k\` = *key* (ordena por clave), \`r\` = *reverse* (descendente), \`u\` = *user* (tu propia regla).

> **Error muy común:** NO escribas \`$ordenado = sort($arr);\`, porque \`sort()\` devuelve \`true\` en lugar del array ordenado.

</div>

<div id="ordenamiento-custom" class="space-y-4">

### Ordenación personalizada con \`usort\` y spaceship (\`<=>\`)

Cuando tienes una lista de usuarios o productos y quieres ordenar por un campo concreto (precio, fecha, nombre), combina **\`usort()\`** con el operador **spaceship (\`<=>\`)**:

\`\`\`php
<?php
$cursos = [
    ["titulo" => "Laravel", "horas" => 24],
    ["titulo" => "PHP 8.3", "horas" => 12],
    ["titulo" => "SQL", "horas" => 18],
];

// Orden ascendente por horas
usort($cursos, fn($a, $b) => $a["horas"] <=> $b["horas"]);
// Orden descendente: invierte $a y $b -> $b["horas"] <=> $a["horas"]
\`\`\`

- El operador \`<=>\` devuelve \`-1\` si el izquierdo es menor, \`0\` si son iguales y \`1\` si es mayor.
- Desde **PHP 8.0**, toda la ordenación de PHP es **estable**: si dos elementos empatan, mantienen su orden relativo original.

</div>
    `,
    initialCode: `<?php
$puntajes = [40, 10, 90, 20];

// Ordena $puntajes de mayor a menor usando rsort($puntajes);

echo implode(", ", $puntajes);
`,
    solutionCode: `<?php
$puntajes = [40, 10, 90, 20];

rsort($puntajes);

echo implode(", ", $puntajes);
`,
    challengeTitle: "Reto: Ordena el ranking descendente",
    challengePrompt: "Ordena $puntajes de mayor a menor in-place antes de imprimir con implode para obtener:",
    challengeExpected: "90, 40, 20, 10",
    challengeHint: "Llama a rsort($puntajes); en una línea propia (sin asignarla a otra variable).",
    xpReward: 40,
    prevLesson: {
      href: "/aprende/04-arrays/buscar-en-arrays",
      title: "Buscar en Arrays (in_array, array_search)",
    },
    nextLesson: {
      moduleSlug: "04-arrays",
      lessonSlug: "desestructuracion-de-arrays",
      title: "Desestructuración de Arrays",
    },
    quizQuestions: [
      {
        id: 1,
        question: "¿Qué devuelve la función sort($numeros)?",
        options: ["Un nuevo array ordenado", "true si tuvo éxito (bool)", "La cantidad de elementos movidos"],
        correctIndex: 1,
        explanation: "sort() modifica el array original por referencia y solo devuelve un booleano.",
      },
      {
        id: 2,
        question: "¿Qué función ordena un array asociativo por valor SIN perder las claves de texto?",
        options: ["sort()", "rsort()", "asort()"],
        correctIndex: 2,
        explanation: "La letra 'a' en asort()/arsort() indica que mantiene la asociación clave-valor.",
      },
      {
        id: 3,
        question: "¿Qué función ordena un array asociativo alfabéticamente por sus CLAVES?",
        options: ["ksort()", "asort()", "sort()"],
        correctIndex: 0,
        explanation: "La letra 'k' en ksort()/krsort() significa key (clave).",
      },
    ],
  },
  "desestructuracion-de-arrays": {
    title: "Desestructuración de Arrays",
    moduleTitle: "04. Arrays",
    tableOfContents: [
      { id: "desempaquetado-arrays", label: "Sintaxis simétrica moderna" },
      { id: "simulador-desestructurar", label: "Los 3 patrones de extracción" },
      { id: "ejemplo-desestructurar", label: "Código limpio en producción" },
      { id: "patrones-destructuring", label: "Intercambio y foreach" },
      { id: "examen-interactivo", label: "Examen Interactivo" },
      { id: "reto-practico", label: "Reto Práctico (Playground)" },
    ],
    content: `
<div id="ejemplo-desestructurar" class="space-y-4">

### Extrae variables con nombres expresivos

\`\`\`php
<?php
// Indexado (con salto)
[$curso, , $version] = ["PHP", "backend", "8.3"];

// Asociativo (en cualquier orden)
$usuario = ["nombre" => "Lucía", "rol" => "Arquitecta"];
["rol" => $rol, "nombre" => $nombre] = $usuario;

echo "$nombre ($rol) - $curso $version";
\`\`\`

- Reemplaza la antigua sintaxis \`list($a, $b)\` por corchetes simétricos **\`[$a, $b]\`** (PHP 7.1+).
- **Ventaja clave:** hace evidente qué forma esperas recibir de una API, un archivo CSV o una consulta SQL.

</div>

<div id="patrones-destructuring" class="space-y-4">

### Dos patrones elegantes que usarás cada semana

\`\`\`php
<?php
// 1. Intercambiar dos variables SIN variable temporal
$a = 1;
$b = 2;
[$a, $b] = [$b, $a]; // Ahora $a = 2 y $b = 1

// 2. Desestructurar filas dentro de un foreach
$equipos = [
    ["Backend", "PHP 8.3"],
    ["Datos", "PostgreSQL"],
];

foreach ($equipos as [$area, $tecnologia]) {
    echo "$area: $tecnologia ";
}
\`\`\`

- **Cuidado con claves inexistentes:** si extraes \`["email" => $email] = $data\` y falta la clave \`"email"\`, PHP lanza un *Warning: Undefined array key*. Valida primero o usa \`$email = $data["email"] ?? null;\` cuando el campo sea opcional.

> **Felicidades:** Al completar este reto dominarás el **100% del Módulo 04: Arrays**.

</div>
    `,
    initialCode: `<?php
$respuesta = [
    "estado" => "OK",
    "usuario" => "Carlos",
    "rol" => "Backend",
];

// Desestructura "usuario" y "rol" en $usuario y $rol usando corchetes []
$usuario = "";
$rol = "";

echo "$usuario - $rol";
`,
    solutionCode: `<?php
$respuesta = [
    "estado" => "OK",
    "usuario" => "Carlos",
    "rol" => "Backend",
];

["usuario" => $usuario, "rol" => $rol] = $respuesta;

echo "$usuario - $rol";
`,
    challengeTitle: "Reto Final del Módulo 04: Desestructura una respuesta",
    challengePrompt: "Extrae las claves \"usuario\" y \"rol\" del array $respuesta mediante desestructuración asociativa para imprimir:",
    challengeExpected: "Carlos - Backend",
    challengeHint: "Escribe [\"usuario\" => $usuario, \"rol\" => $rol] = $respuesta;",
    xpReward: 50,
    prevLesson: {
      href: "/aprende/04-arrays/ordenar-arrays",
      title: "Ordenar Arrays",
    },
    quizQuestions: [
      {
        id: 1,
        question: "¿Cómo ignoras el segundo elemento al desestructurar un array indexado?",
        options: ["[$a, _, $c] = $arr;", "[$a, , $c] = $arr;", "[$a, null, $c] = $arr;"],
        correctIndex: 1,
        explanation: "Un espacio vacío entre comas descarta esa posición sin crear una variable.",
      },
      {
        id: 2,
        question: "¿Qué versión de PHP introdujo la sintaxis corta [...] para desestructurar y las claves asociativas?",
        options: ["PHP 5.6", "PHP 7.1", "PHP 8.2"],
        correctIndex: 1,
        explanation: "PHP 7.1 añadió la desestructuración simétrica con corchetes y extracción por clave asociativa.",
      },
      {
        id: 3,
        question: "Al desestructurar un array asociativo, ¿importa el orden en que escribes las claves?",
        options: [
          "Sí, deben estar en el mismo orden exacto",
          "No, PHP busca cada clave por su nombre",
          "Solo si son más de dos claves",
        ],
        correctIndex: 1,
        explanation: "Como cada variable se vincula a su nombre de clave, puedes extraerlas en cualquier orden.",
      },
    ],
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

  text = text.replace(/\b(echo|print|if|else|elseif|while|do|for|foreach|as|continue|return|function|fn|declare|strict_types|global|class|public|private|protected|static|use|namespace|switch|case|break|default|match|const|true|false|null|new|extends|implements|int|float|string|bool|void|array|list|unset|isset|count|implode|explode|in_array|array_search|array_map|array_filter|array_reduce|array_values|array_keys|array_key_exists|array_is_list|array_push|array_merge|json_encode|sort|rsort|asort|arsort|ksort|krsort|usort)\b/g, '<span class="text-pink-400 font-black font-mono">$1</span>');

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
    .replace(/^\s*-\s*(.*$)/gim, '<li class="text-slate-200 text-base sm:text-lg leading-relaxed font-normal" data-list="ul">$1</li>')
    .replace(/^\s*\d+\.\s*(.*$)/gim, '<li class="text-slate-200 text-base sm:text-lg leading-relaxed font-normal" data-list="ol">$1</li>')
    .replace(/(<li[^>]*data-list="ul">[\s\S]*?<\/li>(?:\s*<li[^>]*data-list="ul">[\s\S]*?<\/li>)*)/g, '<ul class="ml-6 list-disc space-y-2 my-4">$1</ul>')
    .replace(/(<li[^>]*data-list="ol">[\s\S]*?<\/li>(?:\s*<li[^>]*data-list="ol">[\s\S]*?<\/li>)*)/g, '<ol class="ml-6 list-decimal space-y-2 my-4">$1</ol>')
    .replace(/^\s*---.*$/gim, '<div class="h-6"></div>')
    .replace(/\n\n/g, '<div class="h-4"></div>');
}

export default function LessonPage({ params }: LessonPageProps) {
  const resolvedParams = use(params);
  const lesson = LESSON_DATA[resolvedParams.lessonSlug] || LESSON_DATA["hola-mundo"];
  const isIntroLesson = resolvedParams.lessonSlug === "hola-mundo" || resolvedParams.lessonSlug === "que-es-php";
  const isTagsLesson = resolvedParams.lessonSlug === "la-consola-y-etiquetas-php";
  const isVariablesLesson = resolvedParams.lessonSlug === "variables-y-constantes";
  const isScalarTypesLesson = resolvedParams.lessonSlug === "tipos-de-datos-escalares";
  const isComparisonLesson = resolvedParams.lessonSlug === "operadores-de-comparacion";
  const isLogicLesson = resolvedParams.lessonSlug === "operadores-logicos";
  const isCommentsLesson = resolvedParams.lessonSlug === "comentarios-y-buenas-practicas";
  const isEchoPrintLesson = resolvedParams.lessonSlug === "echo-y-print";
  const isNullIssetLesson = resolvedParams.lessonSlug === "null-y-isset";
  const isIfElseLesson = resolvedParams.lessonSlug === "condicional-if-else";
  const isWhileLesson = resolvedParams.lessonSlug === "bucles-con-while";
  const isDoWhileLesson = resolvedParams.lessonSlug === "bucles-con-do-while";
  const isExpressionsLesson = resolvedParams.lessonSlug === "expresiones-y-declaraciones";
  const isForLesson = resolvedParams.lessonSlug === "bucles-con-for";
  const isSwitchMatchLesson = resolvedParams.lessonSlug === "switch-y-match";
  const isFirstFnLesson = resolvedParams.lessonSlug === "tu-primera-funcion";
  const isStrictTypesLesson = resolvedParams.lessonSlug === "parametros-y-tipado-estricto";
  const isNamedArgsLesson = resolvedParams.lessonSlug === "parametros-con-nombre";
  const isClosuresLesson = resolvedParams.lessonSlug === "funciones-anonimas-y-closures";
  const isArrowFnLesson = resolvedParams.lessonSlug === "funciones-flecha";
  const isScopeLesson = resolvedParams.lessonSlug === "scope-ambito-de-variables";
  const isArraysIntroLesson = resolvedParams.lessonSlug === "que-son-los-arrays";
  const isArrayPipelineLesson = resolvedParams.lessonSlug === "metodos-array-map-filter-reduce";
  const isForeachLesson = resolvedParams.lessonSlug === "iteracion-con-foreach";
  const isArraySearchLesson = resolvedParams.lessonSlug === "buscar-en-arrays";
  const isArraySortingLesson = resolvedParams.lessonSlug === "ordenar-arrays";
  const isArrayDestructuringLesson = resolvedParams.lessonSlug === "desestructuracion-de-arrays";

  return (
    <div className="max-w-7xl mx-auto py-2 sm:py-6 px-1 sm:px-6 space-y-6">
      {/* HEADER NAVIGATION & BREADCRUMBS */}
      <div className="flex flex-wrap items-center justify-between gap-2 sm:gap-4 border-b border-slate-800/80 pb-3 sm:pb-4">
        <div className="flex items-center gap-2 sm:gap-3 min-w-0">
          <Link
            href="/"
            className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-slate-900 hover:bg-slate-800 text-slate-300 hover:text-white text-xs font-semibold border border-slate-800 transition-colors shrink-0"
          >
            <ArrowLeft className="w-3.5 h-3.5 shrink-0" />
            <span className="sm:hidden">Temario</span>
            <span className="hidden sm:inline">Volver a la portada / Curso</span>
          </Link>

          <span className="text-slate-600 hidden sm:inline">•</span>

          <div className="hidden sm:flex items-center gap-1.5 text-xs font-mono text-[#A5B4FC] truncate">
            <span className="truncate">{lesson.moduleTitle}</span>
            <span className="hidden sm:inline">/</span>
            <span className="hidden sm:inline text-slate-400">Lección Interactiva</span>
          </div>
        </div>

        <div className="flex items-center gap-2 shrink-0">
          <span className="px-2.5 sm:px-3 py-1 rounded-full bg-indigo-500/20 text-indigo-300 text-xs font-mono font-bold border border-indigo-500/30 flex items-center gap-1.5">
            <Trophy className="w-3.5 h-3.5 text-amber-400 shrink-0" />
            <span>+{lesson.xpReward} XP</span>
          </span>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10">
        {/* CONTENIDO PRINCIPAL */}
        <div className="lg:col-span-8 xl:col-span-9 space-y-8 min-w-0">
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

          {/* GUÍA VISUAL HUMANA E INTELECTUAL (ANALOGÍA, DIAGRAMA, HISTORIA Y MOTOR) */}
          {isIntroLesson && <PhpIntroVisualGuide />}
          {isTagsLesson && <PhpTagsVisualGuide />}
          {isVariablesLesson && <PhpVariablesVisualGuide />}
          {isScalarTypesLesson && <PhpScalarTypesGuide />}
          {isComparisonLesson && <PhpComparisonGuide />}
          {isLogicLesson && <PhpLogicGuide />}
          {isCommentsLesson && <PhpCommentsGuide />}
          {isEchoPrintLesson && <PhpEchoPrintGuide />}
          {isNullIssetLesson && <PhpNullIssetGuide />}
          {isIfElseLesson && <PhpIfElseGuide />}
          {isWhileLesson && <PhpWhileGuide />}
          {isDoWhileLesson && <PhpDoWhileGuide />}
          {isExpressionsLesson && <PhpExpressionsGuide />}
          {isForLesson && <PhpForGuide />}
          {isSwitchMatchLesson && <PhpSwitchMatchGuide />}
          {isFirstFnLesson && <PhpFirstFunctionGuide />}
          {isStrictTypesLesson && <PhpStrictTypesGuide />}
          {isNamedArgsLesson && <PhpNamedArgsGuide />}
          {isClosuresLesson && <PhpClosuresGuide />}
          {isArrowFnLesson && <PhpArrowFunctionsGuide />}
          {isScopeLesson && <PhpScopeGuide />}
          {isArraysIntroLesson && <PhpArraysGuide />}
          {isArrayPipelineLesson && <PhpArrayPipelineGuide />}
          {isForeachLesson && <PhpForeachGuide />}
          {isArraySearchLesson && <PhpArraySearchGuide />}
          {isArraySortingLesson && <PhpArraySortingGuide />}
          {isArrayDestructuringLesson && <PhpArrayDestructuringGuide />}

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
              <div className="md:col-span-5 relative rounded-2xl overflow-hidden border border-emerald-500/30 bg-[#0b0f19] shadow-xl">
                <Image
                  src="/images/php-backend-firewall.jpg"
                  alt="Bóveda del servidor con bases de datos y credenciales protegidas tras un cortafuegos verde, enviando solo salida HTML limpia al navegador"
                  width={1280}
                  height={720}
                  className="w-full h-auto aspect-video object-cover object-center"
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
            <InteractiveQuiz
              key={resolvedParams.lessonSlug}
              questions={lesson.quizQuestions}
              xpReward={lesson.xpReward}
              lessonSlug={resolvedParams.lessonSlug}
            />
          </div>

          {/* EDITOR INTERACTIVO (playground.php) AL FINAL DEL CONTENIDO */}
          <div id="reto-practico" className="space-y-4 pt-8 border-t border-slate-800/80">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
              <div className="space-y-1">
                <div className="flex items-center gap-2">
                  <Terminal className="w-5 h-5 text-indigo-400 shrink-0" />
                  <h3 className="text-lg sm:text-2xl font-black text-white tracking-tight">
                    🎯 {lesson.challengeTitle}
                  </h3>
                </div>
                <p className="text-xs sm:text-sm text-slate-300 font-normal">
                  Escribe tu código dentro de <code className="text-indigo-300 font-mono">playground.php</code> y pulsa <strong>Ejecutar</strong> para evaluar tu solución.
                </p>
              </div>

              <span className="self-start sm:self-auto px-3 py-1 rounded-full bg-emerald-500/20 text-emerald-300 text-xs font-mono font-bold border border-emerald-500/30 shrink-0">
                🏆 +{lesson.xpReward} XP
              </span>
            </div>

            {/* CONSIGNA CLARA DEL RETO */}
            <div className="p-4 rounded-xl bg-slate-900/60 border border-slate-800 space-y-2">
              <span className="text-xs font-mono font-bold text-indigo-400 uppercase tracking-wider block">
                📋 Consigna para el alumno:
              </span>
              <p className="text-sm text-slate-200 leading-relaxed">
                {lesson.challengePrompt}
              </p>
              <div className="p-3 rounded-lg bg-slate-950 border border-slate-800 font-mono text-xs text-emerald-300 font-bold select-all break-words">
                {lesson.challengeExpected}
              </div>
              <p className="text-xs text-slate-400 font-normal">
                <em>💡 Consejo: {lesson.challengeHint}</em>
              </p>
            </div>

            <PHPPlayground
              initialCode={lesson.initialCode}
              solutionCode={lesson.solutionCode}
              expectedOutput={lesson.challengeExpected}
              challengeHint={lesson.challengeHint}
              xpReward={lesson.xpReward}
              lessonTitle={lesson.title}
              lessonSlug={resolvedParams.lessonSlug}
              nextLesson={lesson.nextLesson}
            />
          </div>

          {/* NAVEGACIÓN INFERIOR ANTERIOR / SIGUIENTE (MÓVIL Y DESKTOP) */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-6 border-t border-slate-800/80">
            <Link
              href={lesson.prevLesson?.href ?? "/"}
              className="flex flex-col gap-1 p-4 rounded-2xl bg-slate-900/60 hover:bg-slate-900 border border-slate-800 hover:border-slate-700 transition-colors"
            >
              <span className="text-[11px] font-mono text-slate-400 flex items-center gap-1">
                <ChevronLeft className="w-3.5 h-3.5" />
                <span>Anterior</span>
              </span>
              <span className="text-sm font-bold text-slate-200">
                {lesson.prevLesson?.title ?? "Inicio / Temario"}
              </span>
            </Link>

            <Link
              href={
                lesson.nextLesson
                  ? `/aprende/${lesson.nextLesson.moduleSlug}/${lesson.nextLesson.lessonSlug}`
                  : "/logros"
              }
              className="flex flex-col gap-1 sm:items-end p-4 rounded-2xl bg-indigo-950/40 hover:bg-indigo-950/60 border border-indigo-500/30 hover:border-indigo-400/50 transition-colors sm:text-right"
            >
              <span className="text-[11px] font-mono text-[#A5B4FC] flex items-center gap-1">
                <span>Siguiente</span>
                <ChevronRight className="w-3.5 h-3.5" />
              </span>
              <span className="text-sm font-bold text-white">
                {lesson.nextLesson?.title ?? "Ver tus Trofeos y Logros"}
              </span>
            </Link>
          </div>
        </div>

        {/* BARRA LATERAL DERECHA (SOLO DESKTOP) */}
        <div className="hidden lg:block lg:col-span-4 xl:col-span-3">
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
                      <span className={`w-1.5 h-1.5 rounded-full shrink-0 ${idx === 0 ? "bg-[#A5B4FC]" : "bg-slate-700"}`} />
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
                    href={lesson.prevLesson?.href ?? "/"}
                    className="font-medium text-slate-300 hover:text-[#A5B4FC] transition-colors block leading-snug"
                  >
                    {lesson.prevLesson?.title ?? "Inicio / Temario"}
                  </Link>
                </div>

                {/* SIGUIENTE */}
                <div className="space-y-0.5 pt-2">
                  <span className="text-[10px] font-semibold text-[#A5B4FC] uppercase tracking-wider block">
                    Siguiente →
                  </span>
                  <Link
                    href={
                      lesson.nextLesson
                        ? `/aprende/${lesson.nextLesson.moduleSlug}/${lesson.nextLesson.lessonSlug}`
                        : "/logros"
                    }
                    className="font-bold text-white hover:text-[#A5B4FC] transition-colors block leading-snug"
                  >
                    {lesson.nextLesson ? lesson.nextLesson.title : "Ver tus Trofeos y Logros"}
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
