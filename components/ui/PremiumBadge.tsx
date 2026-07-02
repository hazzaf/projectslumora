interface PremiumBadgeProps {
  label: string;
}

export default function PremiumBadge({ label }: PremiumBadgeProps) {
  return (
    <span className="inline-flex items-center rounded-full border border-amber-500/30 bg-amber-500/10 px-3 py-1 text-xs font-semibold uppercase tracking-[0.2em] text-amber-500">
      {label}
    </span>
  );
}
