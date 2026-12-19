import type { LessonNode } from '../../types/domain';

export type PathNodeState = 'completed' | 'active' | 'locked';

interface PathNodeProps {
  node: LessonNode;
  state: PathNodeState;
  offsetClass: string;
  onStart: (node: LessonNode) => void;
}

export function PathNode({ node, state, offsetClass, onStart }: PathNodeProps) {
  const isReward = node.kind === 'reward';

  if (state === 'active') {
    return (
      <div className="relative flex items-center justify-center w-full py-sm">
        <div className="absolute left-2 sm:left-10 flex flex-col items-center gap-xs">
          <div className="w-20 h-20 sm:w-24 sm:h-24 rounded-full bg-light-surface-container dark:bg-dark-surface-container border-2 border-amber-glow/50 overflow-hidden">
            <img
              src="/assets/lamp-mascot.png"
              alt="Lamp animándote en tu lección actual"
              className="w-full h-full object-cover"
            />
          </div>
        </div>

        <div className={`flex flex-col items-center gap-sm ${offsetClass}`}>
          <span className="px-md py-xs rounded-full bg-amber-glow text-on-amber-glow font-label text-label-md shadow-sm">
            Empezar
          </span>
          <button
            type="button"
            onClick={() => onStart(node)}
            aria-label={`Lección actual: ${node.title}`}
            className={
              isReward
                ? 'w-20 h-20 rounded-xl bg-amber-glow text-on-amber-glow ring-4 ring-amber-glow/30 flex items-center justify-center active:scale-95 transition-transform duration-state-change ease-state-change'
                : 'w-20 h-20 rounded-full bg-amber-glow text-on-amber-glow ring-4 ring-amber-glow/30 flex items-center justify-center active:scale-95 transition-transform duration-state-change ease-state-change'
            }
          >
            <span
              className="material-symbols-outlined text-display-md-mobile"
              aria-hidden="true"
              style={{ fontVariationSettings: "'FILL' 1" }}
            >
              {isReward ? 'redeem' : 'play_arrow'}
            </span>
          </button>
          <span className="font-title text-title-md text-amber-glow text-center max-w-[180px]">
            {node.title}
          </span>
        </div>
      </div>
    );
  }

  if (state === 'completed') {
    return (
      <div className={`flex flex-col items-center gap-xs ${offsetClass}`}>
        <button
          type="button"
          onClick={() => onStart(node)}
          aria-label={`Lección completada: ${node.title}`}
          className={
            isReward
              ? 'w-16 h-16 rounded-xl bg-success text-on-success flex items-center justify-center active:scale-95 transition-transform duration-state-change ease-state-change'
              : 'w-16 h-16 rounded-full bg-amber-glow text-on-amber-glow flex items-center justify-center active:scale-95 transition-transform duration-state-change ease-state-change'
          }
        >
          <span
            className="material-symbols-outlined text-headline-lg"
            aria-hidden="true"
            style={{ fontVariationSettings: "'FILL' 1" }}
          >
            {isReward ? 'verified' : 'check'}
          </span>
        </button>
        <span className="font-label text-label-md text-light-on-surface dark:text-dark-on-surface text-center max-w-[160px]">
          {node.title}
        </span>
      </div>
    );
  }

  return (
    <div className={`flex flex-col items-center gap-xs ${offsetClass}`}>
      <button
        type="button"
        disabled
        aria-label={`Lección bloqueada: ${node.title}`}
        className={
          isReward
            ? 'w-16 h-16 rounded-xl bg-light-surface-container-high dark:bg-dark-surface-container-high text-amber-glow border border-light-outline-variant dark:border-dark-outline-variant flex items-center justify-center opacity-80 cursor-not-allowed'
            : 'w-16 h-16 rounded-full bg-light-surface-container-high dark:bg-dark-surface-container-high text-light-on-surface-variant dark:text-dark-on-surface-variant border border-light-outline-variant dark:border-dark-outline-variant flex items-center justify-center opacity-75 cursor-not-allowed'
        }
      >
        <span className="material-symbols-outlined text-headline-md" aria-hidden="true">
          {isReward ? 'redeem' : 'lock'}
        </span>
      </button>
      <span className="font-label text-label-md text-light-on-surface-variant dark:text-dark-on-surface-variant text-center max-w-[160px]">
        {node.title}
      </span>
    </div>
  );
}
