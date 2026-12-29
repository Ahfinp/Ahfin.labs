import { useEffect, useState } from 'react';
import { Clock, GraduationCap } from 'lucide-react';
import { PROFILE } from '../data/portfolioData';
import {
  getBinusClockParts,
  getGraduationCountdown,
} from '../utils/portfolioLogic';

const START_DATE = new Date(PROFILE.binusStartIso);
const GRADUATE_DATE = new Date(PROFILE.binusGraduateIso);

function pad2(value: number): string {
  return String(value).padStart(2, '0');
}

export default function BinusLiveCard() {
  const [now, setNow] = useState<Date>(() => new Date());
  const [imgFailed, setImgFailed] = useState(false);

  useEffect(() => {
    const timer = window.setInterval(() => {
      setNow(new Date());
    }, 1000);
    return () => window.clearInterval(timer);
  }, []);

  const clock = getBinusClockParts(now);
  const countdown = getGraduationCountdown(now, GRADUATE_DATE, START_DATE);

  return (
    <div className="rounded-2xl border border-[#1E283A] bg-[#0D121D]/90 p-5 backdrop-blur-sm">
      <div className="flex items-center gap-4">
        <div className="h-20 w-20 shrink-0 overflow-hidden rounded-xl border border-[#3B82F6]/35 bg-[#121928]">
          {!imgFailed ? (
            <img
              src={PROFILE.portraitSrc}
              alt="Foto profil Ahfin"
              referrerPolicy="no-referrer"
              onError={() => setImgFailed(true)}
              className="h-full w-full object-cover object-[50%_22%]"
            />
          ) : (
            <div className="flex h-full w-full items-center justify-center text-2xl font-bold text-[#60A5FA]">
              A
            </div>
          )}
        </div>

        <div className="min-w-0 flex-1">
          <div className="flex items-center gap-1.5 text-xs text-[#94A3B8]">
            <Clock className="h-3.5 w-3.5 shrink-0 text-[#60A5FA]" aria-hidden="true" />
            <span className="truncate">Waktu BINUS · Jakarta (WIB)</span>
          </div>
          <p
            data-testid="binus-clock"
            className="mt-1 font-mono text-2xl font-semibold tracking-tight tabular-nums text-white sm:text-[1.7rem]"
          >
            {clock.timeText}
          </p>
          <p className="text-xs text-[#94A3B8]">{clock.dateText}</p>
        </div>
      </div>

      <div className="mt-4 rounded-xl border border-[#1E283A] bg-[#070A12] p-4">
        <div className="flex items-center justify-between gap-3">
          <div className="flex items-center gap-1.5 text-xs font-medium text-[#E2E8F0]">
            <GraduationCap className="h-4 w-4 text-[#60A5FA]" aria-hidden="true" />
            <span>Hitung Mundur Lulus BINUS</span>
          </div>
          <span className="font-mono text-xs tabular-nums text-[#60A5FA]">
            Sep 2030
          </span>
        </div>

        {countdown.isGraduated ? (
          <p className="mt-3 text-sm font-semibold text-[#34D399]">
            Target kelulusan September 2030 telah tercapai.
          </p>
        ) : (
          <div
            data-testid="graduation-countdown"
            className="mt-3 grid grid-cols-4 gap-2 text-center"
          >
            {[
              { label: 'Hari', value: String(countdown.days) },
              { label: 'Jam', value: pad2(countdown.hours) },
              { label: 'Menit', value: pad2(countdown.minutes) },
              { label: 'Detik', value: pad2(countdown.seconds) },
            ].map((unit) => (
              <div
                key={unit.label}
                className="rounded-lg border border-[#1E283A] bg-[#0D121D] py-2 px-1"
              >
                <p className="font-mono text-base font-bold tabular-nums text-white sm:text-lg">
                  {unit.value}
                </p>
                <p className="text-[11px] text-[#94A3B8]">{unit.label}</p>
              </div>
            ))}
          </div>
        )}

        <div className="mt-3.5">
          <div className="flex items-center justify-between text-[11px] text-[#94A3B8]">
            <span>Sep 2026 – Sep 2030</span>
            <span className="font-mono tabular-nums text-[#60A5FA]">
              {countdown.progressPercent.toFixed(1)}%
            </span>
          </div>
          <div className="mt-1.5 h-1.5 w-full overflow-hidden rounded-full bg-[#1E283A]">
            <div
              className="h-full rounded-full bg-gradient-to-r from-[#2563EB] to-[#60A5FA] transition-[width] duration-500"
              style={{ width: `${Math.max(2, countdown.progressPercent)}%` }}
            />
          </div>
        </div>
      </div>
    </div>
  );
}
