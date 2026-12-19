# LampAcademy — ElevenCreative BuildNight (Lumi Design System)

Web (desktop) and mobile design system and UI screens for **Lumi / LampAcademy**, exported from Stitch for the ElevenCreative BuildNight project.

## Repository Structure

- `web/` — Desktop web screens
- `mobile/` — Mobile screens

## Web Screens (`web/`)

| Folder | Screen | Entry File |
| :--- | :--- | :--- |
| `web/1a._onboarding_edad_y_perfil_desktop/` | Onboarding: Edad y Perfil (Desktop) | `code.html` |
| `web/1b._onboarding_intereses_desktop/` | Onboarding: Intereses (Desktop) | `code.html` |
| `web/1c._onboarding_meta_diaria_desktop/` | Onboarding: Meta Diaria (Desktop) | `code.html` |
| `web/2._bienvenida_ia_y_creaci_n_de_ruta_desktop/` | Bienvenida IA y Creación de Ruta (Desktop) | `code.html` (+ `images/image_1.png`) |
| `web/3._camino_de_aprendizaje_desktop/` | Camino de Aprendizaje (Desktop) | `code.html` (+ `images/image_1.png`) |
| `web/4._mis_roadmaps_y_logros_desktop/` | Mis Roadmaps y Logros (Desktop) | `code.html` |
| `web/5._micro_lecci_n_interactiva_desktop/` | Micro-lección Interactiva (Desktop) | `code.html` (+ `images/image_1.png`) |

## Mobile Screens (`mobile/`)

| Folder | Screen | Entry File |
| :--- | :--- | :--- |
| `mobile/1a._onboarding_edad_y_perfil/` | Onboarding: Edad y Perfil (Mobile) | `code.html` |
| `mobile/1b._onboarding_intereses/` | Onboarding: Intereses (Mobile) | `code.html` |
| `mobile/1c._onboarding_meta_diaria/` | Onboarding: Meta Diaria (Mobile) | `code.html` |
| `mobile/2._bienvenida_ia_y_creaci_n_de_ruta/` | Bienvenida IA y Creación de Ruta (Mobile) | `code.html` (+ `images/image_1.png`) |
| `mobile/3._camino_de_aprendizaje/` | Camino de Aprendizaje (Mobile) | `code.html` (+ `images/image_1.png`) |
| `mobile/4._mis_roadmaps_y_logros/` | Mis Roadmaps y Logros (Mobile) | `code.html` (+ `images/image_1.png`) |
| `mobile/5._micro_lecci_n_interactiva/` | Micro-lección Interactiva (Mobile) | `code.html` (+ `images/image_1.png`) |
| `mobile/image_7e8732.png/` | Reference Screen Asset | `screen.png` |

## Design Tokens Summary

Each `code.html` includes the embedded Tailwind CSS configuration (`tailwind.config`) with:
- **Theme**: Dark mode (`class="dark"`) and Light mode color tokens (`amber-glow: #FFB830`, `success: #4ADE80`, `dark-background: #121317`, `light-background: #FAF8FE`, surface containers, etc.).
- **Typography**: `Plus Jakarta Sans` (display/headline/title), `Rubik` (body/label), `Geist Mono` (mono).
- **Spacing & Radii**: `xs`–`2xl` spacing scale and `sm` (`12px`) to `xl` (`24px`) border radii.
