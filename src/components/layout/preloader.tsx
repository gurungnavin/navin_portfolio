"use client";

import { useEffect, useState, useSyncExternalStore } from "react";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion } from "motion/react";
import { useBoot } from "@/components/layout/boot-provider";

const STORAGE_KEY = "visited";

// Timeline in ms, 4.3s in total: counter 1.5s, WELCOME 2.2s (text is in by 0.9s, then
// holds still for 1.3s), exit 0.6s (zoom + fade-out).
const BOOT_END = 1500;
const ZOOM_START = 3700;
const INTRO_END = 4050;
const FADE_OUT = 250;

const TESTS = [
  "theme system",
  "smooth scroll engine",
  "motion pipeline",
  "component registry",
  "route handlers",
  "content loader",
  "accent tokens",
  "grid renderer",
  "hero module",
  "portfolio boot",
];

const springy = {
  hidden: { opacity: 0, y: 40, scale: 0.8 },
  show: (i: number) => ({
    opacity: 1,
    y: 0,
    scale: 1,
    transition: {
      type: "spring" as const,
      stiffness: 520,
      damping: 24,
      delay: i * 0.07,
    },
  }),
};

type Decision = "pending" | "play" | "skip";

const subscribe = () => () => {};

// The answer depends on browser state, so the server and hydration render use "pending".
function decide(): Decision {
  try {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return "skip";
    return sessionStorage.getItem(STORAGE_KEY) === "1" ? "skip" : "play";
  } catch {
    return "skip";
  }
}

function Intro({ onZoom, onDone }: { onZoom: () => void; onDone: () => void }) {
  const [progress, setProgress] = useState(0);
  const [phase, setPhase] = useState<"boot" | "welcome" | "zoom">("boot");

  // Everything started here is undone in the cleanup, so a re-run simply restarts the intro.
  useEffect(() => {
    const root = document.documentElement;
    const previousOverflow = root.style.overflow;
    root.style.overflow = "hidden";

    const start = performance.now();
    let raf = requestAnimationFrame(function tick(now) {
      const p = Math.min(Math.max(now - start, 0) / (BOOT_END - 100), 1);
      setProgress(1 - (1 - p) ** 2);
      if (p < 1) raf = requestAnimationFrame(tick);
    });

    const timers = [
      setTimeout(() => setPhase("welcome"), BOOT_END),
      setTimeout(() => {
        setPhase("zoom");
        onZoom();
      }, ZOOM_START),
      setTimeout(onDone, INTRO_END),
    ];

    window.addEventListener("click", onDone);
    window.addEventListener("keydown", onDone);

    return () => {
      cancelAnimationFrame(raf);
      timers.forEach(clearTimeout);
      window.removeEventListener("click", onDone);
      window.removeEventListener("keydown", onDone);
      root.style.overflow = previousOverflow;
    };
  }, [onZoom, onDone]);

  const count = Math.round(progress * 100);
  const passed = Math.floor(progress * TESTS.length);
  const zooming = phase === "zoom";

  return (
    <>
      <div className="flex items-center justify-between font-mono text-xs tracking-widest text-muted-foreground">
        <span>{"// SYSTEM BOOT"}</span>
        <span>FIG.00</span>
      </div>

      {phase === "boot" ? (
        <div className="flex flex-1 flex-col justify-center">
          {/* big counter */}
          <div className="mb-8 flex items-end justify-between">
            <span className="font-mono text-7xl font-bold tabular-nums leading-none sm:text-9xl">
              {String(count).padStart(3, "0")}
              <span className="text-accent-text">%</span>
            </span>
          </div>
          <div className="mb-8 h-0.75 w-full bg-border">
            <div className="h-0.75 bg-primary" style={{ width: `${count}%` }} />
          </div>

          {/* test lines */}
          <div className="mx-auto w-full max-w-2xl space-y-1.5 font-mono text-xs sm:text-sm">
            {TESTS.map((t, i) => (
              <div
                key={t}
                className={`flex items-center gap-3 ${i < passed ? "opacity-100" : "opacity-0"}`}
              >
                <span className="font-bold text-accent-text">PASS</span>
                <span className="text-accent-text">✓</span>
                <span className="text-muted-foreground">{t}</span>
              </div>
            ))}
          </div>
        </div>
      ) : (
        <motion.div
          className="flex flex-1 flex-col items-center justify-center gap-2"
          animate={zooming ? { scale: 14, opacity: 0 } : { scale: 1, opacity: 1 }}
          transition={{
            duration: zooming ? (INTRO_END - ZOOM_START) / 1000 : 0,
            ease: [0.5, 0, 0.5, 1],
          }}
        >
          <div className="flex gap-3 overflow-visible">
            {"WELCOME".split("").map((ch, i) => (
              <motion.span
                key={i}
                custom={i}
                variants={springy}
                initial="hidden"
                animate="show"
                className="text-4xl font-black tracking-tight text-accent-text min-[400px]:text-5xl sm:text-8xl"
              >
                {ch}
              </motion.span>
            ))}
          </div>
          <motion.p
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.35, delay: 0.5 }}
            className="font-mono text-sm tracking-[0.3em] text-muted-foreground sm:text-lg"
          >
            TO MY PORTFOLIO
          </motion.p>
        </motion.div>
      )}

      <div className="font-mono text-xs text-muted-foreground">
        navin gurung · portfolio
      </div>
    </>
  );
}

export function Preloader() {
  const { setBooted } = useBoot();
  const pathname = usePathname();
  const decision = useSyncExternalStore<Decision>(subscribe, decide, () => "pending");
  const [done, setDone] = useState(false);
  const [{ onZoom, onDone }] = useState(() => ({
    onZoom: () => setBooted(true),
    onDone: () => {
      // Marked as seen only once it ends, so an effect re-run can't cut it short.
      try {
        sessionStorage.setItem(STORAGE_KEY, "1");
      } catch {}
      setBooted(true);
      setDone(true);
    },
  }));

  const show = decision === "play" && !done && pathname === "/";

  useEffect(() => {
    if (decision !== "pending" && !show) setBooted(true);
  }, [decision, show, setBooted]);

  return (
    <AnimatePresence>
      {show && (
        <motion.div
          aria-hidden
          data-lenis-prevent
          data-intro
          className="fixed inset-0 z-100 flex flex-col overflow-hidden bg-background p-6 sm:p-10"
          exit={{ opacity: 0 }}
          transition={{ duration: FADE_OUT / 1000 }}
        >
          <Intro onZoom={onZoom} onDone={onDone} />
        </motion.div>
      )}
    </AnimatePresence>
  );
}
