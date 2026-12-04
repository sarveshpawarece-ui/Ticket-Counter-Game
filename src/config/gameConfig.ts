import type { AvatarVariant, Difficulty, DifficultyConfig } from '../types/game';

export const INITIAL_LIVES = 3;
export const MAX_QUEUE_VISIBLE = 5;
export const BEST_SCORE_STORAGE_KEY = 'ticket_counter_best_score_v1';

export const DIFFICULTY_CONFIGS: Record<Difficulty, DifficultyConfig> = {
  easy: {
    label: 'Matinee (Easy)',
    description: 'Relaxed crowd, gentle anger rise, 8 customers.',
    angerPerSecond: 3.2,
    wrongAnswerPenalty: 18,
    pointsPerTicket: 100,
    customerCount: 8,
    badgeColor: '#22c55e',
  },
  medium: {
    label: 'Evening Show (Medium)',
    description: 'Balanced arcade pace, 10 customers.',
    angerPerSecond: 5.0,
    wrongAnswerPenalty: 24,
    pointsPerTicket: 150,
    customerCount: 10,
    badgeColor: '#f59e0b',
  },
  hard: {
    label: 'Premiere Night (Hard)',
    description: 'Impatient VIPs, fast anger meter, 12 customers.',
    angerPerSecond: 7.2,
    wrongAnswerPenalty: 30,
    pointsPerTicket: 220,
    customerCount: 12,
    badgeColor: '#ef4444',
  },
};

export const CUSTOMER_NAMES: string[] = [
  'Aarav',
  'Maya',
  'Leo',
  'Zoya',
  'Kabir',
  'Elena',
  'Rohan',
  'Nia',
  'Sam',
  'Tara',
  'Dev',
  'Chloe',
  'Omar',
  'Iris',
  'Vikram',
  'Ruby',
];

export const CUSTOMER_AVATARS: AvatarVariant[] = [
  'popcorn',
  'glasses',
  'cap',
  'beanie',
  'star',
  'headphones',
];

export const CUSTOMER_COLORS: string[] = [
  '#facc15', // yellow
  '#fb923c', // orange
  '#a855f7', // purple
  '#ec4899', // pink
  '#38bdf8', // sky
  '#4ade80', // mint
];

export function loadBestScore(): number {
  try {
    const raw = localStorage.getItem(BEST_SCORE_STORAGE_KEY);
    if (!raw) return 0;
    const parsed = Number.parseInt(raw, 10);
    return Number.isFinite(parsed) && parsed > 0 ? parsed : 0;
  } catch {
    return 0;
  }
}

export function saveBestScore(score: number): number {
  const current = loadBestScore();
  const next = Math.max(current, score);
  try {
    localStorage.setItem(BEST_SCORE_STORAGE_KEY, String(next));
  } catch {
    // Ignore storage quota / privacy mode errors
  }
  return next;
}
