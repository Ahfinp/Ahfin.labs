import { Blocks, Code2, Download, Network, Palette } from 'lucide-react';
import { TECH_PILLARS, type TechPillar } from '../data/portfolioData';

interface TechFocusSectionProps {
  onDownloadHtml: () => void;
}

function TechIcon({ id }: { id: TechPillar['id'] }) {
  const props = { className: 'h-5 w-5', 'aria-hidden': true as const };
  switch (id) {
    case 'networking':
      return <Network {...props} />;
    case 'coding':
      return <Code2 {...props} />;
    case 'design':
      return <Palette {...props} />;
    case 'blockchain':
      return <Blocks {...props} />;
  }
}

export default function TechFocusSection({
  onDownloadHtml,
}: TechFocusSectionProps) {
  return (
    <section
      id="teknologi"
      className="border-b border-[#1E283A] bg-[#06080D] py-20 md:py-24"
    >
      <div className="mx-auto max-w-6xl px-6">
        <div className="max-w-2xl">
          <h2 className="font-display text-[clamp(1.85rem,3.2vw,2.5rem)] font-bold tracking-[-0.025em] text-white">
            Fokus &amp; Eksplorasi Teknologi
          </h2>
          <p className="mt-3 text-base text-[#94A3B8]">
            Pondasi utama di infrastruktur jaringan komputer yang dilengkapi C++, OOP,
            desain minimalis, serta keamanan dan blockchain.
          </p>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {TECH_PILLARS.map((pillar) => (
            <article
              key={pillar.id}
              className="tech-card flex flex-col rounded-2xl border border-[#1E283A] bg-[#0D121D] p-6"
            >
              <div className="flex h-11 w-11 items-center justify-center rounded-xl border border-[#3B82F6]/30 bg-[#2563EB]/15 text-[#60A5FA]">
                <TechIcon id={pillar.id} />
              </div>
              <p className="mt-5 text-xs text-[#94A3B8]">{pillar.subtitle}</p>
              <h3 className="mt-1 text-base font-semibold tracking-tight text-white">
                {pillar.title}
              </h3>
              <p className="mt-2 flex-1 text-sm leading-[1.6] text-[#94A3B8]">
                {pillar.description}
              </p>
              <p className="mt-5 border-t border-[#1E283A] pt-4 font-mono text-[11px] text-[#CBD5E1]">
                {pillar.skills.join(' · ')}
              </p>
            </article>
          ))}
        </div>

        <div className="mt-12 flex flex-col items-start justify-between gap-6 rounded-2xl border border-[#1E283A] bg-[#0D121D] p-6 md:flex-row md:items-center md:p-8">
          <div className="max-w-xl">
            <h3 className="text-lg font-semibold tracking-tight text-white">
              Butuh versi satu file HTML offline?
            </h3>
            <p className="mt-1 text-sm text-[#94A3B8]">
              Unduh versi portofolio gelap lengkap dalam satu file{' '}
              <span className="font-mono text-[#60A5FA]">portofolio-ahfin.html</span>{' '}
              (sudah termasuk jam WIB, hitung mundur BINUS, dan terminal ping interaktif)
              agar langsung bisa dibuka di browser laptop.
            </p>
          </div>
          <button
            type="button"
            onClick={onDownloadHtml}
            className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-lg bg-[#2563EB] px-5 py-2.5 text-sm font-semibold text-white whitespace-nowrap shrink-0 transition-all hover:bg-[#3B82F6] hover:shadow-[0_0_24px_-6px_rgba(59,130,246,0.7)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#3B82F6]"
          >
            <Download className="h-4 w-4" aria-hidden="true" />
            Unduh portofolio-ahfin.html
          </button>
        </div>
      </div>
    </section>
  );
}
