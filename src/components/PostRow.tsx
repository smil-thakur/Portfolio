import { Link } from "react-router-dom";
import { type PostSummary, formatDate } from "../lib/sanity";
import { FadeIn } from "./Reveal";
import { TapArrow } from "./TapArrow";

/** One post in a list: date, title and excerpt, with a reading-time note. */
export function PostRow({ post, index }: { post: PostSummary; index: number }) {
  return (
    <FadeIn as="li" delay={index * 0.05}>
      <Link
        to={`/blog/${post.slug.current}`}
        data-cursor="Read"
        className="group grid grid-cols-[1fr_auto] gap-x-4 gap-y-3 border-b border-line py-10 transition-colors touch:active:bg-ink/5 md:grid-cols-[10rem_1fr_auto_auto]"
      >
        <span className="font-mono text-xs text-muted">{formatDate(post.publishedAt, "short")}</span>

        <span>
          <span className="block font-serif text-3xl leading-[1.05] tracking-[-0.01em] transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:translate-x-2 md:text-[2.6rem]">
            {post.title}
          </span>
          {post.excerpt && (
            <span className="mt-4 block max-w-2xl text-[15px] leading-relaxed text-muted line-clamp-2">
              {post.excerpt}
            </span>
          )}
          {post.tags && post.tags.length > 0 && (
            <span className="mt-4 flex flex-wrap gap-x-3 font-mono text-[11px] text-faint">
              {post.tags.slice(0, 4).map((t) => (
                <span key={t}>#{t.toLowerCase().replace(/\s+/g, "-")}</span>
              ))}
            </span>
          )}
        </span>

        {post.minutes ? (
          <span className="font-mono text-xs text-muted md:text-right">{post.minutes} min</span>
        ) : (
          <span />
        )}
        <TapArrow className="col-start-2 row-start-1 row-span-2 self-center md:col-start-4 md:row-span-1" />
      </Link>
    </FadeIn>
  );
}
