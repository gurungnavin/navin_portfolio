"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { motion, useAnimationControls } from "motion/react";
import { useBoot } from "@/components/layout/boot-provider";
import { Bubble } from "@/components/mascot/bubble";
import { Mascot } from "@/components/mascot/mascot";
import { StorySlot } from "@/components/mascot/story";
import { useReducedMotion } from "@/lib/use-reduced-motion";

const GREETING_MS = 4000;
const GREETING_DELAY = 700;

// Greets once after the intro, and again on hover or tap.
export function HeroKiki() {
  const { booted } = useBoot();
  const reduce = useReducedMotion();
  const [greeting, setGreeting] = useState(false);
  const hop = useAnimationControls();
  const timer = useRef<ReturnType<typeof setTimeout>>(undefined);

  const greet = useCallback(() => {
    clearTimeout(timer.current);
    setGreeting(true);
    if (!reduce) hop.start({ y: ["0%", "-10%", "0%"], transition: { duration: 0.4 } });
    timer.current = setTimeout(() => setGreeting(false), GREETING_MS);
  }, [hop, reduce]);

  useEffect(() => {
    if (!booted) return;
    const start = setTimeout(greet, GREETING_DELAY);
    return () => {
      clearTimeout(start);
      clearTimeout(timer.current);
    };
  }, [booted, greet]);

  return (
    <StorySlot slot="heroKiki" className="relative">
      <Bubble visible={greeting}>Hiii!</Bubble>
      <motion.div animate={hop} onPointerEnter={greet} onClick={greet}>
        <Mascot name="kiki" mood={greeting ? "happy" : "default"} className="w-full" />
      </motion.div>
    </StorySlot>
  );
}
