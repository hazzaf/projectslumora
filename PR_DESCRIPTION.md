Title: feat(gateway): Add API keys helper and localize provider status

Summary:
- Adds a compact helper UI in `components/ui/LumoraChatPanel.tsx` that explains how to configure provider API keys using a `.env.local` file (French localization).
- Localizes provider missing-key messages in `services/index.ts` to French and updates the `auto` provider messaging.
- Prevents submitting prompts when a selected provider is not configured and displays clear status badges in the UI.

Testing:
1. Start the dev server: `npm run dev`.
2. Visit `/gateway` and verify the provider status panel shows configured/unconfigured badges.
3. Add keys to `.env.local`, restart the server, and confirm badges update to `Configuré`.

Notes:
- This commit only creates a local branch and commit; push and open a PR from your remote when ready.
- If you want, I can push the branch to the remote and open a PR for you.
