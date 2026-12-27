import type { ReactNode } from "react";

export type MascotName = "kiki" | "pochi" | "boxi";
export type MascotMood = "default" | "happy" | "worried" | "sleepy";

const INK = "#2B1E24";

type Character = {
  shadow: { cy: number; rx: number; ry: number };
  body: ReactNode;
  // Anchor points of the face. The moods of all three characters share the same shapes.
  eyes: { left: number; right: number; y: number };
  mouth: { x: number; y: number };
  sweat: [number, number];
  zzz: [number, number];
};

const CHARACTERS: Record<MascotName, Character> = {
  kiki: {
    shadow: { cy: 236, rx: 68, ry: 10 },
    body: (
      <>
        <g fill="#7CCBFA">
          <ellipse cx="92" cy="220" rx="20" ry="14" />
          <ellipse cx="148" cy="220" rx="20" ry="14" />
        </g>
        <rect x="68" y="24" width="32" height="88" rx="16" fill="#7CCBFA" />
        <path d="M136 88L150 112L188 40" stroke="#7CCBFA" strokeWidth="28" strokeLinecap="round" strokeLinejoin="round" />
        <ellipse cx="120" cy="156" rx="80" ry="64" fill="#A9DEFC" />
        <g fill="#F4B8C3">
          <ellipse cx="76" cy="172" rx="12" ry="7" />
          <ellipse cx="164" cy="172" rx="12" ry="7" />
        </g>
      </>
    ),
    eyes: { left: 92, right: 148, y: 148 },
    mouth: { x: 120, y: 172 },
    sweat: [200, 104],
    zzz: [196, 116],
  },
  pochi: {
    shadow: { cy: 236, rx: 68, ry: 10 },
    body: (
      <>
        <g fill="#E35D78">
          <circle cx="92" cy="216" r="12" />
          <circle cx="148" cy="216" r="12" />
        </g>
        <path d="M52 96Q52 72 76 72H164Q188 72 188 96V168Q188 208 152 208H88Q52 208 52 168Z" fill="#F4B8C3" />
        <rect x="52" y="64" width="136" height="28" rx="14" fill="#E35D78" />
        <path d="M68 78H166" stroke="#FBF7F3" strokeWidth="4" strokeDasharray="6.1 5.45" strokeDashoffset="3.05" />
        <path d="M176 86V110" stroke="#E35D78" strokeWidth="4" />
        <circle cx="176" cy="78" r="10" fill="#FBF7F3" />
        <rect x="160" y="108" width="32" height="32" rx="8" fill="#FBF7F3" />
        <path d="M168 124L174 130L186 118" stroke="#2E9E6A" strokeWidth="5" strokeLinecap="round" strokeLinejoin="round" />
        <g fill="#EC8FA1">
          <ellipse cx="80" cy="164" rx="10" ry="6" />
          <ellipse cx="156" cy="164" rx="10" ry="6" />
        </g>
      </>
    ),
    eyes: { left: 96, right: 140, y: 140 },
    mouth: { x: 118, y: 164 },
    sweat: [40, 104],
    zzz: [200, 40],
  },
  boxi: {
    shadow: { cy: 232, rx: 60, ry: 8 },
    body: (
      <>
        <g fill="#8B6BE8">
          <rect x="88" y="196" width="20" height="28" rx="8" />
          <rect x="132" y="196" width="20" height="28" rx="8" />
        </g>
        <path d="M104 40Q120 16 136 40" stroke="#8B6BE8" strokeWidth="8" strokeLinecap="round" />
        <rect x="48" y="56" width="144" height="152" rx="48" fill="#CFC2F6" />
        <g fill="#BBA8F2">
          <ellipse cx="68" cy="128" rx="10" ry="6" />
          <ellipse cx="172" cy="128" rx="10" ry="6" />
        </g>
        <rect x="88" y="140" width="64" height="52" rx="16" fill="#FBF7F3" />
        <path d="M104 166L116 178L136 156" stroke="#8B6BE8" strokeWidth="7" strokeLinecap="round" strokeLinejoin="round" />
      </>
    ),
    eyes: { left: 94, right: 146, y: 108 },
    mouth: { x: 120, y: 124 },
    sweat: [200.5, 72],
    zzz: [200, 36.5],
  },
};

