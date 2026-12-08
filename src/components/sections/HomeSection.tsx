import GitHub from "@/components/icons/Github";
import LinkedIn from "@/components/icons/LinkedIn";
import XFormerlyTwitter from "@/components/icons/X-twitter";
import PlatformTerminal from "@/components/ui/PlatformTerminal";
import { siteConfig, socialLinks } from "@/lib/site";

const socialIcons = {
  GitHub,
  LinkedIn,
  X: XFormerlyTwitter,
};

export default function HomeSection() {
  return (
    <section
      id="inicio"
      aria-labelledby="home-title"
      className="flex min-h-[calc(100dvh-4rem)] scroll-mt-20 flex-col items-center justify-center px-6 py-16"
    >
      <div className="flex w-full max-w-6xl flex-col items-center text-center">
        <h1
          id="home-title"
          className="mb-3 text-4xl font-bold sm:text-6xl"
        >
          {siteConfig.name}
        </h1>
        <h2 className="mb-6 text-2xl font-medium sm:text-4xl text-foreground/90">
          {siteConfig.role}
        </h2>
        <p className="w-full max-w-xl font-mono text-sm tracking-tight leading-8 text-foreground/70 sm:text-base">
          Lorem ipsum dolor, sit amet consectetur adipisicing elit. Tenetur
          aperiam sunt consequatur adipisci id quam suscipit aut dignissimos
          accusamus autem!
        </p>
        <PlatformTerminal />
        <nav aria-label="Redes sociales" className="mt-8">
          <ul className="flex flex-wrap items-center justify-center gap-3">
            {socialLinks.map((link) => {
              const Icon = socialIcons[link.label];

              return (
                <li key={link.label}>
                  <a
                    href={link.href || undefined}
                    aria-disabled={link.href ? undefined : true}
                    aria-label={link.label}
                    title={link.href ? link.label : `${link.label} (pendiente)`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex h-10 w-10 items-center justify-center text-foreground transition-opacity hover:opacity-80 focus-visible:ring-2 focus-visible:ring-foreground focus-visible:ring-offset-2 focus-visible:ring-offset-background focus-visible:outline-none aria-disabled:cursor-not-allowed aria-disabled:opacity-50"
                  >
                    <Icon
                      aria-hidden="true"
                      className="h-5 w-5 [&_path]:fill-current"
                    />
                  </a>
                </li>
              );
            })}
          </ul>
        </nav>
      </div>
    </section>
  );
}
