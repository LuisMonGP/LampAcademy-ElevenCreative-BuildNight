interface ProgressBarProps {
  percent: number;
  variant?: 'amber' | 'success';
  className?: string;
}

export function ProgressBar({ percent, variant = 'amber', className = '' }: ProgressBarProps) {
  const clamped = Math.max(0, Math.min(100, Math.round(percent)));
  const fillClass = variant === 'success' ? 'bg-success' : 'bg-amber-glow';

  return (
    <div
      className={`w-full h-2 rounded-full bg-light-surface-container-highest dark:bg-dark-surface-container-highest overflow-hidden ${className}`}
      role="progressbar"
      aria-valuenow={clamped}
      aria-valuemin={0}
      aria-valuemax={100}
    >
      <div
        className={`h-full rounded-full ${fillClass} transition-all duration-surface-enter`}
        style={{ width: `${clamped}%` }}
      />
    </div>
  );
}
