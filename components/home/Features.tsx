import {
  Cpu,
  Briefcase,
  Globe2,
  GraduationCap,
  Sparkles,
  ShieldCheck,
} from "lucide-react";

const features = [
  {
    icon: Cpu,
    title: "AI Tools",
    value: "3,500+",
    description:
      "Discover the best AI tools, organized by category and updated every day.",
  },
  {
    icon: Briefcase,
    title: "Remote Jobs",
    value: "12,000+",
    description:
      "Find verified remote jobs, freelance missions and startup opportunities.",
  },
  {
    icon: Globe2,
    title: "Global Resources",
    value: "8,400+",
    description:
      "Premium guides, templates and digital resources from trusted sources.",
  },
  {
    icon: GraduationCap,
    title: "Learning",
    value: "Unlimited",
    description:
      "Courses, certifications and learning paths to accelerate your career.",
  },
  {
    icon: Sparkles,
    title: "AI Powered",
    value: "Smart",
    description:
      "Intelligent recommendations adapted to your profile and interests.",
  },
  {
    icon: ShieldCheck,
    title: "Verified",
    value: "100%",
    description:
      "Every opportunity is manually reviewed before publication.",
  },
];

export default function Features() {
  return (
    <section className="relative py-32">

      <div className="mx-auto max-w-7xl px-6">

        <div className="mx-auto mb-20 max-w-3xl text-center">

          <span className="rounded-full border border-amber-500/30 bg-amber-500/10 px-5 py-2 text-sm font-semibold text-amber-400">
            Why Choose LUMORA
          </span>

          <h2 className="mt-8 text-5xl font-black text-white">
            Everything You Need
            <br />
            to Grow Digitally
          </h2>

          <p className="mx-auto mt-6 max-w-2xl text-lg leading-8 text-slate-400">
            One premium platform bringing together AI tools, digital jobs,
            freelancing, learning resources and global opportunities.
          </p>

        </div>

        <div className="grid gap-8 md:grid-cols-2 xl:grid-cols-3">

          {features.map((item) => {
            const Icon = item.icon;

            return (
              <div
                key={item.title}
                className="group rounded-3xl border border-slate-800 bg-slate-900/70 p-8 backdrop-blur-xl transition-all duration-300 hover:-translate-y-2 hover:border-amber-500/40 hover:shadow-[0_25px_80px_rgba(245,158,11,.15)]"
              >

                <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-gradient-to-br from-amber-400 to-orange-500 text-black">

                  <Icon size={30} />

                </div>

                <div className="mt-8">

                  <p className="text-sm uppercase tracking-[0.25em] text-slate-500">
                    {item.title}
                  </p>

                  <h3 className="mt-3 text-4xl font-black text-white">
                    {item.value}
                  </h3>

                  <p className="mt-5 leading-8 text-slate-400">
                    {item.description}
                  </p>

                </div>

              </div>
            );
          })}

        </div>

      </div>

    </section>
  );
}