"use client";

import { useEffect } from "react";
import { useLenis } from "lenis/react";

// Pauses Lenis while a dialog is open and always resumes it afterwards.
export function useLenisLock(locked: boolean) {
  const lenis = useLenis();

  useEffect(() => {
    if (!lenis || !locked) return;
    lenis.stop();
    return () => lenis.start();
  }, [lenis, locked]);
}
