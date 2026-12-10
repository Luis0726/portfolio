import MotionListItem from "@/components/ui/MotionListItem";
import Section from "@/components/ui/Section";

const skillGroups = [
  { title: "Infraestructura", description: "Contenido pendiente por definir." },
  { title: "Cloud", description: "Contenido pendiente por definir." },
  { title: "Automatización", description: "Contenido pendiente por definir." },
  { title: "Observabilidad", description: "Contenido pendiente por definir." },
] as const;

export default function SkillsSection() {
  return (
    <Section id="habilidades" title="Habilidades">
      <ul className="grid gap-6 sm:grid-cols-2">
        {skillGroups.map((group, index) => (
          <MotionListItem
            key={group.title}
            delay={index * 0.07}
            className="rounded-xl border border-foreground/10 p-6 transition-colors hover:border-foreground/25"
          >
            <h3 className="mb-2 text-lg font-semibold">{group.title}</h3>
            <p className="text-sm leading-7 text-foreground/70">
              {group.description}
            </p>
          </MotionListItem>
        ))}
      </ul>
    </Section>
  );
}
