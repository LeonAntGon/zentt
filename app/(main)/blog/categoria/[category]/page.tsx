import { cache } from "react";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Navbar } from "@/components/landing/Navbar";
import Footer from "@/components/landing/Footer";
import { BlogListing } from "@/components/blog/BlogListing";
import { buildSocialMetadata } from "@/lib/seo";
import {
  decodeBlogParam,
  getCategoryLabel,
  getPublishedBlogsByCategory,
  isKnownCategory,
  isTestPost,
  MIN_POSTS_TO_INDEX_CATEGORY,
} from "@/lib/blog";

type Params = { params: Promise<{ category: string }> };

export const revalidate = 300;

const getPosts = cache((slug: string) => getPublishedBlogsByCategory(slug));

export async function generateMetadata({ params }: Params): Promise<Metadata> {
  const { category } = await params;
  const slug = decodeBlogParam(category);
  if (!isKnownCategory(slug)) return {};
  const label = getCategoryLabel(slug);
  const posts = await getPosts(slug);
  const title = `${label} | Blog de Zentt`;
  const description = `Artículos de Zentt sobre ${label}.`;
  const url = `/blog/categoria/${encodeURIComponent(slug)}`;
  return {
    title,
    description,
    alternates: { canonical: url },
    ...buildSocialMetadata({ title, description, url }),
    robots:
      posts.filter((post) => !isTestPost(post)).length >= MIN_POSTS_TO_INDEX_CATEGORY
        ? undefined
        : { index: false, follow: true },
  };
}

export default async function CategoryPage({ params }: Params) {
  const { category } = await params;
  const slug = decodeBlogParam(category);
  if (!isKnownCategory(slug)) notFound();
  const label = getCategoryLabel(slug);
  const posts = await getPosts(slug);
  return (
    <div className="min-h-screen bg-slate-50">
      <Navbar />
      <BlogListing
        posts={posts}
        eyebrow={`Categoría: ${label}`}
        title={`Artículos sobre ${label}`}
        description="Contenido seleccionado de Zentt para ayudarte a mejorar tu presencia digital."
        basePath={`/blog/categoria/${encodeURIComponent(slug)}`}
      />
      <Footer />
    </div>
  );
}
