import { MARQUEE_ITEMS } from '../data/portfolioData';

export default function MarqueeRibbon() {
  const repeated = [...MARQUEE_ITEMS, ...MARQUEE_ITEMS];

  return (
    <div
      aria-hidden="true"
      className="overflow-hidden border-y border-[#1E283A] bg-[#0A0E17] py-3.5"
    >
      <div className="marquee-track flex items-center gap-10 whitespace-nowrap font-mono text-xs tracking-wide text-[#94A3B8]">
        {repeated.map((label, idx) => (
          <span key={`${label}-${idx}`} className="flex items-center gap-10">
            <span>{label}</span>
            <span className="text-[#3B82F6]">/</span>
          </span>
        ))}
      </div>
    </div>
  );
}
