import { useEffect, useState } from 'react';
import { ArrowUpRight, X } from 'lucide-react';
import { FIELD_PHOTOS, type FieldPhotoItem } from '../data/portfolioData';

export default function FieldGallerySection() {
  const [activePhoto, setActivePhoto] = useState<FieldPhotoItem | null>(null);

  useEffect(() => {
    if (!activePhoto) return;
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setActivePhoto(null);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [activePhoto]);

  return (
    <section
      id="lapangan"
      className="border-b border-[#1E283A] bg-[#06080D] py-20 md:py-24"
    >
      <div className="mx-auto max-w-6xl px-6">
        <div className="max-w-2xl">
          <h2 className="font-display text-[clamp(1.85rem,3.2vw,2.5rem)] font-bold tracking-[-0.025em] text-white">
            Dokumentasi Lapangan
          </h2>
          <p className="mt-3 text-base text-[#94A3B8]">
            Potret asli kegiatan operasional IT Support di Jakarta Fair Kemayoran
            (JIEXPO), dari koordinasi tim, penarikan kabel LAN, hingga pemeliharaan
            turnstile gate.
          </p>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-5 md:grid-cols-12">
          {FIELD_PHOTOS.map((photo) => (
            <button
              key={photo.id}
              type="button"
              onClick={() => setActivePhoto(photo)}
              aria-label={`Perbesar foto ${photo.title}`}
              className={`field-card group relative h-[270px] overflow-hidden rounded-2xl border border-[#1E283A] bg-[#0D121D] text-left sm:h-[300px] lg:h-[320px] ${
                photo.span === 'wide' ? 'md:col-span-7' : 'md:col-span-5'
              }`}
            >
              <div className="absolute inset-0 h-full w-full overflow-hidden bg-[#121928]">
                <img
                  src={photo.imageSrc}
                  alt={photo.title}
                  loading="lazy"
                  referrerPolicy="no-referrer"
                  className="h-full w-full object-cover object-center transition-transform duration-500 group-hover:scale-105"
                />
              </div>
              <div className="absolute inset-0 bg-gradient-to-t from-[#06080D]/90 via-[#06080D]/25 to-transparent" />
              <div className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-4 p-5">
                <div>
                  <p className="text-xs text-[#CBD5E1]">{photo.location}</p>
                  <h3 className="mt-1 text-base font-semibold tracking-tight text-white md:text-lg">
                    {photo.title}
                  </h3>
                  <p className="mt-0.5 text-xs text-[#CBD5E1]/85">
                    {photo.subtitle}
                  </p>
                </div>
                <span className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-white/15 bg-[#06080D]/60 text-white backdrop-blur-sm transition-colors group-hover:border-[#3B82F6] group-hover:bg-[#2563EB]">
                  <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                </span>
              </div>
            </button>
          ))}
        </div>
      </div>

      {activePhoto && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={activePhoto.title}
          onClick={() => setActivePhoto(null)}
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#06080D]/90 p-4 backdrop-blur-md md:p-8"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="relative w-full max-w-4xl overflow-hidden rounded-2xl border border-[#1E283A] bg-[#0D121D] shadow-2xl"
          >
            <button
              type="button"
              onClick={() => setActivePhoto(null)}
              aria-label="Tutup foto lapangan"
              className="absolute right-4 top-4 z-10 inline-flex h-10 w-10 items-center justify-center rounded-full border border-[#334155] bg-[#06080D]/90 text-white transition-colors hover:bg-[#1E283A]"
            >
              <X className="h-5 w-5" />
            </button>
            <img
              src={activePhoto.imageSrc}
              alt={activePhoto.title}
              className="max-h-[70vh] w-full object-contain bg-[#06080D]"
            />
            <div className="border-t border-[#1E283A] p-5">
              <p className="text-xs text-[#60A5FA]">{activePhoto.location}</p>
              <h3 className="mt-1 text-lg font-semibold text-white">
                {activePhoto.title}
              </h3>
              <p className="mt-1 text-sm text-[#94A3B8]">
                {activePhoto.subtitle}
              </p>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
