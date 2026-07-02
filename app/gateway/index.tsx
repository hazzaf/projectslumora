import Link from "next/link";
import type { Metadata } from "next";
import Container from "@/components/ui/Container";
import PremiumBadge from "@/components/ui/PremiumBadge";

export const metadata: Metadata = {
  title: "LUMORA AI Gateway",
  description: "Choisissez votre provider et utilisez le gateway LUMORA.",
};

const providers = [
  { href: "/gateway/gpt", label: "GPT" },
  { href: "/gateway/claude", label: "Claude" },
  { href: "/gateway/gemini", label: "Gemini" },
  { href: "/gateway/deepseek", label: "DeepSeek" },
];

export default function GatewayIndexPage() {
  return (
    <main className="py-24">
      <Container>
        <div className="mx-auto mb-14 max-w-3xl text-center">
          <PremiumBadge label="AI Gateway" />
          <h1 className="mt-6 text-4xl font-black text-slate-950 dark:text-white sm:text-5xl">
            LUMORA AI Gateway
          </h1>
          <p className="mt-5 text-lg leading-8 text-slate-600 dark:text-slate-400">
            Sélectionnez une page dédiée par provider et utilisez la gateway depuis GPT, Claude, Gemini ou DeepSeek.
          </p>
        </div>

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {providers.map((provider) => (
            <Link
              key={provider.href}
              href={provider.href}
              className="rounded-[28px] border border-slate-200 bg-white/90 p-8 text-center text-lg font-semibold text-slate-900 transition hover:-translate-y-1 hover:bg-amber-50 dark:border-slate-800 dark:bg-slate-950/80 dark:text-white dark:hover:bg-slate-900"
            >
              {provider.label}
            </Link>
          ))}
        </div>
      </Container>
    </main>
  );
}
