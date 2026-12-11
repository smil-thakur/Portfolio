import { experienceData } from "../../data/portfolio";
import { FadeIn, SectionHeading } from "../Reveal";
import { TapArrow } from "../TapArrow";

export default function Experience() {
  return (
    <section id="experience" className="mx-auto w-full max-w-6xl scroll-mt-24 px-6 py-28 md:px-10 md:py-40">
      <SectionHeading index="02" title="Where I've *worked.*" kicker="Experience" />

      <ol className="border-t border-line">
        {experienceData.map((job, i) => (
          <FadeIn as="li" key={job.company} delay={i * 0.08} className="grid gap-x-4 gap-y-6 border-b border-line py-12 md:grid-cols-[10rem_1fr] md:py-16">
            <div className="font-mono text-xs leading-relaxed text-muted">
              {job.duration}
              {job.location && <span className="block text-faint">{job.location}</span>}
            </div>

            <div>
              <div className="flex flex-wrap items-center gap-5">
                <a
                  href={job.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  data-cursor="Visit"
                  className="group flex items-center gap-5"
                >
                  <span className="flex h-14 w-14 shrink-0 items-center justify-center overflow-hidden rounded-2xl border border-line bg-white shadow-[0_1px_0_rgba(0,0,0,0.04)] transition-transform duration-500 group-hover:-rotate-6 group-hover:scale-105">
                    <img src={job.logo} alt={`${job.company} logo`} className="h-full w-full object-contain" />
                  </span>
                  <span>
                    <span className="block font-serif text-4xl leading-none tracking-[-0.01em] md:text-5xl">
                      {job.company}
                    </span>
                    <span className="mt-2 block text-sm text-muted">{job.role}</span>
                  </span>
                  <TapArrow external />
                </a>
                {job.current && (
                  <span className="eyebrow rounded-full border border-line px-3 py-1 !text-[10px]">Current</span>
                )}
              </div>

              {job.summary && <p className="mt-8 max-w-2xl text-lg leading-relaxed">{job.summary}</p>}

              {job.details.length > 0 && (
                <ul className="mt-8 grid max-w-3xl gap-4">
                  {job.details.map((d, j) => (
                    <li key={j} className="grid grid-cols-[1.75rem_1fr] text-[15px] leading-relaxed text-muted">
                      <span className="font-mono text-xs leading-[1.7rem] text-faint">{String(j + 1).padStart(2, "0")}</span>
                      <span>{d}</span>
                    </li>
                  ))}
                </ul>
              )}
            </div>
          </FadeIn>
        ))}
      </ol>
    </section>
  );
}
