import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { sanityClient, RECENT_POSTS_QUERY, type PostSummary } from "../../lib/sanity";
import { FadeIn, SectionHeading } from "../Reveal";
import { PostRow } from "../PostRow";
import { TouchHint } from "../TapArrow";

export default function BlogTeaser() {
  const [posts, setPosts] = useState<PostSummary[] | null>(null);

  useEffect(() => {
    sanityClient
      .fetch<PostSummary[]>(RECENT_POSTS_QUERY)
      .then((data) => setPosts(data ?? []))
      .catch((err) => {
        console.warn("Failed to fetch posts:", err);
        setPosts([]);
      });
  }, []);

  if (posts && posts.length === 0) return null;

  return (
    <section id="writing" className="mx-auto w-full max-w-6xl scroll-mt-24 px-6 py-28 md:px-10 md:py-40">
      <SectionHeading index="04" title="Notes from the *build.*" kicker="Writing" />

      <TouchHint>Tap a post to read it</TouchHint>

      <ul className="border-t border-line">
        {posts === null
          ? [0, 1, 2].map((i) => (
              <li key={i} className="grid gap-4 border-b border-line py-10 md:grid-cols-[10rem_1fr]">
                <span className="h-3 w-20 animate-pulse rounded bg-line" />
                <span className="h-8 w-2/3 animate-pulse rounded bg-line" />
              </li>
            ))
          : posts.map((post, i) => <PostRow key={post._id} post={post} index={i} />)}
      </ul>

      <FadeIn className="mt-12">
        <Link to="/blog" data-cursor="All" className="ink-link text-sm font-medium">
          Read all writing →
        </Link>
      </FadeIn>
    </section>
  );
}
