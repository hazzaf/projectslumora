import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Container from "@/components/ui/Container";
import PremiumBadge from "@/components/ui/PremiumBadge";
import { aiTools } from "@/data/aiTools";

type Params = {
  tool: string;
};

export async function generateStaticParams() {
  return aiTools.map((tool) => ({ tool: tool.slug }));
}

export default function ToolPage({ params }: { params: Params }) {
  const tool = aiTools.find((item) => item.slug === params.tool);

  if (!tool) {
    notFound();
  }

  const metadata: Metadata = {
    title: `LUMORA | ${tool.title}`,
    description: tool.description,
  };

  return (
    <main className="py-24">
      <Container>
        <div className="mx-auto mb-14 max-w-3xl text-center">
          <PremiumBadge label="AI Tool" />
          <h1 className="mt-6 text-4xl font-black text-slate-950 dark:text-white sm:text-5xl">
            {tool.title}
          </h1>
          <p className="mt-5 text-lg leading-8 text-slate-600 dark:text-slate-400">
            {tool.details}
          </p>
        </div>

        <div className="rounded-[32px] border border-slate-200 bg-white/80 p-10 shadow-[0_20px_80px_rgba(15,23,42,0.08)] backdrop-blur-xl dark:border-slate-800 dark:bg-slate-900/75">
          <h2 className="text-2xl font-bold text-slate-950 dark:text-white">Why {tool.title}?</h2>
          <p className="mt-4 text-slate-600 dark:text-slate-400">
            {tool.details}
          </p>
          <div className="mt-8 grid gap-6 md:grid-cols-2">
            <div className="rounded-3xl border border-slate-200 bg-slate-50 p-6 dark:border-slate-800 dark:bg-slate-950">
              <h3 className="text-lg font-semibold text-slate-950 dark:text-white">Use Case</h3>
              <p className="mt-3 text-slate-600 dark:text-slate-400">
                Designed to support {tool.category.toLowerCase()} workflows and help teams ship faster.
              </p>
            </div>
            <div className="rounded-3xl border border-slate-200 bg-slate-50 p-6 dark:border-slate-800 dark:bg-slate-950">
              <h3 className="text-lg font-semibold text-slate-950 dark:text-white">Benefits</h3>
              <p className="mt-3 text-slate-600 dark:text-slate-400">
                Built for speed, clarity and collaboration with premium AI assistance.
              </p>
            </div>
          </div>
        </div>
      </Container>
    </main>
  );
}
