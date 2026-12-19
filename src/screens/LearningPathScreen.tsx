import { Fragment } from 'react';
import { DailyGoalCard } from '../components/path/DailyGoalCard';
import { PathNode, type PathNodeState } from '../components/path/PathNode';
import { useAppState } from '../state/AppContext';
import type { LessonNode } from '../types/domain';

interface LearningPathScreenProps {
  onStartLesson: (node: LessonNode) => void;
  onExploreSuggestions: () => void;
}

const NODE_OFFSETS = [
  '-translate-x-8 sm:-translate-x-10',
  'translate-x-6 sm:translate-x-8',
  'translate-x-6 sm:translate-x-8',
  '-translate-x-8 sm:-translate-x-10',
  'translate-x-2',
];

export function LearningPathScreen({
  onStartLesson,
  onExploreSuggestions,
}: LearningPathScreenProps) {
  const { workspace, activeRoadmap } = useAppState();
  const completedCount = activeRoadmap.nodes.filter((n) => n.completed).length;
  const firstPendingIndex = activeRoadmap.nodes.findIndex((n) => !n.completed);
  const currentNode =
    firstPendingIndex >= 0
      ? activeRoadmap.nodes[firstPendingIndex]
      : activeRoadmap.nodes[activeRoadmap.nodes.length - 1];

  return (
    <main className="flex-1 max-w-5xl w-full mx-auto p-md sm:p-lg lg:p-xl grid grid-cols-1 lg:grid-cols-12 gap-xl items-start">
      <div className="lg:col-span-7 flex flex-col gap-lg">
        <section className="p-md lg:p-lg rounded-xl bg-light-surface-container dark:bg-dark-surface-container border border-light-outline-variant dark:border-dark-outline-variant flex items-center justify-between gap-md">
          <div className="flex flex-col gap-xs">
            <span className="font-label text-label-sm text-amber-glow uppercase tracking-wider">
              {activeRoadmap.moduleLabel}
            </span>
            <h1 className="font-headline text-headline-md text-light-on-surface dark:text-dark-on-surface">
              {activeRoadmap.title}
            </h1>
          </div>
          <span className="font-mono text-mono-md text-light-on-surface-variant dark:text-dark-on-surface-variant tabular-nums">
            {completedCount}/{activeRoadmap.nodes.length}
          </span>
        </section>

        {firstPendingIndex === -1 && (
          <section className="p-md rounded-xl bg-light-surface-container-high dark:bg-dark-surface-container-high border border-success flex items-center gap-md">
            <span
              className="material-symbols-outlined text-headline-md text-success"
              aria-hidden="true"
              style={{ fontVariationSettings: "'FILL' 1" }}
            >
              verified
            </span>
            <div className="flex flex-col gap-xs">
              <span className="font-label text-label-lg text-success">
                ¡Ruta completada y guardada en tu biblioteca!
              </span>
              <span className="font-body text-body-sm text-light-on-surface-variant dark:text-dark-on-surface-variant">
                Puedes repasar cualquier nodo o crear una nueva ruta en Explorar IA.
              </span>
            </div>
          </section>
        )}

        <section className="relative flex flex-col items-center gap-lg py-md">
          {activeRoadmap.nodes.map((node, index) => {
            const state: PathNodeState = node.completed
              ? 'completed'
              : index === firstPendingIndex
                ? 'active'
                : 'locked';
            const offset = NODE_OFFSETS[index % NODE_OFFSETS.length];
            const connectorDone = node.completed;

            return (
              <Fragment key={node.id}>
                <PathNode
                  node={node}
                  state={state}
                  offsetClass={offset}
                  onStart={onStartLesson}
                />
                {index < activeRoadmap.nodes.length - 1 && (
                  <div
                    className={`w-1 h-6 rounded-full ${
                      connectorDone
                        ? 'bg-amber-glow'
                        : 'bg-light-surface-container-highest dark:bg-dark-surface-container-highest'
                    }`}
                  />
                )}
              </Fragment>
            );
          })}
        </section>
      </div>

      <DailyGoalCard
        minutesToday={workspace.minutesToday}
        dailyGoalMinutes={workspace.profile.dailyGoalMinutes}
        currentNodeTitle={currentNode?.title ?? activeRoadmap.title}
        onExploreSuggestions={onExploreSuggestions}
      />
    </main>
  );
}
