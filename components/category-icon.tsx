type Props = { icon?: string | null; size?: number; className?: string };

const ICONS: Record<string, React.ReactNode> = {
  bolt: (
    <>
      <path d="M13 2 4 14h7l-1 8 9-12h-7l1-8Z" />
    </>
  ),
  chip: (
    <>
      <rect x="6" y="6" width="12" height="12" rx="1" />
      <path d="M10 2v4M14 2v4M10 18v4M14 18v4M2 10h4M2 14h4M18 10h4M18 14h4" />
      <rect x="10" y="10" width="4" height="4" />
    </>
  ),
  gauge: (
    <>
      <path d="M4 18a9 9 0 1 1 16 0" />
      <path d="m12 14 4-4" />
      <circle cx="12" cy="15" r="1.4" />
    </>
  ),
  cylinder: (
    <>
      <rect x="4" y="7" width="14" height="10" rx="2" />
      <path d="M18 10h3v4h-3M4 12H2M9 7v10" />
    </>
  ),
  droplet: (
    <>
      <path d="M12 3s6 6.4 6 10.5A6 6 0 0 1 6 13.5C6 9.4 12 3 12 3Z" />
      <path d="M9.5 14a2.5 2.5 0 0 0 3 2" />
    </>
  ),
  bearing: (
    <>
      <circle cx="12" cy="12" r="8.5" />
      <circle cx="12" cy="12" r="3.2" />
      <circle cx="12" cy="5.6" r="1.2" />
      <circle cx="17.6" cy="9.6" r="1.2" />
      <circle cx="15.5" cy="16" r="1.2" />
      <circle cx="8.5" cy="16" r="1.2" />
      <circle cx="6.4" cy="9.6" r="1.2" />
    </>
  ),
  valve: (
    <>
      <path d="M3 9h4v6H3zM17 9h4v6h-4zM7 12h10" />
      <path d="M12 12V6M9 6h6" />
      <path d="m12 15 3 4H9l3-4Z" />
    </>
  ),
  pipe: (
    <>
      <path d="M3 8h7v8H3z" />
      <path d="M10 12h4" />
      <rect x="14" y="6" width="7" height="12" rx="1" />
      <path d="M14 9h7M14 15h7" />
    </>
  ),
  tool: (
    <>
      <path d="M9 3h6l2 5-3 2v11H10V10L7 8l2-5Z" />
      <path d="M10 14h4" />
    </>
  ),
  shield: (
    <>
      <path d="M12 3 5 6v5c0 4.6 3 8 7 10 4-2 7-5.4 7-10V6Z" />
      <path d="m9 12 2 2 4-4" />
    </>
  ),
  motor: (
    <>
      <rect x="3" y="8" width="14" height="9" rx="1.5" />
      <path d="M17 11h3v3h-3M7 8V5M11 8V5M6 12h2M10 12h2M14 12h1" />
    </>
  ),
  weld: (
    <>
      <path d="m4 20 9-9" />
      <path d="M13 11 9 7l3-3 4 4-3 3Z" />
      <path d="M17 3v2M20 6h-2M20 12l-2-1M18 16l-1-2" />
    </>
  ),
  gear: (
    <>
      <circle cx="12" cy="12" r="3" />
      <path d="M12 2v3M12 19v3M2 12h3M19 12h3M5 5l2 2M17 17l2 2M19 5l-2 2M7 17l-2 2" />
    </>
  ),
  pack: (
    <>
      <path d="m12 3 8 4.5v9L12 21l-8-4.5v-9Z" />
      <path d="M4 7.5 12 12l8-4.5M12 12v9" />
    </>
  ),
};

const SLUG_TO_ICON: Record<string, string> = {
  electrical: "bolt",
  automation: "chip",
  instrumentation: "gauge",
  pneumatic: "cylinder",
  hydraulic: "droplet",
  bearings: "bearing",
  valves: "valve",
  pipes: "pipe",
  tools: "tool",
  safety: "shield",
  motors: "motor",
  welding: "weld",
};

export function iconForCategory(slug?: string | null) {
  return (slug && SLUG_TO_ICON[slug]) || "gear";
}

export function CategoryIcon({ icon, size = 24, className }: Props) {
  const content = ICONS[icon || "gear"] || ICONS.gear;
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.4}
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
    >
      {content}
    </svg>
  );
}
