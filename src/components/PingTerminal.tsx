import { useCallback, useEffect, useRef, useState } from 'react';
import { Pause, Play, RotateCcw, Terminal, Zap } from 'lucide-react';
import {
  computePingStats,
  simulatePingSample,
  type PingSample,
} from '../utils/portfolioLogic';

const PRESET_HOSTS = ['8.8.8.8', '1.1.1.1', 'binus.ac.id'];
const MAX_SAMPLES = 24;
const VISIBLE_LINES = 4;

function buildSparklinePoints(samples: PingSample[]): string {
  if (samples.length === 0) return '';
  const width = 220;
  const height = 28;
  const pad = 2;
  const times = samples.map((s) => s.timeMs);
  const min = Math.min(...times, 4);
  const max = Math.max(...times, min + 10);
  const range = Math.max(1, max - min);

  return samples
    .map((sample, idx) => {
      const x =
        samples.length === 1
          ? width / 2
          : (idx / (samples.length - 1)) * (width - pad * 2) + pad;
      const y = height - pad - ((sample.timeMs - min) / range) * (height - pad * 2);
      return `${x.toFixed(1)},${y.toFixed(1)}`;
    })
    .join(' ');
}

export default function PingTerminal() {
  const [host, setHost] = useState('8.8.8.8');
  const [running, setRunning] = useState(true);
  const seqRef = useRef(0);
  const [samples, setSamples] = useState<PingSample[]>(() => {
    const initial: PingSample[] = [];
    for (let i = 1; i <= 3; i += 1) {
      initial.push(simulatePingSample('8.8.8.8', i));
    }
    seqRef.current = 3;
    return initial;
  });

  const pushSample = useCallback((targetHost: string) => {
    seqRef.current += 1;
    const next = simulatePingSample(targetHost, seqRef.current);
    setSamples((prev) => [...prev.slice(-(MAX_SAMPLES - 1)), next]);
  }, []);

  useEffect(() => {
    if (!running) return;
    const timer = window.setInterval(() => {
      pushSample(host);
    }, 1050);
    return () => window.clearInterval(timer);
  }, [host, running, pushSample]);

  const handleSelectHost = (nextHost: string) => {
    if (nextHost === host) return;
    setHost(nextHost);
    seqRef.current = 1;
    setSamples([simulatePingSample(nextHost, 1)]);
  };

  const handleReset = () => {
    seqRef.current = 1;
    setSamples([simulatePingSample(host, 1)]);
  };

  const stats = computePingStats(samples);
  const recentLines = samples.slice(-VISIBLE_LINES);
  const sparkPoints = buildSparklinePoints(samples);

  return (
    <div
      data-testid="ping-terminal"
      className="overflow-hidden rounded-2xl border border-[#1E283A] bg-[#070A12] text-[#E2E8F0] shadow-[0_18px_40px_-24px_rgba(37,99,235,0.45)]"
    >
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#1E283A] bg-[#0D121D] px-4 py-3">
        <div className="flex items-center gap-2">
          <Terminal className="h-4 w-4 text-[#34D399]" aria-hidden="true" />
          <span className="font-mono text-xs font-medium text-white">
            ping {host}
          </span>
        </div>

        <div className="flex items-center gap-1">
          {PRESET_HOSTS.map((preset) => (
            <button
              key={preset}
              type="button"
              onClick={() => handleSelectHost(preset)}
              aria-pressed={host === preset}
              className={`rounded-md px-2 py-1 font-mono text-[11px] whitespace-nowrap shrink-0 transition-colors ${
                host === preset
                  ? 'bg-[#2563EB] text-white'
                  : 'text-[#94A3B8] hover:bg-[#1E283A] hover:text-white'
              }`}
            >
              {preset}
            </button>
          ))}
        </div>
      </div>

      <div className="px-4 py-3 font-mono text-xs leading-relaxed">
        <p className="text-[#64748B]">
          PING {host} ({host}): 64 bytes data · Simulasi interaktif
        </p>

        <div className="mt-2 h-[88px] space-y-1 overflow-hidden">
          {recentLines.map((line) => (
            <p
              key={`${line.host}-${line.seq}`}
              className="tabular-nums text-[#E2E8F0]"
            >
              <span className="text-[#475569]">64B from</span>{' '}
              <span className="text-[#60A5FA]">{line.host}</span>
              <span className="text-[#475569]">: seq=</span>
              {line.seq}
              <span className="text-[#475569]"> ttl=</span>
              {line.ttl}
              <span className="text-[#475569]"> time=</span>
              <span className="font-semibold text-[#34D399]">
                {line.timeMs.toFixed(1)} ms
              </span>
            </p>
          ))}
        </div>
      </div>

      <div className="flex flex-wrap items-center justify-between gap-3 border-t border-[#1E283A] bg-[#0B101B] px-4 py-2.5">
        <div className="flex items-center gap-4 font-mono text-[11px] tabular-nums text-[#94A3B8]">
          <span>
            avg <strong className="text-white">{stats.avgMs.toFixed(1)}ms</strong>
          </span>
          <span>
            min <strong className="text-white">{stats.minMs.toFixed(1)}ms</strong>
          </span>
          <span>
            sent <strong className="text-white">{stats.sent}</strong>
          </span>
        </div>

        <div className="flex items-center gap-2.5">
          {sparkPoints && (
            <svg
              width="72"
              height="22"
              viewBox="0 0 220 28"
              className="hidden sm:block"
              aria-hidden="true"
            >
              <polyline
                fill="none"
                stroke="#34D399"
                strokeWidth="3"
                strokeLinecap="round"
                strokeLinejoin="round"
                points={sparkPoints}
              />
            </svg>
          )}
          <div className="flex items-center gap-1">
            <button
              type="button"
              onClick={() => pushSample(host)}
              aria-label="Kirim ping manual"
              className="inline-flex h-7 items-center gap-1 rounded-md bg-[#2563EB]/20 border border-[#3B82F6]/40 px-2 text-[11px] font-medium text-[#93C5FD] transition-colors hover:bg-[#2563EB] hover:text-white"
            >
              <Zap className="h-3 w-3" aria-hidden="true" />
              Ping
            </button>
            <button
              type="button"
              onClick={() => setRunning((prev) => !prev)}
              aria-label={running ? 'Jeda simulasi ping' : 'Lanjutkan simulasi ping'}
              className="inline-flex h-7 items-center gap-1 rounded-md border border-[#1E283A] px-2.5 text-[11px] font-medium text-[#E2E8F0] transition-colors hover:bg-[#1E283A]"
            >
              {running ? (
                <>
                  <Pause className="h-3 w-3" aria-hidden="true" />
                  Jeda
                </>
              ) : (
                <>
                  <Play className="h-3 w-3" aria-hidden="true" />
                  Mulai
                </>
              )}
            </button>
            <button
              type="button"
              onClick={handleReset}
              aria-label="Reset log ping"
              className="inline-flex h-7 w-7 items-center justify-center rounded-md border border-[#1E283A] text-[#94A3B8] transition-colors hover:bg-[#1E283A] hover:text-white"
            >
              <RotateCcw className="h-3 w-3" aria-hidden="true" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
