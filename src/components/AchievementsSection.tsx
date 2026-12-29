import { useState } from 'react';
import { ArrowUpRight, Award } from 'lucide-react';
import {
  ACHIEVEMENTS,
  CATEGORY_FILTERS,
  type AchievementCategory,
  type AchievementItem,
} from '../data/portfolioData';
import {
  filterAchievements,
  getCategoryCount,
} from '../utils/portfolioLogic';

interface AchievementsSectionProps {
  onSelect: (item: AchievementItem) => void;
}

function CertificateThumbnail({ item }: { item: AchievementItem }) {
  const [imgFailed, setImgFailed] = useState(false);

  if (!item.imageSrc || imgFailed) {
    return (
      <div className="flex aspect-[16/10] w-full flex-col justify-between rounded-xl border border-[#1E283A] bg-[#121928] p-5">
        <div className="flex items-center justify-between text-xs text-[#94A3B8]">
          <span>{item.categoryLabel}</span>
          <Award className="h-4 w-4 text-[#60A5FA]" aria-hidden="true" />
        </div>
        <div>
          <p className="text-base font-semibold tracking-tight text-white">
            {item.highlight ?? item.title}
          </p>
          <p className="mt-1 text-xs text-[#94A3B8]">{item.issuer}</p>
        </div>
      </div>
    );
  }

  return (
    <div
      className={`overflow-hidden rounded-xl border border-[#1E283A] ${
        item.imageAspect === 'portrait' ? 'bg-white p-2' : 'bg-[#121928]'
      }`}
    >
      <img
        src={item.imageSrc}
        alt={`Pratinjau sertifikat ${item.title}`}
        loading="lazy"
        referrerPolicy="no-referrer"
        onError={() => setImgFailed(true)}
        className={`aspect-[16/10] w-full transition-transform duration-300 group-hover:scale-[1.03] ${
          item.imageAspect === 'portrait'
            ? 'object-contain object-center'
            : 'object-cover object-center'
        }`}
      />
    </div>
  );
}

export default function AchievementsSection({
  onSelect,
}: AchievementsSectionProps) {
  const [activeCategory, setActiveCategory] =
    useState<AchievementCategory>('semua');

  const filtered = filterAchievements(ACHIEVEMENTS, activeCategory);

  return (
    <section
      id="prestasi"
      className="border-b border-[#1E283A] bg-[#0A0E17] py-20 md:py-24"
    >
      <div className="mx-auto max-w-6xl px-6">
        <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <div className="max-w-xl">
            <h2 className="font-display text-[clamp(1.85rem,3.2vw,2.5rem)] font-bold tracking-[-0.025em] text-white">
              Prestasi &amp; Sertifikasi
            </h2>
            <p className="mt-3 text-base text-[#94A3B8]">
              Klik setiap kartu untuk melihat pratinjau penuh sertifikat, nomor
              kredensial, serta rincian kompetensi.
            </p>
          </div>
          <p className="font-mono text-xs tabular-nums text-[#94A3B8] whitespace-nowrap shrink-0">
            Menampilkan {filtered.length} dari {ACHIEVEMENTS.length} dokumen
          </p>
        </div>

        <div
          role="group"
          aria-label="Filter kategori prestasi dan sertifikasi"
          className="mt-8 flex flex-wrap gap-2"
        >
          {CATEGORY_FILTERS.map((filter) => {
            const isActive = activeCategory === filter.id;
            const count = getCategoryCount(ACHIEVEMENTS, filter.id);
            return (
              <button
                key={filter.id}
                type="button"
                aria-pressed={isActive}
                onClick={() => setActiveCategory(filter.id)}
                className={`inline-flex min-h-[40px] items-center gap-2 rounded-lg px-4 py-2 text-sm font-medium whitespace-nowrap shrink-0 transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#3B82F6] ${
                  isActive
                    ? 'bg-[#2563EB] text-white'
                    : 'border border-[#1E283A] bg-[#0D121D] text-[#94A3B8] hover:border-[#3B82F6]/50 hover:text-white'
                }`}
              >
                <span>{filter.label}</span>
                <span
                  className={`font-mono text-xs tabular-nums ${
                    isActive ? 'text-white/80' : 'text-[#64748B]'
                  }`}
                >
                  {count}
                </span>
              </button>
            );
          })}
        </div>

        <div
          data-testid="achievement-grid"
          className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3"
        >
          {filtered.map((item) => (
            <button
              key={item.id}
              type="button"
              onClick={() => onSelect(item)}
              aria-label={`Buka detail ${item.title}`}
              className="achievement-card group flex flex-col rounded-2xl border border-[#1E283A] bg-[#0D121D] p-5 text-left"
            >
              <CertificateThumbnail item={item} />

              <div className="mt-5 flex flex-1 flex-col">
                <p className="text-xs text-[#94A3B8]">
                  <span>{item.categoryLabel}</span>
                  <span className="mx-1.5 text-[#334155]" aria-hidden="true">
                    ·
                  </span>
                  <span className="font-mono tabular-nums">{item.year}</span>
                </p>

                <h3 className="mt-2 text-lg font-semibold leading-snug tracking-tight text-white">
                  {item.title}
                </h3>

                <p className="mt-1 mb-5 text-sm text-[#94A3B8]">{item.issuer}</p>

                <div className="mt-auto flex items-center justify-between gap-3 border-t border-[#1E283A] pt-4 text-xs text-[#94A3B8]">
                  <span className="truncate font-mono tabular-nums">
                    {item.credentialId ? `ID ${item.credentialId}` : item.dateLabel}
                  </span>
                  <span className="inline-flex items-center gap-1 font-medium text-[#60A5FA] whitespace-nowrap shrink-0">
                    Detail
                    <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </span>
                </div>
              </div>
            </button>
          ))}
        </div>
      </div>
    </section>
  );
}
