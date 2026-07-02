import { ReactNode } from "react";

interface BadgeProps {
  children: ReactNode;
}

export default function Badge({ children }: BadgeProps) {
  return (
    <span
      className="
      inline-flex
      items-center
      px-3
      py-1
      rounded-full
      bg-amber-500/10
      border
      border-amber-500/30
      text-amber-400
      text-sm
      font-medium
    "
    >
      {children}
    </span>
  );
}