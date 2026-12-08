export type GameScreenState = 'title' | 'playing' | 'paused' | 'gameover';

export type StageId = 1 | 2 | 3 | 4;

export type ResourceCategory = 'renewable' | 'nonrenewable';

export type ResourceIconKey =
  | 'sun'
  | 'wind'
  | 'water'
  | 'trees'
  | 'oil'
  | 'coal'
  | 'gas'
  | 'iron'
  | 'faucet'
  | 'lamp'
  | 'river'
  | 'forest'
  | 'trash'
  | 'recycle-sort'
  | 'recycle-collect'
  | 'recycle-clean'
  | 'recycle-new'
  | 'contour'
  | 'solar'
  | 'drip'
  | 'windbreak';

export interface LessonConfig {
  gameTitle: string;
  lessonTitle: string;
  subject: string;
  grade: string;
  teacherName: string;
  schoolName: string;
  customLogoDataUrl: string | null;
}

export interface ResourceItem {
  id: string;
  name: string;
  subtitle: string;
  category: ResourceCategory;
  icon: ResourceIconKey;
  fact: string;
}

export interface HazardOption {
  id: string;
  label: string;
  isCorrect: boolean;
  feedback: string;
}

export interface EcoHazard {
  id: string;
  title: string;
  problem: string;
  xPercent: number;
  yPercent: number;
  icon: ResourceIconKey;
  options: HazardOption[];
  fixedSummary: string;
}

export interface SequenceStep {
  id: string;
  correctOrder: number;
  title: string;
  detail: string;
  icon: ResourceIconKey;
}

export type ThreeRStrategy = 'reduce' | 'reuse' | 'recycle';

export interface ThreeRScenario {
  id: string;
  prompt: string;
  correctStrategy: ThreeRStrategy;
  explanation: string;
}

export interface CityImpact {
  environment: number;
  resources: number;
  cleanEnergy: number;
}

export interface CityDecisionOption {
  id: string;
  title: string;
  description: string;
  isOptimal: boolean;
  impact: CityImpact;
  feedback: string;
}

export interface CityScenario {
  id: string;
  title: string;
  situation: string;
  conceptTag: string;
  icon: ResourceIconKey;
  options: CityDecisionOption[];
}

export interface StageResult {
  stageId: StageId;
  completed: boolean;
  score: number;
  mistakes: number;
  stars: number;
}

export interface CityMetrics {
  environment: number;
  resources: number;
  cleanEnergy: number;
}

export interface SavedProgress {
  bestScore: number;
  bestStars: number;
  completedRuns: number;
}
