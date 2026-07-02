import Link from "next/link";
import { BookOpen, GraduationCap, Layers, Sparkles } from "lucide-react";
import Container from "@/components/ui/Container";
import PremiumBadge from "@/components/ui/PremiumBadge";

const resources = [
  {
    title: "Career Guides",
    description: "Actionable playbooks to help you grow faster and make better choices.",
    icon: BookOpen,
  },
  {
    title: "Resume Templates",
    description: "Professionally structured templates tailored for remote and digital roles.",
    icon: Layers,
  },
  {
    title: "Interview Preparation",
    description: "Prepare with curated frameworks and high-conviction answers.",
    icon: GraduationCap,
  },
  {
    title: "AI Productivity",
    description: "Learn how to build systems that multiply your output with AI.",
    icon: Sparkles,
  },
];

export default function ResourcesPage() {
  return (
    <main className="py-24">
      <Container>
        <div className="mx-auto mb-14 max-w-3xl text-center">
          <PremiumBadge label="Resources" />
          <h1 className="mt-6 text-4xl font-black text-slate-950 dark:text-white sm:text-5xl">
            Learn smarter with premium resources
          </h1>
          <p className="mt-5 text-lg leading-8 text-slate-600 dark:text-slate-400">
            Everything you need to accelerate your digital career, from guides to practical frameworks.
          </p>
        </div>

        <div className="mb-8 rounded-[28px] border border-slate-200 bg-white/70 p-6 text-left shadow-sm dark:border-slate-800 dark:bg-slate-900/70">
          <p className="text-sm font-semibold uppercase tracking-[0.25em] text-amber-500">Learn with clarity</p>
          <p className="mt-3 text-lg leading-8 text-slate-600 dark:text-slate-400">
            Gain practical knowledge on career growth, AI productivity, positioning and remote work from a curated set of high-value resources.
          </p>
          <div className="mt-4 flex flex-wrap gap-3">
            <Link href="/ai-tools" className="text-sm font-semibold text-amber-500 transition hover:text-amber-400">Discover tools</Link>
            <Link href="/blog" className="text-sm font-semibold text-amber-500 transition hover:text-amber-400">Read the blog</Link>
          </div>
        </div>

        <div className="grid gap-6 md:grid-cols-2">
          {resources.map((resource) => {
            const Icon = resource.icon;
            return (
              <article key={resource.title} className="rounded-[28px] border border-slate-200 bg-white/80 p-8 shadow-[0_15px_50px_rgba(15,23,42,0.06)] backdrop-blur-xl dark:border-slate-800 dark:bg-slate-900/70">
                <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-amber-500/10 text-amber-500 dark:text-amber-400">
                  <Icon size={20} />
                </div>
                <h3 className="mt-6 text-2xl font-bold text-slate-950 dark:text-white">{resource.title}</h3>
                <p className="mt-4 leading-8 text-slate-600 dark:text-slate-400">{resource.description}</p>
              </article>
            );
          })}
        </div>
      </Container>
    </main>
  );
}