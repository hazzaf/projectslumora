"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import {
  ArrowRight,
  Bot,
  BookOpen,
  BriefcaseBusiness,
  Globe2,
  Sparkles,
  TrendingUp,
  Users,
  Zap,
} from "lucide-react";
import Container from "@/components/ui/Container";

import { aiTools } from "@/data/aiTools";

const opportunities = [
  {
    title: "Senior Product Designer",
    meta: "Remote · Full-time",
    location: "Global",
    href: "/opportunities",
  },
  {
    title: "AI Growth Specialist",
    meta: "Freelance · 3 months",
    location: "Europe",
    href: "/opportunities",
  },
  {
    title: "B2B SaaS Accelerator",
    meta: "Funding · Startup",
    location: "US / UK",
    href: "/opportunities",
  },
];

const resources = [
  {
    title: "AI Monetization Playbook",
    description: "Learn how to turn AI tools into recurring revenue with clear positioning and distribution systems.",
    href: "/resources",
  },
  {
    title: "Remote Work Masterclass",
    description: "Build a high-income digital career from anywhere with a modern skill stack and portfolio strategy.",
    href: "/resources",
  },
  {
    title: "Freelance Growth System",
    description: "Create offers, pipelines and positioning that convert into long-term client relationships.",
    href: "/resources",
  },
];

const testimonials = [
  {
    quote:
      "LUMORA helped me discover tools and opportunities I would never have found alone.",
    name: "Mina K.",
    role: "Product Strategist",
  },
  {
    quote:
      "The interface feels premium and the recommendations are genuinely useful.",
    name: "Daniel R.",
    role: "Remote Consultant",
  },
  {
    quote:
      "It’s the first platform where AI tools, jobs and educational resources feel connected.",
    name: "Alicia P.",
    role: "Founder",
  },
];

const pricing = [
  {
    name: "Starter",
    price: "$19",
    description: "For creators who want to explore the ecosystem.",
    features: ["Daily tool updates", "Opportunity alerts", "Resource library"],
    featured: false,
  },
  {
    name: "Pro",
    price: "$49",
    description: "For ambitious professionals building a digital career.",
    features: ["Advanced recommendations", "Priority opportunities", "Premium guides"],
    featured: true,
  },
  {
    name: "Scale",
    price: "$99",
    description: "For teams and founders seeking leverage at scale.",
    features: ["Team workspace", "Automation insights", "Dedicated support"],
    featured: false,
  },
];

function SectionHeading({
  eyebrow,
  title,
  description,
}: {
  eyebrow: string;
  title: string;
  description: string;
}) {
  return (
    <div className="mx-auto mb-14 max-w-3xl text-center">
      <span className="rounded-full border border-amber-500/30 bg-amber-500/10 px-5 py-2 text-sm font-semibold tracking-[0.2em] text-amber-400 uppercase">
        {eyebrow}
      </span>
      <h2 className="mt-6 text-4xl font-black text-white sm:text-5xl">
        {title}
      </h2>
      <p className="mt-5 text-lg leading-8 text-slate-400">{description}</p>
    </div>
  );
}

