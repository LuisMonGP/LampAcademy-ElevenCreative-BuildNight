interface DailyGoalCardProps {
  minutesToday: number;
  dailyGoalMinutes: number;
  currentNodeTitle: string;
  onExploreSuggestions: () => void;
}

export function DailyGoalCard({
  minutesToday,
  dailyGoalMinutes,
  currentNodeTitle,
  onExploreSuggestions,
}: DailyGoalCardProps) {
  const ratio = Math.min(1, dailyGoalMinutes > 0 ? minutesToday / dailyGoalMinutes : 0);
  const percent = Math.round(ratio * 100);
  const circumference = 94.2;
  const dashOffset = circumference * (1 - ratio);

  return (
    <aside className="lg:col-span-5 flex flex-col gap-lg">
      <section className="p-lg rounded-xl bg-light-surface-container dark:bg-dark-surface-container border border-light-outline-variant dark:border-dark-outline-variant flex items-center gap-lg">
        <div className="relative w-20 h-20 flex items-center justify-center shrink-0">
          <svg className="w-20 h-20 -rotate-90" viewBox="0 0 36 36">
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
              className={percent >= 100 ? 'text-success' : 'text-amber-glow'}
            />
          </svg>
          <span className="absolute font-mono text-mono-md text-light-on-surface dark:text-dark-on-surface tabular-nums">
            {percent}%
          </span>
        </div>
        <div className="flex flex-col gap-xs">
          <span className="font-title text-title-md text-light-on-surface dark:text-dark-on-surface">
            Meta diaria
          </span>
          <p className="font-body text-body-md text-light-on-surface-variant dark:text-dark-on-surface-variant tabular-nums text-balance">
            {minutesToday} de {dailyGoalMinutes} minutos completados hoy.
          </p>
        </div>
      </section>

      <section className="p-lg rounded-xl bg-light-surface-container-high dark:bg-dark-surface-container-high border border-amber-glow/40 flex flex-col gap-md">
        <div className="flex items-center gap-sm">
          <div className="w-10 h-10 rounded-full bg-amber-glow/15 text-amber-glow flex items-center justify-center shrink-0">
            <span className="material-symbols-outlined text-headline-md" aria-hidden="true">
              auto_awesome
            </span>
          </div>
          <h2 className="font-title text-title-md text-light-on-surface dark:text-dark-on-surface">
            Recursos extra de IA
          </h2>
        </div>
        <p className="font-body text-body-md text-light-on-surface-variant dark:text-dark-on-surface-variant">
          Ejercicios guiados y nuevas rutas sugeridas para dominar {currentNodeTitle}.
        </p>
        <button
          type="button"
          onClick={onExploreSuggestions}
          className="w-full inline-flex items-center justify-center gap-sm px-lg py-md rounded-xl bg-amber-glow text-on-amber-glow font-label active:scale-95 transition-transform duration-state-change"
        >
          <span className="font-label text-label-lg">Explorar sugerencias IA</span>
          <span className="material-symbols-outlined text-title-md" aria-hidden="true">
            arrow_forward
          </span>
        </button>
      </section>
    </aside>
  );
}
