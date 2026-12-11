import { motion } from "framer-motion";
import { heroData } from "../../data/portfolio";
import { TextReveal, RotatingText } from "../Reveal";

const EASE = [0.22, 1, 0.36, 1] as const;

export default function Hero() {
  return (
    <section className="relative mx-auto flex min-h-[100svh] w-full max-w-6xl flex-col justify-center px-6 pb-20 pt-32 md:px-10">
      <motion.a
        href={heroData.currently.url}
        target="_blank"
        rel="noopener noreferrer"
        initial={{ opacity: 0, y: 8 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, ease: EASE }}
        className="eyebrow mb-10 inline-flex w-fit items-center gap-3 rounded-full border border-line bg-card px-4 py-2 backdrop-blur-sm transition-colors hover:!text-ink"
      >
        <span className="relative flex h-1.5 w-1.5">
          <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-500 opacity-60" />
          <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-emerald-500" />
        </span>
        {heroData.title} at {heroData.currently.company}
        <span aria-hidden className="-ml-1">↗</span>
      </motion.a>

      <h1 className="font-serif text-[clamp(3.5rem,12vw,10.5rem)] leading-[0.88] tracking-[-0.035em]">
        <TextReveal text="Smil Raj" immediate delay={0.15} stagger={0.08} className="block" />
        <TextReveal text="*Thakur.*" immediate delay={0.3} className="block text-muted" />
      </h1>

      <motion.p
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.9, delay: 0.7, ease: EASE }}
        className="mt-12 max-w-3xl text-2xl leading-snug tracking-[-0.01em] md:text-[2rem]"
      >
        I build <RotatingText items={heroData.rotating} className="font-serif italic" />
        <br className="hidden md:block" /> end to end, from API design to deploy.
      </motion.p>

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1, delay: 1 }}
        className="mt-14 flex flex-wrap items-center gap-x-8 gap-y-3 text-sm"
      >
        <a href="#projects" data-cursor="Look" className="ink-link font-medium">
          Selected work ↓
        </a>
        <a href={heroData.links.github} target="_blank" rel="noopener noreferrer" className="ink-link text-muted hover:text-ink">
          GitHub ↗
        </a>
        <a href={heroData.links.linkedin} target="_blank" rel="noopener noreferrer" className="ink-link text-muted hover:text-ink">
          LinkedIn ↗
        </a>
        <a href={heroData.links.email} className="ink-link text-muted hover:text-ink">
          Email
        </a>
      </motion.div>

      {/* Scroll hint */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.6 }}
        className="absolute bottom-10 left-6 hidden items-center gap-3 md:left-10 [@media(min-height:860px)]:md:flex"
      >
        <span className="relative block h-10 w-px overflow-hidden bg-line">
          <motion.span
            className="absolute inset-x-0 top-0 h-1/2 bg-ink"
            animate={{ y: ["-100%", "200%"] }}
            transition={{ duration: 1.8, repeat: Infinity, ease: "easeInOut" }}
          />
        </span>
        <span className="eyebrow">Scroll</span>
      </motion.div>
    </section>
  );
}
