"use client";

import { motion, type Variants } from "motion/react";
import { useReducedMotion } from "@/lib/use-reduced-motion";
import {
  IconBrandReact,
  IconBrandNextjs,
  IconBrandTypescript,
  IconBrandJavascript,
  IconBrandTailwind,
  IconBrandNodejs,
  IconBrandPython,
  IconBrandDocker,
  IconBrandGit,
  IconBrandGithub,
  IconBolt,
  IconDatabase,
  IconCode,
  type IconProps,
} from "@tabler/icons-react";
import type { ComponentType } from "react";
import { Reveal } from "@/components/motion/reveal";
import { sectionLabel } from "@/content/site";
import { skillGroups } from "@/content/skills";

const ICONS: Record<string, ComponentType<IconProps>> = {
  react: IconBrandReact,
  nextjs: IconBrandNextjs,
  typescript: IconBrandTypescript,
  javascript: IconBrandJavascript,
  tailwind: IconBrandTailwind,
  nodejs: IconBrandNodejs,
  python: IconBrandPython,
  fastapi: IconBolt,
  postgres: IconDatabase,
  docker: IconBrandDocker,
  git: IconBrandGit,
  github: IconBrandGithub,
};

const container: Variants = {
  hidden: {},
  show: { transition: { staggerChildren: 0.05 } },
};

const item: Variants = {
  hidden: { opacity: 0, y: 16 },
  show: { opacity: 1, y: 0, transition: { duration: 0.4, ease: [0.22, 1, 0.36, 1] } },
};

export function Skills() {
  const reduce = useReducedMotion();

  return (
    <section id="skills" className="relative border-t border-border py-16 sm:py-24">
      <div className="mx-auto max-w-7xl px-6">
        <Reveal>
          <p className="mb-4 font-mono text-xs tracking-widest text-muted-foreground">
            {sectionLabel("skills")}
          </p>
        </Reveal>
        <Reveal delay={0.1}>
          <h2 className="mb-12 text-3xl font-bold tracking-tight sm:text-5xl">
            Tools &amp; Technologies
          </h2>
        </Reveal>

        <motion.div
          variants={container}
          initial={reduce ? false : "hidden"}
          whileInView="show"
          viewport={{ once: true, margin: "-80px" }}
          className="grid gap-4 md:grid-cols-3"
        >
          {skillGroups.map((group) => (
            <motion.div
              key={group.label}
              variants={item}
              className="border border-border bg-card p-6"
            >
              <h3 className="border-b border-border pb-4 font-mono text-sm text-muted-foreground">
                {group.label}
              </h3>
              <ul className="mt-4">
                {group.skills.map((skill) => {
                  const Icon = ICONS[skill.icon] ?? IconCode;
                  return (
                    <li
                      key={skill.name}
                      className="group flex items-center gap-4 py-2 transition-colors hover:text-accent-text"
                    >
                      <Icon
                        aria-hidden
                        className="size-6 shrink-0 text-muted-foreground transition-colors group-hover:text-accent-text"
                        stroke={1.5}
                      />
                      <span className="font-mono text-sm">{skill.name}</span>
                    </li>
                  );
                })}
              </ul>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}