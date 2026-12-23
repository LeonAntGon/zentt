import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { SectionTitle } from "@/components/landing/SectionTitle";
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
    <section id="blog" aria-labelledby="blog-titulo" className="scroll-mt-16 bg-[#F8FAFC] py-20 lg:py-28">
      <div className="mx-auto max-w-6xl px-5 md:px-8">
        <SectionTitle id="blog-titulo" intro="Notas cortas y prácticas para anfitriones de cabañas, departamentos y complejos.">
          Ideas para conseguir más reservas directas
        </SectionTitle>

        <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {posts.map((post) => (
            <div key={post._id} className="h-full">
              <BlogCard post={post} />
            </div>
          ))}
        </div>

        <div className="mt-10">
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
