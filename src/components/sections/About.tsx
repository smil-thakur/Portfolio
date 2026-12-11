import { aboutData } from "../../data/portfolio";
import { FadeIn, SectionHeading } from "../Reveal";

export default function About() {
  return (
    <section id="about" className="mx-auto w-full max-w-6xl scroll-mt-24 px-6 py-28 md:px-10 md:py-40">
      <SectionHeading index="01" title="Owning the *whole* problem." kicker="About" />

      <div className="md:pl-[11rem]">
        <div className="grid gap-20 lg:grid-cols-[1.35fr_1fr]">
          <div className="space-y-6 text-lg leading-relaxed text-muted md:text-xl">
            {aboutData.paragraphs.map((p, i) => (
              <FadeIn key={i} delay={i * 0.1}>
                <p className={i === 0 ? "text-ink" : undefined}>{p}</p>
              </FadeIn>
            ))}

            <FadeIn delay={0.2} className="!mt-14 grid gap-6 border-t border-line pt-8 sm:grid-cols-2">
              <div>
                <p className="eyebrow mb-2">Education</p>
                <p className="text-base text-ink">{aboutData.education.degree}</p>
                <p className="text-sm">
                  {aboutData.education.university} · CGPA {aboutData.education.cgpa}
                </p>
              </div>
              <div>
                <p className="eyebrow mb-2">Recognition</p>
                <p className="text-base text-ink">{aboutData.award}</p>
              </div>
            </FadeIn>
          </div>

          <dl className="space-y-7">
            {aboutData.skills.map((s, i) => (
              <FadeIn key={s.category} delay={0.05 * i} className="border-b border-line pb-6">
                <dt className="eyebrow mb-2">{s.category}</dt>
                <dd className="font-serif text-2xl leading-snug">
                  {s.items.map((item, j) => (
                    <span key={item}>
                      <span className="transition-colors hover:italic">{item}</span>
                      {j < s.items.length - 1 && <span className="text-faint">, </span>}
                    </span>
                  ))}
                </dd>
              </FadeIn>
            ))}
          </dl>
        </div>
      </div>
    </section>
  );
}
