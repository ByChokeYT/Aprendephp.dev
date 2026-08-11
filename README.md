# 🐘 Aprende PHP — Plataforma Interactiva de Aprendizaje de PHP

Plataforma web moderna, gamificada e interactiva diseñada para aprender **PHP 8.x modernizado**, desde los fundamentos básicos hasta POO, patrones de diseño y frameworks como Laravel/Symfony. 

Inspirada en la arquitectura de plataformas de referencia como *aprendejavascript.dev*, adaptada para la enseñanza práctica de PHP con ejecución de código en vivo y seguimiento de progreso en tiempo real.

---

## 🚀 Arquitectura y Stack Tecnológico

### 1. Frontend y Estado
| Tecnología | Función y Detalle Técnico |
| :--- | :--- |
| **Next.js (App Router)** | Framework principal React con **SSR / SSG / ISR** para máximo rendimiento, SEO optimizado para lecciones públicas y carga ultra-rápida. |
| **React 19** | Biblioteca base para componentes interactivos, editor de código en cliente y gestión del estado de la lección. |
| **Tailwind CSS v4** | Framework CSS utility-first con diseño ultra-cuidadoso, modo oscuro nativo, gradientes pulidos y animaciones fluidas. |
| **Command Palette (`⌘K` / `Ctrl+K`)** | Buscador instantáneo de lecciones, temas y comandos rápidos implementado con `cmdk`. |
| **Monaco Editor / CodeMirror 6** | Editor de código incrustado con resaltado de sintaxis PHP 8.3+, autocompletado e indicación de errores en tiempo real. |
| **Zustand & TanStack Query** | Gestión de estado global ligero (preferencias del editor, lección activa) y caché eficiente de peticiones cliente-servidor. |
| **Zod** | Validación de esquemas en TypeScript para respuestas del editor, test cases de ejercicios y payloads de API. |
| **Framer Motion & Canvas Confetti** | Animaciones fluidas de interfaz, micro-interacciones y efectos de celebración al desbloquear logros o superar ejercicios. |

### 2. Backend, Base de Datos y Motor PHP
| Tecnología | Función y Detalle Técnico |
| :--- | :--- |
| **Supabase** | Backend-as-a-Service (BaaS) encargado de la base de datos PostgreSQL alojada, autenticación OAuth y tiempo real. |
| **Prisma ORM** | ORM con **tipado fuerte (Type-Safe)** para Node.js/TypeScript. Gestiona el esquema de PostgreSQL en Supabase, migraciones (`prisma migrate`) y consultas eficientes en Server Components y Server Actions. |
| **PostgreSQL** | Motor relacional en Supabase para almacenar usuarios, lecciones, progreso por capítulo, ejercicios completados y logros. |
| **Supabase Auth** | Autenticación con OAuth 2.0 (**Google** y **GitHub**). Gestión segura de sesiones mediante JWT en cookies HTTP-only. |
| **Row Level Security (RLS)** | Políticas a nivel de fila en PostgreSQL para aislar los datos del usuario, asegurando que cada estudiante solo lea/escriba su propio progreso. |
| **PHP Wasm (`@php-wasm/web`) + Web Workers** | Ejecución de PHP 8.3/8.4 en un **Web Worker aislado en segundo plano**, evitando bloquear la UI y permitiendo ejecución instantánea sin servidor. |

### 3. APIs, Inteligencia Artificial y Servicios Externos
| Servicio / Librería | Función |
| :--- | :--- |
| **Vercel AI SDK & OpenAI / Anthropic API** | **Tutor IA para PHP:** Asistente interactivo integrado en el editor que detecta errores de sintaxis/lógica y da pistas sin revelar la respuesta completa. |
| **Google & GitHub OAuth API** | Autenticación fluida con un solo clic. |
| **Dual-Preview Output (Terminal + Render HTML)** | Pestaña doble en el playground: consola `stdout/stderr` tradicional y vista previa en tiempo real de código HTML/CSS generado por PHP. |
| **Incrustación de Lecciones en Video** | Reproductor adaptativo (HLS/YouTube/Mux) integrado junto al panel de código. |

---

## 🗄️ Modelo de Datos y Esquema Prisma (`prisma/schema.prisma`)

Usar **Prisma ORM** junto con Supabase nos otorga autocompletado en TypeScript, validación de tipos en tiempo de compilación y migraciones ordenadas:

