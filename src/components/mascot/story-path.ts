// Where everyone is at a given scroll position. These are pure functions of the scroll, so
// jumps, fast scrolling, reloads and scrolling back all give the same picture.

export type Slot = "heroKiki" | "aboutPochi" | "contactKiki" | "contactPochi";

// Position of the top left corner in px, and scale of the 240 unit wide artwork.
type Pose = { x: number; y: number; k: number };

export type StoryLayout = {
  // Places where the characters stand, in page coordinates.
  slots: Record<Slot, Pose>;
  viewportHeight: number;
  maxScroll: number;
  contactTop: number;
  // Free space to the right of the content.
  gutter: { left: number; width: number };
};

// Someone is either in the air (on or near the glider) or stands at a place in the page.
type Actor = { pose: Pose; place: Slot | "air" };

export type StoryFrame = {
  glider: Pose & { opacity: number };
  // Relative to the glider, in its own 240x304 units.
  kiki: Pose & { opacity: number };
  pochi: Pose & { opacity: number };
  // The same two in screen coordinates.
  actors: { kiki: Actor; pochi: Actor };
  // Opacity of the characters that stand in the page.
  standing: Record<Slot, number>;
  // 0 to 1. Off while someone hops on or off, so the hand-over is exact.
  sway: number;
  landed: boolean;
};

export const MIN_GUTTER = 92;

// Positions on the seat, in glider units.
const KIKI_ALONE: Pose = { x: 60, y: 171, k: 0.5 };
const KIKI_SHARED: Pose = { x: 32, y: 190, k: 0.42 };
const POCHI_SHARED: Pose = { x: 108, y: 192.5, k: 0.42 };
const FEET = 234;
const SEAT_BOTTOM = 300;
const TAKEOFF = 4;

const clamp = (v: number) => Math.min(Math.max(v, 0), 1);
const ramp = (v: number, from: number, to: number) => clamp((v - from) / (to - from));
const ease = (t: number) => t * t * (3 - 2 * t);
const mix = (a: number, b: number, t: number) => a + (b - a) * t;

function mixPose(a: Pose, b: Pose, t: number): Pose {
  return { x: mix(a.x, b.x, t), y: mix(a.y, b.y, t), k: mix(a.k, b.k, t) };
}

// A jump between two places. It moves sideways early, so it leaves the content quickly.
function hop(a: Pose, b: Pose, t: number, height: number): Pose {
  return {
    x: mix(a.x, b.x, 1 - (1 - t) ** 2),
    y: mix(a.y, b.y, t) - height * 4 * t * (1 - t),
    k: mix(a.k, b.k, t),
  };
}

const onGlider = (g: Pose, seat: Pose): Pose => ({
  x: g.x + seat.x * g.k,
  y: g.y + seat.y * g.k,
  k: seat.k * g.k,
});

const relativeTo = (g: Pose, p: Pose): Pose => ({
  x: (p.x - g.x) / g.k,
  y: (p.y - g.y) / g.k,
  k: p.k / g.k,
});

function toFrame(
  glider: StoryFrame["glider"],
  actors: StoryFrame["actors"],
  sway: number,
  landed: boolean,
): StoryFrame {
  const flying = ({ pose, place }: Actor) => ({
    ...relativeTo(glider, pose),
    opacity: place === "air" ? 1 : 0,
  });
  const at = (slot: Slot) =>
    actors.kiki.place === slot || actors.pochi.place === slot ? 1 : 0;

  return {
    glider,
    kiki: flying(actors.kiki),
    pochi: flying(actors.pochi),
    actors,
    standing: {
      heroKiki: at("heroKiki"),
      aboutPochi: at("aboutPochi"),
      contactKiki: at("contactKiki"),
      contactPochi: at("contactPochi"),
    },
    sway,
    landed,
  };
}

const sameActor = (a: Actor, b: Actor) =>
  a.place === b.place && Math.hypot(a.pose.x - b.pose.x, a.pose.y - b.pose.y) < 0.5;

// True when switching between the frames is invisible.
export function sameFrame(a: StoryFrame, b: StoryFrame): boolean {
  return (
    sameActor(a.actors.kiki, b.actors.kiki) &&
    sameActor(a.actors.pochi, b.actors.pochi) &&
    Math.abs(a.sway - b.sway) < 0.01
  );
}

// A frame between two others. Everyone is in the air unless both agree on a place.
export function blendFrames(from: StoryFrame, to: StoryFrame, t: number): StoryFrame {
  const actor = (a: Actor, b: Actor): Actor =>
    a.place === b.place && a.place !== "air"
      ? b
      : { pose: mixPose(a.pose, b.pose, t), place: "air" };

  return toFrame(
    { ...mixPose(from.glider, to.glider, t), opacity: mix(from.glider.opacity, to.glider.opacity, t) },
    {
      kiki: actor(from.actors.kiki, to.actors.kiki),
      pochi: actor(from.actors.pochi, to.actors.pochi),
    },
    mix(from.sway, to.sway, t),
    from.landed && to.landed,
  );
}

