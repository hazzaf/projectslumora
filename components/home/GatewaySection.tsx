import Link from "next/link";
import Container from "@/components/ui/Container";
import PremiumBadge from "@/components/ui/PremiumBadge";

const providers = [
  { label: "GPT", href: "/gateway/gpt", description: "Réponses rapides et créatives avec GPT." },
  { label: "Claude", href: "/gateway/claude", description: "Dialogue clair et assistant premium avec Claude." },
  { label: "Gemini", href: "/gateway/gemini", description: "Génération de contenu et recherche intelligente avec Gemini." },
  { label: "DeepSeek", href: "/gateway/deepseek", description: "Recherche approfondie et réponses basées connaissance." },
];

export default function GatewaySection() {
  return (
    <section className="py-24">
      <Container>
        <div className="mx-auto mb-12 max-w-3xl text-center">
          <PremiumBadge label="AI Gateway" />
          <h2 className="mt-6 text-4xl font-black text-slate-950 dark:text-white sm:text-5xl">
            Accédez directement à chaque provider
          </h2>
          <p className="mt-5 text-lg leading-8 text-slate-600 dark:text-slate-400">
            Choisissez GPT, Claude, Gemini ou DeepSeek depuis la page d’accueil et passez instantanément au gateway dédié.
          </p>
        </div>

        <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-4">
          {providers.map((provider) => (
            <Link
              key={provider.href}
              href={provider.href}
              className="group rounded-[28px] border border-slate-200 bg-white/90 p-8 text-left shadow-[0_25px_60px_rgba(15,23,42,0.05)] transition hover:-translate-y-1 hover:border-amber-300 hover:bg-amber-50 dark:border-slate-800 dark:bg-slate-950/80 dark:hover:border-amber-400 dark:hover:bg-slate-900"
            >
              <div className="flex items-center justify-between gap-4">
                <span className="text-xl font-semibold text-slate-950 dark:text-white">{provider.label}</span>
                <span className="inline-flex h-10 w-10 items-center justify-center rounded-full bg-amber-500 text-sm font-bold text-black">
                  →
                </span>
              </div>
              <p className="mt-4 text-sm leading-6 text-slate-600 dark:text-slate-400">
                {provider.description}
              </p>
            </Link>
          ))}
        </div>
      </Container>
    </section>
  );
}
