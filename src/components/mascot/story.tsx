"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useRef,
  useState,
  type ReactNode,
} from "react";
import {
  animate,
  motion,
  useMotionValue,
  useMotionValueEvent,
  useScroll,
  useTime,
  useTransform,
  type MotionValue,
} from "motion/react";
import { Mascot, type MascotMood, type MascotName } from "@/components/mascot/mascot";
import { Paraglider } from "@/components/mascot/paraglider";
import {
  MIN_GUTTER,
  blendFrames,
  cruiseFrame,
  sameFrame,
  storyFrame,
  type Slot,
  type StoryFrame,
  type StoryLayout,
} from "@/components/mascot/story-path";

const FLIGHT_QUERY =
  "(min-width: 1024px) and (hover: hover) and (prefers-reduced-motion: no-preference)";
const SLOTS: Slot[] = ["heroKiki", "aboutPochi", "contactKiki", "contactPochi"];

type StoryContextValue = {
  // null while there is no flight: everyone then simply stands in their section.
  frame: MotionValue<StoryFrame | null>;
  // All three characters stand together in Contact.
  together: boolean;
  // Runs a change that makes the page taller or shorter without anyone jumping around.
  changeHeight: (change: () => void) => void;
};

const StoryContext = createContext<StoryContextValue | null>(null);

function useStory() {
  const ctx = useContext(StoryContext);
  if (!ctx) throw new Error("Story parts must be used within StoryProvider");
  return ctx;
}

// Layout position on the page. Unlike getBoundingClientRect it ignores running animations.
function pagePosition(el: HTMLElement) {
  let x = 0;
  let y = 0;
  for (let node: Element | null = el; node instanceof HTMLElement; node = node.offsetParent) {
    x += node.offsetLeft;
    y += node.offsetTop;
  }
  return { x, y };
}

// Returns null when the flight is off or does not fit beside the content.
function measure(): StoryLayout | null {
  if (!window.matchMedia(FLIGHT_QUERY).matches) return null;

  const content = document.querySelector<HTMLElement>("[data-story-content]");
  const contact = document.getElementById("contact");
  if (!content || !contact) return null;

  const { clientWidth, scrollHeight } = document.documentElement;
  const padding = parseFloat(getComputedStyle(content).paddingRight);
  const left = pagePosition(content).x + content.offsetWidth - padding;
  if (clientWidth - left < MIN_GUTTER) return null;

  const slots = {} as StoryLayout["slots"];
  for (const slot of SLOTS) {
    const el = document.querySelector<HTMLElement>(`[data-story-slot="${slot}"]`);
    if (!el) return null;
    slots[slot] = { ...pagePosition(el), k: el.offsetWidth / 240 };
  }

  return {
    slots,
    viewportHeight: window.innerHeight,
    maxScroll: scrollHeight - window.innerHeight,
    contactTop: pagePosition(contact).y,
    gutter: { left, width: clientWidth - left },
  };
}

