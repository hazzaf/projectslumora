import Link from "next/link";
import { ArrowRight, Sparkles } from "lucide-react";

const footerLinks = [
  { label: "AI Tools", href: "/ai-tools" },
  { label: "Opportunities", href: "/opportunities" },
  { label: "Resources", href: "/resources" },
  { label: "Blog", href: "/blog" },
  { label: "Contact", href: "/contact" },
];

export default function Footer() {
  return (
    <footer className="mt-20 border-t border-slate-800/80 bg-slate-950/90">
      <div className="mx-auto max-w-7xl px-6 py-16 lg:px-8">
        <div className="flex flex-col gap-10 rounded-[32px] border border-slate-800/80 bg-slate-900/70 p-8 shadow-[0_20px_80px_rgba(0,0,0,0.25)] lg:flex-row lg:items-end lg:justify-between lg:p-10">
          <div className="max-w-2xl">
            <div className="flex items-center gap-3 text-amber-400">
              <div className="flex h-10 w-10 items-center justify-center rounded-2xl bg-amber-500/10">
                <Sparkles size={18} />
              </div>
              <span className="text-sm font-semibold uppercase tracking-[0.25em]">
                LUMORA
              </span>
            </div>
            <h2 className="mt-5 text-3xl font-black text-white sm:text-4xl">
              Discover the next wave of digital opportunity.
            </h2>
            <p className="mt-4 max-w-xl text-lg leading-8 text-slate-400">
              AI tools, remote roles, learning resources and premium opportunities in one elegant platform.
            </p>
          </div>

          <div className="flex flex-col gap-4 sm:flex-row">
            <Link
              href="/contact"
              className="inline-flex items-center justify-center gap-2 rounded-2xl bg-gradient-to-r from-amber-400 to-orange-500 px-6 py-3 font-semibold text-black transition hover:brightness-110"
            >
              Get Started <ArrowRight size={16} />
            </Link>
            <Link
              href="/ai-tools"
              className="inline-flex items-center justify-center rounded-2xl border border-slate-700 px-6 py-3 font-semibold text-white transition hover:border-amber-400 hover:text-amber-300"
            >
              Explore Platform
            </Link>
          </div>
        </div>

        <div className="mt-10 flex flex-col gap-6 border-t border-slate-800/80 pt-8 text-sm text-slate-500 md:flex-row md:items-center md:justify-between">
          <p>© 2026 LUMORA — Your Digital Opportunity Hub</p>
          <div className="flex flex-wrap gap-4">
            {footerLinks.map((item) => (
              <Link key={item.href} href={item.href} className="transition hover:text-amber-400">
                {item.label}
              </Link>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}