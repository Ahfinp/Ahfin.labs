import type {
  AchievementCategory,
  AchievementItem,
} from '../data/portfolioData';

export interface BinusClockParts {
  timeText: string;
  dateText: string;
}

export interface GraduationCountdown {
  days: number;
  hours: number;
  minutes: number;
  seconds: number;
  progressPercent: number;
  isGraduated: boolean;
}

export interface PingSample {
  seq: number;
  host: string;
  bytes: number;
  ttl: number;
  timeMs: number;
}

export interface PingStats {
  sent: number;
  minMs: number;
  maxMs: number;
  avgMs: number;
  lastMs: number;
}

export function filterAchievements(
  items: AchievementItem[],
  category: AchievementCategory
): AchievementItem[] {
  if (category === 'semua') {
    return items;
  }
  return items.filter((item) => item.category === category);
}

export function getCategoryCount(
  items: AchievementItem[],
  category: AchievementCategory
): number {
  return filterAchievements(items, category).length;
}

export function getAdjacentAchievement(
  items: AchievementItem[],
  currentId: string,
  direction: 'prev' | 'next'
): AchievementItem | null {
  if (items.length === 0) {
    return null;
  }
  const currentIndex = items.findIndex((item) => item.id === currentId);
  if (currentIndex === -1) {
    return items[0];
  }
  const offset = direction === 'next' ? 1 : -1;
  const nextIndex = (currentIndex + offset + items.length) % items.length;
  return items[nextIndex];
}

export function getBinusClockParts(now: Date): BinusClockParts {
  const timeText = new Intl.DateTimeFormat('en-GB', {
    timeZone: 'Asia/Jakarta',
    hour: '2-digit',
    minute: '2-digit',
    second: '2-digit',
    hour12: false,
  }).format(now);

  const dateText = new Intl.DateTimeFormat('id-ID', {
    timeZone: 'Asia/Jakarta',
    weekday: 'short',
    day: 'numeric',
    month: 'short',
    year: 'numeric',
  }).format(now);

  return { timeText, dateText };
}

export function getGraduationCountdown(
  now: Date,
  targetDate: Date,
  startDate: Date
): GraduationCountdown {
  const nowMs = now.getTime();
  const targetMs = targetDate.getTime();
  const startMs = startDate.getTime();
  const totalSpan = Math.max(1, targetMs - startMs);
  const elapsed = Math.min(Math.max(0, nowMs - startMs), totalSpan);
  const progressPercent = Number(((elapsed / totalSpan) * 100).toFixed(2));

  const remainingMs = targetMs - nowMs;
  if (remainingMs <= 0) {
    return {
      days: 0,
      hours: 0,
      minutes: 0,
      seconds: 0,
      progressPercent: 100,
      isGraduated: true,
    };
  }

  const totalSeconds = Math.floor(remainingMs / 1000);
  const days = Math.floor(totalSeconds / 86400);
  const hours = Math.floor((totalSeconds % 86400) / 3600);
  const minutes = Math.floor((totalSeconds % 3600) / 60);
  const seconds = totalSeconds % 60;

  return {
    days,
    hours,
    minutes,
    seconds,
    progressPercent,
    isGraduated: false,
  };
}

export function simulatePingSample(
  host: string,
  seq: number,
  rng: () => number = Math.random
): PingSample {
  const normalized = host.trim() || '8.8.8.8';
  let baseMs = 14.2;
  let jitter = 5.5;
  let ttl = 117;

  if (normalized === '1.1.1.1') {
    baseMs = 9.4;
    jitter = 3.8;
    ttl = 58;
  } else if (normalized.includes('binus')) {
    baseMs = 18.6;
    jitter = 7.2;
    ttl = 54;
  } else if (normalized !== '8.8.8.8') {
    baseMs = 22.0;
    jitter = 11.0;
    ttl = 56;
  }

  const wave = Math.sin(seq * 0.7) * 1.4;
  const raw = baseMs + wave + (rng() - 0.5) * jitter;
  const timeMs = Number(Math.max(4.1, raw).toFixed(1));

  return {
    seq,
    host: normalized,
    bytes: 64,
    ttl,
    timeMs,
  };
}

export function computePingStats(samples: PingSample[]): PingStats {
  if (samples.length === 0) {
    return { sent: 0, minMs: 0, maxMs: 0, avgMs: 0, lastMs: 0 };
  }
  const times = samples.map((s) => s.timeMs);
  const minMs = Math.min(...times);
  const maxMs = Math.max(...times);
  const sum = times.reduce((acc, v) => acc + v, 0);
  const avgMs = Number((sum / times.length).toFixed(1));
  const lastMs = times[times.length - 1];

  return {
    sent: samples.length,
    minMs,
    maxMs,
    avgMs,
    lastMs,
  };
}

export function escapeHtml(input: string): string {
  return input
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}
