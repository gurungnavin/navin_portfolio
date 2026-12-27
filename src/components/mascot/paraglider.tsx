// The artwork from public/mascot/paraglider.svg, colored with the site accent.
export function Paraglider({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 240 304" fill="none" aria-hidden className={className}>
      <path
        d="M14 92L46 292M83 78L46 292M157 78L194 292M226 92L194 292"
        stroke="#8B8F98"
        strokeWidth="2.5"
        strokeLinecap="round"
      />
      <path
        d="M10 96C22 34 66 8 120 8C174 8 218 34 230 96Q194 64 157 80Q120 62 83 80Q46 64 10 96Z"
        className="fill-primary"
      />
      <path
        d="M120 8C94 14 84 44 83 80Q120 62 157 80C156 44 146 14 120 8Z"
        className="fill-[color-mix(in_srgb,var(--primary)_50%,white)]"
      />
      <rect x="36" y="288" width="168" height="12" rx="6" className="fill-primary" />
    </svg>
  );
}
