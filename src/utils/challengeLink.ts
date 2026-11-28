import { isSupportedLang } from '../config/site';
import type { ChallengePayload, ClueMode, LangCode, TopicId } from '../types/rosco';

function utf8ToBase64Url(str: string): string {
  const bytes = new TextEncoder().encode(str);
  let binary = '';
  for (let i = 0; i < bytes.length; i += 1) {
    binary += String.fromCharCode(bytes[i]);
  }
  return btoa(binary).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');
}

function base64UrlToUtf8(b64url: string): string {
  let b64 = b64url.replace(/-/g, '+').replace(/_/g, '/');
  while (b64.length % 4 !== 0) {
    b64 += '=';
  }
  const binary = atob(b64);
  const bytes = new Uint8Array(binary.length);
  for (let i = 0; i < binary.length; i += 1) {
    bytes[i] = binary.charCodeAt(i);
  }
  return new TextDecoder().decode(bytes);
}

export function encodeChallengePayload(payload: ChallengePayload): string {
  const sanitized: ChallengePayload = {
    v: 1,
    lang: payload.lang,
    topic: payload.topic,
    mode: payload.mode,
    seed: Math.abs(Math.floor(payload.seed)) || 100001,
    dur: Math.min(300, Math.max(60, Math.floor(payload.dur))),
    name: (payload.name || 'Friend').trim().slice(0, 24),
    score: Math.max(0, Math.floor(payload.score)),
    wrong: Math.max(0, Math.floor(payload.wrong)),
    time: Math.max(0, Math.floor(payload.time)),
    streak: Math.max(0, Math.floor(payload.streak)),
  };
  return utf8ToBase64Url(JSON.stringify(sanitized));
}

const VALID_TOPICS: TopicId[] = ['general', 'science', 'geography'];
const VALID_MODES: ClueMode[] = ['starts', 'contains'];

export function decodeChallengePayload(token: string | null): ChallengePayload | null {
  if (!token) return null;
  try {
    const raw = JSON.parse(base64UrlToUtf8(token)) as Partial<ChallengePayload>;
    if (!raw || raw.v !== 1) return null;
    if (!isSupportedLang(raw.lang)) return null;
    if (!raw.topic || !VALID_TOPICS.includes(raw.topic)) return null;
    if (!raw.mode || !VALID_MODES.includes(raw.mode)) return null;
    if (typeof raw.seed !== 'number' || !Number.isFinite(raw.seed)) return null;

    return {
      v: 1,
      lang: raw.lang,
      topic: raw.topic,
      mode: raw.mode,
      seed: Math.abs(Math.floor(raw.seed)),
      dur: typeof raw.dur === 'number' ? Math.min(300, Math.max(60, Math.floor(raw.dur))) : 150,
      name: typeof raw.name === 'string' && raw.name.trim() ? raw.name.trim().slice(0, 24) : 'Friend',
      score: typeof raw.score === 'number' ? Math.max(0, Math.floor(raw.score)) : 0,
      wrong: typeof raw.wrong === 'number' ? Math.max(0, Math.floor(raw.wrong)) : 0,
      time: typeof raw.time === 'number' ? Math.max(0, Math.floor(raw.time)) : 0,
      streak: typeof raw.streak === 'number' ? Math.max(0, Math.floor(raw.streak)) : 0,
    };
  } catch {
    return null;
  }
}

export function buildShareableChallengeUrl(payload: ChallengePayload, lang: LangCode): string {
  const url = new URL(window.location.origin + window.location.pathname);
  if (lang !== 'en') {
    url.searchParams.set('lang', lang);
  }
  url.searchParams.set('c', encodeChallengePayload(payload));
  return url.toString();
}

export function buildWhatsAppUrl(text: string): string {
  return `https://wa.me/?text=${encodeURIComponent(text)}`;
}
