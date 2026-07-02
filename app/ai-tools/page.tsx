"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { ArrowRight, Bot, Sparkles, Zap } from "lucide-react";
import Container from "@/components/ui/Container";
import SearchBar from "@/components/ui/SearchBar";
import { aiTools } from "@/data/aiTools";

const filters = ["All", "Copywriting", "Research", "Workflow", "Design"];

export default function AIToolsPage() {
  const [search, setSearch] = useState("");
  const [activeFilter, setActiveFilter] = useState("All");

  const visibleTools = useMemo(() => {
    return aiTools.filter((tool) => {
      const matchesSearch = `${tool.title} ${tool.category} ${tool.description}`
        .toLowerCase()
        .includes(search.toLowerCase());
      const matchesFilter = activeFilter === "All" || tool.category === activeFilter;
      return matchesSearch && matchesFilter;
    });
  }, [activeFilter, search]);

  return (
    <main className="py-24">
      <Container>
        <div className="mx-auto mb-14 max-w-3xl text-center">
          <span className="rounded-full border border-amber-500/30 bg-amber-500/10 px-5 py-2 text-sm font-semibold uppercase tracking-[0.2em] text-amber-400">
            AI Tools
          </span>
          <h1 className="mt-6 text-4xl font-black text-slate-950 dark:text-white sm:text-5xl">
            Discover the best tools for modern digital growth
          </h1>
          <p className="mt-5 text-lg leading-8 text-slate-600 dark:text-slate-400">
            Curated AI products for creators, operators and founders who want leverage without the noise.
          </p>
        </div>

        <div className="mb-8 rounded-[28px] border border-slate-200 bg-white/70 p-6 text-left shadow-sm dark:border-slate-800 dark:bg-slate-900/70">
          <p className="text-sm font-semibold uppercase tracking-[0.25em] text-amber-500">Discover faster</p>
          <p className="mt-3 text-lg leading-8 text-slate-600 dark:text-slate-400">
            Explore curated AI tools for writing, research, automation and design. Each tool is selected to help you move from idea to execution with less friction.
          </p>
          <div className="mt-4 flex flex-wrap gap-3">
            <Link href="/opportunities" className="text-sm font-semibold text-amber-500 transition hover:text-amber-400">See opportunities</Link>
            <Link href="/resources" className="text-sm font-semibold text-amber-500 transition hover:text-amber-400">Explore resources</Link>
          </div>
        </div>

        <div className="mb-10 flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
          <SearchBar value={search} onChange={setSearch} placeholder="Search tools or categories" />

          <div className="flex flex-wrap gap-3">
            {filters.map((filter) => (
              <button
                key={filter}
                type="button"
                onClick={() => setActiveFilter(filter)}
                className={`rounded-full border px-4 py-2 text-sm font-semibold transition ${
                  activeFilter === filter
                    ? "border-amber-500/40 bg-amber-500/10 text-amber-500"
                    : "border-slate-200 bg-white/70 text-slate-600 hover:border-amber-400 hover:text-amber-500 dark:border-slate-700 dark:bg-slate-900/70 dark:text-slate-300"
                }`}
              >
                {filter}
              </button>
            ))}
          </div>
        </div>

        <div className="grid gap-6 lg:grid-cols-2">
          {visibleTools.map((tool) => (
            <article key={tool.slug} className="rounded-[28px] border border-slate-200 bg-white/80 p-8 shadow-[0_15px_50px_rgba(15,23,42,0.06)] backdrop-blur-xl dark:border-slate-800 dark:bg-slate-900/70">
              <div className="flex items-center justify-between">
                <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-amber-500/10 text-amber-500 dark:text-amber-400">
                  <Bot size={20} />
                </div>
                <span className="rounded-full border border-amber-500/30 bg-amber-500/10 px-3 py-1 text-xs font-semibold uppercase tracking-[0.2em] text-amber-400">
                  {tool.category}
                </span>
              </div>
              <h2 className="mt-6 text-2xl font-bold text-slate-950 dark:text-white">{tool.title}</h2>
              <p className="mt-4 leading-8 text-slate-600 dark:text-slate-400">{tool.description}</p>
              <div className="mt-8 flex flex-wrap gap-3">
                <span className="inline-flex items-center gap-2 rounded-full border border-slate-200 px-3 py-2 text-sm text-slate-600 dark:border-slate-700 dark:text-slate-300">
                  <Sparkles size={14} /> Premium
                </span>
                <span className="inline-flex items-center gap-2 rounded-full border border-slate-200 px-3 py-2 text-sm text-slate-600 dark:border-slate-700 dark:text-slate-300">
                  <Zap size={14} /> Fast setup
                </span>
              </div>
              <Link href={tool.href} className="mt-8 inline-flex items-center gap-2 text-sm font-semibold text-amber-500 transition hover:text-amber-400">
                Explore tool <ArrowRight size={16} />
              </Link>
            </article>
          ))}
        </div>

        {visibleTools.length === 0 ? (
          <div className="mt-8 rounded-[24px] border border-dashed border-slate-300 bg-white/70 p-8 text-center text-slate-600 dark:border-slate-700 dark:bg-slate-900/70 dark:text-slate-300">
            No tools match your current search yet.
          </div>
        ) : null}
      </Container>
    </main>
  );
}