"use client";

import Image from "next/image";
import { Reveal } from "@/components/motion/reveal";
import { StoryMascot } from "@/components/mascot/story";
import { about } from "@/content/about";
import { sectionLabel } from "@/content/site";

export function About() {
  return (
    <section
      id="about"
      className="relative border-t border-border py-16 sm:py-24"
    >
      <div className="mx-auto max-w-7xl px-6">
        <Reveal>
          <p className="mb-12 font-mono text-xs tracking-widest text-muted-foreground">
            {sectionLabel("about")}
          </p>
        </Reveal>

        <div className="grid grid-cols-1 gap-12 lg:grid-cols-[38%_1fr] lg:gap-16">
          {/* photo */}
          <Reveal>
            <div className="relative">
              <div className="relative h-96 w-full overflow-hidden border border-border sm:h-[464px]">
                <Image
                  src={about.photo.src}
                  alt={about.photo.alt}
                  fill
                  sizes="(max-width: 1024px) 100vw, 38vw"
                  className="object-cover object-top"
                />
                <div className="portrait-grid pointer-events-none absolute inset-0 opacity-80" />
              </div>
              <div
                aria-hidden
                className="absolute -bottom-4 -right-4 -z-10 size-20 bg-primary/30"
              />
            </div>
          </Reveal>

          {/* text + data-sheet */}
          <div className="flex flex-col justify-center">
            <Reveal>
              <h2 className="text-3xl font-bold tracking-tight sm:text-5xl">
                {about.heading}
              </h2>
            </Reveal>

            <Reveal delay={0.1}>
              <div className="mt-6 space-y-4 text-muted-foreground">
                {about.bio.map((p, i) => (
                  <p key={i}>
                    {p.split(/(Gurung)/).map((part, j) => {
                      const link =
                        about.links[part as keyof typeof about.links];
                      if (!link) return part;
                      return (
                        <span key={j} className="group relative inline-block">
                          <a
                            href={link.href}
                            target="_blank"
                            rel="noreferrer"
                            className="font-medium text-foreground underline decoration-primary decoration-2 underline-offset-4 transition-colors hover:text-accent-text"
                          >
                            {part}
                          </a>
                          {/* ホバー時に説明カードを表示 */}
                          <span
                            role="tooltip"
                            className="pointer-events-none absolute bottom-full left-1/2 z-20 mb-3 w-72 -translate-x-1/2 translate-y-1 border border-border bg-card p-4 text-left text-sm leading-relaxed text-muted-foreground opacity-0 transition-all duration-150 group-focus-within:translate-y-0 group-focus-within:opacity-100 group-hover:translate-y-0 group-hover:opacity-100"
                          >
                            {link.note}
                            <span className="mt-2 block font-mono text-xs tracking-widest text-accent-text">
                              WIKIPEDIA ↗
                            </span>
                          </span>
                        </span>
                      );
                    })}
                  </p>
                ))}
              </div>
            </Reveal>

            {/* data-sheet */}
            <Reveal delay={0.1}>
              <dl className="mt-8 border border-border bg-card font-mono text-sm">
                {about.spec.map((row) => (
                  <div
                    key={row.key}
                    className="flex items-center justify-between gap-4 border-b border-border px-4 py-3"
                  >
                    <dt className="text-muted-foreground">{row.key}</dt>
                    <dd className="text-right">{row.value}</dd>
                  </div>
                ))}
                <div className="flex items-center justify-between gap-4 px-4 py-3">
                  <dt className="text-muted-foreground">STATUS</dt>
                  <dd className="flex items-center gap-2">
                    <span className="relative flex size-2">
                      <span className="absolute inline-flex size-full animate-ping motion-reduce:animate-none rounded-full bg-primary opacity-75" />
                      <span className="relative inline-flex size-2 rounded-full bg-primary" />
                    </span>
                    {about.status}
                  </dd>
                </div>
              </dl>
            </Reveal>
          </div>
        </div>
      </div>

      {/* Pochi waits on the line below the section */}
      <div className="pointer-events-none absolute inset-x-0 bottom-0 mx-auto max-w-7xl px-6">
        <div className="relative">
          <StoryMascot
            slot="aboutPochi"
            name="pochi"
            className="absolute -bottom-1 right-0 w-14 sm:w-18"
          />
        </div>
      </div>
    </section>
  );
}
