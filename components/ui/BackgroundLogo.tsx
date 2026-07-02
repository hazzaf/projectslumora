import Image from "next/image";

export default function BackgroundLogo() {
  return (
    <div className="pointer-events-none absolute inset-0 -z-20 overflow-hidden">
      <div className="absolute left-1/2 top-1/2 h-[640px] w-[640px] -translate-x-1/2 -translate-y-1/2 transform-gpu animate-[logoFloat_28s_ease-in-out_infinite] opacity-30 dark:opacity-20 lg:h-[780px] lg:w-[780px]">
        <div className="relative h-full w-full overflow-hidden rounded-full bg-slate-950/10 shadow-[0_0_220px_rgba(15,23,42,0.22)] ring-1 ring-slate-950/10 dark:bg-slate-50/5 dark:ring-white/10">
          <Image
            src="/logo.png"
            alt="LUMORA background logo"
            fill
            className="object-contain opacity-90 mix-blend-screen"
          />
        </div>
      </div>
    </div>
  );
}
