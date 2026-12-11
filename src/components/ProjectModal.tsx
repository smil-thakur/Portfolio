import { motion, AnimatePresence } from "framer-motion";
import ReactMarkdown from "react-markdown";
import rehypeRaw from "rehype-raw";
import { createPortal } from "react-dom";
import { useState, useEffect } from "react";
import type { ProjectData } from "../data/portfolio";

interface ProjectModalProps {
  isOpen: boolean;
  onClose: () => void;
  project: ProjectData | null;
}

/** Resolves relative image and link paths in a README to absolute GitHub raw URLs. */
function resolveRelativeUrls(markdown: string, readmeUrl: string): string {
  const baseUrl = readmeUrl.substring(0, readmeUrl.lastIndexOf("/") + 1);
  return markdown
    .replace(/!\[([^\]]*)\]\((?!https?:\/\/|data:)\.?\/?([^)]+)\)/g, (_, alt, path) => `![${alt}](${baseUrl}${path})`)
    .replace(/src="(?!https?:\/\/|data:)\.?\/?([^"]+)"/g, (_, path) => `src="${baseUrl}${path}"`)
    .replace(/href="(?!https?:\/\/|mailto:|#|data:)\.?\/?([^"]+)"/g, (_, path) => `href="${baseUrl}${path}"`);
}

function MarkdownImage(props: React.ImgHTMLAttributes<HTMLImageElement> & { node?: unknown }) {
  const { node: _node, ...rest } = props;
  void _node;
  const [loaded, setLoaded] = useState(false);
  return (
    <span className="relative my-8 block w-full overflow-hidden rounded-xl border border-line bg-line/40">
      {!loaded && <span className="block aspect-video w-full animate-pulse" />}
      <img
        {...rest}
        onLoad={() => setLoaded(true)}
        className="m-0! block h-auto w-full transition-opacity duration-500"
        style={{ opacity: loaded ? 1 : 0 }}
      />
    </span>
  );
}

export function ProjectModal({ isOpen, onClose, project }: ProjectModalProps) {
  // The fetched README, keyed by its URL so a stale result is never shown.
  const [result, setResult] = useState<{ url: string; text?: string; error?: boolean } | null>(null);
  const url = isOpen ? project?.readmeUrl : undefined;
  const current = url && result?.url === url ? result : null;
  const status: "idle" | "loading" | "error" = !url ? "idle" : !current ? "loading" : current.error ? "error" : "idle";
  const readme = current?.text ?? null;

  useEffect(() => {
    if (!isOpen) return;
    document.body.style.overflow = "hidden";
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && onClose();
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKey);
    };
  }, [isOpen, onClose]);

  useEffect(() => {
    if (!url) return;
    let cancelled = false;
    fetch(url)
      .then((res) => {
        if (!res.ok) throw new Error(`HTTP ${res.status}`);
        return res.text();
      })
      .then((text) => !cancelled && setResult({ url, text: resolveRelativeUrls(text, url) }))
      .catch((err) => {
        console.warn("Failed to fetch README:", err);
        if (!cancelled) setResult({ url, error: true });
      });
    return () => {
      cancelled = true;
    };
  }, [url]);

  const links = project
    ? [
        project.link && { label: "Live", href: project.link },
        project.github && { label: "Source", href: project.github },
        project.youtube && { label: "Video", href: project.youtube },
      ].filter(Boolean) as { label: string; href: string }[]
    : [];

  return createPortal(
    <AnimatePresence>
      {isOpen && project && (
        <motion.div
          key="backdrop"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.3 }}
          className="fixed inset-0 z-[9999] flex items-end justify-center bg-black/30 backdrop-blur-sm md:items-center md:p-8"
          onClick={onClose}
          data-cursor="Close"
        >
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-label={project.title}
            initial={{ y: 60, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            exit={{ y: 40, opacity: 0 }}
            transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
            className="flex h-[92vh] w-full max-w-4xl flex-col overflow-hidden rounded-t-3xl border border-line bg-paper text-ink shadow-2xl md:h-[86vh] md:rounded-3xl"
            onClick={(e) => e.stopPropagation()}
            data-cursor-reset
          >
            {/* Header */}
            <div className="flex shrink-0 items-center justify-between border-b border-line px-6 py-4 md:px-10">
              <span className="eyebrow">{project.duration}</span>
              <button onClick={onClose} className="eyebrow ink-link !text-ink" autoFocus>
                Close ✕
              </button>
            </div>

            <div className="custom-scrollbar grow overflow-y-auto">
              <div className="px-6 pb-16 pt-10 md:px-10">
                <h2 className="font-serif text-5xl leading-none tracking-[-0.02em] md:text-7xl">{project.title}</h2>
                <p className="mt-4 font-serif text-2xl italic text-muted">{project.tagline}</p>

                <div className="mt-8 flex flex-wrap items-center justify-between gap-6 border-y border-line py-5">
                  <div className="flex flex-wrap gap-x-4 gap-y-1 font-mono text-xs text-muted">
                    {project.tech.map((t) => (
                      <span key={t}>{t}</span>
                    ))}
                  </div>
                  {links.length > 0 && (
                    <div className="flex gap-6 text-sm font-medium">
                      {links.map((l) => (
                        <a key={l.label} href={l.href} target="_blank" rel="noopener noreferrer" className="ink-link">
                          {l.label} ↗
                        </a>
                      ))}
                    </div>
                  )}
                </div>

                {project.image && (
                  <img src={project.image} alt={project.title} className="mt-10 w-full rounded-xl border border-line" />
                )}

                {/* Without a README (or if it fails), show the description. */}
                {(!project.readmeUrl || status === "error") && (
                  <div className="mt-10 max-w-2xl space-y-4 text-lg leading-relaxed">
                    <p>{project.description}</p>
                    {project.note && <p className="text-sm text-muted">{project.note}</p>}
                    {status === "error" && project.github && (
                      <p className="text-sm text-muted">
                        Couldn't load the README.{" "}
                        <a href={project.github} target="_blank" rel="noopener noreferrer" className="ink-link text-ink">
                          Read it on GitHub ↗
                        </a>
                      </p>
                    )}
                  </div>
                )}

                {status === "loading" && (
                  <div className="mt-10 space-y-3">
                    {[90, 75, 82, 60].map((w, i) => (
                      <div key={i} className="h-4 animate-pulse rounded bg-line" style={{ width: `${w}%` }} />
                    ))}
                  </div>
                )}

                {readme && (
                  <div className="prose prose-neutral mt-10 max-w-none dark:prose-invert prose-headings:font-serif prose-headings:font-normal prose-headings:tracking-[-0.01em] prose-h1:text-4xl prose-h2:text-3xl prose-a:text-ink prose-a:underline-offset-4 prose-code:font-mono prose-code:before:content-none prose-code:after:content-none prose-pre:rounded-xl prose-pre:border prose-pre:border-line prose-img:rounded-xl">
                    <ReactMarkdown rehypePlugins={[rehypeRaw]} components={{ img: MarkdownImage }}>
                      {readme}
                    </ReactMarkdown>
                  </div>
                )}
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>,
    document.body
  );
}
