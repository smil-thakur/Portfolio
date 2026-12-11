import { cn } from "../lib/utils";

/**
 * A round arrow that marks something as tappable.
 * On touch screens it is always visible, since there's no hover or custom cursor to hint at it.
 * With a mouse it slides in when its `group` parent is hovered.
 * `external` turns the arrow to point up and out, for links that leave the site.
 */
export function TapArrow({ external = false, className }: { external?: boolean; className?: string }) {
  return (
    <span
      aria-hidden
      className={cn(
        "inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-line text-ink",
        "transition-[opacity,transform,background-color,color] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)]",
        // Mouse: hidden until hover.
        "opacity-0 -translate-x-2 group-hover:opacity-100 group-hover:translate-x-0 group-hover:bg-ink group-hover:text-paper",
        // Touch: always shown, and fills while pressed.
        "touch:opacity-100 touch:translate-x-0 touch:group-active:bg-ink touch:group-active:text-paper",
        className
      )}
    >
      <svg width="14" height="14" viewBox="0 0 14 14" fill="none" className={external ? "-rotate-45" : undefined}>
        <path d="M2 7h10M8 3l4 4-4 4" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    </span>
  );
}

/** A short instruction shown only on touch screens, e.g. "Tap a project to open it". */
export function TouchHint({ children, className }: { children: React.ReactNode; className?: string }) {
  return (
    <p className={cn("eyebrow mb-6 hidden items-center gap-2 touch:flex", className)}>
      <span aria-hidden className="inline-block h-1.5 w-1.5 animate-pulse rounded-full bg-ink" />
      {children}
    </p>
  );
}
