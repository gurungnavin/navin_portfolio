"use client";

import { IconBrandGithub, IconBrandLinkedin, IconBrandTiktok } from "@tabler/icons-react";
import { ContactTrio } from "@/components/mascot/contact-trio";
import { Reveal } from "@/components/motion/reveal";
import { sectionLabel, siteConfig } from "@/content/site";

const { email, github, linkedin, tiktok } = siteConfig.socials;

const SOCIALS = [
  { label: "GitHub", href: github, icon: IconBrandGithub },
  { label: "LinkedIn", href: linkedin, icon: IconBrandLinkedin },
  { label: "TikTok", href: tiktok, icon: IconBrandTiktok },
];

export function Contact() {
  return (
    <section id="contact" className="relative border-t border-border py-16 sm:py-24">
      <div className="relative mx-auto max-w-7xl px-6">
        <Reveal>
          <p className="mb-4 font-mono text-xs tracking-widest text-muted-foreground">
            {sectionLabel("contact")}
          </p>
        </Reveal>
        <Reveal delay={0.1}>
          <h2 className="mb-4 text-3xl font-bold tracking-tight sm:text-5xl">
            Let&apos;s build something
          </h2>
        </Reveal>
        <Reveal delay={0.1}>
          <p className="max-w-lg text-muted-foreground">
            Have a project in mind or just want to say hello? Reach out through
            any of these channels.
          </p>
        </Reveal>

        <Reveal delay={0.1}>
          {/* The size follows the screen width, so the address always fits on one line. */}
          <a
            href={`mailto:${email}`}
            className="mt-12 inline-block whitespace-nowrap py-2 text-[clamp(1rem,6vw,4rem)] font-bold leading-tight tracking-tight underline decoration-primary decoration-2 underline-offset-8 transition-colors hover:text-accent-text"
          >
            {email}
          </a>
        </Reveal>

        <Reveal delay={0.1}>
          <ul className="mt-8 flex flex-wrap gap-x-8 gap-y-2">
            {SOCIALS.map(({ label, href, icon: Icon }) => (
              <li key={label}>
                <a
                  href={href}
                  target="_blank"
                  rel="noreferrer"
                  className="flex min-h-11 items-center gap-2 font-mono text-sm text-muted-foreground transition-colors hover:text-accent-text"
                >
                  <Icon aria-hidden className="size-5" stroke={1.5} />
                  {label}
                </a>
              </li>
            ))}
          </ul>
        </Reveal>

        {/* availability */}
        <Reveal delay={0.1}>
          <div className="mt-8 flex items-center gap-2 font-mono text-xs text-muted-foreground">
            <span className="relative flex size-2">
              <span className="absolute inline-flex size-full animate-ping motion-reduce:animate-none rounded-full bg-primary opacity-75" />
              <span className="relative inline-flex size-2 rounded-full bg-primary" />
            </span>
            open to opportunities — feel free to reach out
          </div>
        </Reveal>

        {/* Stands on the line below the section. The top margin leaves room for the bubble. */}
        <ContactTrio className="relative top-1 mx-auto -mb-16 mt-16 flex w-fit items-end sm:-mb-24 md:absolute md:-bottom-25 md:right-6 md:top-auto md:m-0" />
      </div>
    </section>
  );
}
