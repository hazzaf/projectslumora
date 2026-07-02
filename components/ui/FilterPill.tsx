"use client";

interface FilterPillProps {
  label: string;
  active?: boolean;
  onClick: () => void;
}

export default function FilterPill({ label, active = false, onClick }: FilterPillProps) {
  return (
    <button
      type="button"
      onClick={onClick}
      className={`rounded-full border px-4 py-2 text-sm font-semibold transition ${
        active
          ? "border-amber-500/40 bg-amber-500/10 text-amber-500"
          : "border-slate-200 bg-white/70 text-slate-600 hover:border-amber-400 hover:text-amber-500 dark:border-slate-700 dark:bg-slate-900/70 dark:text-slate-300"
      }`}
    >
      {label}
    </button>
  );
}
