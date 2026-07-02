import type { Metadata } from "next";
import Container from "@/components/ui/Container";
import PremiumBadge from "@/components/ui/PremiumBadge";
import LumoraChatPanel from "@/components/ui/LumoraChatPanel";

export const metadata: Metadata = {
  title: "LUMORA GPT Gateway",
  description: "Use the LUMORA gateway with GPT for intelligent responses.",
};

export default function GPTGatewayPage() {
  return (
    <main className="py-24">
      <Container>
        <div className="mx-auto mb-14 max-w-3xl text-center">
          <PremiumBadge label="GPT Gateway" />
          <h1 className="mt-6 text-4xl font-black text-slate-950 dark:text-white sm:text-5xl">
            GPT via LUMORA
          </h1>
          <p className="mt-5 text-lg leading-8 text-slate-600 dark:text-slate-400">
            Posez une question et obtenez la réponse depuis GPT en passant par l’API LUMORA.
          </p>
        </div>

        <LumoraChatPanel initialProvider="openai" />
      </Container>
    </main>
  );
}
