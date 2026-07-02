import Link from "next/link";
import { ArrowRight, BookOpen } from "lucide-react";
import Container from "@/components/ui/Container";

const posts = [
  {
    title: "How AI tools are reshaping modern digital careers",
    description: "A practical breakdown of the most valuable opportunities emerging in the AI economy.",
    category: "Insights",
  },
  {
    title: "The remote-first playbook for building a high-income skill stack",
    description: "A blueprint for turning learning, freelancing and positioning into sustainable growth.",
    category: "Strategy",
  },
  {
    title: "Why curated digital opportunities outperform generic job boards",
    description: "Understand the difference between passive discovery and deliberate growth.",
    category: "Education",
  },
];

export default function BlogSection() {
  return (
    <section className="py-24">
      <Container>
        <div className="mx-auto mb-14 max-w-3xl text-center">
          <span className="rounded-full border border-amber-500/30 bg-amber-500/10 px-5 py-2 text-sm font-semibold uppercase tracking-[0.2em] text-amber-400">
            Blog
          </span>
          <h2 className="mt-6 text-4xl font-black text-white sm:text-5xl">
            Fresh insights for ambitious builders
          </h2>
          <p className="mt-5 text-lg leading-8 text-slate-400">
            Read thoughtful articles, practical strategies and modern perspectives on growth, AI and opportunity.
          </p>
        </div>

        <div className="grid gap-6 lg:grid-cols-3">
          {posts.map((post) => (
            <article key={post.title} className="rounded-[28px] border border-slate-800 bg-slate-900/70 p-8 backdrop-blur-xl">
              <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-amber-500/10 text-amber-400">
                <BookOpen size={20} />
              </div>
              <p className="mt-6 text-sm font-semibold uppercase tracking-[0.2em] text-slate-500">
                {post.category}
              </p>
              <h3 className="mt-4 text-2xl font-bold text-white">{post.title}</h3>
              <p className="mt-4 leading-8 text-slate-400">{post.description}</p>
              <Link href="/blog" className="mt-8 inline-flex items-center gap-2 text-sm font-semibold text-amber-400 transition hover:text-amber-300">
                Read article <ArrowRight size={16} />
              </Link>
            </article>
          ))}
        </div>
      </Container>
    </section>
  );
}
