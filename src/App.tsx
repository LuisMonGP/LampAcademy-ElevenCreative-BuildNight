export function App() {
  return (
    <main className="min-h-screen bg-light-surface dark:bg-dark-surface text-light-on-surface dark:text-dark-on-surface flex items-center justify-center p-lg">
      <section className="max-w-md w-full p-xl rounded-xl bg-light-surface-container dark:bg-dark-surface-container border border-light-outline-variant dark:border-dark-outline-variant flex flex-col items-center text-center gap-lg">
        <div className="w-24 h-24 rounded-full bg-light-surface-container-high dark:bg-dark-surface-container-high border-2 border-amber-glow/50 overflow-hidden">
          <img
            src="/assets/lumi-mascot.png"
            alt="Lumi"
            className="w-full h-full object-cover"
          />
        </div>

        <div className="flex flex-col gap-xs">
          <span className="font-label text-label-sm text-amber-glow uppercase tracking-wider">
            Módulo 1 · Bootstrap listo
          </span>
          <h1 className="font-display text-headline-lg text-light-on-surface dark:text-dark-on-surface">
            Lumi — LampAcademy
          </h1>
          <p className="font-body text-body-md text-light-on-surface-variant dark:text-dark-on-surface-variant">
            Vite, React, TypeScript y Tailwind CSS configurados con los tokens del sistema de diseño Lumi.
          </p>
        </div>

        <div className="w-full flex flex-wrap items-center justify-center gap-sm font-mono text-mono-md">
          <span className="px-md py-xs rounded-full bg-amber-glow text-on-amber-glow">
            #FFB830
          </span>
          <span className="px-md py-xs rounded-full bg-success text-on-success">
            #4ADE80
          </span>
          <span className="px-md py-xs rounded-full bg-dark-background text-dark-on-background border border-dark-outline-variant">
            #121317
          </span>
          <span className="px-md py-xs rounded-full bg-light-background text-light-on-background border border-light-outline-variant">
            #FAF8FE
          </span>
        </div>
      </section>
    </main>
  );
}

export default App;
