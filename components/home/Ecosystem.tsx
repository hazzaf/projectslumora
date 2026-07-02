export default function Ecosystem() {
  return (
    <section className="relative py-24">
      <div className="relative mx-auto max-w-7xl">

        <div className="absolute inset-0 rounded-[42px] bg-gradient-to-r from-amber-500/20 via-yellow-500/10 to-orange-500/20 blur-3xl" />

        <div className="relative overflow-hidden rounded-[36px] border border-slate-800/70 bg-slate-900/70 shadow-[0_50px_120px_rgba(0,0,0,.45)] backdrop-blur-2xl">

          {/* Header */}

          <div className="flex items-center justify-between border-b border-slate-800 px-8 py-5">

            <div className="flex items-center gap-3">
              <div className="h-3 w-3 rounded-full bg-red-500" />
              <div className="h-3 w-3 rounded-full bg-yellow-500" />
              <div className="h-3 w-3 rounded-full bg-green-500" />
            </div>

            <span className="text-sm font-medium tracking-wide text-slate-400">
              Lumora Dashboard
            </span>

            <div />
          </div>

          {/* Cards */}

          <div className="grid gap-8 p-10 md:grid-cols-2 xl:grid-cols-4">

            <div className="group rounded-3xl border border-slate-800 bg-gradient-to-b from-slate-900 to-[#0b1020] p-10 transition-all duration-300 hover:-translate-y-2 hover:border-amber-400/40">

              <p className="text-xs uppercase tracking-[0.35em] text-slate-500">
                AI TOOLS
              </p>

              <h3 className="mt-5 text-6xl font-black text-white">
                3,500+
              </h3>

              <p className="mt-4 leading-7 text-slate-400">
                Verified AI tools updated every day with reviews,
                categories and comparisons.
              </p>

            </div>

            <div className="group rounded-3xl border border-slate-800 bg-gradient-to-b from-slate-900 to-[#0b1020] p-10 transition-all duration-300 hover:-translate-y-2 hover:border-amber-400/40">

              <p className="text-xs uppercase tracking-[0.35em] text-slate-500">
                OPPORTUNITIES
              </p>

              <h3 className="mt-5 text-6xl font-black text-white">
                12,000+
              </h3>

              <p className="mt-4 leading-7 text-slate-400">
                Remote jobs, freelance missions, startup funding and
                worldwide careers.
              </p>

            </div>

            <div className="group rounded-3xl border border-slate-800 bg-gradient-to-b from-slate-900 to-[#0b1020] p-10 transition-all duration-300 hover:-translate-y-2 hover:border-amber-400/40">

              <p className="text-xs uppercase tracking-[0.35em] text-slate-500">
                RESOURCES
              </p>

              <h3 className="mt-5 text-6xl font-black text-white">
                8,400+
              </h3>

              <p className="mt-4 leading-7 text-slate-400">
                Premium guides, tutorials, templates and learning
                resources.
              </p>

            </div>

            <div className="group rounded-3xl border border-amber-500/30 bg-gradient-to-br from-amber-500/10 to-orange-500/10 p-10 transition-all duration-300 hover:-translate-y-2 hover:shadow-[0_25px_90px_rgba(245,158,11,.25)]">

              <p className="text-xs uppercase tracking-[0.35em] text-amber-300">
                GLOBAL COVERAGE
              </p>

              <h3 className="mt-5 text-6xl font-black text-amber-400">
                150+
              </h3>

              <p className="mt-4 leading-7 text-slate-300">
                Countries connected through one premium digital ecosystem.
              </p>

            </div>

          </div>

        </div>

      </div>
    </section>
  );
}