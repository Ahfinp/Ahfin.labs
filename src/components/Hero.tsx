import { useState, type MouseEvent } from 'react';
import { ArrowUpRight, Download } from 'lucide-react';
import { KEY_METRICS, PROFILE } from '../data/portfolioData';
import BinusLiveCard from './BinusLiveCard';
import PingTerminal from './PingTerminal';

interface HeroProps {
  onDownloadHtml: () => void;
}

export default function Hero({ onDownloadHtml }: HeroProps) {
  const [spot, setSpot] = useState({ x: 68, y: 38 });

  const handleMouseMove = (e: MouseEvent<HTMLElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = ((e.clientX - rect.left) / Math.max(1, rect.width)) * 100;
    const y = ((e.clientY - rect.top) / Math.max(1, rect.height)) * 100;
    setSpot({ x, y });
  };

  return (
    <section
      id="tentang"
      onMouseMove={handleMouseMove}
      className="relative overflow-hidden bg-[#06080D] pt-12 pb-16 md:pt-16 md:pb-20"
    >
      {/* Architectural grid + dynamic cursor spotlight */}
      <div
        aria-hidden="true"
        className="hero-grid-bg pointer-events-none absolute inset-0"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 transition-opacity duration-300"
        style={{
          background: `radial-gradient(640px circle at ${spot.x}% ${spot.y}%, rgba(37, 99, 235, 0.16), transparent 65%)`,
        }}
      />

      <div className="relative mx-auto max-w-6xl px-6">
        <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-12">
          <div className="flex flex-col justify-center lg:col-span-6">
            <p className="mb-4 text-sm text-[#94A3B8]">
              <span>{PROFILE.campusLabel}</span>
              <span className="mx-2 text-[#334155]" aria-hidden="true">
                ·
              </span>
              <span className="inline-block whitespace-nowrap">
                {PROFILE.location}
              </span>
            </p>
            <h1 className="font-display text-[clamp(2.45rem,4.6vw,3.9rem)] font-extrabold leading-[1.03] tracking-[-0.035em] text-white">
              {PROFILE.headline}
            </h1>
            <p className="mt-6 max-w-[54ch] text-base leading-[1.7] text-[#94A3B8]">
              {PROFILE.summary}
            </p>
            <p className="mt-4 font-mono text-xs text-[#94A3B8]">
              Fokus sekarang:{' '}
              <span className="text-[#60A5FA]">
                C++ · OOP · Jaringan · Web
              </span>
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-3">
              <a
                href="#pengalaman"
                className="inline-flex min-h-[44px] items-center justify-center rounded-lg bg-[#2563EB] px-6 py-2.5 text-sm font-semibold text-white whitespace-nowrap shrink-0 transition-all duration-150 hover:bg-[#3B82F6] hover:shadow-[0_0_28px_-6px_rgba(59,130,246,0.75)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#3B82F6]"
              >
                Lihat Perjalanan
              </a>
              <button
                type="button"
                onClick={onDownloadHtml}
                className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-lg border border-[#1E283A] bg-[#0D121D] px-5 py-2.5 text-sm font-medium text-[#E2E8F0] whitespace-nowrap shrink-0 transition-colors duration-150 hover:border-[#3B82F6]/60 hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#3B82F6]"
              >
                <Download className="h-4 w-4 text-[#60A5FA]" aria-hidden="true" />
                Unduh HTML
              </button>
              <a
                href={PROFILE.linkedinUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[44px] items-center gap-1 px-2 text-sm font-medium text-[#94A3B8] whitespace-nowrap shrink-0 transition-colors hover:text-white"
              >
                LinkedIn
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </a>
            </div>
          </div>

          <div className="flex flex-col gap-4 lg:col-span-6">
            <BinusLiveCard />
            <PingTerminal />
          </div>
        </div>

        <div className="mt-14 grid grid-cols-2 gap-8 border-y border-[#1E283A] py-7 md:grid-cols-4">
          {KEY_METRICS.map((metric) => (
            <div key={metric.label}>
              <p className="font-mono text-2xl font-bold tracking-tight tabular-nums text-white md:text-[1.85rem]">
                {metric.value}
              </p>
              <p className="mt-1 text-sm text-[#94A3B8]">{metric.label}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