export function StoryProvider({ children }: { children: ReactNode }) {
  const { scrollY } = useScroll();
  const frame = useMotionValue<StoryFrame | null>(null);
  const layout = useRef<StoryLayout | null>(null);
  // 1 keeps Kiki and Pochi flying beside the content, 0 lets them follow the scroll.
  const hold = useRef({ weight: 0, changed: false });
  const [flight, setFlight] = useState(false);
  const [landed, setLanded] = useState(false);

  // Runs per scroll frame, but React only re-renders when `landed` flips.
  const draw = useCallback(() => {
    const current = layout.current;
    let next = current && storyFrame(window.scrollY, current);
    if (current && next && hold.current.weight > 0) {
      const cruise = cruiseFrame(current);
      // Let go as soon as the scroll position asks for the same picture.
      if (hold.current.changed && sameFrame(next, cruise)) {
        hold.current = { weight: 0, changed: false };
      } else {
        next = blendFrames(next, cruise, hold.current.weight);
      }
    }
    frame.set(next);
    setLanded(next?.landed ?? false);
  }, [frame]);

  const update = useCallback(() => {
    layout.current = measure();
    setFlight(layout.current !== null);
    draw();
  }, [draw]);

  useMotionValueEvent(scrollY, "change", draw);

  useEffect(() => {
    // Fires once at the start and whenever the page changes size.
    const observer = new ResizeObserver(update);
    observer.observe(document.body);
    const query = window.matchMedia(FLIGHT_QUERY);
    query.addEventListener("change", update);
    window.addEventListener("resize", update);
    return () => {
      observer.disconnect();
      query.removeEventListener("change", update);
      window.removeEventListener("resize", update);
    };
  }, [update]);

  const holdAnimation = useRef<ReturnType<typeof animate>>(undefined);
  const holdTimer = useRef<ReturnType<typeof setTimeout>>(undefined);
  useEffect(
    () => () => {
      holdAnimation.current?.stop();
      clearTimeout(holdTimer.current);
    },
    [],
  );

  const changeHeight = useCallback(
    (change: () => void) => {
      holdAnimation.current?.stop();
      clearTimeout(holdTimer.current);
      if (!layout.current) {
        change();
        return;
      }

      const fade = (to: number, duration: number, onComplete?: () => void) => {
        holdAnimation.current = animate(hold.current.weight, to, {
          duration,
          ease: "easeInOut",
          onUpdate: (weight) => {
            hold.current.weight = weight;
            draw();
          },
          onComplete,
        });
      };
      const run = () => {
        hold.current = { weight: 1, changed: false };
        change();
        hold.current.changed = true;
        update();
        // In case the scroll never gets there, for example when the visitor interrupts it.
        holdTimer.current = setTimeout(() => {
          if (hold.current.weight > 0) fade(0, 0.4);
        }, 1500);
      };

      hold.current.changed = false;
      const shown = frame.get();
      if (shown && sameFrame(shown, cruiseFrame(layout.current))) run();
      else fade(1, 0.25, run);
    },
    [draw, frame, update],
  );

  const together = !flight || landed;
  const value = useMemo(
    () => ({ frame, together, changeHeight }),
    [frame, together, changeHeight],
  );

  return (
    <StoryContext.Provider value={value}>
      {children}
      {flight && <FlightLayer frame={frame} />}
    </StoryContext.Provider>
  );
}

type Part = "glider" | "kiki" | "pochi";

function usePart(frame: MotionValue<StoryFrame | null>, part: Part) {
  return {
    x: useTransform(() => frame.get()?.[part].x ?? 0),
    y: useTransform(() => frame.get()?.[part].y ?? 0),
    scale: useTransform(() => frame.get()?.[part].k ?? 1),
    opacity: useTransform(() => frame.get()?.[part].opacity ?? 0),
  };
}

function FlightLayer({ frame }: { frame: MotionValue<StoryFrame | null> }) {
  const time = useTime();
  const rotate = useTransform(() => (frame.get()?.sway ?? 0) * 2.5 * Math.sin(time.get() / 900));
  const { opacity: gliderOpacity, ...glider } = usePart(frame, "glider");
  const kiki = usePart(frame, "kiki");
  const pochi = usePart(frame, "pochi");

  return (
    <div
      aria-hidden
      data-story-flight
      className="pointer-events-none fixed inset-0 z-20 overflow-hidden"
    >
      <motion.div style={glider} className="absolute left-0 top-0 h-76 w-60 origin-top-left">
        <motion.div style={{ rotate }} className="size-full origin-top">
          <motion.div style={{ opacity: gliderOpacity }} className="absolute inset-0">
            <Paraglider className="size-full" />
          </motion.div>
          <motion.div style={kiki} className="absolute left-0 top-0 w-60 origin-top-left">
            <Mascot name="kiki" mood="happy" shadow={false} className="w-full" />
          </motion.div>
          <motion.div style={pochi} className="absolute left-0 top-0 w-60 origin-top-left">
            <Mascot name="pochi" mood="happy" shadow={false} className="w-full" />
          </motion.div>
        </motion.div>
      </motion.div>
    </div>
  );
}

// A place in the page where a character stands. It hides while that character is elsewhere.
export function StorySlot({
  slot,
  className,
  children,
}: {
  slot: Slot;
  className?: string;
  children: ReactNode;
}) {
  const { frame } = useStory();
  const opacity = useTransform(() => frame.get()?.standing[slot] ?? 1);

  return (
    <motion.div aria-hidden data-story-slot={slot} style={{ opacity }} className={className}>
      {children}
    </motion.div>
  );
}

export function StoryMascot({
  slot,
  name,
  mood,
  className,
}: {
  slot: Slot;
  name: MascotName;
  mood?: MascotMood;
  className?: string;
}) {
  return (
    <StorySlot slot={slot} className={className}>
      <Mascot name={name} mood={mood} className="w-full" />
    </StorySlot>
  );
}

export function useStoryTogether() {
  return useStory().together;
}

export function useStoryHeightChange() {
  return useStory().changeHeight;
}
