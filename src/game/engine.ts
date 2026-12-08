import { DEFAULT_LESSON_CONFIG } from './content';
import type {
  CityImpact,
  CityMetrics,
  LessonConfig,
  ResourceCategory,
  SavedProgress,
  SequenceStep,
  StageId,
  StageResult,
} from './types';

export const PROGRESS_STORAGE_KEY = 'earth_guardians_progress_v1';
export const CONFIG_STORAGE_KEY = 'earth_guardians_lesson_config_v1';

export const INITIAL_CITY_METRICS: CityMetrics = {
  environment: 45,
  resources: 45,
  cleanEnergy: 45,
};

export function clampMetric(value: number, min = 0, max = 100): number {
  return Math.max(min, Math.min(max, Math.round(value)));
}

export function evaluateResourceSort(
  itemCategory: ResourceCategory,
  chosenCategory: ResourceCategory,
  currentStreak: number
): {
  isCorrect: boolean;
  pointsDelta: number;
  nextStreak: number;
} {
  if (itemCategory === chosenCategory) {
    const nextStreak = currentStreak + 1;
    const streakBonus = nextStreak >= 3 ? 5 : 0;
    return {
      isCorrect: true,
      pointsDelta: 15 + streakBonus,
      nextStreak,
    };
  }
  return {
    isCorrect: false,
    pointsDelta: 0,
    nextStreak: 0,
  };
}

export function moveSequenceItem(
  steps: SequenceStep[],
  fromIndex: number,
  toIndex: number
): SequenceStep[] {
  if (
    fromIndex < 0 ||
    toIndex < 0 ||
    fromIndex >= steps.length ||
    toIndex >= steps.length ||
    fromIndex === toIndex
  ) {
    return [...steps];
  }
  const copy = [...steps];
  const [moved] = copy.splice(fromIndex, 1);
  copy.splice(toIndex, 0, moved);
  return copy;
}

export function isSequenceOrderCorrect(steps: SequenceStep[]): boolean {
  if (steps.length === 0) return false;
  return steps.every((step, idx) => step.correctOrder === idx + 1);
}

export function applyCityDecision(
  current: CityMetrics,
  impact: CityImpact
): CityMetrics {
  return {
    environment: clampMetric(current.environment + impact.environment),
    resources: clampMetric(current.resources + impact.resources),
    cleanEnergy: clampMetric(current.cleanEnergy + impact.cleanEnergy),
  };
}

export function calculateCityOverallHealth(metrics: CityMetrics): number {
  return Math.round((metrics.environment + metrics.resources + metrics.cleanEnergy) / 3);
}

export function calculateStageStars(mistakes: number): number {
  if (mistakes <= 0) return 3;
  if (mistakes <= 2) return 2;
  return 1;
}

export function calculateMasteryRank(totalStars: number, maxStars = 12): {
  title: string;
  message: string;
} {
  const ratio = maxStars > 0 ? totalStars / maxStars : 0;
  if (ratio >= 0.9) {
    return {
      title: 'قائد حُماة الكوكب الذهبي',
      message: 'إتقان استثنائي لمفاهيم موارد الأرض وطرق الحفاظ عليها!',
    };
  }
  if (ratio >= 0.65) {
    return {
      title: 'مستكشف البيئة المتميّز',
      message: 'أداء رائع ووعي علمي قوي بحماية الموارد الطبيعية.',
    };
  }
  return {
    title: 'صديق الأرض الواعد',
    message: 'بداية جميلة! يمكنك إعادة اللعب لتحقيق النجوم الكاملة.',
  };
}

export function createInitialStageResults(): Record<StageId, StageResult> {
  return {
    1: { stageId: 1, completed: false, score: 0, mistakes: 0, stars: 0 },
    2: { stageId: 2, completed: false, score: 0, mistakes: 0, stars: 0 },
    3: { stageId: 3, completed: false, score: 0, mistakes: 0, stars: 0 },
    4: { stageId: 4, completed: false, score: 0, mistakes: 0, stars: 0 },
  };
}

export function summarizeRun(results: Record<StageId, StageResult>): {
  totalScore: number;
  totalStars: number;
  completedCount: number;
} {
  const list = Object.values(results);
  return {
    totalScore: list.reduce((sum, r) => sum + r.score, 0),
    totalStars: list.reduce((sum, r) => sum + r.stars, 0),
    completedCount: list.filter((r) => r.completed).length,
  };
}

