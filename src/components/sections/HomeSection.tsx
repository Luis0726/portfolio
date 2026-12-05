import { siteConfig, socialLinks } from "@/lib/site";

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
        <h2 className="mb-6 text-2xl font-medium sm:text-4xl">
          {siteConfig.role}
        </h2>
        <p className="w-full max-w-xl font-mono text-base leading-8 sm:text-lg">
          Lorem ipsum dolor, sit amet consectetur adipisicing elit. Tenetur
          aperiam sunt consequatur adipisci id quam suscipit aut dignissimos
          accusamus autem!
        </p>
        <div className="mt-12">{/* Animacion en ASCII */}</div>
        <nav aria-label="Redes sociales" className="mt-8">
          <ul className="flex flex-wrap items-center justify-center gap-3">
            {socialLinks.map((link) => (
              <li key={link.label}>
                <a
                  href={link.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex rounded-lg bg-foreground px-4 py-2 font-mono text-sm text-background transition-opacity hover:opacity-80 focus-visible:ring-2 focus-visible:ring-foreground focus-visible:ring-offset-2 focus-visible:ring-offset-background focus-visible:outline-none"
                >
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>
      </div>
    </section>
  );
}
