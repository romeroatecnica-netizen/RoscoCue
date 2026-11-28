import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import {
  Check,
  Copy,
  Lightbulb,
  MessageCircle,
  Pause,
  Play,
  Printer,
  RotateCcw,
  SkipForward,
  Volume2,
  VolumeX,
  X,
} from 'lucide-react';
import { AdSlot } from './components/AdSlot';
import { AffiliateShelf } from './components/AffiliateShelf';
import { EditorialSeoSection } from './components/EditorialSeoSection';
import { HistoryNotesPanel } from './components/HistoryNotesPanel';
import { PrintSummarySheet } from './components/PrintSummarySheet';
import { RoscoRingSvg } from './components/RoscoRingSvg';
import { SeoHeadManager } from './components/SeoHeadManager';
import { CANONICAL_ORIGIN, isSupportedLang, SUPPORTED_LANGUAGES } from './config/site';
import { EDITORIAL_I18N } from './data/editorialI18n';
import { UI_I18N } from './data/i18n';
import { buildRoscoWheel } from './data/roscoBanks';
import type {
  ChallengePayload,
  ClueMode,
  GamePhase,
  HistoryRecord,
  LangCode,
  RoscoLetterNode,
  SavedStats,
  TopicId,
  VocabNote,
} from './types/rosco';
import {
  buildShareableChallengeUrl,
  buildWhatsAppUrl,
  decodeChallengePayload,
} from './utils/challengeLink';
import { playSoundFx } from './utils/soundFx';
import {
  DEFAULT_STATS,
  loadHistory,
  loadNotes,
  loadPlayerName,
  loadSavedLang,
  loadSoundEnabled,
  loadStats,
  saveHistory,
  saveLang,
  saveNotes,
  savePlayerName,
  saveSoundEnabled,
  saveStats,
} from './utils/storage';
import { generateSeed } from './utils/textMatch';

function detectInitialLang(challengeLang?: LangCode | null): LangCode {
  if (challengeLang && isSupportedLang(challengeLang)) {
    return challengeLang;
  }
  const params = new URLSearchParams(window.location.search);
  const urlLang = params.get('lang');
  if (isSupportedLang(urlLang)) {
    return urlLang;
  }
  const stored = loadSavedLang();
  if (isSupportedLang(stored)) {
    return stored;
  }
  const nav = navigator.language?.slice(0, 2).toLowerCase();
  if (isSupportedLang(nav)) {
    return nav;
  }
  return 'en';
}

