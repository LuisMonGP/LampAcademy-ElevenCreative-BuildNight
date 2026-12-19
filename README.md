# LampAcademy

![Banner de LampAcademy: la mascota Lamp saludando junto al camino de aprendizaje, audio y logros](docs/assets/banner.jpg)

**Aprender cualquier cosa, un nodo a la vez.** LampAcademy (Lamp) es un asistente de aprendizaje gamificado de escritorio y móvil, construido para el **ElevenCreative BuildNight**. Elegís qué querés aprender y con qué objetivo, y la app te arma una ruta camino a los nodos: te habla con la **Voz del Maestro IA**, te evalúa con quizzes y te acompaña hasta completar cada meta.

## Cómo funciona

1. **Conocé a Lamp:** elegís tu **Voz del Maestro** (ElevenLabs, OpenAI o Edge — tono Cálido, Enérgico o Sereno, velocidad `0.9x` / `1.0x` / `1.2x`), tu perfil, intereses y meta diaria de estudio.
2. **Decí qué querés aprender:** un **objetivo corto** o una **meta larga**, y la app te sugiere temas a partir de lo que venís investigando.
3. **Caminá la ruta:** nodos secuenciales estilo Duolingo — completado, lección activa, bloqueado y cofre de recompensa — con anillo de meta diaria, racha y XP.
4. **Micro-lecciones con voz y quiz:** escuchás la pregunta, respondés, recibís feedback inmediato y desbloqueás el nodo siguiente.
5. **Biblioteca y logros:** las rutas activas y las completadas al 100% se guardan en tu biblioteca personal, junto a las medallas que vas desbloqueando.

## La Voz del Maestro IA

- **Proveedores:** ElevenLabs, OpenAI y Edge — el mismo asistente con distinto tono y ritmo.
- **Vista previa antes de elegir**, para que el maestro suene como querés.
- **Degradación limpia:** si no hay API key configurada, la app sigue funcionando en modo texto o con la voz del navegador (`/api/tts` responde 503 y la UI cae a texto).

## Stack

- **Frontend:** React, TypeScript, Vite y Tailwind CSS
- **Gestor de paquetes:** `pnpm`
- **Voz:** proxy `/api/tts` para ElevenLabs (con degradación automática a texto o voz del navegador si no hay API key)
- **Persistencia:** `localStorage` (sin registro)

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
web/               # Pantallas desktop de referencia (1a→6)
mobile/            # Pantallas móviles de referencia (1a→6)
```

## Sistema de diseño

- **Colores:** `amber-glow` (`#FFB830`), `success` (`#4ADE80`), fondo oscuro (`#121317`) y fondo claro (`#FAF8FE`).
- **Tipografía:** `Plus Jakarta Sans` (títulos), `Rubik` (texto y etiquetas), `Geist Mono` (métricas y contadores).
- **Iconografía:** `Material Symbols Outlined`.
- **Temas:** modo oscuro por defecto con cambio a modo claro.

## Próximos pasos

- Pestaña conversacional del agente de voz con ElevenLabs para practicar quizzes en diálogo continuo.
- Integración opcional de generación dinámica de rutas y quizzes con LLM.
- Sincronización con Supabase (auth + tablas de perfiles, rutas y progreso) manteniendo `localStorage` como fallback offline.

---

**Build Night · ElevenCreative** — hecho para aprender en compañía. 🪄
