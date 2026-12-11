import { useRef, useState } from "react";
import { motion, AnimatePresence, useMotionValue, useSpring } from "framer-motion";
import { projectsData, type ProjectData } from "../../data/portfolio";
import { FadeIn, SectionHeading } from "../Reveal";
import { ProjectModal } from "../ProjectModal";
import { TapArrow, TouchHint } from "../TapArrow";

export default function Projects() {
  const [selected, setSelected] = useState<ProjectData | null>(null);
  const [hovered, setHovered] = useState<number | null>(null);
  const listRef = useRef<HTMLDivElement>(null);

  // The preview image trails the pointer inside the list.
  const mx = useMotionValue(0);
  const my = useMotionValue(0);
  const px = useSpring(mx, { stiffness: 150, damping: 20, mass: 0.6 });
  const py = useSpring(my, { stiffness: 150, damping: 20, mass: 0.6 });

  const onMove = (e: React.PointerEvent) => {
    const rect = listRef.current?.getBoundingClientRect();
    if (!rect) return;
    mx.set(e.clientX - rect.left);
    my.set(e.clientY - rect.top);
  };

  const preview = hovered !== null ? projectsData[hovered] : null;

  return (
    <section id="projects" className="mx-auto w-full max-w-6xl scroll-mt-24 px-6 py-28 md:px-10 md:py-40">
      <SectionHeading index="03" title="Things I've *made.*" kicker="Projects" />

      <TouchHint>Tap a project to see the details</TouchHint>

      <div ref={listRef} className="relative" onPointerMove={onMove} onPointerLeave={() => setHovered(null)}>
        <ul className="border-t border-line">
          {projectsData.map((p, i) => (
            <FadeIn as="li" key={p.slug} delay={i * 0.04}>
              <button
                type="button"
                data-cursor="Open"
                onClick={() => setSelected(p)}
                onPointerEnter={() => setHovered(i)}
                onFocus={() => setHovered(i)}
                onBlur={() => setHovered(null)}
                className="group grid w-full grid-cols-[2.5rem_1fr_auto] items-baseline gap-x-4 border-b border-line py-8 text-left transition-colors touch:active:bg-ink/5 md:grid-cols-[10rem_1fr_auto_auto] md:py-10"
              >
                <span className="font-mono text-xs text-faint">{String(i + 1).padStart(2, "0")}</span>

                <span className="min-w-0">
                  <span className="flex flex-wrap items-baseline gap-x-4">
                    <span className="font-serif text-4xl leading-none tracking-[-0.015em] transition-[transform,font-style] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:translate-x-2 group-hover:italic md:text-6xl">
                      {p.title}
                    </span>
                    {p.note && <span className="eyebrow !text-[10px]">Private</span>}
                  </span>
                  <span className="mt-3 block text-[15px] text-muted transition-colors duration-300 group-hover:text-ink">
                    {p.tagline}
                  </span>
                  <span className="mt-4 flex flex-wrap gap-x-3 gap-y-1 font-mono text-[11px] text-faint">
                    {p.tech.map((t) => (
                      <span key={t}>{t}</span>
                    ))}
                  </span>
                </span>

                <span className="col-start-2 mt-4 font-mono text-xs text-muted md:col-start-3 md:mt-0">{p.year}</span>
                <TapArrow className="col-start-3 row-start-1 self-center md:col-start-4" />
              </button>
            </FadeIn>
          ))}
        </ul>

        {/* Floating preview, desktop only */}
        <motion.div
          aria-hidden
          className="pointer-events-none absolute left-0 top-0 z-20 hidden md:block"
          style={{ x: px, y: py }}
        >
          <AnimatePresence>
            {preview && (
              <motion.div
                key={preview.slug}
                initial={{ opacity: 0, scale: 0.85, rotate: -4 }}
                animate={{ opacity: 1, scale: 1, rotate: -2 }}
                exit={{ opacity: 0, scale: 0.9, rotate: 0 }}
                transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
                className="absolute left-10 top-[-7rem] w-[20rem] overflow-hidden rounded-xl border border-line bg-paper shadow-[0_30px_60px_-20px_rgba(0,0,0,0.35)]"
              >
                {preview.image ? (
                  <img src={preview.image} alt="" className="aspect-[16/10] w-full object-cover" />
                ) : (
                  // Projects without a screenshot get a typographic card.
                  <div className="flex aspect-[16/10] w-full flex-col justify-between bg-[radial-gradient(rgb(var(--dot)/0.18)_1px,transparent_1px)] p-6 [background-size:14px_14px]">
                    <span className="eyebrow">{preview.duration}</span>
                    <span className="font-serif text-4xl italic leading-none">{preview.title}</span>
                  </div>
                )}
              </motion.div>
            )}
          </AnimatePresence>
        </motion.div>
      </div>

      <ProjectModal isOpen={selected !== null} onClose={() => setSelected(null)} project={selected} />
    </section>
  );
}
