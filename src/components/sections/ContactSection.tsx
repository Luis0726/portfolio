import ContactForm from "@/components/forms/ContactForm";
import Reveal from "@/components/ui/Reveal";
import Section from "@/components/ui/Section";
import { socialLinks } from "@/lib/site";

export default function ContactSection() {
  return (
    <Section id="contacto" title="Contacto">
      <Reveal>
        <p className="mb-8 max-w-2xl text-base leading-8 text-foreground/70 sm:text-lg">
          ¿Tienes un proyecto o una oportunidad? Déjame un mensaje mediante el
          formulario y te responderé a la brevedad.
        </p>
      </Reveal>

      <Reveal delay={0.1}>
        <div className="grid gap-10 lg:grid-cols-[minmax(0,36rem)_1fr]">
          <ContactForm />

          <div className="flex justify-center lg:h-full lg:items-center">
            <ul className="flex flex-wrap items-center justify-center gap-3">
              {socialLinks.map((link) => (
                <li key={link.label}>
                  <a
                    href={link.href || undefined}
                    aria-disabled={link.href ? undefined : true}
                    title={link.href ? undefined : "Enlace pendiente"}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex rounded-lg border border-foreground/15 px-4 py-2 font-mono text-sm transition-colors hover:bg-foreground/5 focus-visible:ring-2 focus-visible:ring-foreground focus-visible:ring-offset-2 focus-visible:ring-offset-background focus-visible:outline-none aria-disabled:cursor-not-allowed aria-disabled:opacity-50"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </Reveal>
    </Section>
  );
}
