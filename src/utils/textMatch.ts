import type { ClueMode, LangCode, RoscoLetterNode } from '../types/rosco';

export function mulberry32(seed: number): () => number {
  let a = seed >>> 0;
  return () => {
    a |= 0;
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

export function generateSeed(): number {
  return Math.floor(100000 + Math.random() * 899999);
}

export function normalizeAnswer(raw: string, lang: LangCode): string {
  let s = raw.trim().toLowerCase().replace(/\s+/g, ' ');
  // Remove punctuation / quotes / hyphens around words
  s = s.replace(/[.,;:!?¡¿"'`´’“”()[\]{}\-_/\\]/g, '').trim();

  if (lang === 'ar') {
    // Strip Arabic diacritics (tashkeel) and tatweel
    s = s.replace(/[\u064B-\u065F\u0670\u0640]/g, '');
    s = s.replace(/[أإآٱ]/g, 'ا');
    s = s.replace(/ة/g, 'ه');
    s = s.replace(/ى/g, 'ي');
    return s;
  }

  if (lang === 'ru') {
    return s.replace(/ё/g, 'е');
  }

  if (lang === 'hi' || lang === 'zh' || lang === 'ja') {
    // Also strip Latin diacritics if the user types Romaji or Pinyin with tone marks
    return s.normalize('NFD').replace(/[\u0300-\u036f]/g, '');
  }

  // Latin languages: strip diacritics so café == cafe, árbol == arbol, while preserving Spanish ñ
  if (lang === 'es') {
    return s
      .replace(/ñ/g, '\u0000')
      .normalize('NFD')
      .replace(/[\u0300-\u036f]/g, '')
      .replace(/\u0000/g, 'ñ')
      .replace(/ß/g, 'ss');
  }

  return s
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/ß/g, 'ss');
}

export function isAnswerMatch(userInput: string, node: RoscoLetterNode, lang: LangCode): boolean {
  const normalizedInput = normalizeAnswer(userInput, lang);
  if (!normalizedInput) return false;

  if (normalizedInput === normalizeAnswer(node.answer, lang)) {
    return true;
  }

  if (node.aliases && node.aliases.length > 0) {
    return node.aliases.some((alias) => normalizeAnswer(alias, lang) === normalizedInput);
  }

  return false;
}

export function formatWordHint(answer: string, letter: string, mode: ClueMode): string {
  const clean = answer.trim();
  const chars = Array.from(clean);
  if (chars.length <= 2) {
    return `${chars.length} · ${chars[0] ?? letter}`;
  }

  const targetLower = letter.toLocaleLowerCase();
  const masked = chars.map((ch, idx) => {
    if (ch === ' ') return ' ';
    if (mode === 'starts' && idx === 0) return ch.toLocaleUpperCase();
    if (mode === 'contains' && ch.toLocaleLowerCase() === targetLower) {
      return ch.toLocaleUpperCase();
    }
    if (idx === chars.length - 1 && chars.length >= 6) return ch.toLocaleLowerCase();
    return '_';
  });

  return `${chars.length} · ${masked.join(' ')}`;
}
