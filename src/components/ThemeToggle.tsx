import { useTheme } from "../context/ThemeContext";

/** One outlined circle; its filled half slides across in dark mode, like a moon phase. */
export function ThemeToggle() {
  const { setTheme } = useTheme();

  const toggle = () => {
    const dark = document.documentElement.classList.contains("dark");
    setTheme(dark ? "light" : "dark");
  };

  return (
    <button
      onClick={toggle}
      className="group relative flex h-8 w-8 items-center justify-center rounded-full text-ink"
      title="Toggle theme"
      aria-label="Toggle theme"
    >
      <span className="relative block h-3.5 w-3.5 overflow-hidden rounded-full border border-ink transition-transform duration-500 group-hover:rotate-180">
        <span className="absolute inset-0 translate-x-[55%] rounded-full bg-ink transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] dark:translate-x-0" />
      </span>
    </button>
  );
}
