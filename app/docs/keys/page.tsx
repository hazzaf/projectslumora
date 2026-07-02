import React from "react";
import CopySnippet from "@/components/ui/CopySnippet";

const SNIPPET = `OPENAI_API_KEY=sk-...\nCLAUDE_API_KEY=...\nGEMINI_API_KEY=...\nDEEPSEEK_API_KEY=...`;

export default function KeysDocsPage() {
  return (
    <div className="mx-auto max-w-4xl py-16 px-6">
      <h1 className="mb-4 text-3xl font-bold">Configuration des clés API / API Keys setup</h1>

      <section className="mb-8">
        <h2 className="text-xl font-semibold mb-2">Français</h2>
        <p className="text-sm text-slate-700 dark:text-slate-300">Pour activer les providers d'IA dans Lumora, ajoutez vos clés API dans un fichier <span className="font-medium">.env.local</span> à la racine du projet :</p>
        <div className="mt-3 flex items-start gap-3">
          <pre className="rounded-md bg-slate-900/90 px-3 py-2 text-xs text-white">{SNIPPET}</pre>
          <CopySnippet snippet={SNIPPET} ariaLabel="Copier le snippet .env" />
        </div>
        <ul className="mt-3 list-disc pl-5 text-sm text-slate-600 dark:text-slate-400">
          <li>Redémarrez le serveur de développement après modification : <span className="font-semibold">npm run dev</span></li>
          <li>Si vous utilisez un déploiement (Vercel, Netlify, etc.), ajoutez les variables d'environnement via le panneau de configuration du fournisseur.</li>
          <li>Les clés manquantes seront indiquées dans le panneau "API LUMORA" (Non configuré).</li>
        </ul>
      </section>

      <section>
        <h2 className="text-xl font-semibold mb-2">English</h2>
        <p className="text-sm text-slate-700 dark:text-slate-300">To enable AI providers in Lumora, add your API keys to a <span className="font-medium">.env.local</span> file at the project root:</p>
        <div className="mt-3 flex items-start gap-3">
          <pre className="rounded-md bg-slate-900/90 px-3 py-2 text-xs text-white">{SNIPPET}</pre>
          <CopySnippet snippet={SNIPPET} ariaLabel="Copy .env snippet" />
        </div>
        <ul className="mt-3 list-disc pl-5 text-sm text-slate-600 dark:text-slate-400">
          <li>Restart the dev server after changes: <span className="font-semibold">npm run dev</span></li>
          <li>For production, add the environment variables through your hosting provider's settings (Vercel, Netlify, etc.).</li>
          <li>The gateway UI will show which providers are configured.</li>
        </ul>
      </section>
    </div>
  );
}
