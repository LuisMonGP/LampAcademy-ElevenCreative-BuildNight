import { INTEREST_CATALOG } from '../data/interestCatalog';
import type { LessonNode, ResearchTopic, Roadmap, RoadmapGoalType } from '../types/domain';

export interface GenerateRoadmapInput {
  topic: string;
  goalType: RoadmapGoalType;
  dailyGoalMinutes: number;
}

export interface SuggestedTopic {
  label: string;
  icon: string;
  source: 'history' | 'interest' | 'catalog';
}

export interface RoadmapGenerator {
  generate: (input: GenerateRoadmapInput) => Roadmap;
  suggestTopics: (history: ResearchTopic[], interests: string[]) => SuggestedTopic[];
}

function inferIcon(topic: string): string {
  const normalized = topic.toLowerCase();
  if (normalized.includes('cálc') || normalized.includes('calc') || normalized.includes('mate')) {
    return 'calculate';
  }
  if (normalized.includes('sql') || normalized.includes('dato') || normalized.includes('db')) {
    return 'database';
  }
  if (normalized.includes('finanz') || normalized.includes('econom')) return 'account_balance';
  if (normalized.includes('diseñ') || normalized.includes('ui') || normalized.includes('ux')) {
    return 'design_services';
  }
  if (normalized.includes('ia') || normalized.includes('inteligencia') || normalized.includes('ml')) {
    return 'psychology';
  }
  if (normalized.includes('código') || normalized.includes('python') || normalized.includes('react')) {
    return 'code';
  }
  return 'auto_awesome';
}

function buildSlug(topic: string): string {
  const base = topic
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '')
    .slice(0, 32);
  return `${base || 'ruta'}-${Date.now()}`;
}

function buildDeterministicNodes(topic: string, goalType: RoadmapGoalType, idPrefix: string): LessonNode[] {
  const shortTemplates = [
    {
      title: `Concepto clave de ${topic}`,
      prompt: `Al empezar con ${topic}, ¿cuál es el mejor primer paso?`,
      lampHint: 'Domina primero los fundamentos antes de avanzar a casos complejos.',
      options: [
        { id: 'a', label: 'Entender la idea central y un ejemplo simple', isCorrect: true },
        { id: 'b', label: 'Memorizar fórmulas aisladas sin contexto', isCorrect: false },
        { id: 'c', label: 'Saltar directo al examen final', isCorrect: false },
      ],
      explanation: 'Comprender el concepto base acelera el aprendizaje práctico en todo el módulo.',
      xpReward: 25,
      estimatedMinutes: 4,
      kind: 'lesson' as const,
    },
    {
      title: `Práctica guiada`,
      prompt: `¿Qué estrategia consolida mejor lo aprendido en ${topic}?`,
      lampHint: 'La práctica activa supera a la relectura pasiva.',
      options: [
        { id: 'a', label: 'Leer dos veces sin hacer ejercicios', isCorrect: false },
        { id: 'b', label: 'Resolver mini-retos y explicar la solución', isCorrect: true },
        { id: 'c', label: 'Estudiar 5 horas seguidas una sola vez', isCorrect: false },
      ],
      explanation: 'Resolver problemas concretos refuerza la memoria a largo plazo.',
      xpReward: 30,
      estimatedMinutes: 5,
      kind: 'lesson' as const,
    },
  ];

  const longExtraTemplates = [
    {
      title: `Errores comunes`,
      prompt: `¿Por qué es útil revisar errores frecuentes al estudiar ${topic}?`,
      lampHint: 'Detectar trampas típicas ahorra tiempo en evaluaciones.',
      options: [
        { id: 'a', label: 'Permite corregir modelos mentales temprano', isCorrect: true },
        { id: 'b', label: 'No aporta valor práctico', isCorrect: false },
        { id: 'c', label: 'Solo sirve para expertos', isCorrect: false },
      ],
      explanation: 'Analizar un error evita repetirlo en ejercicios más avanzados.',
      xpReward: 30,
      estimatedMinutes: 5,
      kind: 'lesson' as const,
    },
    {
      title: `Aplicación real`,
      prompt: `¿Cómo conectar ${topic} con un proyecto o caso real?`,
      lampHint: 'Relaciona el tema con un problema tangible de tu carrera o día a día.',
      options: [
        { id: 'a', label: 'Ignorando el contexto de uso', isCorrect: false },
        { id: 'b', label: 'Aplicándolo en un mini-caso medible', isCorrect: true },
        { id: 'c', label: 'Guardando apuntes sin practicar', isCorrect: false },
      ],
      explanation: 'Llevar el concepto a un caso real fija el aprendizaje en contexto.',
      xpReward: 35,
      estimatedMinutes: 6,
      kind: 'lesson' as const,
    },
  ];

  const selected =
    goalType === 'short' ? shortTemplates : [...shortTemplates, ...longExtraTemplates];

  const rewardNode: LessonNode = {
    id: `${idPrefix}-reward`,
    title: `Cofre · +${goalType === 'short' ? 100 : 150} XP`,
    kind: 'reward',
    completed: false,
    xpReward: goalType === 'short' ? 100 : 150,
    estimatedMinutes: 3,
    quiz: {
      prompt: `Reto final de ${topic}: ¿cuál es el hábito que mantiene tu progreso?`,
      lampHint: 'Piensa en constancia diaria de micro-sesiones.',
      options: [
        { id: 'a', label: 'Sesiones cortas y consistentes cada día', isCorrect: true },
        { id: 'b', label: 'Aplazar todo hasta el último día', isCorrect: false },
        { id: 'c', label: 'Cambiar de tema sin cerrar el actual', isCorrect: false },
      ],
      explanation: '¡Ruta dominada! La constancia diaria convierte metas largas en logros reales.',
      xpReward: goalType === 'short' ? 100 : 150,
      estimatedMinutes: 3,
    },
  };

  return [
    ...selected.map((tpl, index) => ({
      id: `${idPrefix}-${index + 1}`,
      title: tpl.title,
      kind: tpl.kind,
      completed: false,
      xpReward: tpl.xpReward,
      estimatedMinutes: tpl.estimatedMinutes,
      quiz: {
        prompt: tpl.prompt,
        lampHint: tpl.lampHint,
        options: tpl.options,
        explanation: tpl.explanation,
        xpReward: tpl.xpReward,
        estimatedMinutes: tpl.estimatedMinutes,
      },
    })),
    rewardNode,
  ];
}

