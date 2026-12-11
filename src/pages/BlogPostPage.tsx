import { useState, useEffect } from "react";
import { useParams, Link } from "react-router-dom";
import { motion, useScroll, useSpring } from "framer-motion";
import { PortableText, type PortableTextComponents } from "@portabletext/react";
import { type SanityImageSource } from "@sanity/image-url";
import { sanityClient, POST_BY_SLUG_QUERY, urlFor, formatDate, type Post } from "../lib/sanity";
import { TextReveal } from "../components/Reveal";
import Footer from "../components/Footer";

const components: PortableTextComponents = {
  types: {
    image: ({ value }: { value: SanityImageSource & { asset?: { _ref: string }; alt?: string; caption?: string } }) => {
      if (!value?.asset?._ref) return null;
      return (
        <figure className="my-12 -mx-2 md:-mx-16">
          <img
            src={urlFor(value).width(1400).fit("max").auto("format").url()}
            alt={value.alt || ""}
            loading="lazy"
            className="w-full rounded-xl border border-line"
          />
          {(value.caption || value.alt) && (
            <figcaption className="mt-3 text-center font-mono text-xs text-muted">{value.caption || value.alt}</figcaption>
          )}
        </figure>
      );
    },
  },
  marks: {
    link: ({ children, value }) => (
      <a href={value?.href} target="_blank" rel="noopener noreferrer" className="underline decoration-faint underline-offset-4 transition-colors hover:decoration-ink">
        {children}
      </a>
    ),
    code: ({ children }) => (
      <code className="rounded-md border border-line bg-card px-1.5 py-px font-mono text-[0.85em] [box-decoration-break:clone]">{children}</code>
    ),
    em: ({ children }) => <em className="font-serif text-[1.12em] italic">{children}</em>,
  },
  block: {
    h1: ({ children }) => <h2 className="mb-5 mt-16 font-serif text-4xl leading-tight tracking-[-0.01em]">{children}</h2>,
    h2: ({ children }) => <h2 className="mb-5 mt-16 font-serif text-4xl leading-tight tracking-[-0.01em]">{children}</h2>,
    h3: ({ children }) => <h3 className="mb-3 mt-10 text-xl font-semibold tracking-[-0.01em]">{children}</h3>,
    h4: ({ children }) => <h4 className="mb-2 mt-8 text-lg font-semibold">{children}</h4>,
    normal: ({ children }) => <p className="mb-6 text-[1.075rem] leading-[1.8] text-ink/85">{children}</p>,
    blockquote: ({ children }) => (
      <blockquote className="my-10 border-l border-ink pl-6 font-serif text-2xl italic leading-snug md:text-3xl">{children}</blockquote>
    ),
  },
  list: {
    bullet: ({ children }) => <ul className="mb-6 ml-5 list-disc space-y-2 text-[1.075rem] leading-[1.75] text-ink/85 marker:text-faint">{children}</ul>,
    number: ({ children }) => <ol className="mb-6 ml-5 list-decimal space-y-2 text-[1.075rem] leading-[1.75] text-ink/85 marker:font-mono marker:text-sm marker:text-faint">{children}</ol>,
  },
};

export default function BlogPostPage() {
  const { slug } = useParams<{ slug: string }>();
  // The fetched post, keyed by slug so moving between posts never shows the old one.
  const [result, setResult] = useState<{ slug: string; post: Post | null; error?: boolean } | null>(null);
  const current = result?.slug === slug ? result : null;
  const status: "loading" | "ready" | "error" = !current ? "loading" : current.error ? "error" : "ready";
  const post = current?.post ?? null;

  const { scrollYProgress } = useScroll();
  const progress = useSpring(scrollYProgress, { stiffness: 120, damping: 30 });

  useEffect(() => {
    if (!slug) return;
    sanityClient
      .fetch<Post | null>(POST_BY_SLUG_QUERY, { slug })
      .then((data) => {
        setResult({ slug, post: data });
        if (data) document.title = `${data.title} · Smil Raj Thakur`;
      })
      .catch((err) => {
        console.warn("Failed to fetch post:", err);
        setResult({ slug, post: null, error: true });
      });
    return () => {
      document.title = "Smil Raj Thakur, Fullstack Engineer";
    };
  }, [slug]);

  return (
    <>
      {/* Reading progress */}
      <motion.div className="fixed inset-x-0 top-0 z-[60] h-px origin-left bg-ink" style={{ scaleX: progress }} />

      <main className="relative z-10 mx-auto w-full max-w-[44rem] px-6 pb-10 pt-36 md:pt-44">
        <Link to="/blog" className="eyebrow ink-link hover:!text-ink">
          ← All writing
        </Link>

        {status === "loading" && (
          <div className="mt-12 space-y-4">
            <div className="h-14 w-4/5 animate-pulse rounded bg-line" />
            <div className="h-14 w-3/5 animate-pulse rounded bg-line" />
            <div className="mt-10 h-4 w-1/3 animate-pulse rounded bg-line" />
          </div>
        )}
        {status === "error" && <p className="py-24 text-muted">Couldn't load this post. Please try again in a moment.</p>}
        {status === "ready" && !post && <p className="py-24 text-muted">This post doesn't exist, or it has moved.</p>}

        {post && (
          <article>
            <header className="mt-12">
              <TextReveal
                as="h1"
                text={post.title}
                immediate
                stagger={0.03}
                className="font-serif text-[clamp(2.5rem,6.5vw,4.5rem)] leading-[1] tracking-[-0.025em]"
              />
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.5 }}
                className="mt-8 flex flex-wrap items-center gap-x-5 gap-y-2 border-b border-line pb-8 font-mono text-xs text-muted"
              >
                <span>{formatDate(post.publishedAt)}</span>
                {post.minutes ? <span>{post.minutes} min read</span> : null}
                {post.tags?.map((t) => (
                  <span key={t} className="text-faint">
                    #{t.toLowerCase().replace(/\s+/g, "-")}
                  </span>
                ))}
              </motion.div>
            </header>

            {post.excerpt && (
              <motion.p
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.6, duration: 0.8 }}
                className="mt-10 font-serif text-2xl italic leading-snug text-muted md:text-[1.75rem]"
              >
                {post.excerpt}
              </motion.p>
            )}

            {post.coverImage && (
              <motion.img
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.7, duration: 0.9 }}
                src={urlFor(post.coverImage).width(1600).auto("format").url()}
                alt=""
                className="mt-12 w-full rounded-xl border border-line md:-mx-16 md:w-[calc(100%+8rem)] md:max-w-none"
              />
            )}

            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.8, duration: 0.8 }}
              className="mt-12"
            >
              {post.body && <PortableText value={post.body} components={components} />}
            </motion.div>

            <div className="mt-20 border-t border-line pt-8">
              <Link to="/blog" data-cursor="Back" className="ink-link text-sm font-medium">
                ← More writing
              </Link>
            </div>
          </article>
        )}
      </main>
      <Footer big={false} />
    </>
  );
}
