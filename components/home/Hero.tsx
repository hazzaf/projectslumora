import Link from "next/link";
import Container from "@/components/ui/Container";
import CTA from "./CTA";
import Statistics from "./Statistics";
import WhyLumora from "./WhyLumora";
import Features from "./Features";
import Ecosystem from "./Ecosystem";
import AnimatedLogo3D from "./AnimatedLogo3D";

export default function Hero() {
  return (
    <>
      <section className="relative overflow-hidden bg-[radial-gradient(circle_at_top,rgba(245,158,11,0.14),transparent_45%),linear-gradient(135deg,#f8fafc_0%,#f1f5f9_100%)] pt-36 pb-32 text-slate-900 dark:bg-[radial-gradient(circle_at_top,rgba(245,158,11,0.15),transparent_45%),linear-gradient(135deg,#020617_0%,#0f172a_100%)] dark:text-white">
        <div className="absolute inset-0">
          <div className="absolute left-1/2 top-[-220px] h-[760px] w-[760px] -translate-x-1/2 rounded-full bg-amber-500/20 blur-[220px]" />
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,rgba(255,255,255,0.8),transparent_60%)] dark:bg-[radial-gradient(circle_at_top,rgba(30,41,59,0.35),transparent_60%)]" />
          <div className="absolute inset-0 bg-[linear-gradient(to_right,rgba(15,23,42,0.06)_1px,transparent_1px),linear-gradient(to_bottom,rgba(15,23,42,0.06)_1px,transparent_1px)] bg-[size:70px_70px] dark:bg-[linear-gradient(to_right,rgba(255,255,255,0.06)_1px,transparent_1px),linear-gradient(to_bottom,rgba(255,255,255,0.06)_1px,transparent_1px)]" />
        </div>

        <Container>
          <div className="relative z-10 mx-auto max-w-6xl text-center">
            <span className="inline-flex items-center rounded-full border border-amber-500/30 bg-amber-500/10 px-6 py-3 text-sm font-semibold tracking-wide text-amber-600 backdrop-blur-xl dark:text-amber-400">
              🚀 AI Powered Digital Opportunity Platform
            </span>

            <h1 className="mt-10 text-5xl font-black leading-[0.9] tracking-tight text-slate-950 sm:text-6xl md:text-7xl lg:text-[7rem] dark:text-white">
              Discover
              <br />
              <span className="bg-gradient-to-r from-amber-500 via-orange-500 to-yellow-400 bg-clip-text text-transparent">
                Digital
              </span>
              <br />
              <span className="bg-gradient-to-r from-orange-500 via-amber-500 to-yellow-400 bg-clip-text text-transparent">
                Opportunities
              </span>
            </h1>

            <p className="mx-auto mt-10 max-w-4xl text-lg leading-8 text-slate-600 md:text-2xl md:leading-10 dark:text-slate-300">
              The world&apos;s premium platform to discover
              <span className="font-semibold text-slate-950 dark:text-white"> AI Tools</span>,
              <span className="font-semibold text-slate-950 dark:text-white"> Remote Jobs</span>,
              <span className="font-semibold text-slate-950 dark:text-white"> Freelancing</span>,
              <span className="font-semibold text-slate-950 dark:text-white"> Learning Resources</span>{" "}and high-quality
              <span className="font-semibold text-amber-600 dark:text-amber-400"> Digital Opportunities</span>.
            </p>

            <div className="mt-12 flex flex-wrap justify-center gap-6">
              <Link
                href="/ai-tools"
                className="rounded-2xl bg-gradient-to-r from-amber-400 via-amber-500 to-orange-500 px-9 py-4 text-lg font-bold text-black shadow-[0_20px_60px_rgba(245,158,11,.35)] transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_30px_80px_rgba(245,158,11,.55)]"
              >
                Explore AI Tools
              </Link>

              <Link
                href="/gateway"
                className="rounded-2xl border border-slate-300 bg-white/70 px-9 py-4 text-lg font-semibold text-slate-800 backdrop-blur-xl transition-all duration-300 hover:border-amber-400 hover:bg-amber-500/10 dark:border-slate-700 dark:bg-white/5 dark:text-white"
              >
                Ouvrir AI Gateway
              </Link>
            </div>
          </div>

          <AnimatedLogo3D />

          <div className="mx-auto mt-16 max-w-4xl">
            <div className="flex flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white/80 shadow-[0_20px_60px_rgba(15,23,42,0.1)] backdrop-blur-2xl sm:flex-row dark:border-slate-800 dark:bg-slate-900/70 dark:shadow-[0_20px_60px_rgba(0,0,0,.35)]">
              <input
                type="text"
                placeholder="Search AI tools, remote jobs, resources..."
                className="flex-1 bg-transparent px-7 py-5 text-lg text-slate-900 placeholder:text-slate-400 focus:outline-none dark:text-white dark:placeholder:text-slate-500"
              />
              <button className="bg-gradient-to-r from-amber-400 to-orange-500 px-10 py-5 text-lg font-semibold text-black transition-all duration-300 hover:brightness-110">
                Search
              </button>
            </div>
          </div>

          <div className="mt-12 flex flex-wrap items-center justify-center gap-10">
            <div className="text-center">
              <h3 className="text-5xl font-black text-amber-600 dark:text-amber-400">50+</h3>
              <p className="mt-2 text-sm uppercase tracking-widest text-slate-500 dark:text-slate-400">AI Categories</p>
            </div>
            <div className="hidden h-14 w-px bg-slate-300 md:block dark:bg-slate-800" />
            <div className="text-center">
              <h3 className="text-5xl font-black text-amber-600 dark:text-amber-400">150+</h3>
              <p className="mt-2 text-sm uppercase tracking-widest text-slate-500 dark:text-slate-400">Countries</p>
            </div>
            <div className="hidden h-14 w-px bg-slate-300 md:block dark:bg-slate-800" />
            <div className="text-center">
              <h3 className="text-5xl font-black text-amber-600 dark:text-amber-400">24/7</h3>
              <p className="mt-2 text-sm uppercase tracking-widest text-slate-500 dark:text-slate-400">Updated Daily</p>
            </div>
          </div>

          <div className="mt-14 flex flex-wrap items-center justify-center gap-5 text-sm text-slate-500 dark:text-slate-400">
            <span className="font-semibold text-slate-700 dark:text-slate-300">Trusted by professionals worldwide</span>
            <span className="h-2 w-2 rounded-full bg-amber-500" />
            <span>3,500+ AI Tools</span>
            <span className="h-2 w-2 rounded-full bg-amber-500" />
            <span>12,000+ Opportunities</span>
            <span className="h-2 w-2 rounded-full bg-amber-500" />
            <span>8,400+ Resources</span>
          </div>

          <Ecosystem />
        </Container>
      </section>

      <Statistics />
      <Features />
      <WhyLumora />
      <CTA />
    </>
  );
}

