import type { MetadataRoute } from "next";
import {
  getBlogSiteUrl,
  getKnownCategories,
  getKnownTags,
  getPublishedBlogs,
  MIN_POSTS_TO_INDEX_TAG,
  type BlogPost,
} from "@/lib/blog";

// Sin esto el sitemap se prerrenderiza en el build (sin posts) y nunca se regenera.
export const revalidate = 300;

function postDate(post: BlogPost) {
  const date = new Date(post.updatedAt || post.createdAt);
  return Number.isNaN(date.getTime()) ? null : date;
}

function keepLatest(map: Map<string, Date>, key: string, date: Date | null) {
  if (!date) return;
  const current = map.get(key);
  if (!current || date > current) map.set(key, date);
}

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const siteUrl = getBlogSiteUrl();

  // Sin try/catch a propósito: si el CMS falla, el error se propaga y Next
  // sigue sirviendo el último sitemap bueno en vez de uno sin posts.
  const posts: BlogPost[] = await getPublishedBlogs();

  const latestPostDate = posts.reduce<Date | null>((latest, post) => {
    const date = postDate(post);
    if (!date) return latest;
    return !latest || date > latest ? date : latest;
  }, null);

  const categories = new Map<string, Date>();
  const tags = new Map<string, Date>();
  const tagCounts = new Map<string, number>();

  for (const post of posts) {
    const date = postDate(post);
    for (const category of getKnownCategories(post)) keepLatest(categories, category, date);
    for (const tag of getKnownTags(post)) {
      keepLatest(tags, tag, date);
      tagCounts.set(tag, (tagCounts.get(tag) || 0) + 1);
    }
  }

  return [
    {
      url: siteUrl,
      changeFrequency: "monthly",
      priority: 1,
    },
    {
      url: `${siteUrl}/blog`,
      lastModified: latestPostDate ?? undefined,
      changeFrequency: "weekly",
      priority: 0.8,
    },
    ...posts.map((post) => ({
      url: `${siteUrl}/blog/${encodeURIComponent(post.slug)}`,
      lastModified: postDate(post) ?? undefined,
      changeFrequency: "monthly" as const,
      priority: 0.7,
    })),
    ...[...categories].map(([slug, lastModified]) => ({
      url: `${siteUrl}/blog/categoria/${encodeURIComponent(slug)}`,
      lastModified,
      changeFrequency: "weekly" as const,
      priority: 0.6,
    })),
    ...[...tags]
      .filter(([slug]) => (tagCounts.get(slug) || 0) >= MIN_POSTS_TO_INDEX_TAG)
      .map(([slug, lastModified]) => ({
      url: `${siteUrl}/blog/etiqueta/${encodeURIComponent(slug)}`,
      lastModified,
      changeFrequency: "monthly" as const,
      priority: 0.5,
    })),
    { url: `${siteUrl}/privacy`, changeFrequency: "yearly" as const, priority: 0.2 },
    { url: `${siteUrl}/terms`, changeFrequency: "yearly" as const, priority: 0.2 },
  ];
}
