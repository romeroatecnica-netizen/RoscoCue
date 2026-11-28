import type { ClueMode, LangCode, RoscoLetterNode, TopicId } from '../../types/rosco';
import { mulberry32, normalizeAnswer } from '../../utils/textMatch';
import { AR_BANK } from './ar';
import { DE_BANK } from './de';
import { EXTRA_DISTRACTORS } from './distractors';
import { EN_BANK } from './en';
import { ES_BANK } from './es';
import { FR_BANK } from './fr';
import { HI_BANK } from './hi';
import { JA_BANK } from './ja';
import { PT_BANK } from './pt';
import { RU_BANK } from './ru';
import { ZH_BANK } from './zh';

const BANKS = {
  en: EN_BANK,
  es: ES_BANK,
  fr: FR_BANK,
  de: DE_BANK,
  pt: PT_BANK,
  ar: AR_BANK,
  hi: HI_BANK,
  ru: RU_BANK,
  zh: ZH_BANK,
  ja: JA_BANK,
} as const;

function shuffleWithRng<T>(items: T[], rng: () => number): T[] {
  const arr = [...items];
  for (let i = arr.length - 1; i > 0; i -= 1) {
    const j = Math.floor(rng() * (i + 1));
    [arr[i], arr[j]] = [arr[j], arr[i]];
  }
  return arr;
}

export function buildRoscoWheel(
  lang: LangCode,
  topic: TopicId,
  mode: ClueMode,
  seed: number
): RoscoLetterNode[] {
  const langBanks = BANKS[lang];
  const bank = langBanks[topic];
  const extraByLetter = EXTRA_DISTRACTORS[lang] ?? {};
  const rng = mulberry32(seed);

  // Precompute all words in this language by letter/mode for rich distractors
  const allTopics: TopicId[] = ['general', 'science', 'geography'];
  const allLanguageWords: string[] = [];
  for (const t of allTopics) {
    for (const e of langBanks[t]) {
      allLanguageWords.push(e.starts.answer, e.contains.answer);
    }
  }
  for (const arr of Object.values(extraByLetter)) {
    allLanguageWords.push(...arr);
  }

  return bank.map((entry, index) => {
    const roll = rng();
    const chosenMode: ClueMode = mode === 'contains' ? 'contains' : roll > 0.999 ? 'contains' : 'starts';
    const item = chosenMode === 'starts' ? entry.starts : entry.contains;
    const normTarget = normalizeAnswer(item.answer, lang);
    const normLetter = normalizeAnswer(entry.letter, lang);

    const seen = new Set<string>([normTarget]);
    for (const alias of item.aliases ?? []) {
      const normAlias = normalizeAnswer(alias, lang);
      if (normAlias) seen.add(normAlias);
    }

    const curatedPool: string[] = [];
    const fallbackPool: string[] = [];

    const tryPush = (candidate: string, targetList: string[]) => {
      const norm = normalizeAnswer(candidate, lang);
      if (!norm || seen.has(norm)) return;
      seen.add(norm);
      targetList.push(candidate);
    };

    // Priority 0: Curated semantically-matched distractors for this exact clue & letter
    for (const d of item.distractors ?? []) {
      tryPush(d, curatedPool);
    }

    // Priority 1: Other topics' entries for this exact letter & mode (only if needed)
    if (curatedPool.length < 4) {
      for (const t of allTopics) {
        if (t === topic) continue;
        const matchingEntry = langBanks[t].find((e) => e.letter === entry.letter);
        if (matchingEntry) {
          tryPush(
            chosenMode === 'starts' ? matchingEntry.starts.answer : matchingEntry.contains.answer,
            fallbackPool
          );
        }
      }
    }

    // Priority 2: Curated extra distractors for this exact letter
    if (curatedPool.length + fallbackPool.length < 4) {
      for (const extra of extraByLetter[entry.letter] ?? []) {
        if (chosenMode === 'starts') {
          tryPush(extra, fallbackPool);
        } else if (normalizeAnswer(extra, lang).includes(normLetter)) {
          tryPush(extra, fallbackPool);
        }
      }
    }

    // Priority 3: For contains mode, other words in the same language containing the letter
    if (curatedPool.length + fallbackPool.length < 4 && chosenMode === 'contains') {
      for (const word of allLanguageWords) {
        if (normalizeAnswer(word, lang).includes(normLetter)) {
          tryPush(word, fallbackPool);
        }
      }
    }

    // Priority 4: Final fallback so there are ALWAYS 4 distractors (5 options total)
    if (curatedPool.length + fallbackPool.length < 4) {
      for (const extra of extraByLetter[entry.letter] ?? []) {
        tryPush(extra, fallbackPool);
      }
    }
    if (curatedPool.length + fallbackPool.length < 4) {
      for (const word of allLanguageWords) {
        tryPush(word, fallbackPool);
        if (curatedPool.length + fallbackPool.length >= 8) break;
      }
    }

    const pickedDistractors = [
      ...shuffleWithRng(curatedPool, rng),
      ...shuffleWithRng(fallbackPool, rng),
    ].slice(0, 4);
    const options = shuffleWithRng([item.answer, ...pickedDistractors], rng);

    return {
      index,
      letter: entry.letter,
      answer: item.answer,
      aliases: item.aliases,
      clue: item.clue,
      mode: chosenMode,
      options,
      status: 'pending',
    };
  });
}
