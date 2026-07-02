export type LumoraProvider = "auto" | "openai" | "claude" | "gemini" | "deepseek";

type ProviderAvailability = {
  provider: LumoraProvider;
  available: boolean;
  missingKeyMessage: string | null;
};

const OPENAI_API_KEY = process.env.OPENAI_API_KEY;
const ANTHROPIC_API_KEY = process.env.CLAUDE_API_KEY;
const GEMINI_API_KEY = process.env.GEMINI_API_KEY;
const DEEPSEEK_API_KEY = process.env.DEEPSEEK_API_KEY;

export function getProviderStatus(): ProviderAvailability[] {
  const providers: ProviderAvailability[] = [
    {
      provider: "openai",
      available: Boolean(OPENAI_API_KEY),
      missingKeyMessage: OPENAI_API_KEY ? null : "Définissez OPENAI_API_KEY dans votre environnement.",
    },
    {
      provider: "claude",
      available: Boolean(ANTHROPIC_API_KEY),
      missingKeyMessage: ANTHROPIC_API_KEY ? null : "Définissez CLAUDE_API_KEY dans votre environnement.",
    },
    {
      provider: "gemini",
      available: Boolean(GEMINI_API_KEY),
      missingKeyMessage: GEMINI_API_KEY ? null : "Définissez GEMINI_API_KEY dans votre environnement.",
    },
    {
      provider: "deepseek",
      available: Boolean(DEEPSEEK_API_KEY),
      missingKeyMessage: DEEPSEEK_API_KEY ? null : "Définissez DEEPSEEK_API_KEY dans votre environnement.",
    },
  ];

  const autoAvailable = providers.some((item) => item.available);
  const autoMissingKeyMessage = autoAvailable
    ? null
    : "Définissez au moins une clé API : OPENAI_API_KEY, CLAUDE_API_KEY, GEMINI_API_KEY ou DEEPSEEK_API_KEY.";

  return [
    ...providers,
    {
      provider: "auto",
      available: autoAvailable,
      missingKeyMessage: autoMissingKeyMessage,
    },
  ];
}

export async function fetchLumoraResponse(prompt: string, provider: LumoraProvider = "auto") {
  const availableProviders = getProviderStatus().filter((item) => item.available).map((item) => item.provider);
  const selectedProvider = provider === "auto" ? availableProviders[0] : provider;

  if (!selectedProvider) {
    return { error: "No provider API keys are configured. Please set at least one provider key." };
  }

  switch (selectedProvider) {
    case "openai":
      return fetchOpenAI(prompt);
    case "claude":
      return fetchClaude(prompt);
    case "gemini":
      return fetchGemini(prompt);
    case "deepseek":
      return fetchDeepSeek(prompt);
    default:
      return { error: "Selected provider is not supported." };
  }
}

async function fetchOpenAI(prompt: string) {
  if (!OPENAI_API_KEY) {
    return { error: "OpenAI API key not configured." };
  }

  const response = await fetch("https://api.openai.com/v1/chat/completions", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${OPENAI_API_KEY}`,
    },
    body: JSON.stringify({
      model: "gpt-4.1",
      messages: [{ role: "user", content: prompt }],
      temperature: 0.7,
      max_tokens: 700,
    }),
  });

  const data = await response.json();
  if (!response.ok) {
    return { error: `OpenAI error: ${data.error?.message || response.statusText}` };
  }

  return { result: data.choices?.[0]?.message?.content ?? "Aucune réponse reçue de GPT." };
}

async function fetchClaude(prompt: string) {
  if (!ANTHROPIC_API_KEY) {
    return { error: "Claude API key not configured." };
  }

  const response = await fetch("https://api.anthropic.com/v1/complete", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${ANTHROPIC_API_KEY}`,
    },
    body: JSON.stringify({
      model: "claude-3.5-sonic",
      prompt: `\n\nHuman: ${prompt}\n\nAssistant:`,
      max_tokens_to_sample: 700,
      temperature: 0.7,
    }),
  });

  const data = await response.json();
  if (!response.ok) {
    return { error: `Claude error: ${data.error?.message || response.statusText}` };
  }

  return { result: data.completion ?? "Aucune réponse reçue de Claude." };
}

async function fetchGemini(prompt: string) {
  if (!GEMINI_API_KEY) {
    return { error: "Gemini API key not configured." };
  }

  const response = await fetch(
    `https://generativelanguage.googleapis.com/v1beta2/models/text-bison-001:generate?key=${GEMINI_API_KEY}`,
    {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        prompt: {
          text: prompt,
        },
        temperature: 0.7,
        candidateCount: 1,
        maxOutputTokens: 700,
      }),
    }
  );

  const data = await response.json();
  if (!response.ok) {
    return { error: `Gemini error: ${data.error?.message || response.statusText}` };
  }

  return { result: data?.candidates?.[0]?.output ?? "Aucune réponse reçue de Gemini." };
}

async function fetchDeepSeek(prompt: string) {
  if (!DEEPSEEK_API_KEY) {
    return { error: "DeepSeek API key not configured." };
  }

  const response = await fetch("https://api.deepseek.ai/v1/query", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${DEEPSEEK_API_KEY}`,
    },
    body: JSON.stringify({
      query: prompt,
      model: "deepseek-latest",
      max_tokens: 700,
    }),
  });

  const data = await response.json();
  if (!response.ok) {
    return { error: `DeepSeek error: ${data.error?.message || response.statusText}` };
  }

  return { result: data?.answer ?? data?.results?.[0]?.text ?? "Aucune réponse reçue de DeepSeek." };
}
