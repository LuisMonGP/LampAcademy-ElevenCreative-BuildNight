# LampAcademy

![Banner de LampAcademy mostrando el camino de aprendizaje gamificado, onda de voz y la mascota](docs/assets/banner.jpg)

Asistente web de aprendizaje gamificado (desktop y móvil) construido para el **ElevenCreative BuildNight**. Combina rutas personalizadas por tema, micro-lecciones con quizzes, progreso por nodos y tutoría con voz mediante **ElevenLabs**.

## Características principales

- **Configuración inicial personalizada:** selección de la **Voz del Maestro IA** (ElevenLabs, OpenAI o Edge; tono Cálido, Enérgico o Sereno; velocidad `0.9x`, `1.0x` o `1.2x` con vista previa), perfil y edad, intereses y meta diaria de estudio.
- **Creación de rutas a medida:** genera un camino de aprendizaje para cualquier tema eligiendo entre **objetivo corto** o **meta larga**, con sugerencias basadas en los temas que vienes investigando y tus intereses.
- **Camino de aprendizaje interactivo:** nodos secuenciales (completados, lección activa, bloqueados y cofre de recompensa), anillo de meta diaria, racha y XP.
- **Micro-lecciones con quiz y voz:** preguntas con pistas guiadas que puedes escuchar con la voz elegida, retroalimentación inmediata y desbloqueo automático del siguiente nodo.
- **Biblioteca y logros:** separa las rutas activas de las completadas al 100%, guarda tu biblioteca personal y desbloquea medallas al avanzar.
- **Persistencia local:** guarda perfil, preferencias de voz, progreso y biblioteca en `localStorage` sin necesidad de registro.

## Stack

- **Frontend:** React, TypeScript, Vite y Tailwind CSS
- **Gestor de paquetes:** `pnpm`
- **Voz:** proxy `/api/tts` para ElevenLabs (con degradación automática a texto o voz del navegador si no hay API key)

## Instalación y uso local

Requiere Node.js y `pnpm`.

```bash
pnpm install
cp .env.example .env.local   # opcional, para activar síntesis de voz con ElevenLabs
pnpm dev
```

| Script | Descripción |
| :--- | :--- |
| `pnpm dev` | Inicia el servidor de desarrollo en `http://localhost:5173` |
| `pnpm typecheck` | Verifica tipos con TypeScript |
| `pnpm build` | Genera el build de producción en `dist/` |
| `pnpm preview` | Previsualiza el build de producción en local |

## Variables de entorno

Las credenciales nunca se guardan en el repositorio. Para habilitar voz con ElevenLabs en local, crea `.env.local` a partir de `.env.example`:

```env
ELEVENLABS_API_KEY=
ELEVENLABS_VOICE_ID=
```

Si `ELEVENLABS_API_KEY` no está definida, la aplicación sigue funcionando con normalidad en modo texto.

## Estructura del proyecto

```text
api/               # Función serverless /api/tts para síntesis de voz
public/assets/     # Recursos estáticos
src/
  components/      # Layout responsive (sidebar/bottom nav), camino, progreso y voz
  data/            # Catálogo de intereses y rutas iniciales
  screens/         # Onboarding, Explorar IA, Ruta, Micro-lección, Biblioteca y Perfil
  services/        # Generador de roadmaps y cliente de voz
  state/           # Estado global y persistencia en localStorage
  types/           # Tipos de dominio
web/               # Pantallas desktop de referencia
mobile/            # Pantallas móviles de referencia
```

## Sistema de diseño

- **Colores:** `amber-glow` (`#FFB830`), `success` (`#4ADE80`), fondo oscuro (`#121317`) y fondo claro (`#FAF8FE`).
- **Tipografía:** `Plus Jakarta Sans` (títulos), `Rubik` (texto y etiquetas), `Geist Mono` (métricas y contadores).
- **Iconografía:** `Material Symbols Outlined`.
- **Temas:** modo oscuro por defecto con cambio a modo claro.

## Próximos pasos

- Pestaña conversacional del agente de voz con ElevenLabs para practicar quizzes en diálogo continuo.
- Integración opcional de generación dinámica de rutas y quizzes con LLM.
