import { useEffect, useState, type ElementType, type ReactNode } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { cn } from "../lib/utils";

const EASE = [0.22, 1, 0.36, 1] as const;

/**
 * Splits text into words that rise out of a mask, one after another.
 * Wrap a word in *asterisks* to set it in italic serif.
 */
export function TextReveal({
  text,
  as: Tag = "span",
  className,
  delay = 0,
  stagger = 0.045,
  immediate = false,
}: {
  text: string;
  as?: ElementType;
  className?: string;
  delay?: number;
  stagger?: number;
  /** Animate on mount instead of when scrolled into view. */
  immediate?: boolean;
}) {
  const words = text.split(" ");
  const trigger = immediate
    ? { animate: "show" as const }
    : { whileInView: "show" as const, viewport: { once: true, margin: "-10% 0px" } };

  return (
    <Tag className={className}>
      <span className="sr-only">{text.replace(/\*/g, "")}</span>
      <motion.span aria-hidden initial="hidden" {...trigger} className="inline">
        {words.map((word, i) => {
          const italic = /^\*.*\*[.,!?]?$/.test(word);
          const clean = word.replace(/\*/g, "");
          return (
            <span key={i} className="inline-block overflow-hidden pb-[0.12em] -mb-[0.12em] align-bottom">
              <motion.span
                className={cn("inline-block", italic && "font-serif italic")}
                variants={{
                  hidden: { y: "105%", opacity: 0 },
                  show: { y: "0%", opacity: 1 },
                }}
                transition={{ duration: 0.9, ease: EASE, delay: delay + i * stagger }}
              >
                {clean}
              </motion.span>
              {i < words.length - 1 && " "}
            </span>
          );
        })}
      </motion.span>
    </Tag>
  );
}

/** Fades and lifts its children into place when scrolled into view. */
export function FadeIn({
  children,
  className,
  delay = 0,
  y = 16,
  as = "div",
}: {
  children: ReactNode;
  className?: string;
  delay?: number;
  y?: number;
  as?: "div" | "li" | "section" | "article";
}) {
  const Comp = motion[as];
  return (
    <Comp
      className={className}
      initial={{ opacity: 0, y, filter: "blur(4px)" }}
      whileInView={{ opacity: 1, y: 0, filter: "blur(0px)" }}
      viewport={{ once: true, margin: "-8% 0px" }}
      transition={{ duration: 0.8, ease: EASE, delay }}
    >
      {children}
    </Comp>
  );
}

/** Cycles through phrases, each sliding up and out as the next arrives. */
export function RotatingText({ items, interval = 2800, className }: { items: string[]; interval?: number; className?: string }) {
  const [index, setIndex] = useState(0);

  useEffect(() => {
    const id = window.setInterval(() => setIndex((i) => (i + 1) % items.length), interval);
    return () => window.clearInterval(id);
  }, [items.length, interval]);

  return (
    <span className={cn("relative inline-grid overflow-hidden align-bottom pb-[0.1em] -mb-[0.1em]", className)}>
      {/* Reserve the width of the longest phrase so the line never jumps. */}
      <span className="invisible col-start-1 row-start-1 whitespace-nowrap">
        {items.reduce((a, b) => (b.length > a.length ? b : a), "")}
      </span>
      <AnimatePresence mode="popLayout" initial={false}>
        <motion.span
          key={items[index]}
          className="col-start-1 row-start-1 whitespace-nowrap"
          initial={{ y: "100%", opacity: 0, filter: "blur(6px)" }}
          animate={{ y: "0%", opacity: 1, filter: "blur(0px)" }}
          exit={{ y: "-100%", opacity: 0, filter: "blur(6px)" }}
          transition={{ duration: 0.7, ease: EASE }}
        >
          {items[index]}
        </motion.span>
      </AnimatePresence>
    </span>
  );
}

/** Numbered section heading, e.g. "02 — Experience". */
export function SectionHeading({ index, title, kicker }: { index: string; title: string; kicker?: string }) {
  return (
    <div className="mb-14 md:mb-20 grid gap-4 md:grid-cols-[10rem_1fr] md:items-baseline">
      <FadeIn y={8}>
        <span className="eyebrow">
          {index} <span className="mx-1 text-faint">/</span> {kicker ?? title}
        </span>
      </FadeIn>
      <TextReveal as="h2" text={title} className="font-serif text-5xl md:text-7xl leading-[0.95] tracking-[-0.02em]" />
    </div>
  );
}
