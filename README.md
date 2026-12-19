# Lumi — LampAcademy

![Banner de LampAcademy mostrando el camino de aprendizaje gamificado, onda de voz y la mascota](docs/assets/banner.jpg)

Aplicación web responsive de aprendizaje gamificado construida para el **ElevenCreative BuildNight**. Reutiliza las pantallas y tokens de diseño exportados desde Stitch (`web/` y `mobile/`) sobre React, TypeScript, Vite y Tailwind CSS.

El estado se guarda en `localStorage` bajo la clave `lumi.state.v1`, estructurado por `userId` para que hoy funcione con un perfil local único sin login y pueda crecer a múltiples perfiles más adelante.

## Qué incluye hoy

- **Onboarding en 4 pasos:** empieza en **Voz del Maestro IA** (proveedor ElevenLabs por defecto, OpenAI o Edge; tono Cálido, Enérgico o Sereno; velocidad 0.9x, 1.0x o 1.2x; vista previa con degradación a texto) y sigue con edad/perfil (`1a`), intereses (`1b`) y meta diaria (`1c`).
- **Creación de rutas (`Explorar IA`):** permite elegir entre **objetivo corto** (3 nodos) o **meta larga** (5 nodos) y sugiere temas a partir de lo que el usuario viene investigando y sus intereses. La generación vive detrás de la interfaz `RoadmapGenerator` en `src/services/roadmapGenerator.ts`, con plantillas determinísticas locales y un adaptador LLM opcional sin implementar.
- **Camino de aprendizaje (`Ruta`):** nodos secuenciales (completado, activo con Lumi, bloqueado y cofre de recompensa), anillo de meta diaria y acceso directo a recursos extra.
- **Micro-lecciones con quiz:** pregunta con pista de Lumi (con botón para escucharla usando la preferencia de voz guardada), opciones múltiples, suma de XP y minutos diarios, y desbloqueo automático del siguiente nodo.
- **Biblioteca y logros (`Mis Roadmaps` y `Perfil/Logros`):** separa las rutas en curso de las completadas al 100%, muestra medallas desbloqueadas y permite editar tanto el onboarding como la voz del maestro.
- **Proxy de voz ElevenLabs (`/api/tts`):** disponible en desarrollo por middleware de Vite (`vite.config.ts`) y en producción como función serverless de Vercel (`api/tts.ts`). Lee `ELEVENLABS_API_KEY` solo en servidor y devuelve `503 { "fallback": "text" }` si falta la clave.

## Cómo correrlo en local

Requiere Node.js y **pnpm** (no usar `npm` ni `yarn`).

```bash
git checkout feat/lumi-app
pnpm install
cp .env.example .env.local   # opcional, solo si vas a probar voz con ElevenLabs
pnpm dev
```

Scripts disponibles en `package.json`:

| Comando | Qué hace |
| :--- | :--- |
| `pnpm dev` | Levanta Vite en `http://localhost:5173` con el middleware `/api/tts` |
| `pnpm typecheck` | Corre `tsc --noEmit` en modo estricto |
| `pnpm build` | Genera el build de producción en `dist/` |
| `pnpm preview` | Sirve `dist/` en local |

## Variables de entorno

Las variables reales van en `.env.local` (ignorado por git) o en el panel del proveedor de hosting. `.env.example` solo trae nombres vacíos:

```env
ELEVENLABS_API_KEY=
ELEVENLABS_VOICE_ID=
```

Sin `ELEVENLABS_API_KEY`, la app funciona igual. Al probar una voz o pista, ElevenLabs degrada a modo texto y el proveedor `Edge` usa `speechSynthesis` del navegador cuando está disponible.

## Despliegue en Vercel

El repo ya incluye `vercel.json` (build con `pnpm`, salida en `dist/` y rewrites SPA que respetan `/api/*`) y la función `api/tts.ts`.