export default function App() {
  const initialChallenge = useMemo(() => {
    const params = new URLSearchParams(window.location.search);
    return decodeChallengePayload(params.get('c'));
  }, []);

  const [lang, setLang] = useState<LangCode>(() => detectInitialLang(initialChallenge?.lang));
  const [topic, setTopic] = useState<TopicId>(() => initialChallenge?.topic ?? 'general');
  const [clueMode, setClueMode] = useState<ClueMode>(() => initialChallenge?.mode ?? 'starts');
  const [duration, setDuration] = useState<number>(() => initialChallenge?.dur ?? 150);
  const [seed, setSeed] = useState<number>(() => initialChallenge?.seed ?? generateSeed());
  const [challenge, setChallenge] = useState<ChallengePayload | null>(() => initialChallenge);

  const [playerName, setPlayerName] = useState<string>(() => loadPlayerName());
  const [soundEnabled, setSoundEnabled] = useState<boolean>(() => loadSoundEnabled());
  const [stats, setStats] = useState<SavedStats>(() => loadStats());
  const [history, setHistory] = useState<HistoryRecord[]>(() => loadHistory());
  const [notes, setNotes] = useState<VocabNote[]>(() => loadNotes());

  const [nodes, setNodes] = useState<RoscoLetterNode[]>(() =>
    buildRoscoWheel(
      detectInitialLang(initialChallenge?.lang),
      initialChallenge?.topic ?? 'general',
      initialChallenge?.mode ?? 'starts',
      initialChallenge?.seed ?? seed
    )
  );
  const [phase, setPhase] = useState<GamePhase>('READY');
  const [activeIndex, setActiveIndex] = useState<number>(0);
  const [timeLeft, setTimeLeft] = useState<number>(() => initialChallenge?.dur ?? 150);
  const [eliminatedByIndex, setEliminatedByIndex] = useState<Record<number, string[]>>({});
  const [currentStreak, setCurrentStreak] = useState<number>(0);
  const [bestStreak, setBestStreak] = useState<number>(0);
  const [lastFeedback, setLastFeedback] = useState<{
    type: 'correct' | 'wrong' | 'passed';
    message: string;
  } | null>(null);
  const [copiedLink, setCopiedLink] = useState<boolean>(false);
  const [notesSavedToast, setNotesSavedToast] = useState<boolean>(false);
  const [selectedReviewIndex, setSelectedReviewIndex] = useState<number>(0);

  const recordedCurrentRoundRef = useRef<boolean>(false);

  const ui = UI_I18N[lang];
  const editorial = EDITORIAL_I18N[lang];

  const correctCount = useMemo(
    () => nodes.filter((n) => n.status === 'correct').length,
    [nodes]
  );
  const wrongCount = useMemo(() => nodes.filter((n) => n.status === 'wrong').length, [nodes]);
  const remainingCount = nodes.length - correctCount - wrongCount;
  const timeUsed = Math.max(0, duration - timeLeft);

  // Sync URL ?lang= cleanly when language changes (preserving ?c= if active)
  const handleLanguageChange = (nextLang: LangCode) => {
    setLang(nextLang);
    saveLang(nextLang);

    const url = new URL(window.location.href);
    if (nextLang === 'en') {
      url.searchParams.delete('lang');
    } else {
      url.searchParams.set('lang', nextLang);
    }
    window.history.replaceState({}, '', url.toString());

    const freshSeed = generateSeed();
    setChallenge(null);
    setSeed(freshSeed);
    setNodes(buildRoscoWheel(nextLang, topic, clueMode, freshSeed));
    setPhase('READY');
    setActiveIndex(0);
    setTimeLeft(duration);
    setEliminatedByIndex({});
    setCurrentStreak(0);
    setBestStreak(0);
    setLastFeedback(null);
    recordedCurrentRoundRef.current = false;
  };

  const resetWheelWithConfig = useCallback(
    (
      nextLang: LangCode,
      nextTopic: TopicId,
      nextMode: ClueMode,
      nextDur: number,
      nextSeed: number,
      keepChallenge: ChallengePayload | null
    ) => {
      setNodes(buildRoscoWheel(nextLang, nextTopic, nextMode, nextSeed));
      setPhase('READY');
      setActiveIndex(0);
      setTimeLeft(nextDur);
      setEliminatedByIndex({});
      setCurrentStreak(0);
      setBestStreak(0);
      setLastFeedback(null);
      setChallenge(keepChallenge);
      recordedCurrentRoundRef.current = false;
    },
    []
  );

  const handleNewWheel = () => {
    const freshSeed = generateSeed();
    setSeed(freshSeed);
    const url = new URL(window.location.href);
    if (url.searchParams.has('c')) {
      url.searchParams.delete('c');
      window.history.replaceState({}, '', url.toString());
    }
    resetWheelWithConfig(lang, topic, clueMode, duration, freshSeed, null);
  };

  const handleTopicChange = (nextTopic: TopicId) => {
    setTopic(nextTopic);
    const freshSeed = generateSeed();
    setSeed(freshSeed);
    resetWheelWithConfig(lang, nextTopic, clueMode, duration, freshSeed, null);
  };

  const handleModeChange = (nextMode: ClueMode) => {
    setClueMode(nextMode);
    const freshSeed = generateSeed();
    setSeed(freshSeed);
    resetWheelWithConfig(lang, topic, nextMode, duration, freshSeed, null);
  };

  const handleDurationChange = (nextDur: number) => {
    setDuration(nextDur);
    setTimeLeft(nextDur);
    if (phase === 'READY') {
      setChallenge(null);
    }
  };

  const finishRound = useCallback(
    (finalNodes: RoscoLetterNode[], finalTimeLeft: number, finalBestStreak: number) => {
      setPhase('SUMMARY');
      setSelectedReviewIndex(0);
      if (recordedCurrentRoundRef.current) return;
      recordedCurrentRoundRef.current = true;

      const finalCorrect = finalNodes.filter((n) => n.status === 'correct').length;
      const finalWrong = finalNodes.filter((n) => n.status === 'wrong').length;
      const elapsed = Math.max(1, duration - finalTimeLeft);

      const wonChallenge =
        challenge !== null &&
        (finalCorrect > challenge.score ||
          (finalCorrect === challenge.score && elapsed < challenge.time));

      if (finalCorrect >= Math.ceil(finalNodes.length * 0.6) || wonChallenge) {
        playSoundFx('victory', soundEnabled);
      }

      const nextStats: SavedStats = {
        gamesPlayed: stats.gamesPlayed + 1,
        bestScore: Math.max(stats.bestScore, finalCorrect),
        bestStreak: Math.max(stats.bestStreak, finalBestStreak),
        totalCorrect: stats.totalCorrect + finalCorrect,
        totalWrong: stats.totalWrong + finalWrong,
        challengesWon: stats.challengesWon + (wonChallenge ? 1 : 0),
      };
      setStats(nextStats);
      saveStats(nextStats);

      const record: HistoryRecord = {
        id: `${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
        playedAt: new Date().toISOString(),
        lang,
        topic,
        mode: clueMode,
        seed,
        correct: finalCorrect,
        wrong: finalWrong,
        total: finalNodes.length,
        timeUsed: elapsed,
        duration,
        bestStreak: finalBestStreak,
        opponentName: challenge?.name,
        opponentScore: challenge?.score,
        wonChallenge: challenge ? wonChallenge : undefined,
      };
      const nextHistory = [record, ...history].slice(0, 50);
      setHistory(nextHistory);
      saveHistory(nextHistory);
    },
    [challenge, clueMode, duration, history, lang, seed, soundEnabled, stats, topic]
  );

  // Countdown timer loop
  useEffect(() => {
    if (phase !== 'PLAYING') return;
    const id = window.setInterval(() => {
      setTimeLeft((prev) => {
        if (prev <= 1) {
          window.clearInterval(id);
          return 0;
        }
        return prev - 1;
      });
    }, 1000);
    return () => window.clearInterval(id);
  }, [phase]);

  // End game when timer hits 0
  useEffect(() => {
    if (phase === 'PLAYING' && timeLeft === 0) {
      finishRound(nodes, 0, bestStreak);
    }
  }, [bestStreak, finishRound, nodes, phase, timeLeft]);

  const findNextAvailableIndex = (list: RoscoLetterNode[], fromIdx: number): number => {
    const len = list.length;
    for (let offset = 1; offset <= len; offset += 1) {
      const candidate = (fromIdx + offset) % len;
      if (list[candidate].status === 'pending' || list[candidate].status === 'passed') {
        return candidate;
      }
    }
    return -1;
  };

  const handleStartGame = () => {
    setPhase('PLAYING');
    setLastFeedback(null);
  };

  const handleAdvanceOrFinish = useCallback(
    (updatedNodes: RoscoLetterNode[], updatedBestStreak: number) => {
      const nextIdx = findNextAvailableIndex(updatedNodes, activeIndex);
      if (nextIdx === -1) {
        finishRound(updatedNodes, timeLeft, updatedBestStreak);
      } else {
        setActiveIndex(nextIdx);
      }
    },
    [activeIndex, finishRound, timeLeft]
  );

  const handlePass = useCallback(() => {
    if (phase !== 'PLAYING') return;
    const current = nodes[activeIndex];
    if (!current || (current.status !== 'pending' && current.status !== 'passed')) return;

    const updated = nodes.map((n, idx) =>
      idx === activeIndex ? { ...n, status: 'passed' as const } : n
    );
    setNodes(updated);
    setLastFeedback({ type: 'passed', message: `${current.letter}: ${ui.feedbackPassed}` });
    playSoundFx('pass', soundEnabled);
    handleAdvanceOrFinish(updated, bestStreak);
  }, [activeIndex, bestStreak, handleAdvanceOrFinish, nodes, phase, soundEnabled, ui.feedbackPassed]);

  const handleSelectOption = useCallback(
    (chosenOption: string) => {
      if (phase !== 'PLAYING') return;
      const current = nodes[activeIndex];
      if (!current || (current.status !== 'pending' && current.status !== 'passed')) return;
      const eliminated = eliminatedByIndex[activeIndex] ?? [];
      if (eliminated.includes(chosenOption)) return;

      const matched = chosenOption === current.answer;
      const updated = nodes.map((n, idx) =>
        idx === activeIndex
          ? {
              ...n,
              status: matched ? ('correct' as const) : ('wrong' as const),
              userAnswer: chosenOption,
            }
          : n
      );
      setNodes(updated);

      let nextBest = bestStreak;
      if (matched) {
        const nextStreak = currentStreak + 1;
        nextBest = Math.max(bestStreak, nextStreak);
        setCurrentStreak(nextStreak);
        setBestStreak(nextBest);
        setLastFeedback({ type: 'correct', message: `${current.letter}: ${ui.feedbackCorrect}` });
        playSoundFx('correct', soundEnabled);
      } else {
        setCurrentStreak(0);
        setLastFeedback({
          type: 'wrong',
          message: `${current.letter} · ${ui.feedbackWrong} ${current.answer}`,
        });
        playSoundFx('wrong', soundEnabled);
      }

      handleAdvanceOrFinish(updated, nextBest);
    },
    [
      activeIndex,
      bestStreak,
      currentStreak,
      eliminatedByIndex,
      handleAdvanceOrFinish,
      nodes,
      phase,
      soundEnabled,
      ui.feedbackCorrect,
      ui.feedbackWrong,
    ]
  );

  const handleHintEliminateTwo = () => {
    if (phase !== 'PLAYING') return;
    const current = nodes[activeIndex];
    if (!current || (eliminatedByIndex[activeIndex]?.length ?? 0) > 0) return;

    const wrongOptions = current.options.filter((opt) => opt !== current.answer);
    const toEliminate = wrongOptions.slice(0, 2);
    setEliminatedByIndex((prev) => ({
      ...prev,
      [activeIndex]: toEliminate,
    }));
  };

  // Keyboard shortcuts 1-5 to pick options, Space to pass
  useEffect(() => {
    if (phase !== 'PLAYING') return;
    const onKeyDown = (e: KeyboardEvent) => {
      const target = e.target as HTMLElement | null;
      if (target && (target.tagName === 'INPUT' || target.tagName === 'TEXTAREA' || target.tagName === 'SELECT')) {
        return;
      }
      const current = nodes[activeIndex];
      if (!current) return;

      if (e.key >= '1' && e.key <= '5') {
        const idx = Number(e.key) - 1;
        const opt = current.options[idx];
        if (opt) {
          e.preventDefault();
          handleSelectOption(opt);
        }
      } else if (e.key === ' ') {
        e.preventDefault();
        handlePass();
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [activeIndex, handlePass, handleSelectOption, nodes, phase]);

  const buildCurrentChallengeUrl = (useFreshRematchSeed: boolean): { url: string; payload: ChallengePayload } => {
    const cleanName = playerName.trim() || 'Player';
    const targetSeed = useFreshRematchSeed ? generateSeed() : seed;
    const payload: ChallengePayload = {
      v: 1,
      lang,
      topic,
      mode: clueMode,
      seed: targetSeed,
      dur: duration,
      name: cleanName,
      score: correctCount,
      wrong: wrongCount,
      time: Math.max(1, timeUsed),
      streak: bestStreak,
    };
    return {
      url: buildShareableChallengeUrl(payload, lang),
      payload,
    };
  };

  const handleShareWhatsApp = (isRematch: boolean) => {
    const { url, payload } = buildCurrentChallengeUrl(false);
    const text =
      isRematch && challenge
        ? ui.waRematchTemplate(
            payload.name,
            payload.score,
            nodes.length,
            payload.time,
            challenge.name,
            url
          )
        : ui.waShareTemplate(payload.name, payload.score, nodes.length, payload.time, url);
    window.open(buildWhatsAppUrl(text), '_blank', 'noopener,noreferrer');
  };

  const handleCopyChallengeLink = async () => {
    const { url } = buildCurrentChallengeUrl(false);
    try {
      await navigator.clipboard.writeText(url);
      setCopiedLink(true);
      window.setTimeout(() => setCopiedLink(false), 2500);
    } catch {
      const input = document.createElement('input');
      input.value = url;
      document.body.appendChild(input);
      input.select();
      document.execCommand('copy');
      document.body.removeChild(input);
      setCopiedLink(true);
      window.setTimeout(() => setCopiedLink(false), 2500);
    }
  };

  const handleSaveMissedToNotes = () => {
    const missed = nodes.filter((n) => n.status === 'wrong');
    if (missed.length === 0) return;

    const existingKeys = new Set(notes.map((n) => `${n.lang}:${n.word.toLowerCase()}`));
    const newNotes: VocabNote[] = [];

    for (const item of missed) {
      const key = `${lang}:${item.answer.toLowerCase()}`;
      if (!existingKeys.has(key)) {
        existingKeys.add(key);
        newNotes.push({
          id: `${Date.now()}-${item.index}-${Math.random().toString(36).slice(2, 5)}`,
          createdAt: new Date().toISOString(),
          lang,
          letter: item.letter,
          word: item.answer,
          clue: item.clue,
          note: item.userAnswer ? `${ui.reviewYourAnswer}: ${item.userAnswer}` : '',
        });
      }
    }

    if (newNotes.length > 0) {
      const updated = [...newNotes, ...notes].slice(0, 120);
      setNotes(updated);
      saveNotes(updated);
    }
    setNotesSavedToast(true);
    window.setTimeout(() => setNotesSavedToast(false), 3000);
  };

  const handleAddManualNote = (text: string) => {
    const nextNote: VocabNote = {
      id: `${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
      createdAt: new Date().toISOString(),
      lang,
      letter: '',
      word: text,
      clue: '',
      note: '',
    };
    const updated = [nextNote, ...notes].slice(0, 120);
    setNotes(updated);
    saveNotes(updated);
  };

  const handleDeleteNote = (id: string) => {
    const updated = notes.filter((n) => n.id !== id);
    setNotes(updated);
    saveNotes(updated);
  };

  const activeNode = nodes[activeIndex] ?? nodes[0];
  const reviewNode = nodes[selectedReviewIndex] ?? nodes[0];
  const currentEliminated = eliminatedByIndex[activeIndex] ?? [];

  const clueModeBadgeText =
    activeNode?.mode === 'starts'
      ? `${ui.clueStartsBadge} ${activeNode.letter}`
      : `${ui.clueContainsBadge} ${activeNode?.letter ?? ''}`;

  const challengeOutcome = useMemo(() => {
    if (!challenge) return null;
    if (correctCount > challenge.score) return 'you';
    if (correctCount < challenge.score) return 'challenger';
    if (timeUsed < challenge.time) return 'you';
    if (timeUsed > challenge.time) return 'challenger';
    return 'tie';
  }, [challenge, correctCount, timeUsed]);

  return (
    <div className="min-h-screen bg-[#FAF8F5] text-slate-900">
      <SeoHeadManager lang={lang} />

      {/* Bright Daylight Upper Shell (Header + Hero + Rosco Stage) */}
      <div className="no-print border-b border-stone-200 bg-gradient-to-b from-[#EFF6FF]/75 via-[#FAF8F5] to-[#FAF8F5] pb-12 text-slate-900">
        {/* 3-Zone Top Navigation Bar */}
        <header className="border-b border-stone-200/90 bg-white/95 backdrop-blur-xs">
          <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-4 py-3.5 sm:gap-8 sm:px-6">
            {/* Zone 1: Single-line Brand Wordmark */}
            <a
              href={CANONICAL_ORIGIN}
              onClick={(e) => {
                e.preventDefault();
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }}
              className="font-display shrink-0 whitespace-nowrap text-xl font-extrabold tracking-tight text-slate-900"
            >
              Rosco<span className="text-[#2563EB]">Cue</span>
            </a>

            {/* Zone 2: Concise Single-Line Nav Links */}
            <nav className="hidden items-center gap-6 text-sm font-semibold text-slate-600 md:flex">
              <a href="#play-stage" className="shrink-0 whitespace-nowrap hover:text-[#2563EB]">
                {ui.navPlay}
              </a>
              <a href="#word-gear" className="shrink-0 whitespace-nowrap hover:text-[#2563EB]">
                {ui.navGear}
              </a>
              <a href="#progress-panel" className="shrink-0 whitespace-nowrap hover:text-[#2563EB]">
                {ui.navProgress}
              </a>
              <a href="#editorial-guide" className="shrink-0 whitespace-nowrap hover:text-[#2563EB]">
                {ui.navGuide}
              </a>
              <a href="#faq-section" className="shrink-0 whitespace-nowrap hover:text-[#2563EB]">
                {ui.navFaq}
              </a>
            </nav>

            {/* Zone 3: Instant 10-Language Selector */}
            <div className="flex shrink-0 items-center">
              <label htmlFor="lang-select" className="sr-only">
                Language
              </label>
              <select
                id="lang-select"
                value={lang}
                onChange={(e) => handleLanguageChange(e.target.value as LangCode)}
                className="min-h-[40px] rounded-lg border border-stone-200 bg-[#FAF8F5] px-3 py-1.5 text-xs font-semibold text-slate-800 focus:border-[#2563EB] focus:bg-white focus:outline-none"
              >
                {SUPPORTED_LANGUAGES.map((item) => (
                  <option key={item.code} value={item.code}>
                    {item.nativeName} ({item.code.toUpperCase()})
                  </option>
                ))}
              </select>
            </div>
          </div>
        </header>

        {/* Hero Header & Game Controls Toolbar */}
        <section id="play-stage" className="mx-auto max-w-6xl px-4 pt-6 sm:px-6 sm:pt-8">
          <div className="flex flex-col justify-between gap-4 lg:flex-row lg:items-end">
            <div className="max-w-2xl">
              <h1
                className="font-display text-2xl font-extrabold tracking-tight text-slate-900 sm:text-3xl"
                style={{ textWrap: 'balance' }}
              >
                {ui.heroH1}
              </h1>
              <p className="mt-1.5 text-sm leading-relaxed text-slate-600 sm:text-base">
                {ui.heroSubtitle}
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-2">
              <button
                type="button"
                onClick={() => {
                  const next = !soundEnabled;
                  setSoundEnabled(next);
                  saveSoundEnabled(next);
                }}
                className="inline-flex min-h-[40px] items-center gap-1.5 whitespace-nowrap rounded-lg border border-stone-200 bg-white px-3 py-2 text-xs font-semibold text-slate-700 shadow-2xs transition-colors hover:border-stone-300 hover:text-slate-900"
              >
                {soundEnabled ? (
                  <Volume2 className="h-4 w-4 text-[#2563EB]" aria-hidden="true" />
                ) : (
                  <VolumeX className="h-4 w-4 text-slate-400" aria-hidden="true" />
                )}
                {soundEnabled ? ui.soundOn : ui.soundOff}
              </button>

              <button
                type="button"
                onClick={() => window.print()}
                className="inline-flex min-h-[40px] items-center gap-1.5 whitespace-nowrap rounded-lg border border-stone-200 bg-white px-3 py-2 text-xs font-semibold text-slate-700 shadow-2xs transition-colors hover:border-stone-300 hover:text-slate-900"
              >
                <Printer className="h-4 w-4 text-slate-500" aria-hidden="true" />
                {ui.printBtn}
              </button>

              <button
                type="button"
                onClick={handleNewWheel}
                className="inline-flex min-h-[40px] items-center gap-1.5 whitespace-nowrap rounded-lg bg-[#2563EB] px-3.5 py-2 text-xs font-bold text-white shadow-2xs transition-colors hover:bg-blue-700"
              >
                <RotateCcw className="h-4 w-4" aria-hidden="true" />
                {ui.newWheelBtn}
              </button>
            </div>
          </div>

          {/* Active WhatsApp Challenge Banner */}
          {challenge && (
            <div className="mt-5 flex flex-col justify-between gap-3 rounded-xl border border-amber-200 bg-amber-50 px-5 py-3.5 sm:flex-row sm:items-center">
              <div className="text-sm">
                <div className="font-display font-bold text-amber-900">
                  {ui.challengeBannerTitle} · {challenge.name}
                </div>
                <div className="tabular-nums mt-0.5 text-xs font-medium text-amber-800">
                  {ui.challengeTargetLine
                    .replace('{score}', String(challenge.score))
                    .replace('{time}', String(challenge.time))}{' '}
                  · {ui.topics[challenge.topic]} ·{' '}
                  {challenge.mode === 'starts' ? ui.modeStarts : ui.modeContains}
                </div>
              </div>
              <button
                type="button"
                onClick={handleNewWheel}
                className="shrink-0 self-start whitespace-nowrap rounded-lg bg-[#F59E0B] px-3 py-1.5 text-xs font-bold text-slate-950 hover:bg-amber-400 sm:self-center"
              >
                {ui.challengeClear}
              </button>
            </div>
          )}

          {/* Setup Controls Bar (Topic, Clue Mode, Timer, Player Name) */}
          <div className="mt-5 grid grid-cols-1 gap-3 rounded-2xl border border-stone-200 bg-white p-4 shadow-xs sm:grid-cols-2 lg:grid-cols-4">
            {/* Topic */}
            <div>
              <label htmlFor="topic-select" className="block text-xs font-semibold text-slate-500">
                {ui.topicLabel}
              </label>
              <select
                id="topic-select"
                value={topic}
                onChange={(e) => handleTopicChange(e.target.value as TopicId)}
                disabled={phase === 'PLAYING'}
                className="mt-1 min-h-[40px] w-full rounded-lg border border-stone-200 bg-[#FAF8F5] px-3 text-xs font-semibold text-slate-900 focus:border-[#2563EB] focus:bg-white focus:outline-none disabled:opacity-60"
              >
                <option value="general">{ui.topics.general}</option>
                <option value="science">{ui.topics.science}</option>
                <option value="geography">{ui.topics.geography}</option>
              </select>
            </div>

            {/* Clue Mode */}
            <div>
              <span className="block text-xs font-semibold text-slate-500">{ui.modeLabel}</span>
              <div className="mt-1 grid grid-cols-2 gap-1 rounded-lg bg-[#F5F5F4] p-1">
                <button
                  type="button"
                  disabled={phase === 'PLAYING'}
                  onClick={() => handleModeChange('starts')}
                  className={`min-h-[32px] whitespace-nowrap rounded-md px-2 text-xs font-semibold transition-colors disabled:opacity-60 ${
                    clueMode === 'starts'
                      ? 'bg-[#2563EB] text-white shadow-2xs'
                      : 'text-slate-600 hover:text-slate-900'
                  }`}
                >
                  {ui.modeStarts}
                </button>
                <button
                  type="button"
                  disabled={phase === 'PLAYING'}
                  onClick={() => handleModeChange('contains')}
                  className={`min-h-[32px] whitespace-nowrap rounded-md px-2 text-xs font-semibold transition-colors disabled:opacity-60 ${
                    clueMode === 'contains'
                      ? 'bg-[#2563EB] text-white shadow-2xs'
                      : 'text-slate-600 hover:text-slate-900'
                  }`}
                >
                  {ui.modeContains}
                </button>
              </div>
            </div>

            {/* Timer Duration */}
            <div>
              <span className="block text-xs font-semibold text-slate-500">{ui.durationLabel}</span>
              <div className="mt-1 grid grid-cols-3 gap-1 rounded-lg bg-[#F5F5F4] p-1">
                {[120, 150, 180].map((sec) => (
                  <button
                    key={sec}
                    type="button"
                    disabled={phase === 'PLAYING'}
                    onClick={() => handleDurationChange(sec)}
                    className={`tabular-nums min-h-[32px] whitespace-nowrap rounded-md px-2 text-xs font-semibold transition-colors disabled:opacity-60 ${
                      duration === sec
                        ? 'bg-[#2563EB] text-white shadow-2xs'
                        : 'text-slate-600 hover:text-slate-900'
                    }`}
                  >
                    {sec}
                    {ui.secondsShort}
                  </button>
                ))}
              </div>
            </div>

            {/* Player Alias */}
            <div>
              <label htmlFor="player-name" className="block text-xs font-semibold text-slate-500">
                {ui.playerNameLabel}
              </label>
              <input
                id="player-name"
                type="text"
                maxLength={24}
                value={playerName}
                onChange={(e) => {
                  setPlayerName(e.target.value);
                  savePlayerName(e.target.value);
                }}
                placeholder={ui.playerNamePlaceholder}
                className="mt-1 min-h-[40px] w-full rounded-lg border border-stone-200 bg-[#FAF8F5] px-3 text-xs font-semibold text-slate-900 placeholder:text-slate-400 focus:border-[#2563EB] focus:bg-white focus:outline-none"
              />
            </div>
          </div>

          {/* 2-Column Main Rosco Stage */}
          <div className="mt-6 grid grid-cols-1 items-start gap-6 lg:grid-cols-12">
            {/* Left: Circular SVG Word Wheel on Bright Porcelain Card */}
            <div className="rounded-2xl border border-stone-200 bg-white p-4 shadow-xs sm:p-6 lg:col-span-6">
              <RoscoRingSvg
                nodes={nodes}
                activeIndex={phase === 'SUMMARY' ? selectedReviewIndex : activeIndex}
                phase={phase}
                timeLeft={timeLeft}
                correctCount={correctCount}
                wrongCount={wrongCount}
                challenge={challenge}
                clueModeLabel={clueModeBadgeText}
                targetLabel={ui.statTarget}
                secondsShort={ui.secondsShort}
                onSelectLetter={(idx) => {
                  if (phase === 'SUMMARY') {
                    setSelectedReviewIndex(idx);
                  } else if (phase === 'PLAYING') {
                    setActiveIndex(idx);
                  }
                }}
              />
            </div>

            {/* Right: 5-Option Multiple-Choice Clue Console, Metrics & Challenge Share */}
            <div className="flex flex-col gap-5 lg:col-span-6">
              {/* 4-Cell Tabular Score Strip */}
              <div className="grid grid-cols-4 gap-3">
                <div className="rounded-xl border border-stone-200 bg-white px-3 py-3 text-center shadow-2xs">
                  <div className="text-[11px] font-semibold text-slate-500">{ui.statCorrect}</div>
                  <div className="tabular-nums mt-0.5 font-display text-xl font-extrabold text-[#059669]">
                    {correctCount}
                  </div>
                </div>
                <div className="rounded-xl border border-stone-200 bg-white px-3 py-3 text-center shadow-2xs">
                  <div className="text-[11px] font-semibold text-slate-500">{ui.statWrong}</div>
                  <div className="tabular-nums mt-0.5 font-display text-xl font-extrabold text-[#DC2626]">
                    {wrongCount}
                  </div>
                </div>
                <div className="rounded-xl border border-stone-200 bg-white px-3 py-3 text-center shadow-2xs">
                  <div className="text-[11px] font-semibold text-slate-500">{ui.statRemaining}</div>
                  <div className="tabular-nums mt-0.5 font-display text-xl font-extrabold text-slate-900">
                    {remainingCount}
                  </div>
                </div>
                <div className="rounded-xl border border-stone-200 bg-white px-3 py-3 text-center shadow-2xs">
                  <div className="text-[11px] font-semibold text-slate-500">{ui.statStreak}</div>
                  <div className="tabular-nums mt-0.5 font-display text-xl font-extrabold text-[#2563EB]">
                    {currentStreak}
                  </div>
                </div>
              </div>

              {/* READY STATE CARD */}
              {phase === 'READY' && (
                <div className="rounded-2xl border border-slate-200 bg-white p-6 text-slate-900 sm:p-8">
                  <div className="text-xs font-semibold text-slate-500">
                    {ui.topics[topic]} · {clueMode === 'starts' ? ui.modeStarts : ui.modeContains} ·{' '}
                    <span className="tabular-nums">
                      {nodes.length} · {duration}
                      {ui.secondsShort}
                    </span>
                  </div>
                  <h2 className="font-display mt-2 text-2xl font-bold text-slate-900">
                    {challenge
                      ? `${challenge.name} · ${challenge.score}/${nodes.length}`
                      : ui.startBtn}
                  </h2>
                  <p className="mt-2 text-sm leading-relaxed text-slate-600">
                    {ui.heroSubtitle}
                  </p>

                  <div className="mt-6 flex flex-wrap items-center gap-3">
                    <button
                      type="button"
                      onClick={handleStartGame}
                      className="inline-flex min-h-[46px] items-center gap-2 whitespace-nowrap rounded-xl bg-[#2563EB] px-6 py-3 text-sm font-bold text-white transition-colors hover:bg-blue-700 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2563EB]"
                    >
                      <Play className="h-4 w-4" aria-hidden="true" />
                      {ui.startBtn}
                    </button>

                    <button
                      type="button"
                      onClick={handleCopyChallengeLink}
                      className="inline-flex min-h-[46px] items-center gap-2 whitespace-nowrap rounded-xl border border-slate-200 bg-[#F8FAFC] px-4 py-3 text-xs font-semibold text-slate-700 transition-colors hover:bg-slate-100"
                    >
                      <Copy className="h-4 w-4" aria-hidden="true" />
                      {copiedLink ? ui.summaryCopied : ui.summaryCopyLink}
                    </button>
                  </div>
                </div>
              )}

              {/* PLAYING / PAUSED STATE CARD (5-Option Quiz Mode) */}
              {(phase === 'PLAYING' || phase === 'PAUSED') && activeNode && (
                <div className="rounded-2xl border border-slate-200 bg-white p-6 text-slate-900 sm:p-7">
                  <div className="flex items-center justify-between gap-3">
                    <div className="flex items-center gap-2.5">
                      <span className="font-display inline-flex h-10 w-10 items-center justify-center rounded-xl bg-[#2563EB] text-lg font-extrabold text-white">
                        {activeNode.letter}
                      </span>
                      <div>
                        <div className="text-xs font-bold text-[#2563EB]">
                          {clueModeBadgeText}
                        </div>
                        <div className="tabular-nums text-xs text-slate-500">
                          {activeIndex + 1} / {nodes.length} ·{' '}
                          {activeNode.status === 'passed' ? ui.statusPassed : ui.statusPending}
                        </div>
                      </div>
                    </div>

                    <div className="flex items-center gap-2">
                      <button
                        type="button"
                        disabled={phase !== 'PLAYING' || currentEliminated.length > 0}
                        onClick={handleHintEliminateTwo}
                        className="inline-flex min-h-[38px] items-center gap-1.5 whitespace-nowrap rounded-lg border border-slate-200 bg-[#F8FAFC] px-3 py-1.5 text-xs font-semibold text-slate-700 hover:bg-slate-100 disabled:opacity-50"
                      >
                        <Lightbulb className="h-3.5 w-3.5 text-[#D97706]" aria-hidden="true" />
                        {ui.hintBtn}
                      </button>
                      <button
                        type="button"
                        onClick={() =>
                          setPhase((p) => (p === 'PLAYING' ? 'PAUSED' : 'PLAYING'))
                        }
                        className="inline-flex min-h-[38px] items-center gap-1.5 whitespace-nowrap rounded-lg border border-slate-200 bg-[#F8FAFC] px-3 py-1.5 text-xs font-semibold text-slate-700 hover:bg-slate-100"
                      >
                        {phase === 'PLAYING' ? (
                          <>
                            <Pause className="h-3.5 w-3.5" aria-hidden="true" />
                            {ui.pauseBtn}
                          </>
                        ) : (
                          <>
                            <Play className="h-3.5 w-3.5" aria-hidden="true" />
                            {ui.resumeBtn}
                          </>
                        )}
                      </button>
                    </div>
                  </div>

                  {/* Clue Text */}
                  <div className="mt-4 rounded-xl border border-slate-200 bg-[#F8FAFC] p-4 sm:p-5">
                    {phase === 'PAUSED' ? (
                      <p className="text-sm font-semibold text-slate-500">
                        {ui.pauseBtn} — {ui.resumeBtn}
                      </p>
                    ) : (
                      <p className="text-base font-medium leading-relaxed text-slate-900 sm:text-lg">
                        {activeNode.clue}
                      </p>
                    )}
                  </div>

                  {/* 5 Multiple-Choice Test Options */}
                  <div className="mt-4 flex flex-col gap-2">
                    {activeNode.options.map((option, optIdx) => {
                      const isEliminated = currentEliminated.includes(option);
                      return (
                        <button
                          key={`${activeNode.index}-${option}`}
                          type="button"
                          disabled={phase !== 'PLAYING' || isEliminated}
                          onClick={() => handleSelectOption(option)}
                          className={`group flex min-h-[46px] w-full items-center justify-between gap-3 rounded-xl border px-4 py-2.5 text-start text-sm font-semibold transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2563EB] ${
                            isEliminated
                              ? 'cursor-not-allowed border-slate-100 bg-slate-50 text-slate-300 line-through'
                              : 'border-slate-200 bg-white text-slate-900 hover:border-[#2563EB] hover:bg-blue-50/50 active:bg-blue-50'
                          }`}
                        >
                          <span className="flex items-center gap-3">
                            <span
                              className={`font-mono tabular-nums inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-lg border text-xs font-bold transition-colors ${
                                isEliminated
                                  ? 'border-slate-200 bg-slate-100 text-slate-300'
                                  : 'border-slate-200 bg-[#F8FAFC] text-slate-600 group-hover:border-[#2563EB] group-hover:bg-[#2563EB] group-hover:text-white'
                              }`}
                            >
                              {optIdx + 1}
                            </span>
                            <span>{option}</span>
                          </span>
                        </button>
                      );
                    })}
                  </div>

                  {/* Pass / Skip Button */}
                  <div className="mt-3">
                    <button
                      type="button"
                      disabled={phase !== 'PLAYING'}
                      onClick={handlePass}
                      className="inline-flex min-h-[44px] w-full items-center justify-center gap-2 whitespace-nowrap rounded-xl bg-[#F59E0B] px-4 py-2.5 text-sm font-bold text-slate-950 transition-colors hover:bg-amber-400 disabled:opacity-50"
                    >
                      <SkipForward className="h-4 w-4" aria-hidden="true" />
                      {ui.passBtn}
                    </button>
                  </div>

                  {/* Live Inline Feedback */}
                  {lastFeedback && (
                    <div
                      className={`mt-4 flex items-center gap-2 rounded-lg border px-3.5 py-2.5 text-xs font-semibold ${
                        lastFeedback.type === 'correct'
                          ? 'border-emerald-200 bg-emerald-50 text-[#059669]'
                          : lastFeedback.type === 'wrong'
                            ? 'border-red-200 bg-red-50 text-red-700'
                            : 'border-amber-200 bg-amber-50 text-amber-800'
                      }`}
                    >
                      {lastFeedback.type === 'correct' && <Check className="h-4 w-4 shrink-0" />}
                      {lastFeedback.type === 'wrong' && <X className="h-4 w-4 shrink-0" />}
                      {lastFeedback.type === 'passed' && (
                        <SkipForward className="h-4 w-4 shrink-0" />
                      )}
                      <span>{lastFeedback.message}</span>
                    </div>
                  )}
                </div>
              )}

              {/* SUMMARY STATE CARD */}
              {phase === 'SUMMARY' && (
                <div className="rounded-2xl border border-slate-200 bg-white p-6 text-slate-900 sm:p-7">
                  <div className="flex flex-wrap items-start justify-between gap-3">
                    <div>
                      <h2 className="font-display text-2xl font-bold text-slate-900">
                        {ui.summaryTitle}
                      </h2>
                      <p className="mt-1 text-sm text-slate-600">{ui.summarySubtitle}</p>
                    </div>
                    <span className="tabular-nums font-display text-2xl font-extrabold text-[#059669]">
                      {correctCount}/{nodes.length}
                    </span>
                  </div>

                  {/* Head-to-Head Comparison when Challenge is active */}
                  {challenge && (
                    <div className="mt-5 rounded-xl border border-slate-200 bg-[#F8FAFC] p-4">
                      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-200 pb-2.5">
                        <span className="text-xs font-bold text-slate-900">{ui.compareTitle}</span>
                        <span
                          className={`text-xs font-bold ${
                            challengeOutcome === 'you'
                              ? 'text-[#059669]'
                              : challengeOutcome === 'tie'
                                ? 'text-[#D97706]'
                                : 'text-[#2563EB]'
                          }`}
                        >
                          {challengeOutcome === 'you'
                            ? ui.compareWinnerYou
                            : challengeOutcome === 'tie'
                              ? ui.compareWinnerTie
                              : ui.compareWinnerChallenger}
                        </span>
                      </div>

                      <div className="mt-3 grid grid-cols-3 gap-2 text-xs">
                        <div className="font-semibold text-slate-500">Metric</div>
                        <div className="font-bold text-[#2563EB]">
                          {playerName.trim() || ui.compareYou}
                        </div>
                        <div className="font-bold text-[#D97706]">{challenge.name}</div>

                        <div className="text-slate-600">{ui.statCorrect}</div>
                        <div className="tabular-nums font-bold text-slate-900">
                          {correctCount}/{nodes.length}
                        </div>
                        <div className="tabular-nums font-bold text-slate-900">
                          {challenge.score}/{nodes.length}
                        </div>

                        <div className="text-slate-600">{ui.compareTimeUsed}</div>
                        <div className="tabular-nums font-semibold text-slate-900">
                          {timeUsed}
                          {ui.secondsShort}
                        </div>
                        <div className="tabular-nums font-semibold text-slate-900">
                          {challenge.time}
                          {ui.secondsShort}
                        </div>

                        <div className="text-slate-600">{ui.compareBestStreak}</div>
                        <div className="tabular-nums font-semibold text-slate-900">
                          {bestStreak}
                        </div>
                        <div className="tabular-nums font-semibold text-slate-900">
                          {challenge.streak}
                        </div>
                      </div>
                    </div>
                  )}

                  {/* WhatsApp Challenge / Rematch + Copy Link + Play Again */}
                  <div className="mt-5 flex flex-wrap gap-2.5">
                    <button
                      type="button"
                      onClick={() => handleShareWhatsApp(Boolean(challenge))}
                      className="inline-flex min-h-[44px] items-center gap-2 whitespace-nowrap rounded-xl bg-[#059669] px-4 py-2.5 text-xs font-bold text-white transition-colors hover:bg-emerald-700"
                    >
                      <MessageCircle className="h-4 w-4" aria-hidden="true" />
                      {challenge ? ui.summaryRematchWa : ui.summaryShareWa}
                    </button>

                    <button
                      type="button"
                      onClick={handleCopyChallengeLink}
                      className="inline-flex min-h-[44px] items-center gap-2 whitespace-nowrap rounded-xl border border-slate-200 bg-[#F8FAFC] px-4 py-2.5 text-xs font-semibold text-slate-800 transition-colors hover:bg-slate-100"
                    >
                      <Copy className="h-4 w-4" aria-hidden="true" />
                      {copiedLink ? ui.summaryCopied : ui.summaryCopyLink}
                    </button>

                    <button
                      type="button"
                      onClick={handleNewWheel}
                      className="inline-flex min-h-[44px] items-center gap-2 whitespace-nowrap rounded-xl bg-[#2563EB] px-4 py-2.5 text-xs font-bold text-white transition-colors hover:bg-blue-700"
                    >
                      <RotateCcw className="h-4 w-4" aria-hidden="true" />
                      {ui.summaryPlayAgain}
                    </button>
                  </div>

                  {/* Save missed words to Notes */}
                  {wrongCount > 0 && (
                    <div className="mt-4 flex items-center gap-3">
                      <button
                        type="button"
                        onClick={handleSaveMissedToNotes}
                        className="text-xs font-semibold text-[#2563EB] underline-offset-4 hover:underline"
                      >
                        {ui.saveMissedToNotes} ({wrongCount})
                      </button>
                      {notesSavedToast && (
                        <span className="text-xs font-semibold text-[#059669]">
                          {ui.savedToNotesToast}
                        </span>
                      )}
                    </div>
                  )}

                  {/* Interactive Letter Review Inspector */}
                  {reviewNode && (
                    <div className="mt-6 border-t border-slate-200 pt-5">
                      <div className="flex items-center justify-between">
                        <h3 className="font-display text-sm font-bold text-slate-900">
                          {ui.reviewTitle}
                        </h3>
                        <span className="text-xs font-semibold text-slate-500">
                          {reviewNode.letter} ·{' '}
                          {reviewNode.status === 'correct'
                            ? ui.statusCorrect
                            : reviewNode.status === 'wrong'
                              ? ui.statusWrong
                              : ui.statusPassed}
                        </span>
                      </div>

                      <div className="mt-3 flex flex-wrap gap-1.5">
                        {nodes.map((n, idx) => (
                          <button
                            key={`${n.letter}-${idx}`}
                            type="button"
                            onClick={() => setSelectedReviewIndex(idx)}
                            className={`h-8 w-8 rounded-lg text-xs font-bold transition-colors ${
                              idx === selectedReviewIndex
                                ? 'ring-2 ring-[#2563EB] ring-offset-1'
                                : ''
                            } ${
                              n.status === 'correct'
                                ? 'bg-[#059669] text-white'
                                : n.status === 'wrong'
                                  ? 'bg-red-600 text-white'
                                  : n.status === 'passed'
                                    ? 'bg-[#D97706] text-white'
                                    : 'bg-slate-200 text-slate-700'
                            }`}
                          >
                            {n.letter}
                          </button>
                        ))}
                      </div>

                      <div className="mt-3 rounded-xl border border-slate-200 bg-[#F8FAFC] p-3.5 text-xs">
                        <p className="font-medium text-slate-800">{reviewNode.clue}</p>
                        <div className="mt-2 flex flex-wrap gap-4">
                          <span>
                            <strong className="text-slate-600">{ui.reviewCorrectAnswer}:</strong>{' '}
                            <span className="font-bold text-[#059669]">{reviewNode.answer}</span>
                          </span>
                          <span>
                            <strong className="text-slate-600">{ui.reviewYourAnswer}:</strong>{' '}
                            <span className="font-semibold text-slate-800">
                              {reviewNode.userAnswer || '—'}
                            </span>
                          </span>
                        </div>
                      </div>
                    </div>
                  )}
                </div>
              )}
            </div>
          </div>
        </section>
      </div>

      <main>
        {/* High-Converting Amazon.es Affiliate Showcase (placed directly below main stage for maximum visibility) */}
        <AffiliateShelf
          heading={ui.affiliateHeading}
          subheading={ui.affiliateSubheading}
          disclosure={ui.affiliateDisclosure}
          products={ui.affiliateProducts}
        />

        {/* LocalStorage History, Vocabulary Notes & JSON Backup */}
        <HistoryNotesPanel
          ui={ui}
          lang={lang}
          playerName={playerName}
          stats={stats}
          history={history}
          notes={notes}
          onAddNote={handleAddManualNote}
          onDeleteNote={handleDeleteNote}
          onClearHistory={() => {
            setHistory([]);
            saveHistory([]);
            setStats(DEFAULT_STATS);
            saveStats(DEFAULT_STATS);
          }}
          onRestoreBackup={(restored) => {
            setPlayerName(restored.playerName);
            savePlayerName(restored.playerName);
            setStats(restored.stats);
            saveStats(restored.stats);
            setHistory(restored.history);
            saveHistory(restored.history);
            setNotes(restored.notes);
            saveNotes(restored.notes);
          }}
        />

        {/* Media.net Ad Slot 1 */}
        <AdSlot slotId="medianet-slot-1" label={ui.adLabel} minHeightClass="min-h-[112px]" />

        {/* Editorial SEO Guide + Interactive FAQ + Transparent Notice */}
        <EditorialSeoSection editorial={editorial} />

        {/* Media.net Ad Slot 2: Bottom of page before footer */}
        <AdSlot slotId="medianet-slot-2" label={ui.adLabel} minHeightClass="min-h-[120px]" />

        {/* Print-Only Sheet */}
        <PrintSummarySheet
          ui={ui}
          nodes={nodes}
          topic={topic}
          correctCount={correctCount}
          wrongCount={wrongCount}
          timeUsed={timeUsed}
          bestStreak={bestStreak}
          challenge={challenge}
        />
      </main>

      {/* Clean Bright Footer */}
      <footer className="no-print border-t border-stone-200 bg-white py-8 text-slate-600">
        <div className="mx-auto flex max-w-6xl flex-col items-start justify-between gap-4 px-4 text-xs sm:flex-row sm:items-center sm:px-6">
          <span>{editorial.footerRights}</span>
          <a
            href={CANONICAL_ORIGIN}
            className="font-semibold text-[#2563EB] hover:text-blue-800"
          >
            roscocue.bastelar.com
          </a>
        </div>
      </footer>
    </div>
  );
}
