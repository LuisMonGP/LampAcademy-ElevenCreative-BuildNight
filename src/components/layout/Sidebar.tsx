import type { AppTab, ThemeMode } from '../../types/domain';

interface SidebarProps {
  activeTab: AppTab;
  onSelectTab: (tab: AppTab) => void;
  streakDays: number;
  dailyGoalMinutes: number;
  theme: ThemeMode;
  onToggleTheme: () => void;
}

const NAV_ITEMS: { id: AppTab; label: string; icon: string }[] = [
  { id: 'path', label: 'Ruta', icon: 'route' },
  { id: 'explore', label: 'Explorar IA', icon: 'auto_awesome' },
  { id: 'roadmaps', label: 'Mis Roadmaps', icon: 'map' },
  { id: 'profile', label: 'Perfil/Logros', icon: 'emoji_events' },
];

export function Sidebar({
  activeTab,
  onSelectTab,
  streakDays,
  dailyGoalMinutes,
  theme,
  onToggleTheme,
}: SidebarProps) {
  return (
    <aside className="hidden lg:flex w-64 min-h-screen shrink-0 bg-light-surface-container-low dark:bg-dark-surface-container-low border-r border-light-outline-variant dark:border-dark-outline-variant p-lg flex-col justify-between sticky top-0 h-screen">
      <div className="flex flex-col gap-xl">
        <div className="flex items-center justify-between px-sm">
          <div className="flex items-center gap-sm">
            <span className="w-3 h-3 rounded-full bg-amber-glow" />
            <span className="font-headline text-headline-md text-light-on-surface dark:text-dark-on-surface">
              Lumi IA
            </span>
          </div>
          <button
            type="button"
            onClick={onToggleTheme}
            aria-label={theme === 'dark' ? 'Cambiar a modo claro' : 'Cambiar a modo oscuro'}
            className="w-8 h-8 rounded-full flex items-center justify-center bg-light-surface-container dark:bg-dark-surface-container text-light-on-surface-variant dark:text-dark-on-surface-variant border border-light-outline-variant dark:border-dark-outline-variant hover:border-amber-glow transition-colors duration-state-change"
          >
            <span className="material-symbols-outlined text-title-md" aria-hidden="true">
              {theme === 'dark' ? 'light_mode' : 'dark_mode'}
            </span>
          </button>
        </div>

        <nav aria-label="Navegación principal" className="flex flex-col gap-xs">
          {NAV_ITEMS.map((item) => {
            const active = activeTab === item.id;
            return (
              <button
                key={item.id}
                type="button"
                aria-current={active ? 'page' : undefined}
                onClick={() => onSelectTab(item.id)}
                className={
                  active
                    ? 'flex items-center gap-md px-md py-sm rounded-lg bg-amber-glow text-on-amber-glow text-left transition-colors duration-state-change'
                    : 'flex items-center gap-md px-md py-sm rounded-lg text-light-on-surface-variant dark:text-dark-on-surface-variant hover:bg-light-surface-container dark:hover:bg-dark-surface-container text-left transition-colors duration-state-change'
                }
              >
                <span
                  className="material-symbols-outlined text-headline-md"
                  aria-hidden="true"
                  style={active ? { fontVariationSettings: "'FILL' 1" } : undefined}
                >
                  {item.icon}
                </span>
                <span className="font-label text-label-lg">{item.label}</span>
              </button>
            );
          })}
        </nav>
      </div>

      <div className="p-md rounded-xl bg-light-surface-container dark:bg-dark-surface-container border border-light-outline-variant dark:border-dark-outline-variant flex items-center justify-between gap-sm">
        <div className="flex items-center gap-sm">
          <span
            className="material-symbols-outlined text-headline-md text-amber-glow"
            aria-hidden="true"
            style={{ fontVariationSettings: "'FILL' 1" }}
          >
            local_fire_department
          </span>
          <div className="flex flex-col">
            <span className="font-mono text-mono-md text-light-on-surface dark:text-dark-on-surface tabular-nums">
              {streakDays} días
            </span>
            <span className="font-body text-body-sm text-light-on-surface-variant dark:text-dark-on-surface-variant tabular-nums">
              {dailyGoalMinutes} min/día
            </span>
          </div>
        </div>
      </div>
    </aside>
  );
}
