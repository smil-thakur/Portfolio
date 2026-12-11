import { useEffect, useRef } from "react";

const SPACING = 22; // px between dots
const BASE_R = 0.85; // resting dot radius
const REACH = 150; // px around the pointer that dots respond to
const PUSH = 5; // px a dot moves away from the pointer at most

/**
 * A dotted-paper canvas. The grid scrolls with the page like a real sheet,
 * and dots near the pointer swell and part slightly, as if pressed.
 */
export default function Background() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const finePointer = window.matchMedia("(pointer: fine)").matches;

    let width = 0;
    let height = 0;
    let dotRGB = "22 22 21";
    // Pointer target and eased position.
    const target = { x: -9999, y: -9999, active: 0 };
    const eased = { x: -9999, y: -9999, active: 0 };
    let frame = 0;

    const readColour = () => {
      dotRGB = getComputedStyle(document.documentElement).getPropertyValue("--dot").trim() || dotRGB;
    };

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = window.innerWidth;
      height = window.innerHeight;
      canvas.width = width * dpr;
      canvas.height = height * dpr;
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    const draw = () => {
      ctx.clearRect(0, 0, width, height);
      const offsetY = -(window.scrollY % SPACING);
      const [r, g, b] = dotRGB.split(/\s+/);
      const reach2 = REACH * REACH;

      for (let y = offsetY; y < height + SPACING; y += SPACING) {
        for (let x = SPACING / 2; x < width; x += SPACING) {
          const dx = x - eased.x;
          const dy = y - eased.y;
          const d2 = dx * dx + dy * dy;
          let px = x;
          let py = y;
          let radius = BASE_R;
          let alpha = 0.2;

          if (eased.active > 0.01 && d2 < reach2) {
            const d = Math.sqrt(d2);
            const t = (1 - d / REACH) * eased.active;
            const ease = t * t * (3 - 2 * t); // smoothstep
            radius = BASE_R + ease * 1.25;
            alpha = 0.2 + ease * 0.5;
            if (d > 0.001) {
              px += (dx / d) * ease * PUSH;
              py += (dy / d) * ease * PUSH;
            }
          }

          ctx.fillStyle = `rgb(${r} ${g} ${b} / ${alpha})`;
          ctx.beginPath();
          ctx.arc(px, py, radius, 0, Math.PI * 2);
          ctx.fill();
        }
      }
    };

    // Ease towards the pointer, and stop the loop once everything has settled.
    const tick = () => {
      const k = 0.14;
      eased.x += (target.x - eased.x) * k;
      eased.y += (target.y - eased.y) * k;
      eased.active += (target.active - eased.active) * 0.08;
      draw();
      const settled =
        Math.abs(target.x - eased.x) < 0.3 &&
        Math.abs(target.y - eased.y) < 0.3 &&
        Math.abs(target.active - eased.active) < 0.005;
      frame = settled ? 0 : requestAnimationFrame(tick);
    };

    const wake = () => {
      if (!frame) frame = requestAnimationFrame(tick);
    };

    const onMove = (e: PointerEvent) => {
      if (eased.active < 0.01) {
        // Jump to the pointer when it first arrives, so dots don't sweep in from a corner.
        eased.x = e.clientX;
        eased.y = e.clientY;
      }
      target.x = e.clientX;
      target.y = e.clientY;
      target.active = 1;
      wake();
    };
    const onLeave = () => {
      target.active = 0;
      wake();
    };
    const onScroll = () => {
      if (!frame) requestAnimationFrame(draw);
    };
    const onResize = () => {
      resize();
      draw();
    };

    readColour();
    resize();
    draw();

    const themeObserver = new MutationObserver(() => {
      readColour();
      draw();
    });
    themeObserver.observe(document.documentElement, { attributes: true, attributeFilter: ["class"] });

    window.addEventListener("resize", onResize);
    window.addEventListener("scroll", onScroll, { passive: true });
    if (finePointer && !reduceMotion) {
      window.addEventListener("pointermove", onMove, { passive: true });
      document.documentElement.addEventListener("pointerleave", onLeave);
    }

    return () => {
      cancelAnimationFrame(frame);
      themeObserver.disconnect();
      window.removeEventListener("resize", onResize);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("pointermove", onMove);
      document.documentElement.removeEventListener("pointerleave", onLeave);
    };
  }, []);

  return (
    <div aria-hidden className="pointer-events-none fixed inset-0 z-0">
      <canvas ref={canvasRef} className="absolute inset-0" />
      {/* A soft vignette keeps the grid from competing with the text at the edges. */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,transparent_55%,var(--paper)_100%)] opacity-70" />
    </div>
  );
}
