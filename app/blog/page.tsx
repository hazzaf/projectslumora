"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { ArrowRight, BookOpen } from "lucide-react";
import Container from "@/components/ui/Container";
import FilterPill from "@/components/ui/FilterPill";
import PremiumBadge from "@/components/ui/PremiumBadge";

const posts = [
  {
    title: "How AI tools are reshaping modern digital work",
    description: "A practical look at the tools, systems and mindsets that are changing how professionals build leverage.",
    category: "AI",
    readingTime: "6 min read",
  },
  {
    title: "The remote-first playbook for a flexible career",
    description: "Why the most valuable opportunities today are often distributed, global and skill-based.",
    category: "Career",
    readingTime: "5 min read",
  },
  {
    title: "Why curated opportunities outperform generic job boards",
    description: "A clearer path to meaningful work starts with better discovery and better filters.",
    category: "Strategy",
    readingTime: "4 min read",
  },
];

const filters = ["All", "AI", "Career", "Strategy"];

export default function BlogPage() {
  const [activeFilter, setActiveFilter] = useState("All");

  const visiblePosts = useMemo(() => {
    if (activeFilter === "All") return posts;
    return posts.filter((post) => post.category === activeFilter);
  }, [activeFilter]);

  return (
    <main className="py-24">
      <Container>
        <div className="mx-auto mb-14 max-w-3xl text-center">
          <PremiumBadge label="Blog" />
          <h1 className="mt-6 text-4xl font-black text-slate-950 dark:text-white sm:text-5xl">
            Insights for builders, operators and creators
          </h1>
          <p className="mt-5 text-lg leading-8 text-slate-600 dark:text-slate-400">
            Read thoughtful articles that connect AI, growth, opportunities and remote work.
          </p>
        </div>

        <div className="mb-8 rounded-[28px] border border-slate-200 bg-white/70 p-6 text-left shadow-sm dark:border-slate-800 dark:bg-slate-900/70">
          <p className="text-sm font-semibold uppercase tracking-[0.25em] text-amber-500">Editorial insights</p>
          <p className="mt-3 text-lg leading-8 text-slate-600 dark:text-slate-400">
            Read practical articles that connect AI, career growth, remote work and the digital opportunities that matter most.
          </p>
          <div className="mt-4 flex flex-wrap gap-3">
            <Link href="/ai-tools" className="text-sm font-semibold text-amber-500 transition hover:text-amber-400">Browse tools</Link>
            <Link href="/opportunities" className="text-sm font-semibold text-amber-500 transition hover:text-amber-400">See opportunities</Link>
          </div>
        </div>

        <div className="mb-10 flex flex-wrap justify-center gap-3">
          {filters.map((filter) => (
            <FilterPill
              key={filter}
              label={filter}
              active={activeFilter === filter}
              onClick={() => setActiveFilter(filter)}
            />
          ))}
        </div>

        <div className="grid gap-6 lg:grid-cols-3">
          {visiblePosts.map((post) => (
            <article key={post.title} className="rounded-[28px] border border-slate-200 bg-white/80 p-8 shadow-[0_15px_50px_rgba(15,23,42,0.06)] backdrop-blur-xl dark:border-slate-800 dark:bg-slate-900/70">
              <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-amber-500/10 text-amber-500 dark:text-amber-400">
                <BookOpen size={20} />
              </div>
              <p className="mt-6 text-sm font-semibold uppercase tracking-[0.2em] text-slate-500">
                {post.category}
              </p>
              <h2 className="mt-4 text-2xl font-bold text-slate-950 dark:text-white">{post.title}</h2>
              <p className="mt-4 leading-8 text-slate-600 dark:text-slate-400">{post.description}</p>
              <div className="mt-6 flex items-center justify-between text-sm text-slate-500 dark:text-slate-400">
                <span>{post.readingTime}</span>
                <button type="button" className="inline-flex items-center gap-2 font-semibold text-amber-500 transition hover:text-amber-400">
                  Read <ArrowRight size={16} />
                </button>
              </div>
            </article>
          ))}
        </div>
      </Container>
    </main>
  );
}