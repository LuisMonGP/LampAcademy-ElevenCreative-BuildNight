import type { Roadmap, ThemeMode } from '../../types/domain';

interface StatsHeaderProps {
  roadmaps: Roadmap[];
  activeRoadmap: Roadmap;
  onSelectRoadmap: (roadmapId: string) => void;
  streakDays: number;
  xp: number;
  minutesToday: number;
  dailyGoalMinutes: number;
  theme: ThemeMode;
  onToggleTheme: () => void;
}

export function StatsHeader({
  roadmaps,
  activeRoadmap,
  onSelectRoadmap,
  streakDays,
  xp,
  minutesToday,
  dailyGoalMinutes,
  theme,
  onToggleTheme,
}: StatsHeaderProps) {
  const ratio = Math.min(1, dailyGoalMinutes > 0 ? minutesToday / dailyGoalMinutes : 0);
  const circumference = 94.2;
  const dashOffset = circumference * (1 - ratio);

  return (
    <header className="sticky top-0 z-20 border-b border-light-outline-variant dark:border-dark-outline-variant bg-light-surface-container-low dark:bg-dark-surface-container-low px-md lg:px-xl py-md flex items-center justify-between gap-sm">
      <div className="relative flex items-center min-w-0">
        <select
          aria-label="Seleccionar roadmap activo"
          value={activeRoadmap.id}
          onChange={(e) => onSelectRoadmap(e.target.value)}
          className="appearance-none pr-8 pl-md py-xs lg:py-sm rounded-lg bg-light-surface-container-high dark:bg-dark-surface-container-high border border-light-outline-variant dark:border-dark-outline-variant font-label text-label-lg text-light-on-surface dark:text-dark-on-surface focus:border-amber-glow focus:ring-0 truncate max-w-[180px] sm:max-w-[260px]"
        >
          {roadmaps.map((roadmap) => (
            <option key={roadmap.id} value={roadmap.id}>
              {roadmap.title}
            </option>
          ))}
        </select>
        <span
          className="material-symbols-outlined text-title-md text-light-on-surface-variant dark:text-dark-on-surface-variant pointer-events-none absolute right-2"
          aria-hidden="true"
        >
          expand_more
        </span>
      </div>

      <div className="flex items-center gap-xs sm:gap-md shrink-0">
        <div className="inline-flex items-center gap-xs px-sm sm:px-md py-xs rounded-full bg-light-surface-container dark:bg-dark-surface-container">
          <span
            className="material-symbols-outlined text-title-md text-amber-glow"
            aria-hidden="true"
            style={{ fontVariationSettings: "'FILL' 1" }}
          >
            local_fire_department
          </span>
          <span className="font-mono text-mono-md text-light-on-surface dark:text-dark-on-surface tabular-nums">
            {streakDays}
            <span className="hidden sm:inline"> días</span>
          </span>
        </div>

        <div className="inline-flex items-center gap-xs px-sm sm:px-md py-xs rounded-full bg-light-surface-container dark:bg-dark-surface-container">
          <span
            className="material-symbols-outlined text-title-md text-amber-glow"
            aria-hidden="true"
            style={{ fontVariationSettings: "'FILL' 1" }}
          >
            bolt
          </span>
          <span className="font-mono text-mono-md text-light-on-surface dark:text-dark-on-surface tabular-nums">
            {xp.toLocaleString('en-US')}
            <span className="hidden sm:inline"> XP</span>
          </span>
        </div>

        <div
          className="hidden sm:inline-flex items-center gap-sm px-md py-xs rounded-full bg-light-surface-container dark:bg-dark-surface-container"
          aria-label={`Meta diaria: ${minutesToday} de ${dailyGoalMinutes} minutos`}
        >
          <span className="font-mono text-mono-md text-amber-glow tabular-nums">
            {minutesToday}/{dailyGoalMinutes} min hoy
          </span>
        </div>

        <div
          className="relative w-9 h-9 flex sm:hidden items-center justify-center"
          aria-label={`Meta diaria: ${minutesToday} de ${dailyGoalMinutes} minutos`}
        >
          <svg className="w-9 h-9 -rotate-90" viewBox="0 0 36 36">
            <circle
              cx="18"
              cy="18"
              r="15"
              fill="none"
              stroke="currentColor"
              strokeWidth="3"
              className="text-light-surface-container-highest dark:text-dark-surface-container-highest"
            />
            <circle
              cx="18"
              cy="18"
              r="15"
              fill="none"
              stroke="currentColor"
              strokeWidth="3"
              strokeDasharray={circumference}
              strokeDashoffset={dashOffset}
              strokeLinecap="round"
              className="text-amber-glow"
            />
          </svg>
          <span className="absolute font-mono text-label-sm text-light-on-surface dark:text-dark-on-surface tabular-nums">
            {minutesToday}m
          </span>
        </div>

        <button
          type="button"
          onClick={onToggleTheme}
          aria-label={theme === 'dark' ? 'Cambiar a modo claro' : 'Cambiar a modo oscuro'}
          className="lg:hidden w-8 h-8 rounded-full flex items-center justify-center bg-light-surface-container dark:bg-dark-surface-container text-light-on-surface-variant dark:text-dark-on-surface-variant border border-light-outline-variant dark:border-dark-outline-variant"
        >
          <span className="material-symbols-outlined text-title-md" aria-hidden="true">
            {theme === 'dark' ? 'light_mode' : 'dark_mode'}
          </span>
        </button>
      </div>
    </header>
  );
}