```prisma
datasource db {
  provider  = "postgresql"
  url       = env("DATABASE_URL")
  directUrl = env("DIRECT_URL")
}

generator client {
  provider = "prisma-client-js"
}

model User {
  id               String            @id @default(uuid())
  email            String            @unique
  fullName         String?
  avatarUrl        String?
  streakDays       Int               @default(0)
  createdAt        DateTime          @default(now())
  updatedAt        DateTime          @updatedAt
  progress         UserProgress[]
  achievements     UserAchievement[]

  @@map("users")
}

model Module {
  id          String   @id @default(uuid())
  title       String
  slug        String   @unique
  description String?
  orderIndex  Int
  lessons     Lesson[]

  @@map("modules")
}

model Lesson {
  id           String         @id @default(uuid())
  moduleId     String
  module       Module         @relation(fields: [moduleId], references: [id], onDelete: Cascade)
  title        String
  slug         String         @unique
  contentMd    String
  initialCode  String
  solutionCode String
  xpReward     Int            @default(10)
  orderIndex   Int
  userProgress UserProgress[]

  @@map("lessons")
}

model UserProgress {
  id          String   @id @default(uuid())
  userId      String
  user        User     @relation(fields: [userId], references: [id], onDelete: Cascade)
  lessonId    String
  lesson      Lesson   @relation(fields: [lessonId], references: [id], onDelete: Cascade)
  completed   Boolean  @default(false)
  completedAt DateTime @default(now())

  @@unique([userId, lessonId])
  @@map("user_progress")
}

enum AchievementRarity {
  BRONZE
  SILVER
  GOLD
  DIAMOND
}

model Achievement {
  id            String            @id @default(uuid())
  code          String            @unique
  title         String
  description   String
  badgeImageUrl String            // Ruta a la ilustración personalizada (ej: /achievements/hola-elefante.png)
  category      String
  rarity        AchievementRarity @default(BRONZE)
  xpReward      Int               @default(50)
  secret        Boolean           @default(false)
  users         UserAchievement[]

  @@map("achievements")
}

model UserAchievement {
  id            String      @id @default(uuid())
  userId        String
  user          User        @relation(fields: [userId], references: [id], onDelete: Cascade)
  achievementId String
  achievement   Achievement @relation(fields: [achievementId], references: [id], onDelete: Cascade)
  unlockedAt    DateTime    @default(now())

  @@unique([userId, achievementId])
  @@map("user_achievements")
}
```

---

## 🏆 Sistema de Logros y Trofeos (Ilustraciones y Badges Personalizados)

Los logros utilizan **imágenes e ilustraciones personalizadas** diseñadas a medida (ubicadas en `public/achievements/`), organizadas por niveles de rareza (**Bronce, Plata, Oro y Diamante**):

### 🏅 Catálogo de Trofeos

| Trofeo / Logro | Ilustración Badge | Rareza | Criterio de Desbloqueo | Recompensa XP |
| :--- | :--- | :---: | :--- | :---: |
| 🐘 **Hola Elefante** | `/achievements/hola-elefante.png` | 🥉 Bronce | Ejecutar y aprobar tu primer script de PHP en el playground. | `+25 XP` |
| ⚡ **Match Master** | `/achievements/match-master.png` | 🥉 Bronce | Resolver 5 ejercicios usando la expresión `match` de PHP 8. | `+50 XP` |
| 🛡️ **Strict Types Hero** | `/achievements/strict-types.png` | 🥈 Plata | Usar `declare(strict_types=1);` correctamente en 10 ejercicios. | `+100 XP` |
| 📦 **Enum Architect** | `/achievements/enum-architect.png` | 🥈 Plata | Crear un `BackedEnum` con métodos personalizados en el módulo de POO. | `+150 XP` |
| 🌀 **Fiber Runner** | `/achievements/fiber-runner.png` | 🥇 Oro | Completar la lección de concurrencia y asincronía con Fibers. | `+250 XP` |
| 🔥 **Incombustible 7D** | `/achievements/streak-7d.png` | 🥇 Oro | Mantener una racha ininterrumpida de aprendizaje durante 7 días. | `+300 XP` |
| 💎 **Maestro de PHP 8** | `/achievements/maestro-php8.png` | 💎 Diamante | Completar el 100% de los módulos de la plataforma y el proyecto final. | `+1000 XP` |
| 🤫 **Código Limpio (Secreto)** | `/achievements/clean-code.png` | 💎 Diamante | Resolver una lección compleja en el primer intento sin pedir pistas al Tutor IA. | `+500 XP` |

---

## 📂 Estructura del Proyecto

