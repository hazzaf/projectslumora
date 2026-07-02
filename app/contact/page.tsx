import { ArrowRight, Mail, MessageSquare } from "lucide-react";
import Container from "@/components/ui/Container";
import Input from "@/components/ui/Input";

export default function ContactPage() {
  return (
    <main className="py-24">
      <Container>
        <div className="mx-auto max-w-5xl">
          <div className="mx-auto mb-14 max-w-3xl text-center">
            <span className="rounded-full border border-amber-500/30 bg-amber-500/10 px-5 py-2 text-sm font-semibold uppercase tracking-[0.2em] text-amber-400">
              Contact
            </span>
            <h1 className="mt-6 text-4xl font-black text-slate-950 dark:text-white sm:text-5xl">
              Let&apos;s build something exceptional together
            </h1>
            <p className="mt-5 text-lg leading-8 text-slate-600 dark:text-slate-400">
              Share your goals and we&apos;ll help you discover the right tools, opportunities and next steps.
            </p>
          </div>

          <div className="grid gap-8 lg:grid-cols-[0.8fr_1.2fr]">
            <div className="rounded-[32px] border border-slate-200 bg-white/80 p-8 shadow-[0_15px_50px_rgba(15,23,42,0.06)] dark:border-slate-800 dark:bg-slate-900/70">
              <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-amber-500/10 text-amber-500 dark:text-amber-400">
                <Mail size={20} />
              </div>
              <h2 className="mt-6 text-2xl font-bold text-slate-950 dark:text-white">Start the conversation</h2>
              <p className="mt-4 leading-8 text-slate-600 dark:text-slate-400">
                Whether you’re a founder, creator or ambitious professional, we’re here to help you move faster.
              </p>
              <div className="mt-8 space-y-4 text-sm text-slate-600 dark:text-slate-400">
                <div className="flex items-center gap-3">
                  <MessageSquare size={16} className="text-amber-500" />
                  Fast response within 24h
                </div>
                <div className="flex items-center gap-3">
                  <MessageSquare size={16} className="text-amber-500" />
                  Tailored recommendations
                </div>
              </div>
            </div>

            <div className="rounded-[32px] border border-slate-200 bg-white/80 p-8 shadow-[0_15px_50px_rgba(15,23,42,0.06)] dark:border-slate-800 dark:bg-slate-900/70">
              <div className="space-y-6">
                <Input placeholder="Full Name" />
                <Input type="email" placeholder="Email Address" />
                <Input placeholder="Subject" />
                <textarea
                  rows={7}
                  placeholder="Your Message..."
                  className="w-full rounded-2xl border border-slate-200 bg-white/70 px-4 py-3 text-slate-800 outline-none transition focus:border-amber-400 dark:border-slate-700 dark:bg-slate-950/70 dark:text-white"
                />
                <button className="inline-flex items-center gap-2 rounded-2xl bg-gradient-to-r from-amber-400 to-orange-500 px-6 py-3 font-semibold text-black transition hover:brightness-110">
                  Send Message <ArrowRight size={16} />
                </button>
              </div>
            </div>
          </div>
        </div>
      </Container>
    </main>
  );
}