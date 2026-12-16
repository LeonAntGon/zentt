import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Reveal } from "@/components/landing/Reveal";
import { BlogCard } from "@/components/blog/BlogCard";
import { getPublishedBlogsPage, isTestPost } from "@/lib/blog";
import type { BlogPost } from "@/lib/blog";

const MAX_POSTS = 3;

async function loadLatestPosts(): Promise<BlogPost[]> {
  try {
    const posts = await getPublishedBlogsPage(1, MAX_POSTS + 3);
    return posts.filter((post) => !isTestPost(post)).slice(0, MAX_POSTS);
  } catch {
    // Si el CMS no responde, la landing sigue funcionando sin esta sección.
    return [];
  }
}

export async function BlogSection() {
  const posts = await loadLatestPosts();
  if (posts.length === 0) return null;

  return (
    <section id="blog" aria-labelledby="blog-titulo" className="scroll-mt-20 bg-white py-20 lg:py-28">
      <div className="container mx-auto px-4 lg:px-8">
        <Reveal className="mx-auto mb-12 max-w-2xl text-center">
          <Badge variant="eyebrow" className="mb-4">
            BLOG
          </Badge>
          <h2 id="blog-titulo" className="mb-4 text-3xl font-bold leading-tight text-[#0A2342] md:text-4xl lg:text-5xl">
            Ideas para conseguir más reservas directas
          </h2>
          <p className="text-lg text-slate-700">
            Notas cortas y prácticas para anfitriones de cabañas, departamentos y complejos.
          </p>
        </Reveal>

        <div className="mx-auto grid max-w-6xl grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {posts.map((post, index) => (
            <Reveal key={post._id} delay={index * 0.08} className="h-full">
              <BlogCard post={post} />
            </Reveal>
          ))}
        </div>

        <div className="mt-10 text-center">
          <Link
            href="/blog"
            className="inline-flex min-h-12 items-center gap-2 rounded-full bg-[#184E77] px-7 text-base font-semibold text-white transition-colors hover:bg-[#0A2342] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
          >
            Ver más artículos
            <ArrowRight size={18} aria-hidden />
          </Link>
        </div>
      </div>
    </section>
  );
}

export default BlogSection;
