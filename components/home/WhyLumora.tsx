import {
  ShieldCheck,
  Sparkles,
  Globe2,
  Zap,
} from "lucide-react";

import Container from "../ui/Container";
import Section from "../ui/Section";
import SectionTitle from "../ui/SectionTitle";
import GlassCard from "../ui/GlassCard";

const items = [
  {
    icon: ShieldCheck,
    title: "Trusted Platform",
    description:
      "Only verified digital opportunities and quality resources.",
  },
  {
    icon: Sparkles,
    title: "AI Powered",
    description:
      "Artificial Intelligence helps you discover the best opportunities.",
  },
  {
    icon: Globe2,
    title: "Worldwide",
    description:
      "Access opportunities from every country in one place.",
  },
  {
    icon: Zap,
    title: "Fast Growth",
    description:
      "Everything you need to start and scale your digital business.",
  },
];

export default function WhyLumora() {
  return (
    <Section>
      <Container>

        <SectionTitle
          title="Why Choose LUMORA?"
          subtitle="A complete ecosystem for digital success."
        />

        <div className="grid gap-8 md:grid-cols-2">

          {items.map((item) => {

            const Icon = item.icon;

            return (
              <GlassCard
                key={item.title}
                className="flex gap-6 p-8"
              >

                <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-amber-500/10">

                  <Icon
                    size={32}
                    className="text-amber-400"
                  />

                </div>

                <div>

                  <h3 className="mb-3 text-2xl font-bold">
                    {item.title}
                  </h3>

                  <p className="leading-7 text-slate-400">
                    {item.description}
                  </p>

                </div>

              </GlassCard>
            );

          })}

        </div>

      </Container>
    </Section>
  );
}