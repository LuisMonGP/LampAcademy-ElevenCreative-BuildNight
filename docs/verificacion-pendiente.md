# Verificación pendiente (sandbox local con red)

La sandbox remota donde se preparó la rama `feat/lumi-app` no tenía resolución DNS hacia `registry.npmjs.org`, por lo que `pnpm install` y los checks dependientes de `node_modules` quedaron diferidos.

## 1. Instalación y chequeos estáticos

```bash
git checkout feat/lumi-app
pnpm install
pnpm typecheck
pnpm test
pnpm build
```

## 2. Verificación visual responsive

```bash
pnpm dev
```

Abrir `http://localhost:5173` y verificar sin overflow horizontal ni cortes de layout:

- **Desktop (`1280×800`):** se muestra la sidebar izquierda (`w-64`), header superior con racha/XP/meta diaria y se oculta la barra inferior móvil.
- **Mobile (`390×844`):** se oculta la sidebar, se muestra el header sticky y la bottom nav fija de 4 pestañas (`Ruta`, `Explorar IA`, `Mis Roadmaps`, `Perfil/Logros`).
- **Onboarding completo:** Voz del Maestro IA (ElevenLabs/OpenAI/Edge, tono, velocidad, preview) → 1a (edad/perfil) → 1b (intereses) → 1c (meta diaria). Al recargar debe mantenerse en la app y no repetir el onboarding.
- **Flujo de aprendizaje:** crear ruta (objetivo corto vs meta larga), abrir nodo activo en el camino, responder quiz, comprobar suma de XP/minutos y desbloqueo del siguiente nodo. Al completar el 100%, confirmar que aparece en la biblioteca con insignia `verified`.

## 3. Prueba de voz con ElevenLabs (opcional)

Copiar `.env.example` a `.env.local` (ignorado por git) y completar la clave:

```bash
cp .env.example .env.local
# Editar .env.local y agregar:
# ELEVENLABS_API_KEY=tu_clave_real
# ELEVENLABS_VOICE_ID=tu_voice_id_opcional
pnpm dev
```

- Con `ELEVENLABS_API_KEY` configurada: el middleware de Vite (`/api/tts`) debe devolver `audio/mpeg` sin exponer la clave en el bundle de `dist/`.
- Sin `ELEVENLABS_API_KEY`: `/api/tts` debe responder `503` con `{ "fallback": "text" }` y la UI debe degradar con elegancia a modo texto (y/o SpeechSynthesis en proveedor `Edge`).
- Verificar que `git status` no incluya `.env.local` y que `grep -rn "ELEVENLABS_API_KEY" dist/` no devuelva resultados.
