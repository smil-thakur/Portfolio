import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { cn } from "../lib/utils";
import { ThemeToggle } from "./ThemeToggle";

const links = [
  { name: "About", href: "/#about" },
  { name: "Work", href: "/#experience" },
  { name: "Projects", href: "/#projects" },
  { name: "Writing", href: "/blog" },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const location = useLocation();
  const navigate = useNavigate();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const go = (e: React.MouseEvent, href: string) => {
    setOpen(false);
    if (!href.startsWith("/#")) return;
    e.preventDefault();
    const id = href.slice(2);
    const scroll = () => document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
    if (location.pathname !== "/") {
      navigate("/");
      setTimeout(scroll, 120);
    } else {
      scroll();
    }
  };

  const isActive = (href: string) => href === "/blog" && location.pathname.startsWith("/blog");

  return (
    <header
      className={cn(
        "fixed inset-x-0 top-0 z-50 transition-[background-color,border-color,backdrop-filter] duration-500 border-b",
        scrolled || open ? "bg-paper/75 backdrop-blur-xl border-line" : "bg-transparent border-transparent"
      )}
    >
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-6 md:px-10">
        <Link
          to="/"
          onClick={() => {
            setOpen(false);
            window.scrollTo({ top: 0, behavior: "smooth" });
          }}
          className="group flex items-baseline gap-2"
        >
          <span className="font-serif text-2xl leading-none tracking-tight">Smil</span>
          <span className="font-serif text-2xl italic leading-none text-muted transition-colors group-hover:text-ink">
            Raj Thakur
          </span>
        </Link>

        <nav className="hidden items-center gap-8 md:flex">
          {links.map((l) => (
            <Link
              key={l.name}
              to={l.href.startsWith("/#") ? "/" : l.href}
              onClick={(e) => go(e, l.href)}
              className={cn(
                "ink-link text-[13px] tracking-wide transition-colors hover:text-ink",
                isActive(l.href) ? "text-ink" : "text-muted"
              )}
            >
              {l.name}
            </Link>
          ))}
          <ThemeToggle />
        </nav>

        <div className="flex items-center gap-4 md:hidden">
          <ThemeToggle />
          <button
            onClick={() => setOpen((o) => !o)}
            className="eyebrow !text-ink"
            aria-expanded={open}
            aria-label="Menu"
          >
            {open ? "Close" : "Menu"}
          </button>
        </div>
      </div>

      <AnimatePresence>
        {open && (
          <motion.nav
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
            className="overflow-hidden md:hidden"
          >
            <div className="flex flex-col px-6 pb-8 pt-2">
              {links.map((l, i) => (
                <motion.div
                  key={l.name}
                  initial={{ y: 12, opacity: 0 }}
                  animate={{ y: 0, opacity: 1 }}
                  transition={{ delay: 0.05 * i }}
                >
                  <Link
                    to={l.href.startsWith("/#") ? "/" : l.href}
                    onClick={(e) => go(e, l.href)}
                    className="block border-b border-line py-4 font-serif text-4xl"
                  >
                    {l.name}
                  </Link>
                </motion.div>
              ))}
            </div>
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  );
}
