import { useState } from 'react';
import { ArrowUpRight, Check, Copy } from 'lucide-react';
import { PROFILE } from '../data/portfolioData';

export default function ContactFooter() {
  const [copied, setCopied] = useState(false);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.email);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2200);
    } catch {
      setCopied(false);
    }
  };

  return (
    <>
      <section id="kontak" className="bg-[#0A0E17] py-20 md:py-24">
        <div className="mx-auto max-w-6xl px-6">
          <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:items-start">
            <div className="lg:col-span-6">
              <h2 className="font-display text-[clamp(1.85rem,3.2vw,2.5rem)] font-bold tracking-[-0.025em] text-white">
                Mari Terhubung
              </h2>
              <p className="mt-4 max-w-[46ch] text-base leading-[1.65] text-[#94A3B8]">
                Terbuka untuk diskusi teknologi, kolaborasi proyek, maupun peluang di
                bidang IT Support, NOC, dan jaringan di wilayah Jakarta.
              </p>
              <div className="mt-8 flex flex-wrap items-center gap-3">
                <a
                  href={`mailto:${PROFILE.email}`}
                  className="inline-flex min-h-[44px] items-center justify-center rounded-lg bg-[#2563EB] px-6 py-2.5 text-sm font-semibold text-white whitespace-nowrap shrink-0 transition-all hover:bg-[#3B82F6] hover:shadow-[0_0_24px_-6px_rgba(59,130,246,0.7)]"
                >
                  Kirim Email
                </a>
                <button
                  type="button"
                  onClick={handleCopyEmail}
                  className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-lg border border-[#1E283A] bg-[#0D121D] px-5 py-2.5 text-sm font-medium text-[#E2E8F0] whitespace-nowrap shrink-0 transition-colors hover:border-[#3B82F6]/60 hover:text-white"
                >
                  {copied ? (
                    <>
                      <Check className="h-4 w-4 text-[#34D399]" aria-hidden="true" />
                      Email disalin
                    </>
                  ) : (
                    <>
                      <Copy className="h-4 w-4 text-[#60A5FA]" aria-hidden="true" />
                      Salin Email
                    </>
                  )}
                </button>
              </div>
            </div>

            <div className="divide-y divide-[#1E283A] border-y border-[#1E283A] lg:col-span-6">
              <div className="flex items-center justify-between gap-4 py-4 text-sm">
                <span className="text-[#94A3B8]">Email</span>
                <a
                  href={`mailto:${PROFILE.email}`}
                  className="font-mono font-medium text-white transition-colors hover:text-[#60A5FA]"
                >
                  {PROFILE.email}
                </a>
              </div>
              <div className="flex items-center justify-between gap-4 py-4 text-sm">
                <span className="text-[#94A3B8]">WhatsApp / Telepon</span>
                <a
                  href={PROFILE.whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 font-mono font-medium tabular-nums text-white transition-colors hover:text-[#60A5FA]"
                >
                  {PROFILE.phoneDisplay}
                  <ArrowUpRight className="h-3.5 w-3.5 text-[#64748B]" aria-hidden="true" />
                </a>
              </div>
              <div className="flex items-center justify-between gap-4 py-4 text-sm">
                <span className="text-[#94A3B8]">LinkedIn</span>
                <a
                  href={PROFILE.linkedinUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 font-medium text-white transition-colors hover:text-[#60A5FA]"
                >
                  ahfin-bong
                  <ArrowUpRight className="h-3.5 w-3.5 text-[#64748B]" aria-hidden="true" />
                </a>
              </div>
              <div className="flex items-center justify-between gap-4 py-4 text-sm">
                <span className="text-[#94A3B8]">Lokasi</span>
                <span className="font-medium text-white">{PROFILE.location}</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      <footer className="border-t border-[#1E283A] bg-[#06080D] py-8">
        <div className="mx-auto flex max-w-6xl flex-col items-start justify-between gap-3 px-6 text-xs text-[#94A3B8] sm:flex-row sm:items-center">
          <p>
            © 2026 {PROFILE.name}. Seluruh informasi merujuk pada CV dan sertifikat
            resmi.
          </p>
          <p>
            {PROFILE.education.school} · {PROFILE.location}
          </p>
        </div>
      </footer>
    </>
  );
}