```text
aprende-php/
├── app/                        # Rutas de Next.js (App Router)
│   ├── (auth)/                 # Rutas de login / callback OAuth
│   ├── (dashboard)/            # Dashboard del estudiante, perfil y estadísticas
│   │   └── logros/             # Galería visual de trofeos e ilustraciones
│   │       └── page.tsx
│   ├── aprende/                # Visualizador de lecciones e interactivo
│   │   └── [moduleSlug]/
│   │       └── [lessonSlug]/
│   │           └── page.tsx
│   ├── api/                    # API Endpoints (Webhooks, Evaluador de PHP)
│   ├── layout.tsx              # Layout global con Providers y Command Palette
│   └── page.tsx                # Landing page de presentación
├── components/                 # Componentes UI reutilizables
│   ├── editor/                 # Editor de código PHP (Monaco / Wasm runner)
│   ├── achievements/           # Tarjetas de trofeos con Badge Images y modales
│   ├── navigation/             # Navbar, Sidebar de lecciones, Footer
│   ├── ui/                     # Botones, modales, badges, cmdk dialog
│   └── dashboard/              # Tarjetas de progreso, gráfico de racha, logros
├── content/                    # Lecciones en Markdown / MDX
│   ├── 01-fundamentos/
│   ├── 02-poo/
│   ├── 03-php-8-features/
│   └── 04-buenas-practicas/
├── lib/                        # Utilidades y configuración
│   ├── prisma.ts               # Cliente singleton de Prisma Client
│   ├── supabase/               # Clientes Supabase (Browser & Auth)
│   ├── php-runner/             # Wrapper de WebAssembly / Sandbox PHP
│   └── utils.ts
├── prisma/                     # Esquema e historial de migraciones
│   ├── schema.prisma           # Definición de modelos de datos
│   ├── seed.ts                 # Script de sembrado de lecciones y logros
│   └── migrations/             # Historial de migraciones SQL para Supabase
├── public/                     # Assets estáticos y diseño de trofeos
│   └── achievements/           # Ilustraciones / Insignias personalizadas (.png, .svg, .webp)
│       ├── hola-elefante.png
│       ├── match-master.png
│       ├── strict-types.png
│       ├── enum-architect.png
│       ├── fiber-runner.png
│       └── streak-7d.png
```

---

## 💡 Características Clave de la Plataforma

1. 💻 **Playground de PHP en vivo:** Prueba código PHP (variables, funciones, clases, Attributes, Enums, Match, Fiber, etc.) instantáneamente en el navegador.
2. 🎯 **Gamificación y Logros:** Sistema de experiencia (XP), rachas diarias (streaks) y medallas al completar módulos clave.
3. 🏆 **Galería de Trofeos:** Vista interactiva con trofeos de Bronce, Plata, Oro y Diamante con animaciones al desbloquearlos.
4. ⌘K **Command Palette:** Búsqueda rápida con atajos de teclado para saltar a cualquier lección o tema de PHP.
5. ⚡ **Prisma + Supabase:** Consultas 100% tipadas en TypeScript para el servidor y políticas Row Level Security (RLS) en Supabase para protección de datos.
6. 🌙 **Diseño Premium y Dark Mode:** Interfaz inspirada en las mejores plataformas de desarrollo web con Tailwind CSS.

---

## 🛠️ Instalación y Configuración Local

### 1. Clonar el repositorio e instalar dependencias

```bash
git clone https://github.com/tu-usuario/aprende-php.git
cd aprende-php
npm install
```

### 2. Variables de Entorno `.env.local`

Crea un archivo `.env.local` en la raíz del proyecto configurando la conexión directa y de pooling para Supabase:

```env
# Supabase Client Config (Auth & Frontend)
NEXT_PUBLIC_SUPABASE_URL="https://tu-proyecto.supabase.co"
NEXT_PUBLIC_SUPABASE_ANON_KEY="tu-anon-key-de-supabase"
SUPABASE_SERVICE_ROLE_KEY="tu-service-role-key"

# Prisma ORM Database Connections (Supabase Postgres)
# DATABASE_URL usa Transaction Connection Pooling (Puerto 6543)
DATABASE_URL="postgres://postgres.[ref]:[password]@aws-0-[region].pooler.supabase.com:6543/postgres?pgbouncer=true"

# DIRECT_URL usa la Conexión Directa para Migraciones DDL de Prisma (Puerto 5432)
DIRECT_URL="postgres://postgres.[ref]:[password]@aws-0-[region].pooler.supabase.com:5432/postgres"
```

### 3. Migraciones y Seed con Prisma

Para aplicar el esquema a Supabase y popular la base de datos con lecciones iniciales:

```bash
# Sincronizar / Migrar el esquema con Supabase
npx prisma migrate dev --name init

# Generar los tipos de Prisma Client
npx prisma generate

# (Opcional) Ejecutar el script de seed para insertar lecciones iniciales
npx prisma db seed

# (Opcional) Abrir la interfaz visual de Prisma Studio
npx prisma studio
```

### 4. Iniciar el servidor de desarrollo

```bash
npm run dev
```

Abre [http://localhost:3000](http://localhost:3000) en tu navegador para ver la aplicación funcionando.

---

## 📜 Licencia

Este proyecto está bajo la Licencia MIT. ¡Siéntete libre de contribuir y mejorar la plataforma de aprendizaje para toda la comunidad PHP! 🐘🚀
