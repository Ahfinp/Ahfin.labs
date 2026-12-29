import { useEffect, useState } from 'react';
import {
  ChevronLeft,
  ChevronRight,
  ExternalLink,
  X,
} from 'lucide-react';
import type { AchievementItem } from '../data/portfolioData';

interface CertificateModalProps {
  item: AchievementItem | null;
  onClose: () => void;
  onPrev: () => void;
  onNext: () => void;
  currentIndex: number;
  totalCount: number;
}

export default function CertificateModal({
  item,
  onClose,
  onPrev,
  onNext,
  currentIndex,
  totalCount,
}: CertificateModalProps) {
  const [imgFailed, setImgFailed] = useState(false);

  useEffect(() => {
    setImgFailed(false);
  }, [item?.id]);

  useEffect(() => {
    if (!item) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
      if (e.key === 'ArrowLeft') onPrev();
      if (e.key === 'ArrowRight') onNext();
    };
    window.addEventListener('keydown', handleKey);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', handleKey);
    };
  }, [item, onClose, onPrev, onNext]);

  if (!item) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="modal-cert-title"
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#06080D]/85 p-4 backdrop-blur-md md:p-8"
      onClick={onClose}
    >
      <div
        className="relative flex max-h-[90vh] w-full max-w-5xl flex-col overflow-hidden rounded-2xl border border-[#1E283A] bg-[#0D121D] shadow-2xl md:grid md:grid-cols-12"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          type="button"
          onClick={onClose}
          aria-label="Tutup pratinjau sertifikat"
          className="absolute right-4 top-4 z-10 inline-flex h-10 w-10 items-center justify-center rounded-full border border-[#334155] bg-[#06080D]/95 text-white shadow-sm transition-colors hover:bg-[#1E283A] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#3B82F6]"
        >
          <X className="h-5 w-5" />
        </button>

        <div className="flex items-center justify-center bg-[#06080D] p-5 md:col-span-7 md:p-8">
          {item.imageSrc && !imgFailed ? (
            <img
              src={item.imageSrc}
              alt={`Dokumen sertifikat ${item.title}`}
              referrerPolicy="no-referrer"
              onError={() => setImgFailed(true)}
              className="max-h-[42vh] w-auto rounded-lg border border-[#1E283A] bg-white object-contain shadow-sm md:max-h-[72vh]"
            />
          ) : (
            <div className="flex min-h-[240px] w-full flex-col items-center justify-center rounded-xl border border-[#1E283A] bg-[#0D121D] p-8 text-center">
              <p className="text-xs text-[#94A3B8]">Dokumen Partisipasi</p>
              <p className="mt-2 text-xl font-bold tracking-tight text-white">
                {item.title}
              </p>
              <p className="mt-2 text-sm text-[#94A3B8]">{item.issuer}</p>
              <p className="mt-4 font-mono text-xs tabular-nums text-[#60A5FA]">
                {item.dateLabel}
              </p>
            </div>
          )}
        </div>

        <div className="flex flex-col overflow-y-auto border-t border-[#1E283A] p-6 md:col-span-5 md:border-l md:border-t-0 md:p-8">
          <p className="text-xs text-[#94A3B8]">
            <span>{item.categoryLabel}</span>
            <span className="mx-1.5 text-[#334155]" aria-hidden="true">
              ·
            </span>
            <span className="font-mono tabular-nums">
              {currentIndex + 1} / {totalCount}
            </span>
          </p>

          <h2
            id="modal-cert-title"
            className="mt-2 pr-8 font-display text-2xl font-bold leading-tight tracking-tight text-white"
          >
            {item.title}
          </h2>

          <p className="mt-1.5 text-sm font-medium text-[#60A5FA]">
            {item.issuer}
          </p>

          <div className="mt-5 grid grid-cols-2 gap-4 border-y border-[#1E283A] py-4 text-xs">
            <div>
              <p className="text-[#94A3B8]">Tanggal</p>
              <p className="mt-1 font-mono font-medium tabular-nums text-white">
                {item.dateLabel}
              </p>
            </div>
            <div>
              <p className="text-[#94A3B8]">
                {item.credentialId ? 'ID Kredensial' : 'Keterangan'}
              </p>
              <p className="mt-1 font-mono font-medium tabular-nums text-white break-all">
                {item.credentialId ?? item.highlight ?? 'Tersertifikasi'}
              </p>
            </div>
          </div>

          <p className="mt-5 text-sm leading-[1.65] text-[#94A3B8]">
            {item.summary}
          </p>

          <ul className="mt-4 space-y-2 text-sm leading-[1.6] text-[#E2E8F0]">
            {item.points.map((point) => (
              <li
                key={point}
                className="relative pl-4 before:absolute before:left-0 before:top-[0.6rem] before:h-1 before:w-1 before:rounded-full before:bg-[#3B82F6]"
              >
                {point}
              </li>
            ))}
          </ul>

          <div className="mt-auto flex flex-wrap items-center justify-between gap-3 pt-6">
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={onPrev}
                aria-label="Sertifikat sebelumnya"
                className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-[#1E283A] bg-[#06080D] text-white transition-colors hover:border-[#3B82F6]/60 hover:bg-[#121928]"
              >
                <ChevronLeft className="h-4 w-4" />
              </button>
              <button
                type="button"
                onClick={onNext}
                aria-label="Sertifikat berikutnya"
                className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-[#1E283A] bg-[#06080D] text-white transition-colors hover:border-[#3B82F6]/60 hover:bg-[#121928]"
              >
                <ChevronRight className="h-4 w-4" />
              </button>
            </div>

            {item.pdfSrc && (
              <a
                href={item.pdfSrc}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[40px] items-center gap-1.5 rounded-lg bg-[#2563EB] px-4 py-2 text-xs font-semibold text-white whitespace-nowrap shrink-0 transition-colors hover:bg-[#3B82F6]"
              >
                Buka PDF Asli
                <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
              </a>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
