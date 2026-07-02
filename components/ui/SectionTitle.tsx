interface Props {
  title: string;
  subtitle?: string;
}

export default function SectionTitle({
  title,
  subtitle,
}: Props) {
  return (
    <div className="text-center mb-16">

      <h2 className="text-5xl font-bold text-white">
        {title}
      </h2>

      {subtitle && (
        <p className="mt-6 text-slate-400 max-w-3xl mx-auto">
          {subtitle}
        </p>
      )}

    </div>
  );
}