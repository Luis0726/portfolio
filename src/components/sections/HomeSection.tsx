"use client";

import { motion } from "motion/react";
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

const container = {
  hidden: {},
  show: {
    transition: {
      staggerChildren: 0.08,
      delayChildren: 0.1,
    },
  },
};

const item = {
  hidden: { opacity: 0, y: 20 },
  show: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.5, ease: "easeOut" as const },
  },
};

export default function HomeSection() {
  return (
    <section
      id="inicio"
      aria-labelledby="home-title"
      className="flex min-h-[calc(100dvh-4rem)] scroll-mt-20 flex-col items-center justify-center px-6 py-16"
    >
      <motion.div
        variants={container}
        initial="hidden"
        animate="show"
        className="flex w-full max-w-6xl flex-col items-center text-center"
      >
        <motion.h1
          id="home-title"
          variants={item}
          className="mb-3 text-4xl font-bold sm:text-6xl"
        >
          {siteConfig.name}
        </motion.h1>
        <motion.h2
          variants={item}
          className="mb-6 text-2xl font-medium sm:text-4xl"
        >
          {siteConfig.role}
        </motion.h2>
        <motion.p
          variants={item}
          className="w-full max-w-xl font-mono text-base leading-8 sm:text-lg"
        >
          Lorem ipsum dolor, sit amet consectetur adipisicing elit. Tenetur
          aperiam sunt consequatur adipisci id quam suscipit aut dignissimos
          accusamus autem!
        </motion.p>
        <motion.div
          variants={item}
          className="flex w-full justify-center"
        >
          <PlatformTerminal />
        </motion.div>
        <motion.nav variants={item} aria-label="Redes sociales" className="mt-8">
          <ul className="flex flex-wrap items-center justify-center gap-3">
            {socialLinks.map((link) => {
              const Icon = socialIcons[link.label];

              return (
                <li key={link.label}>
                  <motion.a
                    href={link.href || undefined}
                    aria-disabled={link.href ? undefined : true}
                    aria-label={link.label}
                    title={link.href ? link.label : `${link.label} (pendiente)`}
                    target="_blank"
                    rel="noopener noreferrer"
                    whileHover={link.href ? { scale: 1.06 } : undefined}
                    whileTap={link.href ? { scale: 0.94 } : undefined}
                    transition={{ duration: 0.15, ease: "easeOut" }}
                    className="inline-flex h-10 w-10 items-center justify-center rounded-lg bg-foreground text-background transition-opacity hover:opacity-80 focus-visible:ring-2 focus-visible:ring-foreground focus-visible:ring-offset-2 focus-visible:ring-offset-background focus-visible:outline-none aria-disabled:cursor-not-allowed aria-disabled:opacity-50"
                  >
                    <Icon
                      aria-hidden="true"
                      className="h-5 w-5 [&_path]:fill-current"
                    />
                  </motion.a>
                </li>
              );
            })}
          </ul>
        </motion.nav>
      </motion.div>
    </section>
  );
}
