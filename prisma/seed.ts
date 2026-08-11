import { PrismaClient, AchievementRarity } from "@prisma/client";

const prisma = new PrismaClient();

async function main() {
  console.log("🌱 Sembrando base de datos de Aprende PHP...");

  // 1. Módulos iniciales
  const moduloFundamentos = await prisma.module.upsert({
    where: { slug: "01-fundamentos" },
    update: {},
    create: {
      title: "Fundamentos de PHP 8.3",
      slug: "01-fundamentos",
      description: "Aprende sintaxis básica, variables, tipos de datos, condicionales y expresiones match.",
      orderIndex: 1,
    },
  });

  const moduloPoo = await prisma.module.upsert({
    where: { slug: "02-poo" },
    update: {},
    create: {
      title: "Programación Orientada a Objetos (POO)",
      slug: "02-poo",
      description: "Clases, Objetos, Constructor Promotion, Readonly Properties, Attributes y Enums.",
      orderIndex: 2,
    },
  });

  // 2. Lecciones iniciales
  await prisma.lesson.upsert({
    where: { slug: "hola-mundo" },
    update: {},
    create: {
      moduleId: moduloFundamentos.id,
      title: "¡Hola Elefante! Tu primer script",
      slug: "hola-mundo",
      contentMd: `
# 🐘 ¡Bienvenido a PHP 8.3!

PHP es uno de los lenguajes más populares del mundo para desarrollo web backend.

## Tu primer script

Para imprimir texto en la pantalla o consola en PHP utilizamos la instrucción \`echo\`:

\`\`\`php
<?php
echo "¡Hola Elefante!";
\`\`\`

### Desafío:
Modifica el código para imprimir **"¡Aprende PHP 8.3 es genial!"**.
      `,
      initialCode: `<?php\n// Modifica el mensaje a continuación:\necho "¡Hola mundo!";\n`,
      solutionCode: `<?php\necho "¡Aprende PHP 8.3 es genial!";\n`,
      xpReward: 25,
      orderIndex: 1,
    },
  });

  await prisma.lesson.upsert({
    where: { slug: "match-expression" },
    update: {},
    create: {
      moduleId: moduloFundamentos.id,
      title: "La poderosa expresión match",
      slug: "match-expression",
      contentMd: `
# ⚡ Expresión \`match\` en PHP 8+

La instrucción \`match\` es la evolución moderna del clásico \`switch\`. Retorna un valor directamente y realiza comparaciones estrictas (\`===\`).

\`\`\`php
<?php
$status = 200;

$mensaje = match ($status) {
    200 => "OK",
    404 => "No encontrado",
    500 => "Error de servidor",
    default => "Estado desconocido",
};

echo $mensaje;
\`\`\`
      `,
      initialCode: `<?php\n$nivel = "avanzado";\n\n$resultado = match ($nivel) {\n    "principiante" => "Iniciando el viaje 🐘",\n    "avanzado" => "¡Dominando PHP 8! 🚀",\n    default => "Nivel no identificado"\n};\n\necho $resultado;\n`,
      solutionCode: `<?php\n$nivel = "avanzado";\n$resultado = match ($nivel) {\n    "principiante" => "Iniciando el viaje 🐘",\n    "avanzado" => "¡Dominando PHP 8! 🚀",\n    default => "Nivel no identificado"\n};\necho $resultado;\n`,
      xpReward: 50,
      orderIndex: 2,
    },
  });

  // 3. Catálogo de Logros iniciales con badgeImageUrl
  const logros = [
    {
      code: "HOLA_ELEFANTE",
      title: "Hola Elefante",
      description: "Ejecuta y aprueba tu primer script de PHP en el playground.",
      badgeImageUrl: "/achievements/hola-elefante.png",
      category: "Fundamentos",
      rarity: AchievementRarity.BRONZE,
      xpReward: 25,
    },
    {
      code: "MATCH_MASTER",
      title: "Match Master",
      description: "Resuelve 5 ejercicios utilizando la expresión match de PHP 8.",
      badgeImageUrl: "/achievements/match-master.png",
      category: "PHP 8.x",
      rarity: AchievementRarity.BRONZE,
      xpReward: 50,
    },
    {
      code: "STRICT_TYPES",
      title: "Strict Types Hero",
      description: "Usa declare(strict_types=1); correctamente en 10 ejercicios.",
      badgeImageUrl: "/achievements/strict-types.png",
      category: "Buenas Prácticas",
      rarity: AchievementRarity.SILVER,
      xpReward: 100,
    },
    {
      code: "ENUM_ARCHITECT",
      title: "Enum Architect",
      description: "Crea un BackedEnum con métodos personalizados en el módulo de POO.",
      badgeImageUrl: "/achievements/enum-architect.png",
      category: "POO",
      rarity: AchievementRarity.SILVER,
      xpReward: 150,
    },
    {
      code: "FIBER_RUNNER",
      title: "Fiber Runner",
      description: "Completa la lección de concurrencia y asincronía con Fibers.",
      badgeImageUrl: "/achievements/fiber-runner.png",
      category: "Avanzado",
      rarity: AchievementRarity.GOLD,
      xpReward: 250,
    },
    {
      code: "STREAK_7D",
      title: "Incombustible 7D",
      description: "Mantén una racha ininterrumpida de aprendizaje durante 7 días.",
      badgeImageUrl: "/achievements/streak-7d.png",
      category: "Rachas",
      rarity: AchievementRarity.GOLD,
      xpReward: 300,
    },
    {
      code: "MAESTRO_PHP8",
      title: "Maestro de PHP 8",
      description: "Completa el 100% de los módulos de la plataforma y el proyecto final.",
      badgeImageUrl: "/achievements/maestro-php8.png",
      category: "Especial",
      rarity: AchievementRarity.DIAMOND,
      xpReward: 1000,
    },
    {
      code: "CLEAN_CODE_SECRET",
      title: "Código Limpio (Secreto)",
      description: "Resuelve una lección compleja en el primer intento sin pedir pistas al Tutor IA.",
      badgeImageUrl: "/achievements/clean-code.png",
      category: "Secreto",
      rarity: AchievementRarity.DIAMOND,
      xpReward: 500,
      secret: true,
    },
  ];

  for (const logro of logros) {
    await prisma.achievement.upsert({
      where: { code: logro.code },
      update: logro,
      create: logro,
    });
  }

  console.log("✅ Seed completado exitosamente.");
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