export default function PlatformSections() {
  return (
    <div className="relative overflow-hidden bg-slate-950">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_left,rgba(245,158,11,0.12),transparent_35%)]" />

      <Container className="relative py-24 lg:py-32">
        <motion.section
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.5 }}
          className="rounded-[36px] border border-slate-800/70 bg-slate-900/70 p-8 shadow-[0_30px_100px_rgba(0,0,0,0.35)] backdrop-blur-2xl sm:p-10 lg:p-14"
        >
          <SectionHeading
            eyebrow="AI Tools"
            title="Discover premium tools that unlock leverage"
            description="Explore curated AI products designed for creators, operators and founders who want to move faster."
          />

          <div className="grid gap-6 lg:grid-cols-3">
            {aiTools.slice(0, 3).map((item) => (
              <Link
                key={item.title}
                href={item.href}
                className="rounded-3xl border border-slate-800 bg-slate-950/70 p-8 transition hover:-translate-y-1 hover:border-amber-500/40"
              >
                <div className="flex items-center justify-between">
                  <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-gradient-to-br from-amber-400 to-orange-500 text-black">
                    <Bot size={22} />
                  </div>
                  <span className="rounded-full border border-amber-500/30 bg-amber-500/10 px-3 py-1 text-xs font-semibold uppercase tracking-[0.2em] text-amber-300">
                    {item.badge}
                  </span>
                </div>
                <h3 className="mt-6 text-2xl font-bold text-white">{item.title}</h3>
                <p className="mt-3 leading-7 text-slate-400">{item.description}</p>
              </Link>
            ))}
          </div>
        </motion.section>

        <motion.section
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.55, delay: 0.05 }}
          className="mt-8 rounded-[36px] border border-slate-800/70 bg-gradient-to-br from-slate-900 to-slate-950 p-8 shadow-[0_30px_100px_rgba(0,0,0,0.35)] backdrop-blur-2xl sm:p-10 lg:p-14"
        >
          <SectionHeading
            eyebrow="Opportunities"
            title="Find your next high-value move"
            description="Work with leading teams, discover freelance missions and unlock startup opportunities worldwide."
          />

          <div className="grid gap-6 lg:grid-cols-3">
            {opportunities.map((item) => (
              <Link
                key={item.title}
                href={item.href}
                className="rounded-3xl border border-slate-800 bg-slate-900/60 p-8 transition hover:-translate-y-1 hover:border-amber-500/40"
              >
                <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-amber-500/10 text-amber-400">
                  <BriefcaseBusiness size={22} />
                </div>
                <h3 className="mt-6 text-2xl font-bold text-white">{item.title}</h3>
                <p className="mt-3 text-sm uppercase tracking-[0.2em] text-slate-500">{item.meta}</p>
                <div className="mt-6 inline-flex items-center gap-2 rounded-full border border-slate-700 px-3 py-1 text-sm text-slate-300">
                  <Globe2 size={16} />
                  {item.location}
                </div>
              </Link>
            ))}
          </div>
        </motion.section>

        <motion.section
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.55, delay: 0.08 }}
          className="mt-8 rounded-[36px] border border-slate-800/70 bg-slate-900/70 p-8 shadow-[0_30px_100px_rgba(0,0,0,0.35)] backdrop-blur-2xl sm:p-10 lg:p-14"
        >
          <SectionHeading
            eyebrow="Resources"
            title="Learn faster with premium guidance"
            description="Access practical playbooks, frameworks and strategies that help you build real momentum."
          />

          <div className="grid gap-6 lg:grid-cols-3">
            {resources.map((item) => (
              <Link
                key={item.title}
                href={item.href}
                className="rounded-3xl border border-slate-800 bg-slate-950/70 p-8 transition hover:-translate-y-1 hover:border-amber-500/40"
              >
                <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-sky-500/10 text-sky-400">
                  <BookOpen size={22} />
                </div>
                <h3 className="mt-6 text-2xl font-bold text-white">{item.title}</h3>
                <p className="mt-3 leading-7 text-slate-400">{item.description}</p>
              </Link>
            ))}
          </div>
        </motion.section>

        <motion.section
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.55, delay: 0.1 }}
          className="mt-8 rounded-[36px] border border-slate-800/70 bg-slate-900/70 p-8 shadow-[0_30px_100px_rgba(0,0,0,0.35)] backdrop-blur-2xl sm:p-10 lg:p-14"
        >
          <SectionHeading
            eyebrow="Testimonials"
            title="Loved by ambitious professionals"
            description="The LUMORA experience is built to feel premium, practical and genuinely useful."
          />

          <div className="grid gap-6 lg:grid-cols-3">
            {testimonials.map((item) => (
              <div key={item.name} className="rounded-3xl border border-slate-800 bg-slate-950/70 p-8">
                <div className="flex items-center gap-2 text-amber-400">
                  <Sparkles size={18} />
                  <Sparkles size={18} />
                  <Sparkles size={18} />
                </div>
                <p className="mt-5 text-lg leading-8 text-slate-300">“{item.quote}”</p>
                <div className="mt-8">
                  <p className="font-semibold text-white">{item.name}</p>
                  <p className="text-sm text-slate-500">{item.role}</p>
                </div>
              </div>
            ))}
          </div>
        </motion.section>

        <motion.section
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.55, delay: 0.12 }}
          className="mt-8 rounded-[36px] border border-slate-800/70 bg-gradient-to-br from-amber-500/10 via-slate-900 to-slate-950 p-8 shadow-[0_30px_100px_rgba(0,0,0,0.35)] backdrop-blur-2xl sm:p-10 lg:p-14"
        >
          <SectionHeading
            eyebrow="Pricing"
            title="Choose the plan that matches your ambition"
            description="Stay flexible as your career grows, with a clear path from exploration to acceleration."
          />

          <div className="grid gap-6 lg:grid-cols-3">
            {pricing.map((plan) => (
              <div
                key={plan.name}
                className={`rounded-3xl border p-8 ${
                  plan.featured
                    ? "border-amber-500/50 bg-amber-500/10 shadow-[0_20px_70px_rgba(245,158,11,0.18)]"
                    : "border-slate-800 bg-slate-950/70"
                }`}
              >
                <div className="flex items-center justify-between">
                  <h3 className="text-2xl font-bold text-white">{plan.name}</h3>
                  {plan.featured ? (
                    <span className="rounded-full border border-amber-500/30 bg-amber-500/10 px-3 py-1 text-xs font-semibold uppercase tracking-[0.2em] text-amber-300">
                      Most Popular
                    </span>
                  ) : null}
                </div>
                <p className="mt-5 text-sm leading-7 text-slate-400">{plan.description}</p>
                <div className="mt-8 flex items-end gap-2">
                  <span className="text-5xl font-black text-white">{plan.price}</span>
                  <span className="pb-2 text-slate-400">/ month</span>
                </div>
                <ul className="mt-8 space-y-3 text-sm text-slate-300">
                  {plan.features.map((feature) => (
                    <li key={feature} className="flex items-center gap-3">
                      <span className="flex h-7 w-7 items-center justify-center rounded-full bg-amber-500/15 text-amber-400">
                        <Zap size={14} />
                      </span>
                      {feature}
                    </li>
                  ))}
                </ul>
                <Link
                  href="/contact"
                  className={`mt-8 inline-flex items-center gap-2 rounded-2xl px-5 py-3 text-sm font-semibold transition ${
                    plan.featured
                      ? "bg-amber-500 text-black hover:bg-amber-400"
                      : "border border-slate-700 bg-slate-900/80 text-white hover:border-amber-400"
                  }`}
                >
                  Get started <ArrowRight size={16} />
                </Link>
              </div>
            ))}
          </div>
        </motion.section>

        <motion.section
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.55, delay: 0.15 }}
          className="mt-8 rounded-[36px] border border-slate-800/70 bg-slate-900/70 p-8 shadow-[0_30px_100px_rgba(0,0,0,0.35)] backdrop-blur-2xl sm:p-10 lg:p-14"
        >
          <div className="flex flex-col gap-8 lg:flex-row lg:items-center lg:justify-between">
            <div className="max-w-2xl">
              <p className="text-sm font-semibold uppercase tracking-[0.25em] text-amber-400">
                Built for the next era
              </p>
              <h2 className="mt-4 text-3xl font-black text-white sm:text-4xl">
                A premium destination for AI tools, opportunities and growth.
              </h2>
              <p className="mt-4 text-lg leading-8 text-slate-400">
                Join founders, creators and professionals who use LUMORA to stay ahead of the curve.
              </p>
            </div>
            <div className="flex flex-wrap gap-4">
              <Link href="/ai-tools" className="rounded-2xl bg-gradient-to-r from-amber-400 to-orange-500 px-6 py-3 font-semibold text-black transition hover:brightness-110">
                Explore tools
              </Link>
              <Link href="/opportunities" className="rounded-2xl border border-slate-700 px-6 py-3 font-semibold text-white transition hover:border-amber-400 hover:text-amber-300">
                Discover opportunities
              </Link>
            </div>
          </div>
        </motion.section>
      </Container>
    </div>
  );
}
