import { useState, useEffect, useMemo } from "react";
import { motion } from "framer-motion";
import { sanityClient, POSTS_QUERY, type PostSummary } from "../lib/sanity";
import { TextReveal } from "../components/Reveal";
import { PostRow } from "../components/PostRow";
import { TouchHint } from "../components/TapArrow";
import Footer from "../components/Footer";
import { cn } from "../lib/utils";

export default function BlogPage() {
  const [posts, setPosts] = useState<PostSummary[]>([]);
  const [status, setStatus] = useState<"loading" | "ready" | "error">("loading");
  const [tag, setTag] = useState<string | null>(null);

  useEffect(() => {
    sanityClient
      .fetch<PostSummary[]>(POSTS_QUERY)
      .then((data) => {
        setPosts(data ?? []);
        setStatus("ready");
      })
      .catch((err) => {
        console.warn("Failed to fetch posts:", err);
        setStatus("error");
      });
  }, []);

  // The most used tags become filters.
  const tags = useMemo(() => {
    const count = new Map<string, number>();
    posts.forEach((p) => p.tags?.forEach((t) => count.set(t, (count.get(t) ?? 0) + 1)));
    return [...count.entries()].sort((a, b) => b[1] - a[1]).slice(0, 8).map(([t]) => t);
  }, [posts]);

  const visible = tag ? posts.filter((p) => p.tags?.includes(tag)) : posts;

  return (
    <>
      <main className="relative z-10 mx-auto w-full max-w-6xl px-6 pb-10 pt-40 md:px-10 md:pt-48">
        <p className="eyebrow mb-8">Writing</p>
        <h1 className="font-serif text-[clamp(3.25rem,10vw,8.5rem)] leading-[0.9] tracking-[-0.03em]">
          <TextReveal text="Notes from" immediate className="block" />
          <TextReveal text="the *build.*" immediate delay={0.15} className="block" />
        </h1>
        <motion.p
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5, duration: 0.8 }}
          className="mt-10 max-w-xl text-lg leading-relaxed text-muted"
        >
          What I learned building things: architecture, AI systems, and the bugs that taught me the most.
        </motion.p>

        {tags.length > 0 && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.7 }}
            className="mt-16 flex flex-wrap gap-2"
          >
            {[null, ...tags].map((t) => (
              <button
                key={t ?? "all"}
                onClick={() => setTag(t)}
                className={cn(
                  "rounded-full border px-3.5 py-1.5 font-mono text-[11px] transition-colors",
                  tag === t ? "border-ink bg-ink text-paper" : "border-line text-muted hover:border-ink hover:text-ink"
                )}
              >
                {t ?? "All"}
              </button>
            ))}
          </motion.div>
        )}

        <TouchHint className="mt-10">Tap a post to read it</TouchHint>
        <ul className="mt-10 border-t border-line touch:mt-0">
          {status === "loading" &&
            [0, 1, 2, 3].map((i) => (
              <li key={i} className="grid gap-4 border-b border-line py-10 md:grid-cols-[10rem_1fr]">
                <span className="h-3 w-20 animate-pulse rounded bg-line" />
                <span className="h-8 w-2/3 animate-pulse rounded bg-line" />
              </li>
            ))}
          {status === "ready" && visible.map((post, i) => <PostRow key={post._id} post={post} index={i} />)}
        </ul>

        {status === "error" && (
          <p className="py-20 text-center text-muted">Couldn't reach the blog right now. Please try again in a moment.</p>
        )}
        {status === "ready" && posts.length === 0 && (
          <p className="py-20 text-center text-muted">Nothing published yet.</p>
        )}
      </main>
      <Footer big={false} />
    </>
  );
}
