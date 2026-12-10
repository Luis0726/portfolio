import MotionListItem from "@/components/ui/MotionListItem";
import Section from "@/components/ui/Section";

const projects = [
  {
    title: "Proyecto 01",
    description: "Descripción pendiente del proyecto.",
    tags: ["Tag"],
  },
  {
    title: "Proyecto 02",
    description: "Descripción pendiente del proyecto.",
    tags: ["Tag"],
  },
  {
    title: "Proyecto 03",
    description: "Descripción pendiente del proyecto.",
    tags: ["Tag"],
  },
] as const;

export default function ProjectsSection() {
  return (
    <Section id="proyectos" title="Proyectos">
      <ul className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {projects.map((project, index) => (
          <MotionListItem
            key={project.title}
            delay={index * 0.07}
            hover
            className="flex flex-col rounded-xl border border-foreground/10 p-6 transition-shadow hover:shadow-lg"
          >
            <h3 className="mb-3 text-xl font-semibold">{project.title}</h3>
            <p className="mb-6 text-sm leading-7 text-foreground/70">
              {project.description}
            </p>
            <ul className="mt-auto flex flex-wrap gap-2">
              {project.tags.map((tag) => (
                <li
                  key={tag}
                  className="rounded-full border border-foreground/15 px-3 py-1 font-mono text-xs text-foreground/70"
                >
                  {tag}
                </li>
              ))}
            </ul>
          </MotionListItem>
        ))}
      </ul>
    </Section>
  );
}
