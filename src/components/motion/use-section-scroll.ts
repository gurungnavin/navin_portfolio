"use client";

import { useCallback } from "react";
import { useLenis } from "lenis/react";

// Scrolls to a section by id. Lenis is absent when reduced motion is on, so the
// fallback jumps instead of animating.
export function useSectionScroll() {
  const lenis = useLenis();

  return useCallback(
    (id: string) => {
      const el = document.getElementById(id);
      if (!el) return;
      if (lenis) {
        // Right after a page change Lenis still has the old page height, which would cap the scroll.
        lenis.resize();
        lenis.scrollTo(el);
      } else {
        el.scrollIntoView();
      }
      window.history.replaceState(null, "", "/");
    },
    [lenis],
  );
}