export function loadSavedProgress(storage?: Pick<Storage, 'getItem'>): SavedProgress {
  const fallback: SavedProgress = { bestScore: 0, bestStars: 0, completedRuns: 0 };
  if (!storage) return fallback;
  try {
    const raw = storage.getItem(PROGRESS_STORAGE_KEY);
    if (!raw) return fallback;
    const parsed = JSON.parse(raw) as Partial<SavedProgress>;
    return {
      bestScore: typeof parsed.bestScore === 'number' ? Math.max(0, Math.round(parsed.bestScore)) : 0,
      bestStars: typeof parsed.bestStars === 'number' ? clampMetric(parsed.bestStars, 0, 12) : 0,
      completedRuns: typeof parsed.completedRuns === 'number' ? Math.max(0, Math.round(parsed.completedRuns)) : 0,
    };
  } catch {
    return fallback;
  }
}

export function saveRunProgress(
  previous: SavedProgress,
  totalScore: number,
  totalStars: number,
  storage?: Pick<Storage, 'setItem'>
): SavedProgress {
  const updated: SavedProgress = {
    bestScore: Math.max(previous.bestScore, Math.round(totalScore)),
    bestStars: Math.max(previous.bestStars, clampMetric(totalStars, 0, 12)),
    completedRuns: previous.completedRuns + 1,
  };
  if (storage) {
    try {
      storage.setItem(PROGRESS_STORAGE_KEY, JSON.stringify(updated));
    } catch {
      // Ignore storage quota errors in restricted sandboxes.
    }
  }
  return updated;
}

export function loadLessonConfig(storage?: Pick<Storage, 'getItem'>): LessonConfig {
  if (!storage) return { ...DEFAULT_LESSON_CONFIG };
  try {
    const raw = storage.getItem(CONFIG_STORAGE_KEY);
    if (!raw) return { ...DEFAULT_LESSON_CONFIG };
    const parsed = JSON.parse(raw) as Partial<LessonConfig>;
    return {
      gameTitle: typeof parsed.gameTitle === 'string' && parsed.gameTitle.trim() ? parsed.gameTitle.trim() : DEFAULT_LESSON_CONFIG.gameTitle,
      lessonTitle: typeof parsed.lessonTitle === 'string' && parsed.lessonTitle.trim() ? parsed.lessonTitle.trim() : DEFAULT_LESSON_CONFIG.lessonTitle,
      subject: typeof parsed.subject === 'string' && parsed.subject.trim() ? parsed.subject.trim() : DEFAULT_LESSON_CONFIG.subject,
      grade: typeof parsed.grade === 'string' && parsed.grade.trim() ? parsed.grade.trim() : DEFAULT_LESSON_CONFIG.grade,
      teacherName: typeof parsed.teacherName === 'string' ? parsed.teacherName.trim() : DEFAULT_LESSON_CONFIG.teacherName,
      schoolName: typeof parsed.schoolName === 'string' ? parsed.schoolName.trim() : DEFAULT_LESSON_CONFIG.schoolName,
      customLogoDataUrl: typeof parsed.customLogoDataUrl === 'string' && parsed.customLogoDataUrl.startsWith('data:image/')
        ? parsed.customLogoDataUrl
        : null,
    };
  } catch {
    return { ...DEFAULT_LESSON_CONFIG };
  }
}

export function saveLessonConfig(
  config: LessonConfig,
  storage?: Pick<Storage, 'setItem'>
): LessonConfig {
  const sanitized: LessonConfig = {
    gameTitle: config.gameTitle.trim() || DEFAULT_LESSON_CONFIG.gameTitle,
    lessonTitle: config.lessonTitle.trim() || DEFAULT_LESSON_CONFIG.lessonTitle,
    subject: config.subject.trim() || DEFAULT_LESSON_CONFIG.subject,
    grade: config.grade.trim() || DEFAULT_LESSON_CONFIG.grade,
    teacherName: config.teacherName.trim(),
    schoolName: config.schoolName.trim(),
    customLogoDataUrl:
      config.customLogoDataUrl && config.customLogoDataUrl.startsWith('data:image/')
        ? config.customLogoDataUrl
        : null,
  };
  if (storage) {
    try {
      storage.setItem(CONFIG_STORAGE_KEY, JSON.stringify(sanitized));
    } catch {
      // Ignore storage quota errors.
    }
  }
  return sanitized;
}
