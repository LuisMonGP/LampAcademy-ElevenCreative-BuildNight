import { useMemo, useState } from 'react';
import { roadmapGenerator } from '../services/roadmapGenerator';
import { useAppState } from '../state/AppContext';
import type { RoadmapGoalType } from '../types/domain';

interface CreateRoadmapScreenProps {
  onRoadmapCreated: () => void;
}

export function CreateRoadmapScreen({ onRoadmapCreated }: CreateRoadmapScreenProps) {
  const { workspace, addRoadmap, recordResearchTopic } = useAppState();
  const [prompt, setPrompt] = useState('Cálculo integral: técnicas de integración y áreas');
  const [goalType, setGoalType] = useState<RoadmapGoalType>('short');

  const suggestions = useMemo(
    () => roadmapGenerator.suggestTopics(workspace.researchHistory, workspace.profile.interests),
    [workspace.researchHistory, workspace.profile.interests],
  );

  function handleGenerate() {
    const clean = prompt.trim();
    if (!clean) return;
    recordResearchTopic(clean);
    const roadmap = roadmapGenerator.generate({
      topic: clean,
      goalType,
      dailyGoalMinutes: workspace.profile.dailyGoalMinutes,
    });
    addRoadmap(roadmap);
    onRoadmapCreated();
  }

  return (
    <main className="flex-1 p-md sm:p-xl lg:p-2xl flex items-center justify-center">
      <div className="max-w-3xl w-full flex flex-col gap-xl">
        {/* Mascot + Friendly Speech Bubble */}
        <section className="flex flex-col sm:flex-row items-center gap-lg lg:gap-xl p-lg lg:p-xl rounded-xl bg-light-surface-container dark:bg-dark-surface-container border border-light-outline-variant dark:border-dark-outline-variant">
          <div className="relative shrink-0">
            <div className="w-28 h-28 lg:w-36 lg:h-36 rounded-full bg-light-surface-container-high dark:bg-dark-surface-container-high border-2 border-amber-glow/40 p-xs overflow-hidden flex items-center justify-center">
              <img
                src="/assets/lumi-mascot.png"
                alt="Lumi, tu compañero de aprendizaje IA"
                className="w-full h-full object-cover rounded-full"
              />
            </div>
            <span className="absolute -bottom-2 left-1/2 -translate-x-1/2 px-sm py-xs rounded-full bg-amber-glow text-on-amber-glow font-label text-label-sm whitespace-nowrap">
              Guía IA
            </span>
          </div>

          <div className="flex flex-col gap-sm text-center sm:text-left">
            <span className="font-label text-label-md text-amber-glow uppercase tracking-wider">
              Nuevo Roadmap
            </span>
            <h1 className="font-headline text-headline-md lg:text-headline-lg text-light-on-surface dark:text-dark-on-surface text-balance">
              &ldquo;¡Hola {workspace.profile.name}! ¿Qué tema vamos a dominar hoy?&rdquo;
            </h1>
          </div>
        </section>

        {/* Goal Type Selector: short objective vs long goal */}
        <section className="grid grid-cols-1 sm:grid-cols-2 gap-md">
          <button
            type="button"
            onClick={() => setGoalType('short')}
            className={
              goalType === 'short'
                ? 'p-md rounded-xl bg-light-surface-container-high dark:bg-dark-surface-container-high border-2 border-amber-glow flex items-center justify-between gap-sm text-left'
                : 'p-md rounded-xl bg-light-surface-container dark:bg-dark-surface-container border border-light-outline-variant dark:border-dark-outline-variant flex items-center justify-between gap-sm text-left'
            }
          >
            <div className="flex flex-col gap-xs">
              <span className="font-title text-title-md text-light-on-surface dark:text-dark-on-surface">
                Objetivo corto
              </span>
              <span className="font-body text-body-sm text-light-on-surface-variant dark:text-dark-on-surface-variant">
                3 nodos rápidos · Ideal para un repaso o examen
              </span>
            </div>
            <span className="material-symbols-outlined text-headline-md text-amber-glow" aria-hidden="true">
              bolt
            </span>
          </button>

          <button
            type="button"
            onClick={() => setGoalType('long')}
            className={
              goalType === 'long'
                ? 'p-md rounded-xl bg-light-surface-container-high dark:bg-dark-surface-container-high border-2 border-amber-glow flex items-center justify-between gap-sm text-left'
                : 'p-md rounded-xl bg-light-surface-container dark:bg-dark-surface-container border border-light-outline-variant dark:border-dark-outline-variant flex items-center justify-between gap-sm text-left'
            }
          >
            <div className="flex flex-col gap-xs">
              <span className="font-title text-title-md text-light-on-surface dark:text-dark-on-surface">
                Meta larga
              </span>
              <span className="font-body text-body-sm text-light-on-surface-variant dark:text-dark-on-surface-variant">
                5 nodos profundos · Dominio paso a paso
              </span>
            </div>
            <span className="material-symbols-outlined text-headline-md text-amber-glow" aria-hidden="true">
              flag
            </span>
          </button>
        </section>

        {/* Prompt Input & Suggestions */}
        <section className="flex flex-col gap-md">
          <label className="flex flex-col gap-sm">
            <span className="font-label text-label-lg text-light-on-surface-variant dark:text-dark-on-surface-variant">
              Escribe cualquier tema, materia o examen
            </span>
            <div className="flex flex-col gap-sm p-lg rounded-xl bg-light-surface-container dark:bg-dark-surface-container border-2 border-light-outline-variant dark:border-dark-outline-variant focus-within:border-amber-glow transition-colors duration-state-change ease-state-change">
              <div className="flex items-start gap-md">
                <span className="material-symbols-outlined text-headline-md text-amber-glow pt-xs" aria-hidden="true">
                  auto_awesome
                </span>
                <textarea
                  rows={3}
                  value={prompt}
                  onChange={(e) => setPrompt(e.target.value)}
                  placeholder="Ej. Cálculo integral, Fundamentos de Finanzas, SQL desde cero..."
                  className="w-full bg-transparent border-none p-0 text-body-lg text-light-on-surface dark:text-dark-on-surface placeholder:text-light-on-surface-variant dark:placeholder:text-dark-on-surface-variant focus:ring-0 resize-none"
                />
              </div>
              <div className="flex items-center justify-between pt-sm border-t border-light-outline-variant dark:border-dark-outline-variant">
                <span className="font-body text-body-sm text-light-on-surface-variant dark:text-dark-on-surface-variant">
                  Se adaptará automáticamente a sesiones de {workspace.profile.dailyGoalMinutes} min
                </span>
                <span className="font-mono text-body-sm text-amber-glow">
                  Voz: {workspace.profile.voice.provider}
                </span>
              </div>
            </div>
          </label>

          {/* AI Quick Suggestions based on researched topics & interests */}
          <div className="flex flex-col gap-sm">
            <span className="font-label text-label-md text-light-on-surface-variant dark:text-dark-on-surface-variant">
              Sugerencias según lo que vienes investigando e intereses
            </span>
            <div className="flex flex-wrap gap-sm">
              {suggestions.map((chip) => (
                <button
                  key={chip.label}
                  type="button"
                  onClick={() => {
                    setPrompt(chip.label);
                    recordResearchTopic(chip.label, chip.icon);
                  }}
                  className="inline-flex items-center gap-sm px-md py-sm rounded-full bg-light-surface-container-high dark:bg-dark-surface-container-high text-light-on-surface dark:text-dark-on-surface border border-light-outline-variant dark:border-dark-outline-variant hover:border-amber-glow transition-colors duration-state-change ease-state-change"
                >
                  <span className="material-symbols-outlined text-label-lg text-amber-glow" aria-hidden="true">
                    {chip.icon}
                  </span>
                  <span className="font-label text-label-md">{chip.label}</span>
                  {chip.source === 'history' && (
                    <span className="font-mono text-label-sm text-amber-glow">· reciente</span>
                  )}
                </button>
              ))}
            </div>
          </div>
        </section>

        {/* Primary CTA */}
        <div className="flex justify-end">
          <button
            type="button"
            disabled={!prompt.trim()}
            onClick={handleGenerate}
            className="w-full sm:w-auto inline-flex items-center justify-center gap-sm px-xl py-md rounded-xl bg-amber-glow text-on-amber-glow font-label disabled:opacity-50 transition-transform duration-state-change ease-state-change active:scale-95"
          >
            <span className="material-symbols-outlined text-title-md" aria-hidden="true">
              auto_awesome
            </span>
            <span className="font-label text-label-lg">Generar roadmap personalizado</span>
          </button>
        </div>
      </div>
    </main>
  );
}
