import Section from "../ui/Section";
import Container from "../ui/Container";
import GlassCard from "../ui/GlassCard";

const statistics = [
  {
    value: "25K+",
    label: "AI Tools",
  },
  {
    value: "8K+",
    label: "Remote Jobs",
  },
  {
    value: "180+",
    label: "Countries",
  },
  {
    value: "1M+",
    label: "Monthly Users",
  },
];

export default function Statistics() {
  return (
    <Section>
      <Container>

        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">

          {statistics.map((item) => (

            <GlassCard
              key={item.label}
              className="p-8 text-center"
            >
              <h2 className="text-5xl font-extrabold text-amber-400">
                {item.value}
              </h2>

              <p className="mt-4 text-slate-400">
                {item.label}
              </p>

            </GlassCard>

          ))}

        </div>

      </Container>
    </Section>
  );
}