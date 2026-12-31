import type { ReactNode } from "react";

/* Thick, round, one-colour icons for the trade pages. All on a 24 by 24 grid. */
const ICONS = {
  pin: <><path d="M12 21.5s7-6.6 7-12a7 7 0 1 0-14 0c0 5.4 7 12 7 12Z" /><circle cx="12" cy="9.5" r="2.3" /></>,
  clock: <><circle cx="12" cy="12" r="9" /><path d="M12 7v5l3.4 2" /></>,
  tooth: <path d="M12 6C10.4 4.9 8.9 4 7.3 4 4.9 4 3.4 6 3.4 8.6c0 2.6 1.1 3.9 1.6 6 .5 2.3.7 5.9 2.4 5.9 2 0 1.7-5.3 4.6-5.3s2.6 5.3 4.6 5.3c1.7 0 1.9-3.6 2.4-5.9.5-2.1 1.6-3.4 1.6-6C20.6 6 19.1 4 16.7 4 15.1 4 13.6 4.9 12 6Z" />,
  parking: <><rect x="3.5" y="3.5" width="17" height="17" rx="4" /><path d="M9.5 17V7h3.3a3.2 3.2 0 0 1 0 6.4H9.5" /></>,
  globe: <><circle cx="12" cy="12" r="9" /><path d="M3 12h18M12 3c3 2.7 4 5.7 4 9s-1 6.3-4 9c-3-2.7-4-5.7-4-9s1-6.3 4-9Z" /></>,
  phone: <path d="M5.2 3.5h3.6l1.7 4.6-2.2 1.7a12.5 12.5 0 0 0 5.9 5.9l1.7-2.2 4.6 1.7v3.6c0 1-.8 1.7-1.8 1.7A15.3 15.3 0 0 1 3.5 5.3c0-1 .7-1.8 1.7-1.8Z" />,
  wrench: <path d="M20.4 7.2 17 10.6l-3.6-3.6 3.4-3.4A5.3 5.3 0 0 0 10 10.2l-6.2 6.2a2.55 2.55 0 0 0 3.6 3.6l6.2-6.2a5.3 5.3 0 0 0 6.8-6.6Z" />,
  calendar: <><rect x="3.5" y="5" width="17" height="15.5" rx="3" /><path d="M3.5 10h17M8 2.8v4M16 2.8v4" /></>,
  camera: <><path d="M8.5 5.5 7.3 7.5H5.5a2 2 0 0 0-2 2v8a2 2 0 0 0 2 2h13a2 2 0 0 0 2-2v-8a2 2 0 0 0-2-2h-1.8l-1.2-2Z" /><circle cx="12" cy="13.2" r="3.2" /></>,
  euro: <><circle cx="12" cy="12" r="9" /><path d="M15.6 8.7a4.3 4.3 0 1 0 0 6.6M7 11h5.5M7 13.4h4.5" /></>,
  ticket: <><path d="M3.5 8.5v-2h17v2a3.5 3.5 0 0 0 0 7v2h-17v-2a3.5 3.5 0 0 0 0-7Z" /><path d="M13.8 9.3v.1M13.8 12v.1M13.8 14.7v.1" /></>,
  chat: <path d="M5.5 4h13A2.5 2.5 0 0 1 21 6.5v8a2.5 2.5 0 0 1-2.5 2.5H11l-4.5 3.5V17h-1A2.5 2.5 0 0 1 3 14.5v-8A2.5 2.5 0 0 1 5.5 4Z" />,
  page: <><path d="M6.5 3h7.5l5 5v11a2 2 0 0 1-2 2H6.5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2Z" /><path d="M8.3 12.5h7M8.3 16.5h4.7" /></>,
  card: <><rect x="2.5" y="5" width="19" height="14" rx="3" /><path d="M12.5 9.7a4 4 0 0 1 0 4.6M15.8 8a7 7 0 0 1 0 8" /></>,
  bell: <><path d="M6.5 16.5V11a5.5 5.5 0 0 1 11 0v5.5l1.7 2H4.8Z" /><path d="M10 21.3h4" /></>,
  chart: <path d="M5 20.5V13M11.5 20.5V4M18 20.5v-11" />,
  building: <path d="M5 20.5v-16h9v16M14 9.5h5v11M2.5 20.5h19M8 8.2h3M8 12h3M8 15.8h3" />,
  post: <><rect x="3.5" y="3.5" width="17" height="17" rx="4.5" /><path d="m10 8.5 5.5 3.5-5.5 3.5Z" /></>,
  people: <><circle cx="9" cy="8.5" r="3.5" /><path d="M2.8 20c.4-4 2.8-6 6.2-6s5.8 2 6.2 6M15.5 5.3a3.5 3.5 0 0 1 0 6.4M17.5 14.4c2.2.7 3.5 2.6 3.7 5.6" /></>,
  car: <><path d="M3.5 17v-4.5l2.2-5.5A2.5 2.5 0 0 1 8 5.5h8A2.5 2.5 0 0 1 18.3 7l2.2 5.5V17Z" /><path d="M4 12.3h16M7 14.8h1.3M15.7 14.8H17M5.8 17v2.2M18.2 17v2.2" /></>,
  dumbbell: <path d="M7 12h10M6.5 6.5v11M17.5 6.5v11M3 9.5v5M21 9.5v5" />,
  bed: <><path d="M3 19.5V5.5M3 16h18M21 19.5v-5.3a3 3 0 0 0-3-3h-7.5V16" /><circle cx="6.8" cy="12" r="1.7" /></>,
  cup: <path d="M4.5 8.5h12.5V14a5 5 0 0 1-5 5H9.5a5 5 0 0 1-5-5ZM17 10h1.3a2.6 2.6 0 0 1 0 5.2H17M8.3 2.8v2.5M13 2.8v2.5" />,
  mobile: <><rect x="6.5" y="2.5" width="11" height="19" rx="2.8" /><path d="M11 18.3h2" /></>,
  check: <path d="m4.8 12.8 4.7 4.7L19.5 7" />,
  search: <><circle cx="10.5" cy="10.5" r="6.5" /><path d="m15.5 15.5 5 5" /></>,
  unknown: <path d="M8.7 9a3.3 3.3 0 1 1 5.1 2.8c-1.2.8-1.8 1.4-1.8 2.9M12 18.4v.1" />,
  send: <path d="M4 12h15M13 6l6 6-6 6" />,
} satisfies Record<string, ReactNode>;

export type IconName = keyof typeof ICONS;

export function Icon({ name, className = "" }: { name: IconName; className?: string }) {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" className={`tr-icon ${className}`}
      fill="none" stroke="currentColor" strokeWidth="2.3" strokeLinecap="round" strokeLinejoin="round">
      {ICONS[name]}
    </svg>
  );
}

/** The same icon drawn inside another picture, centred on (x, y). */
export function IconIn({ name, x, y, size, className }: { name: IconName; x: number; y: number; size: number; className?: string }) {
  return (
    <g transform={`translate(${x - size / 2} ${y - size / 2}) scale(${size / 24})`} className={className}
      fill="none" stroke="currentColor" strokeWidth="2.3" strokeLinecap="round" strokeLinejoin="round">
      {ICONS[name]}
    </g>
  );
}
