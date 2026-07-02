export default function CTA() {
  return (
    <section className="mx-auto max-w-7xl px-6 py-24 text-center">
      <div className="rounded-[36px] border border-slate-200 bg-white/80 p-10 shadow-[0_20px_70px_rgba(15,23,42,0.08)] dark:border-slate-800 dark:bg-slate-900/70 dark:shadow-[0_20px_70px_rgba(0,0,0,0.25)]">
        <h2 className="text-4xl font-black text-slate-950 dark:text-white sm:text-5xl">
          Ready to start building your digital edge?
        </h2>

        <p className="mx-auto mt-6 max-w-2xl text-lg leading-8 text-slate-600 dark:text-slate-400">
          Discover hundreds of AI tools, remote jobs, affiliate programs and
          digital opportunities in one premium experience.
        </p>

        <div className="mt-10 flex flex-wrap justify-center gap-4">
          <button className="rounded-2xl bg-gradient-to-r from-amber-400 to-orange-500 px-8 py-4 font-bold text-black transition hover:brightness-110">
            Get Started
          </button>

          <button className="rounded-2xl border border-slate-300 px-8 py-4 font-semibold text-slate-800 transition hover:border-amber-400 hover:text-amber-500 dark:border-slate-700 dark:text-white">
            Learn More
          </button>
        </div>
      </div>
    </section>
  );
}