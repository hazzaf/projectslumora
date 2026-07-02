import type { Metadata } from "next";
import Container from "@/components/ui/Container";
import PremiumBadge from "@/components/ui/PremiumBadge";
import LumoraChatPanel from "@/components/ui/LumoraChatPanel";

export const metadata: Metadata = {
  title: "LUMORA AI Gateway | GPT, Claude, Gemini, DeepSeek",
  description:
    "Ask the LUMORA gateway your question and route it to GPT, Claude, Gemini or DeepSeek.",
};

export default function GatewayPage() {
  return (
    <main className="py-24">
      <Container>
        <div className="mx-auto mb-14 max-w-3xl text-center">
          <PremiumBadge label="AI Gateway" />
          <h1 className="mt-6 text-4xl font-black text-slate-950 dark:text-white sm:text-5xl">
            LUMORA AI Gateway
          </h1>
          <p className="mt-5 text-lg leading-8 text-slate-600 dark:text-slate-400">
            Posez une question, choisissez un provider et obtenez la réponse depuis GPT, Claude, Gemini ou DeepSeek.
          </p>
        </div>

        <div className="space-y-10">
          <LumoraChatPanel />

          <div className="rounded-[32px] border border-slate-200/70 bg-white/80 p-8 shadow-[0_30px_80px_rgba(15,23,42,0.08)] backdrop-blur-xl dark:border-slate-800/70 dark:bg-slate-900/75">
            <h2 className="text-2xl font-bold text-slate-950 dark:text-white">Comment ça marche</h2>
            <div className="mt-6 grid gap-6 md:grid-cols-2">
              <div>
                <h3 className="text-lg font-semibold text-slate-900 dark:text-white">1. Sélectionnez un provider</h3>
                <p className="mt-3 text-slate-600 dark:text-slate-400">
                  Choisissez GPT, Claude, Gemini ou DeepSeek pour diriger votre question vers le moteur souhaité.
                </p>
              </div>
              <div>
                <h3 className="text-lg font-semibold text-slate-900 dark:text-white">2. Envoie et réponse</h3>
                <p className="mt-3 text-slate-600 dark:text-slate-400">
                  Votre prompt est envoyé à l’API LUMORA, qui appelle ensuite le provider sélectionné et renvoie la réponse.
                </p>
              </div>
            </div>
          </div>
        </div>
      </Container>
    </main>
  );
}
