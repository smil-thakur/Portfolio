import { createClient } from "@sanity/client";
import { createImageUrlBuilder, type SanityImageSource } from "@sanity/image-url";
import type { PortableTextBlock } from "@portabletext/react";

export const sanityClient = createClient({
  projectId: "3anyxr1p",
  dataset: "production",
  useCdn: true,
  apiVersion: "2024-03-14",
});

const builder = createImageUrlBuilder(sanityClient);

export function urlFor(source: SanityImageSource) {
  return builder.image(source);
}

export type PostSummary = {
  _id: string;
  title: string;
  slug: { current: string };
  coverImage?: SanityImageSource;
  publishedAt: string;
  excerpt?: string;
  tags?: string[];
  minutes?: number | null;
};

export type Post = PostSummary & { body?: PortableTextBlock[] };

// Reading time at about 220 words a minute, counting five characters a word.
const MINUTES = `"minutes": round(length(pt::text(body)) / 5 / 220)`;

export const POSTS_QUERY = `*[_type == "post" && defined(slug.current)] | order(publishedAt desc) {
  _id, title, slug, coverImage, publishedAt, excerpt, tags, ${MINUTES}
}`;

export const RECENT_POSTS_QUERY = `*[_type == "post" && defined(slug.current)] | order(publishedAt desc)[0...4] {
  _id, title, slug, publishedAt, excerpt, tags, ${MINUTES}
}`;

export const POST_BY_SLUG_QUERY = `*[_type == "post" && slug.current == $slug][0] {
  _id, title, slug, coverImage, publishedAt, excerpt, body, tags, ${MINUTES}
}`;

export function formatDate(iso: string, style: "short" | "long" = "long") {
  return new Date(iso).toLocaleDateString("en-GB", {
    day: "numeric",
    month: style === "short" ? "short" : "long",
    year: "numeric",
  });
}
