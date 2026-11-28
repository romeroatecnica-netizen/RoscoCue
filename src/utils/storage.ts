import type { BackupPayload, HistoryRecord, LangCode, SavedStats, VocabNote } from '../types/rosco';

const KEYS = {
  lang: 'roscocue_lang_v1',
  playerName: 'roscocue_player_name_v1',
  sound: 'roscocue_sound_v1',
  stats: 'roscocue_stats_v1',
  history: 'roscocue_history_v1',
  notes: 'roscocue_notes_v1',
} as const;

export const DEFAULT_STATS: SavedStats = {
  gamesPlayed: 0,
  bestScore: 0,
  bestStreak: 0,
  totalCorrect: 0,
  totalWrong: 0,
  challengesWon: 0,
};

function safeParse<T>(raw: string | null, fallback: T): T {
  if (!raw) return fallback;
  try {
    return JSON.parse(raw) as T;
  } catch {
    return fallback;
  }
}

export function loadSavedLang(): LangCode | null {
  try {
    const val = localStorage.getItem(KEYS.lang);
    return val as LangCode | null;
  } catch {
    return null;
  }
}

export function saveLang(lang: LangCode): void {
  try {
    localStorage.setItem(KEYS.lang, lang);
  } catch {
    // ignore storage quota errors
  }
}

export function loadPlayerName(): string {
  try {
    return localStorage.getItem(KEYS.playerName) || '';
  } catch {
    return '';
  }
}

export function savePlayerName(name: string): void {
  try {
    localStorage.setItem(KEYS.playerName, name.slice(0, 24));
  } catch {
    // ignore
  }
}

export function loadSoundEnabled(): boolean {
  try {
    const val = localStorage.getItem(KEYS.sound);
    return val === null ? true : val === 'true';
  } catch {
    return true;
  }
}

export function saveSoundEnabled(enabled: boolean): void {
  try {
    localStorage.setItem(KEYS.sound, String(enabled));
  } catch {
    // ignore
  }
}

export function loadStats(): SavedStats {
  try {
    return { ...DEFAULT_STATS, ...safeParse<Partial<SavedStats>>(localStorage.getItem(KEYS.stats), {}) };
  } catch {
    return DEFAULT_STATS;
  }
}

export function saveStats(stats: SavedStats): void {
  try {
    localStorage.setItem(KEYS.stats, JSON.stringify(stats));
  } catch {
    // ignore
  }
}

export function loadHistory(): HistoryRecord[] {
  try {
    const parsed = safeParse<HistoryRecord[]>(localStorage.getItem(KEYS.history), []);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

export function saveHistory(history: HistoryRecord[]): void {
  try {
    localStorage.setItem(KEYS.history, JSON.stringify(history.slice(0, 50)));
  } catch {
    // ignore
  }
}

export function loadNotes(): VocabNote[] {
  try {
    const parsed = safeParse<VocabNote[]>(localStorage.getItem(KEYS.notes), []);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

export function saveNotes(notes: VocabNote[]): void {
  try {
    localStorage.setItem(KEYS.notes, JSON.stringify(notes.slice(0, 120)));
  } catch {
    // ignore
  }
}

export function exportBackupJson(
  playerName: string,
  stats: SavedStats,
  history: HistoryRecord[],
  notes: VocabNote[]
): string {
  const payload: BackupPayload = {
    app: 'RoscoCue',
    version: 1,
    exportedAt: new Date().toISOString(),
    playerName,
    stats,
    history,
    notes,
  };
  return JSON.stringify(payload, null, 2);
}

export function parseBackupJson(rawText: string): BackupPayload | null {
  try {
    const parsed = JSON.parse(rawText) as Partial<BackupPayload>;
    if (!parsed || parsed.app !== 'RoscoCue' || parsed.version !== 1) return null;
    if (!parsed.stats || !Array.isArray(parsed.history) || !Array.isArray(parsed.notes)) return null;
    return {
      app: 'RoscoCue',
      version: 1,
      exportedAt: typeof parsed.exportedAt === 'string' ? parsed.exportedAt : new Date().toISOString(),
      playerName: typeof parsed.playerName === 'string' ? parsed.playerName.slice(0, 24) : '',
      stats: { ...DEFAULT_STATS, ...parsed.stats },
      history: parsed.history.slice(0, 50),
      notes: parsed.notes.slice(0, 120),
    };
  } catch {
    return null;
  }
}