function OpenEye({ x, y, r }: { x: number; y: number; r: number }) {
  return (
    <>
      <circle cx={x} cy={y} r={r} fill={INK} />
      <circle cx={x + 4} cy={y - 4} r="4" fill="#FFFFFF" />
    </>
  );
}

function Face({ character, mood }: { character: Character; mood: MascotMood }) {
  const { left, right, y } = character.eyes;
  const { x: mx, y: my } = character.mouth;

  switch (mood) {
    case "happy":
      return (
        <>
          <path
            d={`M${left - 12} ${y + 2}Q${left} ${y - 14} ${left + 12} ${y + 2}M${right - 12} ${y + 2}Q${right} ${y - 14} ${right + 12} ${y + 2}`}
            stroke={INK}
            strokeWidth="6"
            strokeLinecap="round"
          />
          <path d={`M${mx - 14} ${my - 2}H${mx + 14}Q${mx} ${my + 18} ${mx - 14} ${my - 2}Z`} fill={INK} />
        </>
      );
    case "worried":
      return (
        <>
          <OpenEye x={left} y={y} r={13} />
          <OpenEye x={right} y={y} r={13} />
          <path
            d={`M${left - 12} ${y - 20}L${left + 11} ${y - 26}M${right - 11} ${y - 26}L${right + 12} ${y - 20}`}
            stroke={INK}
            strokeWidth="5"
            strokeLinecap="round"
          />
          <ellipse cx={mx} cy={my + 2} rx="6" ry="8" fill={INK} />
          <path
            d="M0 0C5.5 8 5.5 18 0 24C-5.5 18 -5.5 8 0 0Z"
            transform={`translate(${character.sweat.join(" ")})`}
            fill="#8CCBFA"
          />
        </>
      );
    case "sleepy":
      return (
        <>
          <path
            d={`M${left - 12} ${y}H${left + 12}M${right - 12} ${y}H${right + 12}`}
            stroke={INK}
            strokeWidth="7"
            strokeLinecap="round"
          />
          <path d={`M${mx - 6} ${my + 2}H${mx + 6}`} stroke={INK} strokeWidth="5" strokeLinecap="round" />
          <path
            d="M0 0H16.5L0 18H16.5"
            transform={`translate(${character.zzz.join(" ")})`}
            stroke="#7A6A72"
            strokeWidth="5"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </>
      );
    default:
      return (
        <>
          <OpenEye x={left} y={y} r={12} />
          <OpenEye x={right} y={y} r={12} />
          <path
            d={`M${mx - 10} ${my}Q${mx} ${my + 10} ${mx + 10} ${my}`}
            stroke={INK}
            strokeWidth="5"
            strokeLinecap="round"
          />
        </>
      );
  }
}

type MascotProps = {
  name: MascotName;
  mood?: MascotMood;
  // Ground shadow. Off while flying.
  shadow?: boolean;
  className?: string;
};

// The artwork from public/mascot as inline SVG: same shapes and colors, without ids so it can
// appear more than once. Only the shadow follows the theme, to stay subtle in dark mode.
export function Mascot({ name, mood = "default", shadow = true, className }: MascotProps) {
  const character = CHARACTERS[name];

  return (
    <svg
      viewBox="0 0 240 248"
      fill="none"
      aria-hidden
      data-mascot={name}
      data-mood={mood}
      className={className}
    >
      {shadow && <ellipse cx="120" {...character.shadow} className="fill-foreground/10" />}
      {character.body}
      <Face character={character} mood={mood} />
    </svg>
  );
}
