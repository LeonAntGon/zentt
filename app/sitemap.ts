import type { MetadataRoute } from "next";
import {
  getBlogSiteUrl,
  getKnownCategories,
  getKnownTags,
  getPublishedBlogs,
  isTestPost,
  MIN_POSTS_TO_INDEX_CATEGORY,
  MIN_POSTS_TO_INDEX_TAG,
  type BlogPost,
} from "@/lib/blog";

// Sin esto el sitemap se prerrenderiza en el build (sin posts) y nunca se regenera.
// Además, el CMS llama a /api/revalidate al publicar/editar/borrar (revalidación on-demand).
export const revalidate = 3600;

// Último listado bueno del CMS (best effort, por instancia): si el CMS cae, se reutiliza.
let lastGoodPosts: BlogPost[] = [];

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

  // Si el CMS falla, el sitemap sigue devolviendo las páginas estáticas
  // (y los últimos posts conocidos de esta instancia, si los hay).
  let posts: BlogPost[];
  try {
    posts = (await getPublishedBlogs()).filter((post) => !isTestPost(post));
    lastGoodPosts = posts;
  } catch (error) {
    console.error("[sitemap] CMS no disponible; se devuelven solo páginas estáticas.", error);
    posts = lastGoodPosts;
  }

  const latestPostDate = posts.reduce<Date | null>((latest, post) => {
    const date = postDate(post);
    if (!date) return latest;
    return !latest || date > latest ? date : latest;
  }, null);

  const categories = new Map<string, Date>();
  const categoryCounts = new Map<string, number>();
  const tags = new Map<string, Date>();
  const tagCounts = new Map<string, number>();

  for (const post of posts) {
    const date = postDate(post);
    for (const category of getKnownCategories(post)) {
      keepLatest(categories, category, date);
      categoryCounts.set(category, (categoryCounts.get(category) || 0) + 1);
    }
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
    ...[...categories]
      .filter(([slug]) => (categoryCounts.get(slug) || 0) >= MIN_POSTS_TO_INDEX_CATEGORY)
      .map(([slug, lastModified]) => ({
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
