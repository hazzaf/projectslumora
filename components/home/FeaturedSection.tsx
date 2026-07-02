import { ArrowRight, Play, Sparkles, TrendingUp } from "lucide-react";
import Link from "next/link";
import Container from "@/components/ui/Container";

const highlights = [
  { label: "Curated daily", value: "3,500+" },
  { label: "Remote roles", value: "12,000+" },
  { label: "Global reach", value: "150+" },
];

export default function FeaturedSection() {
  return (
    <section className="py-24">
      <Container>
        <div className="overflow-hidden rounded-[36px] border border-slate-200 bg-white/80 shadow-[0_25px_90px_rgba(15,23,42,0.08)] backdrop-blur-2xl dark:border-slate-800 dark:bg-slate-900/70">
          <div className="grid gap-10 px-8 py-10 lg:grid-cols-[1.1fr_0.9fr] lg:px-12 lg:py-14">
            <div>
              <div className="inline-flex items-center gap-2 rounded-full border border-amber-500/30 bg-amber-500/10 px-4 py-2 text-sm font-semibold text-amber-500">
                <Sparkles size={16} /> Featured Experience
              </div>
              <h2 className="mt-6 text-3xl font-black text-slate-950 dark:text-white sm:text-4xl">
                The premium platform for discovering what matters next.
              </h2>
              <p className="mt-5 text-lg leading-8 text-slate-600 dark:text-slate-400">
                From AI tools to remote work and learning resources, LUMORA brings the best of the digital economy into one clear experience.
              </p>

              <div className="mt-8 flex flex-wrap gap-4">
                <Link href="/ai-tools" className="inline-flex items-center gap-2 rounded-2xl bg-gradient-to-r from-amber-400 to-orange-500 px-6 py-3 font-semibold text-black transition hover:brightness-110">
                  Explore tools <ArrowRight size={16} />
                </Link>
                <button className="inline-flex items-center gap-2 rounded-2xl border border-slate-300 px-6 py-3 font-semibold text-slate-800 transition hover:border-amber-400 hover:text-amber-500 dark:border-slate-700 dark:text-white">
                  <Play size={16} /> Watch preview
                </button>
              </div>
            </div>

            <div className="rounded-[28px] border border-slate-200 bg-slate-950 p-8 text-white dark:border-slate-800">
              <div className="flex items-center gap-3">
                <div className="flex h-10 w-10 items-center justify-center rounded-2xl bg-amber-500/10 text-amber-400">
                  <TrendingUp size={20} />
                </div>
                <div>
                  <p className="text-sm font-semibold uppercase tracking-[0.2em] text-slate-400">Live metrics</p>
                  <p className="text-xl font-bold">Momentum in real time</p>
                </div>
              </div>

              <div className="mt-8 grid gap-4 sm:grid-cols-3">
                {highlights.map((item) => (
                  <div key={item.label} className="rounded-2xl border border-slate-800 bg-slate-900/70 p-4 text-center">
                    <p className="text-2xl font-black text-amber-400">{item.value}</p>
                    <p className="mt-2 text-sm text-slate-400">{item.label}</p>
                  </div>
                ))}
              </div>

              <div className="mt-8 rounded-2xl border border-amber-500/20 bg-amber-500/10 p-5 text-sm leading-7 text-slate-300">
                “The most useful opportunities are the ones you discover early. LUMORA helps you stay ahead.”
              </div>
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
