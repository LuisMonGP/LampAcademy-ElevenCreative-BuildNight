import { useState } from 'react';
import { voiceService } from '../../services/voice/voiceService';
import type { VoicePreference, VoiceProvider, VoiceSpeed, VoiceTone } from '../../types/domain';

interface VoiceSettingsPanelProps {
  value: VoicePreference;
  onChange: (next: VoicePreference) => void;
  title?: string;
  subtitle?: string;
  primaryActionLabel: string;
  onPrimaryAction: () => void;
  showSavedBanner?: boolean;
}

const PROVIDERS: {
  id: VoiceProvider;
  title: string;
  badge?: string;
  description: string;
  icon: string;
}[] = [
  {
    id: 'ElevenLabs',
    title: 'ElevenLabs',
    badge: 'HD · Recomendado',
    description: 'Voz ultra natural y expresiva · Latencia baja para diálogo',
    icon: 'record_voice_over',
  },
  {
    id: 'OpenAI',
    title: 'OpenAI',
    description: 'Tono cálido, fluido y conversacional en tiempo real',
    icon: 'auto_awesome',
  },
  {
    id: 'Edge',
    title: 'Edge',
    description: 'Voz neuronal ligera · Respuesta rápida y gratuita',
    icon: 'bolt',
  },
];

const TONES: { id: VoiceTone; icon: string }[] = [
  { id: 'Cálido', icon: 'favorite' },
  { id: 'Enérgico', icon: 'bolt' },
  { id: 'Sereno', icon: 'school' },
];

const SPEEDS: VoiceSpeed[] = [0.9, 1.0, 1.2];

const SAMPLE_TEXT =
  '¡Hola! Hoy dominaremos integrales por partes paso a paso con ejemplos claros.';

