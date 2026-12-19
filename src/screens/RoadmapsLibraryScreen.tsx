import { ProgressBar } from '../components/ui/ProgressBar';
import { useAppState } from '../state/AppContext';
import type { Roadmap } from '../types/domain';

interface RoadmapsLibraryScreenProps {
  onOpenRoadmap: (roadmapId: string) => void;
  onCreateNew: () => void;
}

function RoadmapCard({
  roadmap,
  completed,
  onOpen,
}: {
  roadmap: Roadmap;
  completed: boolean;
  onOpen: () => void;
}) {
  const done = roadmap.nodes.filter((n) => n.completed).length;
  const total = roadmap.nodes.length;
  const percent = total > 0 ? Math.round((done / total) * 100) : 0;

  return (
    <button
      type="button"
      onClick={onOpen}
      className="h-full p-lg rounded-xl bg-light-surface-container dark:bg-dark-surface-container border border-light-outline-variant dark:border-dark-outline-variant hover:border-amber-glow flex flex-col justify-between gap-md text-left transition-colors duration-state-change"
    >
      <header className="w-full flex items-center justify-between gap-sm">
        <div className="flex items-center gap-sm min-w-0">
          <span
            className={`material-symbols-outlined text-headline-md shrink-0 ${
              completed ? 'text-success' : 'text-amber-glow'
            }`}
            aria-hidden="true"
            style={completed ? { fontVariationSettings: "'FILL' 1" } : undefined}
          >
            {completed ? 'verified' : roadmap.icon}
          </span>
          <h3 className="font-title text-title-md text-light-on-surface dark:text-dark-on-surface truncate">
            {roadmap.title}
          </h3>
        </div>
        <span
          className={`font-mono text-mono-md tabular-nums shrink-0 ${
            completed ? 'text-success' : 'text-amber-glow'
          }`}
        >
          {percent}%
        </span>
      </header>
      <div className="w-full flex flex-col gap-sm">
        <ProgressBar percent={percent} variant={completed ? 'success' : 'amber'} />
        <p className="font-body text-body-sm text-light-on-surface-variant dark:text-dark-on-surface-variant tabular-nums">
          {done} de {total} nodos · {completed ? 'Completado' : roadmap.goalType === 'short' ? 'Objetivo corto' : 'Meta larga'}
        </p>
      </div>
    </button>
  );
}

export function RoadmapsLibraryScreen({
  onOpenRoadmap,
  onCreateNew,
}: RoadmapsLibraryScreenProps) {
  const { workspace, inProgressRoadmaps, completedRoadmaps } = useAppState();
  const unlockedBadges = workspace.badges.filter((b) => b.unlocked).length;

  return (
    <main className="flex-1 max-w-5xl w-full mx-auto p-md sm:p-xl lg:p-2xl flex flex-col gap-xl">
      <header className="flex flex-col sm:flex-row sm:items-center justify-between gap-md">
        <div className="flex flex-col gap-xs">
          <h1 className="font-headline text-display-md-mobile lg:text-display-md text-light-on-surface dark:text-dark-on-surface">
            Mis Roadmaps y Logros
          </h1>
          <p className="font-body text-body-md text-light-on-surface-variant dark:text-dark-on-surface-variant">
            {inProgressRoadmaps.length} en curso · {completedRoadmaps.length} en biblioteca · Racha de{' '}
            {workspace.streakDays} días · {workspace.xp.toLocaleString('en-US')} XP
          </p>
        </div>
        <button
          type="button"
          onClick={onCreateNew}
          className="inline-flex items-center justify-center gap-xs px-lg py-md rounded-xl bg-amber-glow text-on-amber-glow font-label active:scale-95 transition-transform duration-state-change shrink-0"
        >
          <span className="material-symbols-outlined text-title-md" aria-hidden="true">
            add
          </span>
          <span className="font-label text-label-lg">Crear nueva ruta</span>
        </button>
      </header>

      <section className="flex flex-col gap-md">
        <h2 className="font-headline text-headline-md text-light-on-surface dark:text-dark-on-surface">
          Mis Rutas Activas
        </h2>
        {inProgressRoadmaps.length === 0 ? (
          <p className="font-body text-body-md text-light-on-surface-variant dark:text-dark-on-surface-variant">
            No tienes rutas en progreso. ¡Crea una nueva desde Explorar IA!
          </p>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-3 gap-md items-stretch">
            {inProgressRoadmaps.map((roadmap) => (
              <RoadmapCard
                key={roadmap.id}
                roadmap={roadmap}
                completed={false}
                onOpen={() => onOpenRoadmap(roadmap.id)}
              />
            ))}
          </div>
        )}
      </section>

      <section className="flex flex-col gap-md">
        <div className="flex items-center justify-between">
          <h2 className="font-headline text-headline-md text-light-on-surface dark:text-dark-on-surface">
            Biblioteca de Rutas Completadas
          </h2>
          <span className="font-mono text-mono-md text-success tabular-nums">
            {completedRoadmaps.length}
          </span>
        </div>
        {completedRoadmaps.length === 0 ? (
          <p className="font-body text-body-md text-light-on-surface-variant dark:text-dark-on-surface-variant">
            Cada ruta que completes al 100% se guardará aquí automáticamente.
          </p>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-3 gap-md items-stretch">
            {completedRoadmaps.map((roadmap) => (
              <RoadmapCard
                key={roadmap.id}
                roadmap={roadmap}
                completed
                onOpen={() => onOpenRoadmap(roadmap.id)}
              />
            ))}
          </div>
        )}
      </section>

      <section className="flex flex-col gap-md">
        <div className="flex items-center justify-between">
          <h2 className="font-headline text-headline-md text-light-on-surface dark:text-dark-on-surface">
            Logros y Medallas
          </h2>
          <span className="font-mono text-mono-md text-amber-glow tabular-nums">
            {unlockedBadges}/{workspace.badges.length}
          </span>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-md items-stretch">
          {workspace.badges.map((badge) => (
            <div
              key={badge.id}
              title={badge.description}
              className={
                badge.unlocked
                  ? 'h-full p-md rounded-lg bg-light-surface-container dark:bg-dark-surface-container border border-amber-glow/50 flex flex-col items-center text-center gap-sm'
                  : 'h-full p-md rounded-lg bg-light-surface-container-low dark:bg-dark-surface-container-low border border-light-outline-variant dark:border-dark-outline-variant flex flex-col items-center text-center gap-sm'
              }
            >
              <div
                className={
                  badge.unlocked
                    ? 'w-12 h-12 rounded-full bg-amber-glow text-on-amber-glow flex items-center justify-center'
                    : 'w-12 h-12 rounded-full bg-light-surface-container-high dark:bg-dark-surface-container-high text-light-on-surface-variant dark:text-dark-on-surface-variant flex items-center justify-center'
                }
              >
                <span
                  className="material-symbols-outlined text-headline-md"
                  aria-hidden="true"
                  style={badge.unlocked ? { fontVariationSettings: "'FILL' 1" } : undefined}
                >
                  {badge.icon}
                </span>
              </div>
              <span
                className={
                  badge.unlocked
                    ? 'font-label text-label-md text-light-on-surface dark:text-dark-on-surface'
                    : 'font-label text-label-md text-light-on-surface-variant dark:text-dark-on-surface-variant'
                }
              >
                {badge.title}
              </span>
            </div>
          ))}
        </div>
      </section>
    </main>
  );
}
