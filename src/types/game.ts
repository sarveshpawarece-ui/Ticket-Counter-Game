export type Difficulty = 'easy' | 'medium' | 'hard';

export type Screen = 'home' | 'playing' | 'result';

export type CustomerStatus =
  | 'waiting'
  | 'being_served'
  | 'entering'
  | 'leaving_happy'
  | 'leaving_angry';

export type AvatarVariant =
  | 'popcorn'
  | 'glasses'
  | 'cap'
  | 'beanie'
  | 'star'
  | 'headphones';

export interface Customer {
  id: string;
  name: string;
  avatar: AvatarVariant;
  color: string;
  status: CustomerStatus;
  anger: number; // 0 to 100
  questionId: string;
}

export type DSATopic =
  | 'Stack'
  | 'Queue'
  | 'Array'
  | 'Linked List'
  | 'Searching'
  | 'Sorting'
  | 'Hashing'
  | 'Graph'
  | 'Tree'
  | 'Time Complexity';

export interface DSAQuestion {
  id: string;
  question: string;
  options: [string, string, string, string];
  correctIndex: number; // 0 | 1 | 2 | 3
  explanation: string;
  topic: DSATopic;
  difficulty?: Difficulty;
}

export interface DifficultyConfig {
  label: string;
  description: string;
  angerPerSecond: number;
  wrongAnswerPenalty: number;
  pointsPerTicket: number;
  customerCount: number;
  badgeColor: string;
}

export interface GameStats {
  score: number;
  ticketsSold: number;
  angryDepartures: number;
  lives: number;
  elapsedSeconds: number;
  questionsAnswered: number;
  totalCustomers: number;
  isVictory: boolean;
}