export function VoiceSettingsPanel({
  value,
  onChange,
  title = 'Voz del Maestro IA',
  subtitle = 'Selecciona el proveedor de síntesis de voz, el estilo y la velocidad de tu tutor Lumi.',
  primaryActionLabel,
  onPrimaryAction,
  showSavedBanner = false,
}: VoiceSettingsPanelProps) {
  const [playing, setPlaying] = useState(false);
  const [previewStatus, setPreviewStatus] = useState('Muestra de 4 s · Español');
  const [fallbackNotice, setFallbackNotice] = useState<string | null>(null);

  async function handleTogglePreview() {
    if (playing) {
      voiceService.stop();
      setPlaying(false);
      setPreviewStatus('Muestra de 4 s · Español');
      return;
    }

    setPlaying(true);
    setFallbackNotice(null);
    setPreviewStatus('Preparando vista previa...');
    const result = await voiceService.speak(SAMPLE_TEXT, value);

    if (result.mode === 'text') {
      setPlaying(false);
      setPreviewStatus('Modo texto activo');
      setFallbackNotice(
        result.message ?? 'Sin clave de voz disponible; degradando a modo texto.',
      );
      return;
    }

    setPreviewStatus(
      result.mode === 'audio' ? 'Reproduciendo muestra...' : 'Reproduciendo con voz local...',
    );
    window.setTimeout(() => {
      setPlaying(false);
      setPreviewStatus('Muestra de 4 s · Español');
    }, 4000);
  }

  return (
    <div className="flex flex-col gap-xl w-full">
      <header className="flex flex-col sm:flex-row sm:items-center justify-between gap-md">
        <div className="flex flex-col gap-xs">
          <h1 className="font-headline text-display-md-mobile lg:text-display-md text-light-on-surface dark:text-dark-on-surface text-balance">
            {title}
          </h1>
          <p className="font-body text-body-md lg:text-body-lg text-light-on-surface-variant dark:text-dark-on-surface-variant max-w-prose text-pretty">
            {subtitle}
          </p>
        </div>

        <button
          type="button"
          onClick={onPrimaryAction}
          className="inline-flex items-center justify-center gap-sm px-lg py-md rounded-xl bg-amber-glow text-on-amber-glow font-label transition-transform duration-state-change ease-state-change active:scale-95 shrink-0"
        >
          <span className="font-label text-label-lg">{primaryActionLabel}</span>
          <span className="material-symbols-outlined text-title-md" aria-hidden="true">
            arrow_forward
          </span>
        </button>
      </header>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-xl items-start">
        {/* Left: Providers */}
        <section className="lg:col-span-7 flex flex-col gap-md">
          <div className="flex items-center justify-between">
            <h2 className="font-headline text-headline-md text-light-on-surface dark:text-dark-on-surface">
              Proveedor de voz
            </h2>
            <span className="font-mono text-mono-md text-amber-glow tabular-nums">
              3 proveedores
            </span>
          </div>

          <div className="grid grid-cols-1 gap-md">
            {PROVIDERS.map((provider) => {
              const selected = value.provider === provider.id;
              return (
                <button
                  key={provider.id}
                  type="button"
                  onClick={() => {
                    voiceService.stop();
                    setPlaying(false);
                    setFallbackNotice(null);
                    onChange({ ...value, provider: provider.id });
                  }}
                  className={
                    selected
                      ? 'w-full text-left p-lg rounded-lg bg-light-surface-container-high dark:bg-dark-surface-container-high border-2 border-amber-glow flex items-center justify-between gap-md transition-colors duration-state-change ease-state-change'
                      : 'w-full text-left p-lg rounded-lg bg-light-surface-container dark:bg-dark-surface-container border border-light-outline-variant dark:border-dark-outline-variant flex items-center justify-between gap-md transition-colors duration-state-change ease-state-change hover:bg-light-surface-container-high dark:hover:bg-dark-surface-container-high'
                  }
                >
                  <div className="flex items-center gap-md">
                    <div
                      className={
                        selected
                          ? 'w-12 h-12 rounded-md bg-amber-glow text-on-amber-glow flex items-center justify-center shrink-0'
                          : 'w-12 h-12 rounded-md bg-light-surface-container-high dark:bg-dark-surface-container-high text-light-on-surface-variant dark:text-dark-on-surface-variant flex items-center justify-center shrink-0'
                      }
                    >
                      <span
                        className="material-symbols-outlined text-headline-md"
                        aria-hidden="true"
                        style={selected ? { fontVariationSettings: "'FILL' 1" } : undefined}
                      >
                        {provider.icon}
                      </span>
                    </div>
                    <div className="flex flex-col gap-xs">
                      <div className="flex flex-wrap items-center gap-sm">
                        <h3
                          className={
                            selected
                              ? 'font-title text-title-md text-amber-glow'
                              : 'font-title text-title-md text-light-on-surface dark:text-dark-on-surface'
                          }
                        >
                          {provider.title}
                        </h3>
                        {provider.badge && (
                          <span className="px-sm py-xs rounded-full bg-amber-glow text-on-amber-glow font-label text-label-sm">
                            {provider.badge}
                          </span>
                        )}
                      </div>
                      <p className="font-body text-body-md text-light-on-surface-variant dark:text-dark-on-surface-variant">
                        {provider.description}
                      </p>
                    </div>
                  </div>
                  <span
                    className={
                      selected
                        ? 'material-symbols-outlined text-headline-md text-amber-glow shrink-0'
                        : 'material-symbols-outlined text-headline-md text-light-on-surface-variant dark:text-dark-on-surface-variant shrink-0'
                    }
                    aria-hidden="true"
                    style={selected ? { fontVariationSettings: "'FILL' 1" } : undefined}
                  >
                    {selected ? 'check_circle' : 'radio_button_unchecked'}
                  </span>
                </button>
              );
            })}
          </div>
        </section>

        {/* Right: Live preview + Tone & Speed */}
        <aside className="lg:col-span-5 flex flex-col gap-lg">
          <section className="p-lg rounded-xl bg-light-surface-container dark:bg-dark-surface-container border border-light-outline-variant dark:border-dark-outline-variant flex flex-col gap-md">
            <div className="flex items-center gap-md">
              <div className="w-16 h-16 rounded-lg bg-light-surface-container-high dark:bg-dark-surface-container-high border border-amber-glow/40 overflow-hidden shrink-0">
                <img
                  src="/assets/lumi-mascot.png"
                  alt="Lumi maestro IA"
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="flex flex-col gap-xs">
                <span className="font-title text-title-md text-light-on-surface dark:text-dark-on-surface">
                  Vista previa de voz
                </span>
                <span className="font-mono text-mono-md text-amber-glow">
                  {value.provider} · {value.tone} · {value.speed.toFixed(1)}x
                </span>
              </div>
            </div>

            <p className="font-body text-body-md text-light-on-surface-variant dark:text-dark-on-surface-variant text-pretty">
              &ldquo;{SAMPLE_TEXT}&rdquo;
            </p>

            {fallbackNotice && (
              <p className="font-body text-body-sm text-amber-glow bg-light-surface-container-high dark:bg-dark-surface-container-high border border-amber-glow/30 rounded-lg px-md py-sm">
                {fallbackNotice}
              </p>
            )}

            <div className="flex items-center justify-between gap-md pt-sm border-t border-light-outline-variant dark:border-dark-outline-variant">
              <div className="flex items-center gap-xs text-amber-glow">
                <span className="material-symbols-outlined text-headline-md" aria-hidden="true">
                  graphic_eq
                </span>
                <span className="font-label text-label-md text-light-on-surface-variant dark:text-dark-on-surface-variant">
                  {previewStatus}
                </span>
              </div>
              <button
                type="button"
                onClick={handleTogglePreview}
                className="inline-flex items-center gap-xs px-md py-sm rounded-full bg-amber-glow text-on-amber-glow font-label active:scale-95 transition-transform duration-state-change ease-state-change shrink-0"
              >
                <span
                  className="material-symbols-outlined text-title-md"
                  aria-hidden="true"
                  style={{ fontVariationSettings: "'FILL' 1" }}
                >
                  {playing ? 'pause' : 'play_arrow'}
                </span>
                <span className="font-label text-label-md">
                  {playing ? 'Pausar' : 'Probar voz'}
                </span>
              </button>
            </div>
          </section>

          <section className="p-lg rounded-xl bg-light-surface-container dark:bg-dark-surface-container border border-light-outline-variant dark:border-dark-outline-variant flex flex-col gap-md">
            <h2 className="font-title text-title-md text-light-on-surface dark:text-dark-on-surface">
              Estilo y velocidad
            </h2>

            <div className="flex flex-wrap gap-sm">
              {TONES.map((tone) => {
                const selected = value.tone === tone.id;
                return (
                  <button
                    key={tone.id}
                    type="button"
                    aria-pressed={selected}
                    onClick={() => onChange({ ...value, tone: tone.id })}
                    className={
                      selected
                        ? 'inline-flex items-center gap-sm px-md py-sm rounded-full bg-amber-glow text-on-amber-glow border border-amber-glow transition-colors duration-state-change ease-state-change'
                        : 'inline-flex items-center gap-sm px-md py-sm rounded-full bg-light-surface-container dark:bg-dark-surface-container text-light-on-surface dark:text-dark-on-surface border border-light-outline-variant dark:border-dark-outline-variant transition-colors duration-state-change ease-state-change hover:bg-light-surface-container-high dark:hover:bg-dark-surface-container-high'
                    }
                  >
                    <span
                      className={
                        selected
                          ? 'material-symbols-outlined text-title-md'
                          : 'material-symbols-outlined text-title-md text-light-on-surface-variant dark:text-dark-on-surface-variant'
                      }
                      aria-hidden="true"
                      style={selected ? { fontVariationSettings: "'FILL' 1" } : undefined}
                    >
                      {tone.icon}
                    </span>
                    <span className="font-label text-label-lg">{tone.id}</span>
                  </button>
                );
              })}
            </div>

            <div className="pt-sm border-t border-light-outline-variant dark:border-dark-outline-variant flex items-center justify-between gap-sm">
              <div className="flex items-center gap-sm">
                <span
                  className="material-symbols-outlined text-title-md text-light-on-surface-variant dark:text-dark-on-surface-variant"
                  aria-hidden="true"
                >
                  speed
                </span>
                <span className="font-label text-label-lg text-light-on-surface dark:text-dark-on-surface">
                  Velocidad
                </span>
              </div>
              <div className="flex items-center gap-xs">
                {SPEEDS.map((speed) => {
                  const selected = value.speed === speed;
                  return (
                    <button
                      key={speed}
                      type="button"
                      onClick={() => onChange({ ...value, speed })}
                      className={
                        selected
                          ? 'px-sm py-xs rounded-full bg-amber-glow text-on-amber-glow font-mono text-mono-md tabular-nums'
                          : 'px-sm py-xs rounded-full bg-light-surface-container-high dark:bg-dark-surface-container-high text-light-on-surface-variant dark:text-dark-on-surface-variant font-mono text-mono-md tabular-nums'
                      }
                    >
                      {speed.toFixed(1)}x
                    </button>
                  );
                })}
              </div>
            </div>
          </section>

          {showSavedBanner && (
            <p className="font-body text-body-md text-success">
              Preferencia guardada para tus próximas micro-lecciones.
            </p>
          )}
        </aside>
      </div>
    </div>
  );
}
