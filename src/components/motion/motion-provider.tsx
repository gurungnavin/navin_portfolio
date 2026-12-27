"use client";

import { MotionConfig } from "motion/react";
import type { ReactNode } from "react";

// Drops transform animations (slides, zooms) when the user prefers reduced motion.
export function MotionProvider({ children }: { children: ReactNode }) {
  return <MotionConfig reducedMotion="user">{children}</MotionConfig>;
}
