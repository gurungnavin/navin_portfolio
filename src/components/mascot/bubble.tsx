"use client";

import { motion } from "motion/react";

// A speech bubble above its positioned parent. It is absolute, so it never moves the layout.
export function Bubble({ visible, children }: { visible: boolean; children: string }) {
  return (
    <div className="pointer-events-none absolute inset-x-0 bottom-full mb-1 flex justify-center">
      <motion.div
        aria-hidden
        data-bubble
        initial={false}
        animate={visible ? { opacity: 1, y: 0 } : { opacity: 0, y: 4 }}
        transition={{ duration: 0.2 }}
        className="relative whitespace-nowrap border border-border bg-card px-3 py-2 font-mono text-sm"
      >
        {children}
        <span className="absolute -bottom-1 left-1/2 size-2 -translate-x-1/2 rotate-45 border-b border-r border-border bg-card" />
      </motion.div>
    </div>
  );
}
