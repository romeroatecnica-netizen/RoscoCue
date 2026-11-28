import type { ClueMode, LangCode, RoscoLetterNode, TopicId, WordClueEntry } from '../../types/rosco';
import { mulberry32, normalizeAnswer } from '../../utils/textMatch';
import { AR_BANK } from './ar';
import { DE_BANK } from './de';
import { EXTRA_DISTRACTORS } from './distractors';
import { EN_BANK } from './en';
import { ES_BANK } from './es';
import { EXTRA_VARIANTS } from './extraVariants';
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

const ALL_TOPICS: TopicId[] = ['general', 'science', 'geography'];

function shuffleWithRng<T>(items: T[], rng: () => number): T[] {
  const arr = [...items];
  for (let i = arr.length - 1; i > 0; i -= 1) {
    const j = Math.floor(rng() * (i + 1));
    [arr[i], arr[j]] = [arr[j], arr[i]];
  }
  return arr;
}

export function buildRoscoWheel(lang: LangCode, seed: number): RoscoLetterNode[] {
  const langBanks = BANKS[lang];
  const baseLetters = langBanks.general;
  const extraByLetter = EXTRA_DISTRACTORS[lang] ?? {};
  const extraVariantsByLetter = EXTRA_VARIANTS[lang] ?? {};
  const rng = mulberry32(seed);

  // Precompute all words in this language for fallback distractors
  const allLanguageWords: string[] = [];
  for (const t of ALL_TOPICS) {
    for (const e of langBanks[t]) {
      allLanguageWords.push(e.starts.answer, e.contains.answer);
    }
  }
  for (const arr of Object.values(extraByLetter)) {
    allLanguageWords.push(...arr);
  }

  return baseLetters.map((baseEntry, index) => {
    const chosenMode: ClueMode = rng() < 0.5 ? 'starts' : 'contains';

    // Gather all candidates for this letter & randomized mode across every topic + extra variants
    const rawCandidates: WordClueEntry[] = [];
    for (const t of ALL_TOPICS) {
      const match = langBanks[t].find((e) => e.letter === baseEntry.letter);
      if (match) {
        rawCandidates.push(chosenMode === 'starts' ? match.starts : match.contains);
      }
    }
    const extraForLetter = extraVariantsByLetter[baseEntry.letter];
    if (extraForLetter) {
      rawCandidates.push(...(chosenMode === 'starts' ? extraForLetter.starts : extraForLetter.contains));
    }

    // Deduplicate candidates by normalized answer while preserving deterministic order
    const seenAns = new Set<string>();
    const candidates: WordClueEntry[] = [];
    for (const cand of rawCandidates) {
      const na = normalizeAnswer(cand.answer, lang);
      if (na && !seenAns.has(na)) {
        seenAns.add(na);
        candidates.push(cand);
      }
    }

    const pool = candidates.length > 0 ? candidates : [chosenMode === 'starts' ? baseEntry.starts : baseEntry.contains];
    const item = pool[Math.floor(rng() * pool.length)];

    const normTarget = normalizeAnswer(item.answer, lang);
    const normLetter = normalizeAnswer(baseEntry.letter, lang);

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
      for (const t of ALL_TOPICS) {
        const matchingEntry = langBanks[t].find((e) => e.letter === baseEntry.letter);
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
      for (const extra of extraByLetter[baseEntry.letter] ?? []) {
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
      letter: baseEntry.letter,
      answer: item.answer,
      aliases: item.aliases,
      clue: item.clue,
      mode: chosenMode,
      options,
      status: 'pending',
    };
  });
}
