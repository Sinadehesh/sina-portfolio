import type { ReactNode } from "react";

/** The people in the pictures: patients, guests, riders. One head, 64 wide and 66 high, with four haircuts. */
const HAIR: ReactNode[] = [
  <path key="0" d="M6 34a26 26 0 0 1 52 0c-16-9-36-9-52 0Z" fill="var(--ink)" />,
  <path key="1" d="M6 40V34a26 26 0 0 1 52 0c-20 0-34-6-38-14-2 8-8 14-14 20Z" fill="var(--mid)" />,
  <path key="2" d="M20 10c0-12 24-12 24 0M6 32a26 26 0 0 1 52 0c-16-11-36-11-52 0Z" fill="var(--ink)" />,
  <path key="3" d="M18 50c6-6 12-4 14 0 2-4 8-6 14 0-4 6-12 6-14 2-2 4-10 4-14-2Z" fill="var(--ink)" />,
];

export const Person = ({ look }: { look: number }) => (
  <>
    <path d="M6 66V34a26 26 0 0 1 52 0v32Z" fill="#fff" stroke="var(--ink)" strokeWidth="6" />
    {HAIR[look % HAIR.length]}
    <circle cx="24" cy="42" r="3.6" fill="var(--ink)" /><circle cx="41" cy="42" r="3.6" fill="var(--ink)" />
  </>
);
