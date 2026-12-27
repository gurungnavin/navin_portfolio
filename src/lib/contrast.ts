type Rgb = [number, number, number];

const HEX = /^#[0-9a-f]{6}$/i;
const MIN_CONTRAST = 4.5;

// The surfaces with the least contrast that accent text can sit on (--muted).
const DARK_SURFACE = "#16181d";
const LIGHT_SURFACE = "#f4f4f5";

export function isHexColor(value: string): boolean {
  return HEX.test(value);
}

function toRgb(hex: string): Rgb {
  return [1, 3, 5].map((i) => parseInt(hex.slice(i, i + 2), 16)) as Rgb;
}

function toHex(rgb: Rgb): string {
  return `#${rgb.map((v) => Math.round(v).toString(16).padStart(2, "0")).join("")}`;
}

function luminance(hex: string): number {
  const [r, g, b] = toRgb(hex).map((v) => {
    const c = v / 255;
    return c <= 0.04045 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4;
  });
  return 0.2126 * r + 0.7152 * g + 0.0722 * b;
}

export function contrastRatio(a: string, b: string): number {
  const [hi, lo] = [luminance(a), luminance(b)].sort((x, y) => y - x);
  return (hi + 0.05) / (lo + 0.05);
}

// Moves a color towards black or white until it is readable on the surface.
function readableOn(color: string, surface: string, target: 0 | 255): string {
  const rgb = toRgb(color);
  for (let step = 0; step <= 50; step++) {
    const t = step / 50;
    const mixed = toHex(rgb.map((v) => v + (target - v) * t) as Rgb);
    if (contrastRatio(mixed, surface) >= MIN_CONTRAST) return mixed;
  }
  return target === 0 ? "#000000" : "#ffffff";
}

export function accentTextColors(accent: string) {
  return {
    dark: readableOn(accent, DARK_SURFACE, 255),
    light: readableOn(accent, LIGHT_SURFACE, 0),
  };
}
