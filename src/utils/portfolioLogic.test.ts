import test from 'node:test';
import assert from 'node:assert/strict';
import { ACHIEVEMENTS } from '../data/portfolioData';
import {
  computePingStats,
  escapeHtml,
  filterAchievements,
  getAdjacentAchievement,
  getBinusClockParts,
  getCategoryCount,
  getGraduationCountdown,
  simulatePingSample,
} from './portfolioLogic';
import { generateStandalonePortfolioHtml } from './portfolioHtml';

test('filterAchievements returns all 10 items and exact subsets per category', () => {
  assert.equal(filterAchievements(ACHIEVEMENTS, 'semua').length, 10);
  assert.equal(filterAchievements(ACHIEVEMENTS, 'jaringan').length, 3);
  assert.equal(filterAchievements(ACHIEVEMENTS, 'pengalaman').length, 2);
  assert.equal(filterAchievements(ACHIEVEMENTS, 'akademik').length, 2);
  assert.equal(filterAchievements(ACHIEVEMENTS, 'prestasi').length, 3);
});

test('getCategoryCount matches filtered length', () => {
  assert.equal(getCategoryCount(ACHIEVEMENTS, 'jaringan'), 3);
  assert.equal(getCategoryCount(ACHIEVEMENTS, 'prestasi'), 3);
  assert.equal(getCategoryCount(ACHIEVEMENTS, 'semua'), ACHIEVEMENTS.length);
});

test('getAdjacentAchievement wraps around at start and end boundaries', () => {
  const first = ACHIEVEMENTS[0];
  const last = ACHIEVEMENTS[ACHIEVEMENTS.length - 1];
  assert.equal(getAdjacentAchievement(ACHIEVEMENTS, first.id, 'prev')?.id, last.id);
  assert.equal(getAdjacentAchievement(ACHIEVEMENTS, last.id, 'next')?.id, first.id);
  assert.equal(getAdjacentAchievement([], 'any', 'next'), null);
});

test('getBinusClockParts formats Asia/Jakarta UTC+7 accurately', () => {
  const utc = new Date('2026-12-29T10:15:30Z');
  const parts = getBinusClockParts(utc);
  assert.equal(parts.timeText, '17:15:30');
  assert.ok(parts.dateText.includes('2026'));
});

test('getGraduationCountdown computes remaining time and progress cleanly', () => {
  const start = new Date('2026-09-01T00:00:00+07:00');
  const target = new Date('2030-09-01T00:00:00+07:00');
  const mid = new Date('2028-09-01T00:00:00+07:00');
  const res = getGraduationCountdown(mid, target, start);
  assert.equal(res.isGraduated, false);
  assert.ok(res.days >= 729 && res.days <= 731);
  assert.ok(res.progressPercent > 49 && res.progressPercent < 51);

  const after = getGraduationCountdown(new Date('2031-01-01T00:00:00Z'), target, start);
  assert.equal(after.isGraduated, true);
  assert.equal(after.days, 0);
  assert.equal(after.progressPercent, 100);
});

test('simulatePingSample and computePingStats return valid latency stats', () => {
  const samples = [
    simulatePingSample('8.8.8.8', 1, () => 0.2),
    simulatePingSample('8.8.8.8', 2, () => 0.8),
    simulatePingSample('8.8.8.8', 3, () => 0.5),
  ];
  assert.equal(samples[0].host, '8.8.8.8');
  assert.equal(samples[0].bytes, 64);
  const stats = computePingStats(samples);
  assert.equal(stats.sent, 3);
  assert.ok(stats.minMs <= stats.avgMs && stats.avgMs <= stats.maxMs);
  assert.equal(stats.lastMs, samples[2].timeMs);

  const empty = computePingStats([]);
  assert.equal(empty.sent, 0);
});

test('escapeHtml neutralizes HTML special characters', () => {
  assert.equal(
    escapeHtml('<script>"test" & \'x\'</script>'),
    '&lt;script&gt;&quot;test&quot; &amp; &#39;x&#39;&lt;/script&gt;'
  );
});

test('generateStandalonePortfolioHtml creates dark obsidian HTML with BINUS, BNSP, PKM, clock, countdown, and ping', () => {
  const html = generateStandalonePortfolioHtml();
  assert.match(html, /^<!DOCTYPE html>/);
  assert.match(html, /--bg:\s*#06080d/);
  assert.match(html, /BINUS University/);
  assert.match(html, /Junior Network Administrator/);
  assert.match(html, /61100 2522 4 0034379 2026/);
  assert.match(html, /Pengabdian Kepada Masyarakat \(PKM\)/);
  assert.match(html, /ping 8\.8\.8\.8/);
  assert.match(html, /Asia\/Jakarta/);
  assert.match(html, /2030-09-01/);
  assert.match(html, /Coding &amp; Web/);
  assert.match(html, /Blockchain &amp; Keamanan/);
});
