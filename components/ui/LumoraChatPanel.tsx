"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import type { LumoraProvider } from "@/services";

const providers: { id: LumoraProvider; label: string }[] = [
  { id: "auto", label: "Auto" },
  { id: "openai", label: "GPT" },
  { id: "claude", label: "Claude" },
  { id: "gemini", label: "Gemini" },
  { id: "deepseek", label: "DeepSeek" },
];

type LumoraChatPanelProps = {
  initialProvider?: LumoraProvider;
};

export default function LumoraChatPanel({ initialProvider = "auto" }: LumoraChatPanelProps) {
  const [provider, setProvider] = useState<LumoraProvider>(initialProvider);
  const [prompt, setPrompt] = useState("");
  const [response, setResponse] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [status, setStatus] = useState<Record<string, boolean>>({});
  const [providerMessages, setProviderMessages] = useState<Record<string, string | null>>({});

  useEffect(() => {
    async function loadStatus() {
      try {
        const res = await fetch("/api/lumora/status");
        const data = await res.json();
        const newStatus: Record<string, boolean> = {};
        const newMessages: Record<string, string | null> = {};

        data.status.forEach((item: { provider: string; available: boolean; missingKeyMessage: string | null }) => {
          newStatus[item.provider] = item.available;
          newMessages[item.provider] = item.missingKeyMessage;
        });

        setStatus(newStatus);
        setProviderMessages(newMessages);
      } catch {
        setStatus({});
      }
    }

    loadStatus();
  }, []);

  const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setError(null);
    setResponse(null);

    if (!prompt.trim()) {
      setError("Entrez une question ou une invite.");
      return;
    }

    if (provider !== "auto" && status[provider] === false) {
      setError(`Le provider ${provider} n'est pas configuré.`);
      return;
    }

    if (provider === "auto" && Object.values(status).every((available) => !available)) {
      setError("Aucun provider n'est configuré. Vérifiez les clés API.");
      return;
    }

    setLoading(true);

    try {
      const res = await fetch("/api/lumora", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ prompt, provider }),
      });

      const data = await res.json();
      if (!res.ok) {
        setError(data?.error || "Une erreur est survenue.");
      } else {
        setResponse(data.result);
      }
    } catch (err) {
      setError("Impossible de contacter l’API.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <section className="rounded-[32px] border border-slate-200/70 bg-white/80 p-8 shadow-[0_20px_80px_rgba(15,23,42,0.06)] backdrop-blur-xl dark:border-slate-800/70 dark:bg-slate-950/80">
      <div className="flex flex-col gap-4">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <p className="text-sm uppercase tracking-[0.3em] text-amber-500">API LUMORA</p>
            <h2 className="mt-3 text-2xl font-bold text-slate-950 dark:text-white">Posez votre question à l’assistant</h2>
          </div>
          <div className="flex flex-wrap gap-2">
            {providers.map((item) => (
              <button
                key={item.id}
                type="button"
                onClick={() => setProvider(item.id)}
                className={`rounded-full border px-3 py-2 text-sm font-semibold transition ${
                  provider === item.id
                    ? "border-amber-500 bg-amber-500/10 text-amber-700 dark:border-amber-400 dark:text-amber-300"
                    : "border-slate-300 bg-slate-100 text-slate-700 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-300"
                }`}
              >
                {item.label}
              </button>
            ))}
          </div>
        </div>

          <div className="grid gap-3 rounded-[24px] border border-slate-200 bg-slate-50/80 p-4 text-sm text-slate-600 dark:border-slate-800 dark:bg-slate-900/80 dark:text-slate-300">
            {providers.map((item) => (
              <div key={item.id} className="space-y-2 rounded-3xl border border-slate-200/70 bg-white/80 p-3 dark:border-slate-800/70 dark:bg-slate-950/80">
                <div className="flex items-center justify-between gap-3">
                  <span className="font-semibold">{item.label}</span>
                  <span className={`rounded-full px-3 py-1 text-xs font-semibold ${
                    status[item.id]
                      ? "bg-emerald-100 text-emerald-700 dark:bg-emerald-500/10 dark:text-emerald-300"
                      : "bg-red-100 text-red-700 dark:bg-red-500/10 dark:text-red-300"
                  }`}>
                    {status[item.id] ? "Configuré" : "Non configuré"}
                  </span>
                </div>
                {providerMessages[item.id] ? (
                  <p className="text-xs text-slate-500 dark:text-slate-400">{providerMessages[item.id]}</p>
                ) : null}
              </div>
            ))}
            <p className="text-xs text-slate-500 dark:text-slate-400">Auto sélectionne le premier provider configuré.</p>
          </div>

          <div className="mt-4 rounded-2xl border border-slate-200/60 bg-slate-50/70 p-4 text-sm text-slate-700 dark:border-slate-800/60 dark:bg-slate-950/60 dark:text-slate-300">
            <h3 className="mb-2 text-base font-semibold">Comment configurer les clés API</h3>
            <p className="text-xs text-slate-600 dark:text-slate-400">Ajoutez vos clés d'accès dans un fichier <span className="font-medium">.env.local</span> à la racine du projet :</p>
            <pre className="mt-2 w-full overflow-auto rounded-md bg-slate-900/90 px-3 py-2 text-xs text-white">{
`OPENAI_API_KEY=sk-...\nCLAUDE_API_KEY=...\nGEMINI_API_KEY=...\nDEEPSEEK_API_KEY=...`
}</pre>
            <p className="mt-2 text-xs text-slate-500 dark:text-slate-400">Redémarrez le serveur après modification : <span className="font-semibold">npm run dev</span></p>
            <p className="mt-3 text-xs">
              <Link href="/docs/keys" className="inline-flex items-center gap-2 font-semibold text-amber-500 hover:underline">
                Voir la documentation complète
                <ArrowRight size={14} />
              </Link>
            </p>
          </div>

        {error ? (
          <div className="rounded-3xl border border-red-200 bg-red-50 px-5 py-4 text-sm text-red-700 dark:border-red-900/50 dark:bg-red-950/50 dark:text-red-300">
            {error}
          </div>
        ) : null}

        {response ? (
          <div className="rounded-[28px] border border-slate-200 bg-slate-100/70 p-6 text-sm leading-7 text-slate-700 shadow-sm dark:border-slate-800 dark:bg-slate-900/70 dark:text-slate-200">
            {response}
          </div>
        ) : null}
      </div>
    </section>
  );
}
