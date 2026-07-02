"use client";

import Image from "next/image";
import Link from "next/link";

type LogoProps = {
  size?: number;
};

export default function Logo({ size = 44 }: LogoProps) {
  return (
    <Link
      href="/"
      aria-label="LUMORA"
      className="flex items-center gap-3 transition duration-300 hover:opacity-90 sm:gap-4"
    >
      <div
        className="relative flex items-center justify-center overflow-hidden rounded-[18px] bg-slate-950/95 shadow-[0_12px_40px_rgba(15,23,42,0.18)]"
        style={{ width: size + 12, height: size + 12 }}
      >
        <Image
          src="/logo.png"
          alt="LUMORA logo"
          width={size}
          height={size}
          className="object-contain"
        />
      </div>

      <div className="flex flex-col leading-none">
        <span className="text-[1.45rem] font-black tracking-[0.2em] text-slate-950 transition-colors dark:text-white sm:text-[1.8rem]">
          LUMORA
        </span>

        <span className="mt-1 text-[10px] font-semibold uppercase tracking-[0.4em] text-amber-500 sm:text-[11px]">
          Discover • Learn • Grow
        </span>
      </div>
    </Link>
  );
}