export const localRoadmapGenerator: RoadmapGenerator = {
  generate({ topic, goalType, dailyGoalMinutes }) {
    const cleanTopic = topic.trim() || 'Nuevo tema';
    const id = buildSlug(cleanTopic);
    const shortTitle = cleanTopic.includes(':') ? cleanTopic.split(':')[0].trim() : cleanTopic;
    return {
      id,
      title: shortTitle,
      moduleLabel:
        goalType === 'short'
          ? `Objetivo corto · ${dailyGoalMinutes} min/día`
          : `Meta larga · ${dailyGoalMinutes} min/día`,
      icon: inferIcon(cleanTopic),
      goalType,
      topic: cleanTopic,
      createdAt: new Date().toISOString(),
      nodes: buildDeterministicNodes(shortTitle, goalType, id),
    };
  },

  suggestTopics(history, interests) {
    const seen = new Set<string>();
    const results: SuggestedTopic[] = [];

    const pushUnique = (label: string, icon: string, source: SuggestedTopic['source']) => {
      const key = label.trim().toLowerCase();
      if (!key || seen.has(key)) return;
      seen.add(key);
      results.push({ label: label.trim(), icon, source });
    };

    for (const item of history.slice(0, 3)) {
      pushUnique(item.query, item.icon, 'history');
    }

    for (const interestId of interests) {
      const catalogItem = INTEREST_CATALOG.find((c) => c.id === interestId);
      if (catalogItem) {
        pushUnique(`${catalogItem.label} esencial`, catalogItem.icon, 'interest');
      }
    }

    pushUnique('Cálculo integral', 'calculate', 'catalog');
    pushUnique('SQL desde cero', 'database', 'catalog');
    pushUnique('Fundamentos de Finanzas', 'account_balance', 'catalog');
    pushUnique('Sistemas de Diseño UI', 'design_services', 'catalog');

    return results.slice(0, 6);
  },
};

/**
 * Optional LLM adapter placeholder (not implemented in this phase).
 * Wire an API endpoint here later without changing UI components.
 */
export function createLlmRoadmapAdapter(): RoadmapGenerator {
  return {
    generate(input) {
      return localRoadmapGenerator.generate(input);
    },
    suggestTopics(history, interests) {
      return localRoadmapGenerator.suggestTopics(history, interests);
    },
  };
}

export const roadmapGenerator: RoadmapGenerator = localRoadmapGenerator;
