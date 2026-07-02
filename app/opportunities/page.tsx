import Link from "next/link";
import { BriefcaseBusiness, Compass, Globe2, Rocket, TrendingUp } from "lucide-react";
import Container from "@/components/ui/Container";
import PremiumBadge from "@/components/ui/PremiumBadge";

const opportunities = [
  {
    title: "Remote Jobs",
    description: "Discover verified international remote positions with high-growth companies.",
    icon: BriefcaseBusiness,
  },
  {
    title: "Freelancing",
    description: "Find premium freelance projects from clients who value quality and speed.",
    icon: Compass,
  },
  {
    title: "Scholarships",
    description: "Explore scholarships from universities and institutions worldwide.",
    icon: Globe2,
  },
  {
    title: "Startup Funding",
    description: "Access grants, accelerators and investment leads for ambitious founders.",
    icon: Rocket,
  },
  {
    title: "Competitions",
    description: "Participate in innovation challenges with real-world visibility.",
    icon: TrendingUp,
  },
];

export default function OpportunitiesPage() {
  return (
    <main className="py-24">
      <Container>
        <div className="mx-auto mb-14 max-w-3xl text-center">
          <PremiumBadge label="Opportunities" />
          <h1 className="mt-6 text-4xl font-black text-slate-950 dark:text-white sm:text-5xl">
            Global opportunities, curated for growth
          </h1>
          <p className="mt-5 text-lg leading-8 text-slate-600 dark:text-slate-400">
            Explore career, freelance, funding and learning opportunities from one premium platform.
          </p>
        </div>

        <div className="mb-8 rounded-[28px] border border-slate-200 bg-white/70 p-6 text-left shadow-sm dark:border-slate-800 dark:bg-slate-900/70">
          <p className="text-sm font-semibold uppercase tracking-[0.25em] text-amber-500">Built for momentum</p>
          <p className="mt-3 text-lg leading-8 text-slate-600 dark:text-slate-400">
            Find remote roles, freelance missions, funding opportunities and growth programs tailored for ambitious professionals.
          </p>
          <div className="mt-4 flex flex-wrap gap-3">
            <Link href="/ai-tools" className="text-sm font-semibold text-amber-500 transition hover:text-amber-400">Browse AI tools</Link>
            <Link href="/resources" className="text-sm font-semibold text-amber-500 transition hover:text-amber-400">Read resources</Link>
          </div>
        </div>

        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {opportunities.map((item) => {
            const Icon = item.icon;
            return (
              <article key={item.title} className="rounded-[28px] border border-slate-200 bg-white/80 p-8 shadow-[0_15px_50px_rgba(15,23,42,0.06)] backdrop-blur-xl dark:border-slate-800 dark:bg-slate-900/70">
                <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-amber-500/10 text-amber-500 dark:text-amber-400">
                  <Icon size={20} />
                </div>
                <h3 className="mt-6 text-2xl font-bold text-slate-950 dark:text-white">{item.title}</h3>
                <p className="mt-4 leading-8 text-slate-600 dark:text-slate-400">{item.description}</p>
              </article>
            );
          })}
        </div>
      </Container>
    </main>
  );
}