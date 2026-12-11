import { heroData } from "../data/portfolio";
import { TextReveal } from "./Reveal";

export default function Footer({ big = true }: { big?: boolean }) {
  const year = new Date().getFullYear();
  return (
    <footer id="contact" className="relative z-10 mx-auto w-full max-w-6xl px-6 pb-12 pt-32 md:px-10">
      {big && (
        <div className="mb-24">
          <p className="eyebrow mb-6">Say hello</p>
          <a href={heroData.links.email} data-cursor="Write" className="group inline-block">
            <TextReveal
              as="span"
              text="Let's build something *together.*"
              className="block font-serif text-5xl leading-[0.95] tracking-[-0.02em] md:text-8xl"
            />
            <span className="mt-6 block font-mono text-sm text-muted transition-colors group-hover:text-ink">
              smil.raj.thakur@gmail.com →
            </span>
          </a>
        </div>
      )}

      <div className="flex flex-col gap-4 border-t border-line pt-6 text-[13px] text-muted md:flex-row md:items-center md:justify-between">
        <span className="font-mono text-xs">© {year} Smil Raj Thakur</span>
        <div className="flex gap-6">
          <a className="ink-link hover:text-ink" href={heroData.links.github} target="_blank" rel="noopener noreferrer">
            GitHub
          </a>
          <a className="ink-link hover:text-ink" href={heroData.links.linkedin} target="_blank" rel="noopener noreferrer">
            LinkedIn
          </a>
          <a className="ink-link hover:text-ink" href={heroData.links.email}>
            Email
          </a>
        </div>
      </div>
    </footer>
  );
}
