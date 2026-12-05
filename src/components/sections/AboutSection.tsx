import Section from "@/components/ui/Section";

export default function AboutSection() {
  return (
    <Section id="sobre-mi" title="Sobre Mí">
      <p className="max-w-2xl text-base leading-8 text-foreground/70 sm:text-lg">
        Soy Luis Castro, ingeniero de sistemas enfocado en Platform Engineering.
        Me interesa construir plataformas e infraestructura que hagan más simple
        y confiable el trabajo de los equipos de desarrollo.
      </p>
    </Section>
  );
}
