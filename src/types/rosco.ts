export type ClueMode = 'starts' | 'contains';

export type LangCode =
  | 'en'
  | 'es'
  | 'fr'
  | 'de'
  | 'pt'
  | 'ar'
  | 'hi'
  | 'ru'
  | 'zh'
  | 'ja';

export type TopicId = 'general' | 'science' | 'geography';

export type LetterStatus = 'pending' | 'passed' | 'correct' | 'wrong';

export type GamePhase = 'READY' | 'PLAYING' | 'PAUSED' | 'SUMMARY';

export interface WordClueEntry {
  answer: string;
  aliases?: string[];
  clue: string;
  distractors?: string[];
}

export interface LetterBankEntry {
  letter: string;
  starts: WordClueEntry;
  contains: WordClueEntry;
}

export interface RoscoLetterNode {
  index: number;
  letter: string;
  answer: string;
  aliases?: string[];
  clue: string;
  mode: ClueMode;
  options: string[];
  status: LetterStatus;
  userAnswer?: string;
}

export interface ChallengePayload {
  v: 1;
  lang: LangCode;
  topic: TopicId;
  mode: ClueMode;
  seed: number;
  dur: number;
  name: string;
  score: number;
  wrong: number;
  time: number;
  streak: number;
}

export interface HistoryRecord {
  id: string;
  playedAt: string;
  lang: LangCode;
  topic: TopicId;
  mode: ClueMode;
  seed: number;
  correct: number;
  wrong: number;
  total: number;
  timeUsed: number;
  duration: number;
  bestStreak: number;
  opponentName?: string;
  opponentScore?: number;
  wonChallenge?: boolean;
}

export interface VocabNote {
  id: string;
  createdAt: string;
  lang: LangCode;
  letter: string;
  word: string;
  clue: string;
  note: string;
}

export interface SavedStats {
  gamesPlayed: number;
  bestScore: number;
  bestStreak: number;
  totalCorrect: number;
  totalWrong: number;
  challengesWon: number;
}

export interface BackupPayload {
  app: 'RoscoCue';
  version: 1;
  exportedAt: string;
  playerName: string;
  stats: SavedStats;
  history: HistoryRecord[];
  notes: VocabNote[];
}
