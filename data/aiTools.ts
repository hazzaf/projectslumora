export type AITool = {
  slug: string;
  title: string;
  description: string;
  badge: string;
  href: string;
  details: string;
  category: string;
};

export const aiTools: AITool[] = [
  {
    slug: "content-studio",
    title: "Content Studio",
    description:
      "Create landing pages, social campaigns and launch assets in minutes with AI-assisted workflows.",
    badge: "Popular",
    href: "/ai-tools/content-studio",
    details:
      "Content Studio brings copywriting, design prompts and launch assets together in one intelligent workspace. Start with a brief, generate polished drafts, and refine your messaging with AI guidance.",
    category: "Copywriting",
  },
  {
    slug: "research-copilot",
    title: "Research Copilot",
    description:
      "Summarize market signals, competitor moves and growth opportunities from dense information sources.",
    badge: "New",
    href: "/ai-tools/research-copilot",
    details:
      "Research Copilot helps you turn raw data into clear insights, trend summaries and decision-ready recommendations without bouncing between tabs.",
    category: "Research",
  },
  {
    slug: "automation-lab",
    title: "Automation Lab",
    description:
      "Build repeatable operations for outreach, content, reporting and growth with a single workspace.",
    badge: "Trending",
    href: "/ai-tools/automation-lab",
    details:
      "Automation Lab lets you connect AI triggers, templates and workflows so your team can consistently ship campaigns, reports, and follow-ups with less manual work.",
    category: "Workflow",
  },
  {
    slug: "brand-builder",
    title: "Brand Builder",
    description:
      "Create branded visuals and content systems for modern startups.",
    badge: "Creative",
    href: "/ai-tools/brand-builder",
    details:
      "Brand Builder generates cohesive brand assets, tone-of-voice guidelines and creative systems to keep your messaging consistent across every channel.",
    category: "Design",
  },
];