function cruisePose({ gutter, viewportHeight }: StoryLayout): Pose {
  const width = Math.min(gutter.width - 8, 160);
  const k = width / 240;
  return {
    x: gutter.left + (gutter.width - width) / 2,
    y: viewportHeight / 2 - 152 * k,
    k,
  };
}

// Kiki and Pochi flying together beside the content, whatever the scroll position is.
export function cruiseFrame(layout: StoryLayout): StoryFrame {
  const glider = cruisePose(layout);
  return toFrame(
    { ...glider, opacity: 1 },
    {
      kiki: { pose: onGlider(glider, KIKI_SHARED), place: "air" },
      pochi: { pose: onGlider(glider, POCHI_SHARED), place: "air" },
    },
    1,
    false,
  );
}

export function storyFrame(scroll: number, layout: StoryLayout): StoryFrame {
  const { slots, viewportHeight, maxScroll, contactTop } = layout;
  const onScreen = (slot: Slot): Pose => ({ ...slots[slot], y: slots[slot].y - scroll });

  // The glider keeps one place on the screen while the page moves past it.
  const cruise = cruisePose(layout);
  const { k } = cruise;

  // Pochi hops on when the glider's seat comes down to the ground they stand on.
  const pochiGround = slots.aboutPochi.y + FEET * slots.aboutPochi.k;
  const boardEnd = pochiGround - (cruise.y + 288 * k);
  const boardStart = boardEnd - 90;
  const takeoffEnd = Math.min(viewportHeight * 0.45, boardStart - 60);
  // The end is always reachable, also when Contact is shorter than the screen.
  const end = Math.min(maxScroll - 16, contactTop);
  const landStart = end - 380;

  const takeoff = ease(ramp(scroll, TAKEOFF, takeoffEnd));
  const board = ramp(scroll, boardStart, boardEnd);
  const land = ease(ramp(scroll, landStart, end - 120));
  const kikiOff = ramp(scroll, end - 110, end - 30);
  const pochiOff = ramp(scroll, end - 80, end);

  // Takes off from the size and place that put Kiki exactly where they stand in the hero.
  const heroKiki = onScreen("heroKiki");
  const startK = heroKiki.k / KIKI_ALONE.k;
  const start: Pose = {
    x: heroKiki.x - KIKI_ALONE.x * startK,
    y: heroKiki.y - KIKI_ALONE.y * startK,
    k: startK,
  };
  // Hovers at the bottom of the screen until the ground of Contact has scrolled up to it.
  const contactGround = Math.min(
    slots.contactKiki.y + FEET * slots.contactKiki.k - scroll,
    viewportHeight - 16,
  );
  const parked: Pose = { ...cruise, y: contactGround - SEAT_BOTTOM * k };
  const glider = mixPose(mixPose(start, cruise, takeoff), parked, land);

  const kikiSeat = onGlider(glider, mixPose(KIKI_ALONE, KIKI_SHARED, ease(board)));
  const pochiSeat = onGlider(glider, POCHI_SHARED);

  let kiki: Actor = { pose: kikiSeat, place: "air" };
  if (scroll < TAKEOFF) kiki = { pose: heroKiki, place: "heroKiki" };
  else if (kikiOff >= 1) kiki = { pose: onScreen("contactKiki"), place: "contactKiki" };
  else if (kikiOff > 0) kiki.pose = hop(kikiSeat, onScreen("contactKiki"), kikiOff, 40);

  let pochi: Actor = { pose: pochiSeat, place: "air" };
  if (board <= 0) pochi = { pose: onScreen("aboutPochi"), place: "aboutPochi" };
  else if (board < 1) pochi.pose = hop(onScreen("aboutPochi"), pochiSeat, board, 20);
  else if (pochiOff >= 1) pochi = { pose: onScreen("contactPochi"), place: "contactPochi" };
  else if (pochiOff > 0) pochi.pose = hop(pochiSeat, onScreen("contactPochi"), pochiOff, 40);

  const swayAlone = ramp(scroll, takeoffEnd, takeoffEnd + 120) * (1 - ramp(scroll, boardStart - 120, boardStart));
  const swayShared = ramp(scroll, boardEnd, boardEnd + 120) * (1 - ramp(scroll, landStart - 120, landStart));

  return toFrame(
    { ...glider, opacity: ramp(takeoff, 0.35, 0.75) * (1 - ramp(pochiOff, 0.5, 1)) },
    { kiki, pochi },
    Math.max(swayAlone, swayShared),
    pochiOff >= 1,
  );
}
