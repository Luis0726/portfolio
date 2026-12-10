import type { ReactNode } from "react";
import Reveal from "@/components/ui/Reveal";

type SectionProps = {
  id: string;
  title: string;
  children: ReactNode;
};

export default function Section({ id, title, children }: SectionProps) {
  const titleId = `${id}-title`;

  return (
    <section
      id={id}
      aria-labelledby={titleId}
      className="scroll-mt-20 border-t border-foreground/10 px-6 py-24"
    >
      <div className="mx-auto w-full max-w-6xl">
        <Reveal className="mb-10">
          <h2 id={titleId} className="text-3xl font-bold sm:text-4xl">
            {title}
          </h2>
        </Reveal>
        {children}
      </div>
    </section>
  );
}
