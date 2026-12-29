import { EDUCATIONS, EXPERIENCES } from '../data/portfolioData';

export default function ExperienceSection() {
  return (
    <section
      id="pengalaman"
      className="border-b border-[#1E283A] bg-[#0A0E17] py-20 md:py-24"
    >
      <div className="mx-auto max-w-6xl px-6">
        <div className="max-w-2xl">
          <h2 className="font-display text-[clamp(1.85rem,3.2vw,2.5rem)] font-bold tracking-[-0.025em] text-white">
            Pengalaman &amp; Pendidikan
          </h2>
          <p className="mt-3 text-base text-[#94A3B8]">
            Perjalanan kuliah di BINUS University bersama rekam jejak praktik kerja di
            industri penyedia layanan internet (ISP) dan operasional IT event besar.
          </p>
        </div>

        <div className="mt-12 divide-y divide-[#1E283A] border-t border-[#1E283A]">
          {EDUCATIONS.map((edu) => (
            <article
              key={edu.id}
              className="grid grid-cols-1 gap-6 py-10 md:grid-cols-12 md:gap-10"
            >
              <div className="md:col-span-4">
                <p className="font-mono text-sm font-medium tabular-nums text-white">
                  {edu.period}
                </p>
                <p className="mt-1 text-sm text-[#94A3B8]">
                  Pendidikan
                  <span className="mx-1.5 text-[#334155]" aria-hidden="true">
                    ·
                  </span>
                  {edu.location}
                </p>
                {edu.status && (
                  <p className="mt-2 font-mono text-xs font-medium text-[#60A5FA]">
                    {edu.status}
                  </p>
                )}
              </div>
              <div className="md:col-span-8">
                <h3 className="text-xl font-semibold tracking-tight text-white">
                  {edu.school}
                </h3>
                <p className="mt-1 text-sm font-medium text-[#94A3B8]">
                  {edu.degree}
                </p>
                <p className="mt-3 max-w-[62ch] text-sm leading-[1.65] text-[#94A3B8]">
                  {edu.description}
                </p>
                <p className="mt-3 font-mono text-xs text-[#CBD5E1]">
                  {edu.skills.join(' · ')}
                </p>
              </div>
            </article>
          ))}

          {EXPERIENCES.map((exp) => (
            <article
              key={exp.id}
              className="grid grid-cols-1 gap-6 py-10 md:grid-cols-12 md:gap-10"
            >
              <div className="md:col-span-4">
                <p className="font-mono text-sm font-medium tabular-nums text-white">
                  {exp.period}
                </p>
                <p className="mt-1 text-sm text-[#94A3B8]">{exp.location}</p>
                {exp.note && (
                  <p className="mt-2 text-xs text-[#64748B]">{exp.note}</p>
                )}
              </div>

              <div className="md:col-span-8">
                <h3 className="text-xl font-semibold tracking-tight text-white">
                  {exp.role}
                </h3>
                <p className="mt-1 text-sm font-medium text-[#60A5FA]">
                  {exp.company}
                </p>
                <ul className="mt-5 space-y-2.5 text-sm leading-[1.65] text-[#CBD5E1]">
                  {exp.responsibilities.map((item) => (
                    <li
                      key={item}
                      className="relative pl-4 before:absolute before:left-0 before:top-[0.62rem] before:h-1 before:w-1 before:rounded-full before:bg-[#3B82F6]"
                    >
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
