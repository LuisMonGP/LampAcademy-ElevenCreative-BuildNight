import type { AppTab } from '../../types/domain';

interface BottomNavProps {
  activeTab: AppTab;
  onSelectTab: (tab: AppTab) => void;
}

const NAV_ITEMS: { id: AppTab; label: string; icon: string }[] = [
  { id: 'path', label: 'Ruta', icon: 'route' },
  { id: 'explore', label: 'Explorar IA', icon: 'auto_awesome' },
  { id: 'roadmaps', label: 'Mis Roadmaps', icon: 'map' },
  { id: 'profile', label: 'Perfil/Logros', icon: 'emoji_events' },
];

export function BottomNav({ activeTab, onSelectTab }: BottomNavProps) {
  return (
    <nav
      aria-label="Navegación principal móvil"
      className="lg:hidden fixed bottom-0 left-0 right-0 z-30 bg-light-surface-container-low dark:bg-dark-surface-container-low border-t border-light-outline-variant dark:border-dark-outline-variant"
    >
      <div className="max-w-md mx-auto grid grid-cols-4 py-sm px-xs">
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
                  ? 'flex flex-col items-center justify-center gap-xs py-xs text-amber-glow'
                  : 'flex flex-col items-center justify-center gap-xs py-xs text-light-on-surface-variant dark:text-dark-on-surface-variant'
              }
            >
              <span
                className="material-symbols-outlined text-headline-md"
                aria-hidden="true"
                style={active ? { fontVariationSettings: "'FILL' 1" } : undefined}
              >
                {item.icon}
              </span>
              <span className="font-label text-label-sm whitespace-nowrap">{item.label}</span>
            </button>
          );
        })}
      </div>
    </nav>
  );
}