1. Importar `LuisMonGP/LampAcademy-ElevenCreative-BuildNight` en [vercel.com/new](https://vercel.com/new).
2. Elegir la rama `feat/lumi-app` (o mergear primero a `main` por PR).
3. Opcionalmente cargar `ELEVENLABS_API_KEY` y `ELEVENLABS_VOICE_ID` en **Project Settings → Environment Variables**.

## Estructura del repositorio

```text
api/
  tts.ts                       # Proxy serverless de ElevenLabs para Vercel
docs/
  verificacion-pendiente.md    # Checklist de pruebas pendientes en entorno con red
public/assets/
  lumi-mascot.png              # Mascota consolidada desde los exports de Stitch
src/
  components/
    layout/                    # AppShell, Sidebar (desktop), BottomNav (mobile), StatsHeader
    path/                      # PathNode, DailyGoalCard
    ui/                        # ProgressBar
    voice/                     # VoiceSettingsPanel (reutilizable en onboarding y perfil)
  data/                        # Catálogo de intereses y roadmaps semilla
  screens/                     # Onboarding, CreateRoadmap, LearningPath, MicroLesson, RoadmapsLibrary, Profile
  services/
    roadmapGenerator.ts        # Interfaz RoadmapGenerator + implementación local
    voice/voiceService.ts      # Cliente para /api/tts, speechSynthesis y fallback a texto
  state/                       # storage.ts (localStorage por userId) y AppContext.tsx
  types/domain.ts              # Tipos de dominio
web/                           # Pantallas desktop de referencia exportadas de Stitch (1a a 6)
mobile/                        # Pantallas mobile de referencia exportadas de Stitch (1a a 6)
```

## Sistema de diseño Lumi

Los tokens de `tailwind.config.ts` salen directamente de los `code.html` de Stitch:

- **Colores principales:** `amber-glow` (`#FFB830`), `success` (`#4ADE80`), `dark-background` (`#121317`), `light-background` (`#FAF8FE`).
- **Tipografía:** `Plus Jakarta Sans` (display/títulos), `Rubik` (cuerpo/labels), `Geist Mono` (números y badges).
- **Iconos:** `Material Symbols Outlined`.
- **Tema:** modo oscuro por defecto con cambio a modo claro desde el sidebar (desktop) o el header (mobile).

## Referencia de pantallas Stitch

Las carpetas `web/` y `mobile/` se mantienen intactas como referencia visual:

| Pantalla | Desktop (`web/`) | Mobile (`mobile/`) |
| :--- | :--- | :--- |
| Onboarding: Edad y Perfil | `1a._onboarding_edad_y_perfil_desktop/` | `1a._onboarding_edad_y_perfil/` |
| Onboarding: Intereses | `1b._onboarding_intereses_desktop/` | `1b._onboarding_intereses/` |
| Onboarding: Meta Diaria | `1c._onboarding_meta_diaria_desktop/` | `1c._onboarding_meta_diaria/` |
| Bienvenida IA y Creación de Ruta | `2._bienvenida_ia_y_creaci_n_de_ruta_desktop/` | `2._bienvenida_ia_y_creaci_n_de_ruta/` |
| Camino de Aprendizaje | `3._camino_de_aprendizaje_desktop/` | `3._camino_de_aprendizaje/` |
| Mis Roadmaps y Logros | `4._mis_roadmaps_y_logros_desktop/` | `4._mis_roadmaps_y_logros/` |
| Micro-lección Interactiva | `5._micro_lecci_n_interactiva_desktop/` | `5._micro_lecci_n_interactiva/` |
| Voz del Maestro IA | `6._voz_del_maestro_ia_desktop/` | `6._voz_del_maestro_ia/` |

## Pendientes

- **Verificación local con red:** la rama se preparó en un entorno sin DNS a `registry.npmjs.org`. Falta correr `pnpm install`, `pnpm typecheck`, `pnpm build`, el chequeo visual (`1280×800` y `390×844`) y la prueba de `/api/tts` detallados en [docs/verificacion-pendiente.md](docs/verificacion-pendiente.md).
- **Pestaña de voz del agente (ElevenLabs):** pendiente como módulo de cierre para conversación guiada por voz sobre quizzes y pistas.
