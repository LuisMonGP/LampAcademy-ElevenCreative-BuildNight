import { useState } from 'react';
import { VoiceSettingsPanel } from '../components/voice/VoiceSettingsPanel';
import { useAppState } from '../state/AppContext';

interface ProfileScreenProps {
  onRestartOnboarding: () => void;
}

export function ProfileScreen({ onRestartOnboarding }: ProfileScreenProps) {
  const { workspace, updateVoicePreference, resetOnboarding } = useAppState();
  const [savedBanner, setSavedBanner] = useState(false);

  return (
    <main className="flex-1 max-w-5xl w-full mx-auto p-md sm:p-xl lg:p-2xl flex flex-col gap-xl">
      <section className="p-lg rounded-xl bg-light-surface-container dark:bg-dark-surface-container border border-light-outline-variant dark:border-dark-outline-variant flex flex-col sm:flex-row sm:items-center justify-between gap-md">
        <div className="flex items-center gap-md">
          <div className="w-16 h-16 rounded-full bg-light-surface-container-high dark:bg-dark-surface-container-high border-2 border-amber-glow/50 overflow-hidden shrink-0">
            <img
              src="/assets/lamp-mascot.png"
              alt="Avatar Lamp"
              className="w-full h-full object-cover"
            />
          </div>
          <div className="flex flex-col gap-xs">
            <h2 className="font-headline text-headline-md text-light-on-surface dark:text-dark-on-surface">
              {workspace.profile.name}
            </h2>
            <p className="font-body text-body-sm text-light-on-surface-variant dark:text-dark-on-surface-variant">
              {workspace.profile.age} años · {workspace.profile.level} · Meta diaria:{' '}
              {workspace.profile.dailyGoalMinutes} min
            </p>
          </div>
        </div>
        <button
          type="button"
          onClick={() => {
            resetOnboarding();
            onRestartOnboarding();
          }}
          className="inline-flex items-center justify-center gap-xs px-md py-sm rounded-xl bg-light-surface-container-high dark:bg-dark-surface-container-high text-light-on-surface dark:text-dark-on-surface border border-light-outline-variant dark:border-dark-outline-variant font-label text-label-md hover:border-amber-glow"
        >
          <span className="material-symbols-outlined text-title-md" aria-hidden="true">
            restart_alt
          </span>
          <span>Editar onboarding</span>
        </button>
      </section>

      <VoiceSettingsPanel
        value={workspace.profile.voice}
        onChange={(next) => {
          setSavedBanner(false);
          updateVoicePreference(next);
        }}
        primaryActionLabel="Guardar cambios"
        onPrimaryAction={() => setSavedBanner(true)}
        showSavedBanner={savedBanner}
      />
    </main>
  );
}
