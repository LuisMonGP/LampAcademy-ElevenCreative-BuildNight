import { useState } from 'react';
import { ProgressBar } from '../components/ui/ProgressBar';
import { voiceService } from '../services/voice/voiceService';
import { useAppState } from '../state/AppContext';
import type { LessonNode, Roadmap } from '../types/domain';

interface MicroLessonScreenProps {
  roadmap: Roadmap;
  node: LessonNode;
  onExit: () => void;
  onComplete: () => void;
}

const OPTION_LETTERS = ['A', 'B', 'C', 'D'];

export function MicroLessonScreen({
  roadmap,
  node,
  onExit,
  onComplete,
}: MicroLessonScreenProps) {
  const { workspace, completeLessonNode } = useAppState();
  const [selectedId, setSelectedId] = useState<string>(node.quiz.options[0]?.id ?? '');
  const [checked, setChecked] = useState(false);
  const [voiceNote, setVoiceNote] = useState<string | null>(null);

  const selectedOption = node.quiz.options.find((opt) => opt.id === selectedId);
  const isCorrect = Boolean(selectedOption?.isCorrect);
  const nodeIndex = Math.max(
    0,
    roadmap.nodes.findIndex((n) => n.id === node.id),
  );
  const progressPct = ((nodeIndex + (checked && isCorrect ? 1 : 0.6)) / roadmap.nodes.length) * 100;

  async function handleSpeakHint() {
    setVoiceNote(null);
    const result = await voiceService.speak(node.quiz.lumiHint, workspace.profile.voice);
    if (result.mode === 'text') {
      setVoiceNote(result.message ?? 'Modo texto activo.');
    }
  }

  function handleCheckOrContinue() {
    if (!checked) {
      setChecked(true);
      if (isCorrect) {
        completeLessonNode(roadmap.id, node.id);
      }
      return;
    }

    if (isCorrect) {
      voiceService.stop();
      onComplete();
    } else {
      setChecked(false);
    }
  }

  return (
    <div className="min-h-screen flex flex-col bg-light-surface dark:bg-dark-surface text-light-on-surface dark:text-dark-on-surface">
      <header className="border-b border-light-outline-variant dark:border-dark-outline-variant bg-light-surface-container-low dark:bg-dark-surface-container-low">
        <div className="max-w-4xl mx-auto px-md lg:px-xl py-md flex items-center gap-md lg:gap-lg">
          <button
            type="button"
            onClick={() => {
              voiceService.stop();
              onExit();
            }}
            aria-label="Salir de la lección"
            className="inline-flex items-center justify-center w-10 h-10 rounded-full bg-light-surface-container-high dark:bg-dark-surface-container-high text-light-on-surface dark:text-dark-on-surface border border-light-outline-variant dark:border-dark-outline-variant shrink-0"
          >
            <span className="material-symbols-outlined text-headline-md" aria-hidden="true">
              close
            </span>
          </button>

          <ProgressBar percent={progressPct} variant={checked && isCorrect ? 'success' : 'amber'} />

          <div className="inline-flex items-center gap-xs px-md py-xs rounded-full bg-light-surface-container dark:bg-dark-surface-container shrink-0">
            <span
              className="material-symbols-outlined text-title-md text-amber-glow"
              aria-hidden="true"
              style={{ fontVariationSettings: "'FILL' 1" }}
            >
              bolt
            </span>
            <span className="font-mono text-mono-md text-light-on-surface dark:text-dark-on-surface tabular-nums">
              +{node.xpReward} XP
            </span>
          </div>
        </div>
      </header>

      <main className="flex-1 max-w-4xl w-full mx-auto px-md lg:px-xl py-lg lg:py-xl flex flex-col justify-between gap-xl">
        <div className="flex flex-col gap-lg">
          <div className="flex flex-wrap items-center justify-between gap-sm">
            <span className="font-label text-label-lg text-amber-glow">
              {roadmap.title} · Paso {nodeIndex + 1} de {roadmap.nodes.length}
            </span>
            <span className="font-mono text-mono-md text-light-on-surface-variant dark:text-dark-on-surface-variant tabular-nums">
              ~{node.estimatedMinutes} min restantes
            </span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-12 gap-xl items-start">
            {/* Left: Lumi hint + optional formula */}
            <div className="md:col-span-5 flex flex-col gap-md">
              <section className="p-lg rounded-xl bg-light-surface-container dark:bg-dark-surface-container border border-light-outline-variant dark:border-dark-outline-variant flex flex-col gap-md">
                <div className="flex items-center gap-md">
                  <div className="w-16 h-16 rounded-full bg-light-surface-container-high dark:bg-dark-surface-container-high border border-amber-glow/50 overflow-hidden shrink-0">
                    <img
                      src="/assets/lumi-mascot.png"
                      alt="Lumi dándote una pista"
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <div className="flex flex-col gap-xs">
                    <span className="font-label text-label-sm text-amber-glow uppercase tracking-wider">
                      Pista de Lumi
                    </span>
                    <p className="font-body text-body-md text-light-on-surface dark:text-dark-on-surface text-pretty">
                      {node.quiz.lumiHint}
                    </p>
                  </div>
                </div>

                <div className="flex items-center justify-between gap-sm pt-sm border-t border-light-outline-variant dark:border-dark-outline-variant">
                  <span className="font-mono text-label-sm text-light-on-surface-variant dark:text-dark-on-surface-variant">
                    {workspace.profile.voice.provider} · {workspace.profile.voice.tone}
                  </span>
                  <button
                    type="button"
                    onClick={handleSpeakHint}
                    className="inline-flex items-center gap-xs px-sm py-xs rounded-full bg-light-surface-container-high dark:bg-dark-surface-container-high text-amber-glow border border-amber-glow/40 font-label text-label-sm"
                  >
                    <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                      volume_up
                    </span>
                    <span>Escuchar pista</span>
                  </button>
                </div>

                {voiceNote && (
                  <p className="font-body text-body-sm text-amber-glow">{voiceNote}</p>
                )}
              </section>

              {node.quiz.formula && (
                <div className="p-xl rounded-xl bg-light-surface-container-low dark:bg-dark-surface-container-low border border-light-outline-variant dark:border-dark-outline-variant flex items-center justify-center text-center">
                  <span className="font-mono text-headline-lg lg:text-display-md text-light-on-surface dark:text-dark-on-surface">
                    {node.quiz.formula}
                  </span>
                </div>
              )}
            </div>

            {/* Right: Quiz prompt + options */}
            <section className="md:col-span-7 flex flex-col gap-md">
              <h1 className="font-headline text-headline-md lg:text-headline-lg text-light-on-surface dark:text-dark-on-surface text-balance">
                {node.quiz.prompt}
              </h1>

              <div className="grid grid-cols-1 gap-sm">
                {node.quiz.options.map((option, index) => {
                  const active = selectedId === option.id;
                  return (
                    <button
                      key={option.id}
                      type="button"
                      onClick={() => {
                        setSelectedId(option.id);
                        setChecked(false);
                      }}
                      className={
                        active
                          ? 'p-md rounded-xl bg-light-surface-container-high dark:bg-dark-surface-container-high border-2 border-amber-glow flex items-center justify-between gap-md text-left transition-colors duration-state-change'
                          : 'p-md rounded-xl bg-light-surface-container dark:bg-dark-surface-container border border-light-outline-variant dark:border-dark-outline-variant flex items-center justify-between gap-md text-left transition-colors duration-state-change hover:border-amber-glow/60'
                      }
                    >
                      <div className="flex items-center gap-md">
                        <span
                          className={
                            active
                              ? 'w-9 h-9 rounded-full bg-amber-glow text-on-amber-glow font-mono text-mono-md flex items-center justify-center shrink-0'
                              : 'w-9 h-9 rounded-full bg-light-surface-container-high dark:bg-dark-surface-container-high text-light-on-surface-variant dark:text-dark-on-surface-variant font-mono text-mono-md flex items-center justify-center shrink-0'
                          }
                        >
                          {OPTION_LETTERS[index] ?? option.id.toUpperCase()}
                        </span>
                        <span className="font-title text-title-md text-light-on-surface dark:text-dark-on-surface">
                          {option.label}
                        </span>
                      </div>
                      <span
                        className={
                          active
                            ? 'material-symbols-outlined text-headline-md text-amber-glow shrink-0'
                            : 'material-symbols-outlined text-headline-md text-light-on-surface-variant dark:text-dark-on-surface-variant shrink-0'
                        }
                        aria-hidden="true"
                        style={active ? { fontVariationSettings: "'FILL' 1" } : undefined}
                      >
                        {active ? 'check_circle' : 'radio_button_unchecked'}
                      </span>
                    </button>
                  );
                })}
              </div>

              {checked && (
                <div
                  className={
                    isCorrect
                      ? 'p-md rounded-xl bg-light-surface-container-high dark:bg-dark-surface-container-high border border-success flex items-center gap-md'
                      : 'p-md rounded-xl bg-light-surface-container-high dark:bg-dark-surface-container-high border border-dark-error flex items-center gap-md'
                  }
                >
                  <span
                    className={`material-symbols-outlined text-headline-md ${
                      isCorrect ? 'text-success' : 'text-dark-error'
                    }`}
                    aria-hidden="true"
                    style={{ fontVariationSettings: "'FILL' 1" }}
                  >
                    {isCorrect ? 'celebration' : 'error'}
                  </span>
                  <div className="flex flex-col gap-xs">
                    <span
                      className={`font-label text-label-lg ${
                        isCorrect ? 'text-success' : 'text-dark-error'
                      }`}
                    >
                      {isCorrect ? `¡Exacto! +${node.xpReward} XP` : 'Casi — intentémoslo otra vez'}
                    </span>
                    <p className="font-body text-body-sm text-light-on-surface dark:text-dark-on-surface">
                      {isCorrect
                        ? node.quiz.explanation
                        : `Pista de Lumi: ${node.quiz.lumiHint}`}
                    </p>
                  </div>
                </div>
              )}
            </section>
          </div>
        </div>

        <footer className="pt-lg border-t border-light-outline-variant dark:border-dark-outline-variant flex items-center justify-end">
          <button
            type="button"
            onClick={handleCheckOrContinue}
            className="w-full sm:w-auto inline-flex items-center justify-center gap-sm px-xl py-md rounded-xl bg-amber-glow text-on-amber-glow font-label transition-transform duration-state-change ease-state-change active:scale-95"
          >
            <span className="font-label text-label-lg">
              {!checked
                ? 'Comprobar respuesta'
                : isCorrect
                  ? 'Continuar al camino'
                  : 'Reintentar'}
            </span>
          </button>
        </footer>
      </main>
    </div>
  );
}
