import { ReactNode } from "react";
import GlassCard from "./GlassCard";

interface Props {
  icon: ReactNode;
  title: string;
  description: string;
}

export default function IconCard({
  icon,
  title,
  description,
}: Props) {
  return (
    <GlassCard className="text-center">

      <div className="text-5xl mb-6">
        {icon}
      </div>

      <h3 className="text-2xl font-bold text-white">
        {title}
      </h3>

      <p className="mt-4 text-slate-400 leading-7">
        {description}
      </p>

    </GlassCard>
  );
}