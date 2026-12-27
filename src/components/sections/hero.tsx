"use client";

import { useEffect, useRef, useState } from "react";
import {
  motion,
  useScroll,
  useTransform,
  useMotionValue,
  useSpring,
  type Variants,
} from "motion/react";
import { ArrowDown } from "lucide-react";
import { useReducedMotion } from "@/lib/use-reduced-motion";
import { useBoot } from "@/components/layout/boot-provider";
import { HeroKiki } from "@/components/mascot/hero-kiki";
import { SectionLink } from "@/components/motion/section-link";
import { siteConfig } from "@/content/site";

const ROLES = ["Full-Stack Developer", "Mobile App Builder", "Problem Solver"];

const container: Variants = {
  hidden: {},
  show: { transition: { staggerChildren: 0.1, delayChildren: 0.1 } },
};

const item: Variants = {
  hidden: { opacity: 0, y: 28 },
  show: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.4, ease: [0.22, 1, 0.36, 1] },
  },
};

type TypeState = { word: number; length: number; deleting: boolean };

function nextTypeState(state: TypeState, words: string[]): TypeState {
  const { word, length, deleting } = state;
  if (!deleting) {
    const full = length >= words[word].length;
    return full ? { ...state, deleting: true } : { ...state, length: length + 1 };
  }
  if (length > 0) return { ...state, length: length - 1 };
  return { word: (word + 1) % words.length, length: 0, deleting: false };
}

function useTypewriter(words: string[], enabled: boolean) {
  const [state, setState] = useState<TypeState>({
    word: 0,
    length: 0,
    deleting: false,
  });
  const reduce = useReducedMotion();
  const { word, length, deleting } = state;

  useEffect(() => {
    if (reduce || !enabled) return;
    const full = !deleting && length === words[word].length;
    const t = setTimeout(
      () => setState((s) => nextTypeState(s, words)),
      full ? 1800 : deleting ? 40 : 90,
    );
    return () => clearTimeout(t);
  }, [word, length, deleting, words, reduce, enabled]);

  return reduce ? words[0] : words[word].slice(0, length);
}

export function Hero() {
  const { booted } = useBoot();
  const reduce = useReducedMotion();
  const role = useTypewriter(ROLES, booted);
  const ref = useRef<HTMLElement>(null);

  // scroll parallax
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end start"],
  });
  const bgY = useTransform(scrollYProgress, [0, 1], [0, 140]);
  const contentY = useTransform(scrollYProgress, [0, 1], [0, 60]);
  const fade = useTransform(scrollYProgress, [0, 0.8], [1, 0]);

  // cursor parallax
  const mx = useMotionValue(0);
  const my = useMotionValue(0);
  const sx = useSpring(mx, { stiffness: 90, damping: 20 });
  const sy = useSpring(my, { stiffness: 90, damping: 20 });
  const gridX = useTransform(sx, (v) => v * 10);
  const gridMY = useTransform(sy, (v) => v * 10);

  function handleMouse(e: React.MouseEvent<HTMLElement>) {
    if (reduce || !ref.current) return;
    const rect = ref.current.getBoundingClientRect();
    mx.set((e.clientX - rect.left) / rect.width - 0.5);
    my.set((e.clientY - rect.top) / rect.height - 0.5);
  }

  const nameWords = siteConfig.name.split(" ");

  return (
    <section
      id="home"
      ref={ref}
      onMouseMove={handleMouse}
      onMouseLeave={() => {
        mx.set(0);
        my.set(0);
      }}
      className="relative flex min-h-svh items-center overflow-hidden py-28 lg:py-24"
    >
      {/* blueprint grid (parallax on scroll + cursor) */}
      <motion.div
        aria-hidden
        style={reduce ? undefined : { y: bgY, x: gridX, translateY: gridMY }}
        className="pointer-events-none absolute inset-0 -z-20"
      >
        <div
          className="absolute inset-0"
          style={{
            backgroundImage:
              "linear-gradient(to right, var(--border) 1px, transparent 1px), linear-gradient(to bottom, var(--border) 1px, transparent 1px)",
            backgroundSize: "64px 64px",
            maskImage:
              "radial-gradient(ellipse 70% 60% at 40% 45%, black 30%, transparent 100%)",
            WebkitMaskImage:
              "radial-gradient(ellipse 70% 60% at 40% 45%, black 30%, transparent 100%)",
            opacity: 0.6,
          }}
        />
      </motion.div>

      {/* corner labels + crosshairs */}
      <span className="absolute left-6 top-16 z-10 hidden font-mono text-xs tracking-widest text-muted-foreground sm:block">
        {"// PORTFOLIO"}
      </span>
      <span className="absolute right-6 top-16 z-10 hidden font-mono text-xs tracking-widest text-muted-foreground sm:block">
        FIG.01 / HERO
      </span>
      <span aria-hidden className="pointer-events-none absolute left-6 top-28 hidden font-mono text-muted-foreground/50 sm:block">
        +
      </span>
      <span aria-hidden className="pointer-events-none absolute bottom-16 right-6 hidden font-mono text-muted-foreground/50 sm:block">
        +
      </span>

      {/* content */}
      <motion.div
        style={reduce ? undefined : { y: contentY, opacity: fade }}
        variants={container}
        initial="hidden"
        animate={booted ? "show" : "hidden"}
        data-story-content
        className="relative mx-auto w-full max-w-7xl px-6"
      >
        {/* Kiki: beside the name on small screens, in the free right side on desktop */}
        <motion.div
          variants={item}
          className="absolute right-6 top-0 h-fit w-[min(6rem,calc(100vw-16rem))] sm:w-40 lg:inset-y-0 lg:my-auto lg:w-60 xl:right-24 xl:w-80"
        >
          <HeroKiki />
        </motion.div>

        <motion.h1
          variants={item}
          className="text-6xl font-bold leading-[0.92] tracking-tight sm:text-8xl lg:text-9xl"
        >
          {nameWords.map((word, i) => (
            <span
              key={i}
              className="block transition-colors hover:text-accent-text"
            >
              {word}
            </span>
          ))}
        </motion.h1>

        <motion.div
          variants={item}
          className="mt-6 flex min-h-8 items-center gap-2 font-mono text-lg text-muted-foreground sm:text-2xl"
        >
          <span className="text-accent-text">›</span>
          <span>{role}</span>
          <span className="ml-0.5 inline-block h-6 w-0.5 animate-pulse motion-reduce:animate-none bg-primary" />
        </motion.div>

        <motion.p
          variants={item}
          className="mt-8 max-w-lg text-muted-foreground"
        >
          I build web and mobile apps end to end, from APIs to interfaces. Most of what I ship runs in production, used by real people every day.
        </motion.p>

        <motion.div variants={item} className="mt-8 flex flex-wrap gap-4 font-mono text-sm">
          <SectionLink
            href="/#work"
            className="flex h-12 items-center border border-primary bg-primary px-6 text-primary-foreground transition-opacity hover:opacity-90"
          >
            View work
          </SectionLink>
          <SectionLink
            href="/#contact"
            className="flex h-12 items-center border border-border px-6 transition-colors hover:border-primary hover:text-accent-text"
          >
            Contact
          </SectionLink>
        </motion.div>
      </motion.div>

      {/* scroll indicator */}
      <motion.div
        aria-hidden
        style={{ opacity: fade }}
        initial={reduce ? false : { opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.2 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2"
      >
        <ArrowDown className="size-4 animate-bounce motion-reduce:animate-none text-muted-foreground" />
      </motion.div>
    </section>
  );
}