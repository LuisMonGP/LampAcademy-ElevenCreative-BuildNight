import { useState } from 'react';
import { VoiceSettingsPanel } from '../components/voice/VoiceSettingsPanel';
import {
  DAILY_GOAL_OPTIONS,
  EDUCATION_LEVELS,
  INTEREST_CATALOG,
} from '../data/interestCatalog';
import { useAppState } from '../state/AppContext';
import type { OnboardingStep } from '../types/domain';

interface OnboardingScreenProps {
  onFinish: () => void;
}

const STEPS: OnboardingStep[] = ['voice', 'age', 'interests', 'daily-goal'];

export function OnboardingScreen({ onFinish }: OnboardingScreenProps) {
  const { workspace, updateProfile, updateVoicePreference, completeOnboarding } = useAppState();
  const { profile } = workspace;
  const [step, setStep] = useState<OnboardingStep>('voice');

  const stepIndex = STEPS.indexOf(step);
  const progressPct = ((stepIndex + 1) / STEPS.length) * 100;

  function toggleInterest(id: string) {
    const exists = profile.interests.includes(id);
    const next = exists
      ? profile.interests.filter((item) => item !== id)
      : [...profile.interests, id];
    updateProfile({ interests: next });
  }

  function handleComplete() {
    completeOnboarding();
    onFinish();
  }

  return (
    <div className="min-h-screen bg-light-surface dark:bg-dark-surface text-light-on-surface dark:text-dark-on-surface flex flex-col">
      <header className="border-b border-light-outline-variant dark:border-dark-outline-variant bg-light-surface-container-low dark:bg-dark-surface-container-low">
        <div className="max-w-5xl mx-auto px-md lg:px-xl py-md flex items-center gap-md">
          <div className="flex items-center gap-sm shrink-0">
            <span className="w-3 h-3 rounded-full bg-amber-glow" />
            <span className="font-headline text-title-md text-light-on-surface dark:text-dark-on-surface">
              Lamp IA
            </span>
          </div>

          <div className="flex-1 h-2.5 rounded-full bg-light-surface-container-high dark:bg-dark-surface-container-high overflow-hidden">
            <div
              className="h-full rounded-full bg-amber-glow transition-all duration-surface-enter"
              style={{ width: `${progressPct}%` }}
            />
          </div>

          <span className="font-mono text-mono-md text-light-on-surface-variant dark:text-dark-on-surface-variant tabular-nums shrink-0">
            Paso {stepIndex + 1}/{STEPS.length}
          </span>
        </div>
      </header>

      <main className="flex-1 max-w-5xl w-full mx-auto px-md lg:px-xl py-xl flex flex-col justify-center">
        {step === 'voice' && (
          <VoiceSettingsPanel
            value={profile.voice}
            onChange={updateVoicePreference}
            title="Voz del Maestro IA"
            subtitle="Antes de empezar, elige cómo te hablará Lamp durante tus sesiones y quizzes."
            primaryActionLabel="Continuar"
            onPrimaryAction={() => setStep('age')}
          />
        )}

        {step === 'age' && (
          <section className="max-w-xl w-full mx-auto flex flex-col gap-xl">
            <div className="flex flex-col gap-xs text-center">
              <h1 className="font-headline text-display-md-mobile lg:text-display-md text-light-on-surface dark:text-dark-on-surface">
                Cuéntanos sobre ti
              </h1>
              <p className="font-body text-body-lg text-light-on-surface-variant dark:text-dark-on-surface-variant">
                Adaptaremos las explicaciones y ejemplos a tu nivel y edad.
              </p>
            </div>

            <div className="p-lg rounded-xl bg-light-surface-container dark:bg-dark-surface-container border border-light-outline-variant dark:border-dark-outline-variant flex flex-col gap-lg">
              <label className="flex flex-col gap-xs">
                <span className="font-label text-label-lg text-light-on-surface-variant dark:text-dark-on-surface-variant">
                  ¿Cómo te llamamos?
                </span>
                <input
                  type="text"
                  value={profile.name}
                  onChange={(e) => updateProfile({ name: e.target.value })}
                  placeholder="Tu nombre"
                  className="px-md py-sm rounded-lg bg-light-surface-container-high dark:bg-dark-surface-container-high border border-light-outline-variant dark:border-dark-outline-variant text-body-lg text-light-on-surface dark:text-dark-on-surface focus:border-amber-glow focus:ring-0"
                />
              </label>

              <div className="flex items-center justify-between gap-md">
                <span className="font-label text-label-lg text-light-on-surface-variant dark:text-dark-on-surface-variant">
                  Edad
                </span>
                <div className="flex items-center gap-md">
                  <button
                    type="button"
                    aria-label="Disminuir edad"
                    onClick={() => updateProfile({ age: Math.max(8, profile.age - 1) })}
                    className="w-10 h-10 rounded-full bg-light-surface-container-high dark:bg-dark-surface-container-high border border-light-outline-variant dark:border-dark-outline-variant flex items-center justify-center"
                  >
                    <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                      remove
                    </span>
                  </button>
                  <span className="font-mono text-headline-lg text-amber-glow tabular-nums min-w-[3ch] text-center">
                    {profile.age}
                  </span>
                  <button
                    type="button"
                    aria-label="Aumentar edad"
                    onClick={() => updateProfile({ age: Math.min(99, profile.age + 1) })}
                    className="w-10 h-10 rounded-full bg-light-surface-container-high dark:bg-dark-surface-container-high border border-light-outline-variant dark:border-dark-outline-variant flex items-center justify-center"
                  >
                    <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                      add
                    </span>
                  </button>
                </div>
              </div>

              <div className="flex flex-col gap-sm">
                <span className="font-label text-label-lg text-light-on-surface-variant dark:text-dark-on-surface-variant">
                  Nivel actual
                </span>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-sm">
                  {EDUCATION_LEVELS.map((lvl) => {
                    const selected = profile.level === lvl;
                    return (
                      <button
                        key={lvl}
                        type="button"
                        onClick={() => updateProfile({ level: lvl })}
                        className={
                          selected
                            ? 'px-md py-sm rounded-lg bg-amber-glow text-on-amber-glow font-label text-label-lg text-left'
                            : 'px-md py-sm rounded-lg bg-light-surface-container-high dark:bg-dark-surface-container-high text-light-on-surface dark:text-dark-on-surface border border-light-outline-variant dark:border-dark-outline-variant font-label text-label-lg text-left'
                        }
                      >
                        {lvl}
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>

            <div className="flex items-center justify-between gap-md">
              <button
                type="button"
                onClick={() => setStep('voice')}
                className="inline-flex items-center gap-xs px-lg py-md rounded-xl bg-light-surface-container-high dark:bg-dark-surface-container-high text-light-on-surface dark:text-dark-on-surface border border-light-outline-variant dark:border-dark-outline-variant font-label text-label-lg"
              >
                <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                  arrow_back
                </span>
                <span>Atrás</span>
              </button>
              <button
                type="button"
                onClick={() => setStep('interests')}
                className="inline-flex items-center gap-xs px-xl py-md rounded-xl bg-amber-glow text-on-amber-glow font-label text-label-lg active:scale-95 transition-transform duration-state-change"
              >
                <span>Continuar</span>
                <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                  arrow_forward
                </span>
              </button>
            </div>
          </section>
        )}

        {step === 'interests' && (
          <section className="max-w-2xl w-full mx-auto flex flex-col gap-xl">
            <div className="flex flex-col gap-xs text-center">
              <h1 className="font-headline text-display-md-mobile lg:text-display-md text-light-on-surface dark:text-dark-on-surface">
                ¿Qué te interesa aprender?
              </h1>
              <p className="font-body text-body-lg text-light-on-surface-variant dark:text-dark-on-surface-variant">
                Elige uno o más temas para personalizar tus rutas sugeridas.
              </p>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-4 gap-md">
              {INTEREST_CATALOG.map((item) => {
                const selected = profile.interests.includes(item.id);
                return (
                  <button
                    key={item.id}
                    type="button"
                    aria-pressed={selected}
                    onClick={() => toggleInterest(item.id)}
                    className={
                      selected
                        ? 'p-md rounded-xl bg-amber-glow text-on-amber-glow border-2 border-amber-glow flex flex-col items-center justify-center gap-sm text-center transition-colors duration-state-change'
                        : 'p-md rounded-xl bg-light-surface-container dark:bg-dark-surface-container text-light-on-surface dark:text-dark-on-surface border border-light-outline-variant dark:border-dark-outline-variant hover:border-amber-glow flex flex-col items-center justify-center gap-sm text-center transition-colors duration-state-change'
                    }
                  >
                    <span
                      className={
                        selected
                          ? 'material-symbols-outlined text-headline-lg'
                          : 'material-symbols-outlined text-headline-lg text-amber-glow'
                      }
                      aria-hidden="true"
                      style={selected ? { fontVariationSettings: "'FILL' 1" } : undefined}
                    >
                      {item.icon}
                    </span>
                    <span className="font-label text-label-md">{item.label}</span>
                  </button>
                );
              })}
            </div>

            <div className="flex items-center justify-between gap-md">
              <button
                type="button"
                onClick={() => setStep('age')}
                className="inline-flex items-center gap-xs px-lg py-md rounded-xl bg-light-surface-container-high dark:bg-dark-surface-container-high text-light-on-surface dark:text-dark-on-surface border border-light-outline-variant dark:border-dark-outline-variant font-label text-label-lg"
              >
                <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                  arrow_back
                </span>
                <span>Atrás</span>
              </button>
              <button
                type="button"
                onClick={() => setStep('daily-goal')}
                disabled={profile.interests.length === 0}
                className="inline-flex items-center gap-xs px-xl py-md rounded-xl bg-amber-glow text-on-amber-glow font-label text-label-lg disabled:opacity-50 active:scale-95 transition-transform duration-state-change"
              >
                <span>Continuar</span>
                <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                  arrow_forward
                </span>
              </button>
            </div>
          </section>
        )}

        {step === 'daily-goal' && (
          <section className="max-w-xl w-full mx-auto flex flex-col gap-xl">
            <div className="flex flex-col gap-xs text-center">
              <h1 className="font-headline text-display-md-mobile lg:text-display-md text-light-on-surface dark:text-dark-on-surface">
                Elige tu meta diaria
              </h1>
              <p className="font-body text-body-lg text-light-on-surface-variant dark:text-dark-on-surface-variant">
                Puedes cambiarla cuando quieras desde tu perfil.
              </p>
            </div>

            <div className="grid grid-cols-1 gap-md">
              {DAILY_GOAL_OPTIONS.map((option) => {
                const selected = profile.dailyGoalMinutes === option.minutes;
                return (
                  <button
                    key={option.minutes}
                    type="button"
                    onClick={() => updateProfile({ dailyGoalMinutes: option.minutes })}
                    className={
                      selected
                        ? 'p-lg rounded-xl bg-light-surface-container-high dark:bg-dark-surface-container-high border-2 border-amber-glow flex items-center justify-between gap-md text-left'
                        : 'p-lg rounded-xl bg-light-surface-container dark:bg-dark-surface-container border border-light-outline-variant dark:border-dark-outline-variant flex items-center justify-between gap-md text-left hover:border-amber-glow/60'
                    }
                  >
                    <div className="flex flex-col gap-xs">
                      <span
                        className={
                          selected
                            ? 'font-title text-title-md text-amber-glow'
                            : 'font-title text-title-md text-light-on-surface dark:text-dark-on-surface'
                        }
                      >
                        {option.label}
                      </span>
                      <span className="font-body text-body-md text-light-on-surface-variant dark:text-dark-on-surface-variant">
                        {option.description}
                      </span>
                    </div>
                    <span className="font-mono text-headline-md text-amber-glow tabular-nums">
                      {option.minutes} min
                    </span>
                  </button>
                );
              })}
            </div>

            <div className="flex items-center justify-between gap-md">
              <button
                type="button"
                onClick={() => setStep('interests')}
                className="inline-flex items-center gap-xs px-lg py-md rounded-xl bg-light-surface-container-high dark:bg-dark-surface-container-high text-light-on-surface dark:text-dark-on-surface border border-light-outline-variant dark:border-dark-outline-variant font-label text-label-lg"
              >
                <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                  arrow_back
                </span>
                <span>Atrás</span>
              </button>
              <button
                type="button"
                onClick={handleComplete}
                className="inline-flex items-center gap-xs px-xl py-md rounded-xl bg-amber-glow text-on-amber-glow font-label text-label-lg active:scale-95 transition-transform duration-state-change"
              >
                <span>Comenzar mi ruta</span>
                <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                  arrow_forward
                </span>
              </button>
            </div>
          </section>
        )}
      </main>
    </div>
  );
}
