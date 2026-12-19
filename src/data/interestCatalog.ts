export interface InterestItem {
  id: string;
  label: string;
  icon: string;
}

export const INTEREST_CATALOG: InterestItem[] = [
  { id: 'programacion', label: 'Programación', icon: 'code' },
  { id: 'negocios', label: 'Negocios', icon: 'trending_up' },
  { id: 'ciencias', label: 'Ciencias', icon: 'science' },
  { id: 'diseno', label: 'Diseño', icon: 'palette' },
  { id: 'idiomas', label: 'Idiomas', icon: 'translate' },
  { id: 'matematicas', label: 'Matemáticas', icon: 'calculate' },
  { id: 'historia', label: 'Historia', icon: 'history_edu' },
  { id: 'ia', label: 'Inteligencia Artificial', icon: 'psychology' },
];

export const DAILY_GOAL_OPTIONS = [
  { minutes: 10, label: 'Casual', description: '10 min/día · Constante y ligero' },
  { minutes: 20, label: 'Regular', description: '20 min/día · Ritmo recomendado' },
  { minutes: 30, label: 'Serio', description: '30 min/día · Progreso acelerado' },
  { minutes: 45, label: 'Intenso', description: '45 min/día · Modo examen' },
];

export const EDUCATION_LEVELS = [
  'Secundaria',
  'Preparatoria / Bachillerato',
  'Universidad',
  'Autodidacta / Profesional',
];
