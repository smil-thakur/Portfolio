import { useEffect, useState } from "react";
import { motion, useMotionValue, useSpring, AnimatePresence } from "framer-motion";

type Mode = "default" | "link" | "label" | "text";

/**
 * A two-part cursor: a precise dot, and a ring that trails it.
 * - Over links and buttons the ring widens.
 * - Over elements with `data-cursor="Label"` it fills and shows the label.
 * - Over long-form text it narrows to a caret.
 * Only enabled for precise pointers, and never when reduced motion is asked for.
 */
export default function Cursor() {
  const [enabled, setEnabled] = useState(false);
  const [mode, setMode] = useState<Mode>("default");
  const [label, setLabel] = useState("");
  const [visible, setVisible] = useState(false);
  const [pressed, setPressed] = useState(false);

  const x = useMotionValue(-100);
  const y = useMotionValue(-100);
  const ringX = useSpring(x, { stiffness: 380, damping: 32, mass: 0.6 });
  const ringY = useSpring(y, { stiffness: 380, damping: 32, mass: 0.6 });

  useEffect(() => {
    const fine = window.matchMedia("(pointer: fine)");
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)");
    const update = () => setEnabled(fine.matches && !reduce.matches);
    update();
    fine.addEventListener("change", update);
    reduce.addEventListener("change", update);
    return () => {
      fine.removeEventListener("change", update);
      reduce.removeEventListener("change", update);
    };
  }, []);

  useEffect(() => {
    const root = document.documentElement;
    if (!enabled) {
      root.classList.remove("custom-cursor");
      return;
    }
    root.classList.add("custom-cursor");

    const onMove = (e: PointerEvent) => {
      x.set(e.clientX);
      y.set(e.clientY);
      setVisible(true);
    };

    const onOver = (e: PointerEvent) => {
      const el = e.target as Element | null;
      if (!el || !el.closest) return;
      // `data-cursor-reset` stops a label set further up the tree (e.g. a modal's backdrop).
      const labelled = el.closest<HTMLElement>("[data-cursor], [data-cursor-reset]");
      if (labelled && labelled.dataset.cursor !== undefined) {
        setMode("label");
        setLabel(labelled.dataset.cursor ?? "");
        return;
      }
      if (el.closest("a, button, [role='button'], summary, label")) {
        setMode("link");
        return;
      }
      // Only long-form reading text gets the caret, not every block on the page.
      if (el.closest("article p, article li, article blockquote, .prose p, .prose li")) {
        setMode("text");
        return;
      }
      setMode("default");
    };

    const onDown = () => setPressed(true);
    const onUp = () => setPressed(false);
    const onLeave = () => setVisible(false);

    window.addEventListener("pointermove", onMove, { passive: true });
    window.addEventListener("pointerover", onOver, { passive: true });
    window.addEventListener("pointerdown", onDown);
    window.addEventListener("pointerup", onUp);
    root.addEventListener("pointerleave", onLeave);
    return () => {
      root.classList.remove("custom-cursor");
      window.removeEventListener("pointermove", onMove);
      window.removeEventListener("pointerover", onOver);
      window.removeEventListener("pointerdown", onDown);
      window.removeEventListener("pointerup", onUp);
      root.removeEventListener("pointerleave", onLeave);
    };
  }, [enabled, x, y]);

  if (!enabled) return null;

  const ring = {
    default: { width: 30, height: 30, borderRadius: 999, opacity: 0.45 },
    link: { width: 52, height: 52, borderRadius: 999, opacity: 0.9 },
    label: { width: 84, height: 84, borderRadius: 999, opacity: 1 },
    text: { width: 2, height: 26, borderRadius: 2, opacity: 0.9 },
  }[mode];

  return (
    <div aria-hidden className="pointer-events-none fixed inset-0 z-[10000]">
      {/* Trailing ring */}
      <motion.div
        className="absolute left-0 top-0 flex items-center justify-center border border-ink"
        style={{
          x: ringX,
          y: ringY,
          translateX: "-50%",
          translateY: "-50%",
        }}
        animate={{
          ...ring,
          scale: pressed ? 0.82 : 1,
          opacity: visible ? ring.opacity : 0,
          backgroundColor:
            mode === "label" || mode === "text" ? "var(--ink)" : mode === "link" ? "rgba(127,127,127,0.08)" : "rgba(0,0,0,0)",
        }}
        transition={{ type: "spring", stiffness: 420, damping: 30, mass: 0.5 }}
      >
        <AnimatePresence>
          {mode === "label" && (
            <motion.span
              key={label}
              initial={{ opacity: 0, scale: 0.6 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.6 }}
              transition={{ duration: 0.18 }}
              className="font-mono text-[10px] uppercase tracking-[0.12em] text-paper"
            >
              {label}
            </motion.span>
          )}
        </AnimatePresence>
      </motion.div>

      {/* Precise dot */}
      <motion.div
        className="absolute left-0 top-0 h-[6px] w-[6px] rounded-full bg-ink"
        style={{ x, y, translateX: "-50%", translateY: "-50%" }}
        animate={{ opacity: visible && mode !== "label" && mode !== "text" ? 1 : 0, scale: pressed ? 0.6 : 1 }}
        transition={{ duration: 0.15 }}
      />
    </div>
  );
}
