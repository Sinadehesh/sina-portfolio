import type { CSSProperties, ReactNode } from "react";

/**
 * The idea of these pages: every owner is stuck in the giant object of their own trade, up to the neck in
 * work, and a tap lifts it. The same five drawings stand on the street and at the top of each page, where
 * the object carries what the problem costs in a year.
 *
 * Every drawing is 260 by 230 and stands on y = 230. Outline 10, details 6 or 7, light from the top left.
 * "k" draws the thick outline, "w" is white, "e" is solid ink. "g-who" is the owner and "g-load" the weight:
 * they move on their own, in giants.css.
 */
export type GiantId = "bar" | "dentist" | "garage" | "gym" | "hotel";

const Eyes = ({ a, b, y }: { a: number; b: number; y: number }) => (
  <g className="g-eyes">
    <ellipse className="e" cx={a} cy={y} rx="6.5" ry="8.5" />
    <ellipse className="e" cx={b} cy={y} rx="6.5" ry="8.5" />
  </g>
);

/** What can be written on the object: the year's number, and "a year". */
export interface Words { load?: ReactNode; who?: ReactNode }

const DRAWN: Record<GiantId, (words: Words) => ReactNode> = {
  /* A barista up to the neck in foam, with the spoon between the teeth. */
  bar: () => (
    <>
      <path className="k w" d="M6 207H246C240 219 220 225 200 225H52C32 225 12 219 6 207Z" />
      <path d="M204 118h10c34 0 34 54-6 56h-20" stroke="var(--o)" strokeWidth="32" />
      <path d="M204 118h10c34 0 34 54-6 56h-20" stroke="#fff" strokeWidth="12" />
      <ellipse className="k" cx="120" cy="104" rx="98" ry="27" fill="var(--ink)" />
      <g className="g-who">
        <path d="M150 88 214 40" stroke="var(--o)" strokeWidth="17" />
        <path d="M150 88 214 40" stroke="#fff" strokeWidth="5" />
        <ellipse className="k w" cx="221" cy="34" rx="12" ry="18" transform="rotate(52 221 34)" />
        <path className="k" d="M68 182V60a52 52 0 0 1 104 0v122Z" fill="var(--pale)" />
        <path className="k w" d="M56 47C64 38 68 18 76 10c27-10 61-10 88 0 8 8 12 28 20 37-41-14-87-14-128 0Z" />
        <path d="M63 43c4-5 7-12 10-19 30-11 64-11 94 0 3 7 6 14 10 19-36-11-78-11-114 0Z" fill="var(--main)" />
        <Eyes a={101} b={137} y={64} />
        <path fill="#fff" stroke="var(--o)" strokeWidth="7" d="M119 86c-9-12-30-9-42 7 12 12 33 12 42 2 9 10 30 10 42-2-12-16-33-19-42-7Z" />
      </g>
      <path className="k w" d="M38 116c-8-17 14-28 26-17 6-13 26-13 32 0 8-11 28-11 34 0 8-12 28-11 33 1 12-10 34-2 28 15-40 14-114 14-153 1Z" />
      <path className="k w" d="M22 104A98 27 0 0 0 218 104C218 160 190 207 154 207H86C50 207 22 160 22 104Z" />
      <path d="M213 119C209 162 186 202 154 202H134C164 190 182 164 184 126Z" fill="var(--pale)" />
      <path d="M44 122v36a9 9 0 0 0 18 0v-14a8 8 0 0 1 16 0v30a9 9 0 0 0 18 0V128Z" fill="var(--ink)" />
    </>
  ),
  /* A dentist who wears the tooth like a helmet. */
  dentist: ({ load, who }) => (
    <>
      <Dentist>{who}</Dentist>
      <g className="g-load"><Tooth>{load}</Tooth></g>
    </>
  ),
  /* A mechanic with the head through a tyre and the spanner between the teeth. */
  garage: () => (
    <>
      <g className="g-body"><Shoulders /></g>
      <g className="g-load">
        <path d="M104 4A108 113 0 0 0 104 230H146A108 113 0 0 0 146 4Z" fill="var(--ink)" />
        <path d="M34 30l36 16M11 58l40 9M-3 94l42 3M-4 130l42-1M6 166l40-6M30 200l38-14" stroke="var(--sky, var(--main))" strokeWidth="10" strokeLinecap="butt" />
        <ellipse cx="146" cy="117" rx="92" ry="98" stroke="var(--mid)" strokeWidth="7" />
        <ellipse cx="146" cy="117" rx="76" ry="82" fill="var(--sky, var(--main))" />
      </g>
      <Mechanic />
    </>
  ),
  /* A lifter under a bar that is far too heavy. */
  gym: () => (
    <>
      <g className="g-load g-bent">
        <path d="M14 152Q130 92 246 152" stroke="var(--o)" strokeWidth="22" />
        <path d="M14 152Q130 92 246 152" stroke="#fff" strokeWidth="6" />
      </g>
      <g className="g-load g-straight">
        <path d="M14 126H246" stroke="var(--o)" strokeWidth="22" />
        <path d="M14 126H246" stroke="#fff" strokeWidth="6" />
      </g>
      <Lifter />
      <g className="g-load"><Plates /></g>
    </>
  ),
  /* A receptionist with the bell of the front desk on the head. */
  hotel: ({ load }) => (
    <>
      <Receptionist />
      <g className="g-load">
        <Cloche>{load}</Cloche>
      </g>
      {load ? null : <rect className="k" x="20" y="190" width="228" height="35" rx="14" fill="var(--mid)" />}
    </>
  ),
};

/* The weights alone. */
export const Cloche = ({ children }: { children?: ReactNode }) => (
  <>
    <rect className="k" x="119" y="-10" width="30" height="36" rx="11" fill="var(--mid)" />
    <path className="k w" d="M28 116C28 56 74 18 134 18s106 38 106 98Z" />
    <path d="M152 24c50 9 82 44 83 87H200c0-40-16-70-48-87Z" fill="var(--pale)" />
    {children ? null : <path d="M56 90c5-20 17-34 36-42" stroke="var(--main)" strokeWidth="10" />}
    <rect className="k" x="14" y="102" width="240" height="24" rx="12" fill="var(--mid)" />
    {children}
  </>
);

export const Tooth = ({ children }: { children?: ReactNode }) => (
  <>
    <path className="k w" d="M130 10C112-2 88-9 64-4 26 4 8 36 14 74c5 30 18 42 21 70 3 30-3 74 22 74 18 0 15-30 17-60 3-44 24-66 56-66s53 22 56 66c2 30-1 60 17 60 25 0 19-44 22-74 3-28 16-40 21-70 6-38-12-70-50-78-24-5-48 2-66 14Z" />
    <path d="M200 2c34 9 47 39 41 72-5 28-18 42-21 70-3 32 2 70-17 69 10-22 4-58 8-86 3-32 20-47 19-77-1-22-13-40-30-48Z" fill="var(--pale)" />
    {children ?? <path d="M40 60c2-18 12-30 28-35" stroke="var(--main)" strokeWidth="10" />}
  </>
);

export const Plates = () => (
  <>
    <g className="g-plate g-left">
      <rect className="k" x="-26" y="100" width="28" height="100" rx="12" fill="var(--btn)" />
      <rect className="k" x="4" y="74" width="42" height="152" rx="16" fill="var(--btn)" />
    </g>
    <g className="g-plate g-right">
      <rect className="k" x="258" y="100" width="28" height="100" rx="12" fill="var(--btn)" />
      <rect className="k" x="214" y="74" width="42" height="152" rx="16" fill="var(--btn)" />
    </g>
  </>
);

/** A car from the front, 360 wide. The chassis moves on its wheels. */
export const BigCar = ({ children }: { children?: ReactNode }) => (
  <>
    <path fill="var(--ink)" d="M38 206h60v56a12 12 0 0 1-12 12H50a12 12 0 0 1-12-12ZM262 206h60v56a12 12 0 0 1-12 12h-36a12 12 0 0 1-12-12Z" />
    <g className="tr-chassis" stroke="var(--ink)" strokeWidth="8" fill="var(--main)">
      <path d="M44 112H14c-9 0-15-5-15-13s6-13 15-13h34ZM316 112h30c9 0 15-5 15-13s-6-13-15-13h-34Z" />
      <path d="M24 138 52 36c5-16 16-24 32-24h192c16 0 27 8 32 24l28 102Z" />
      <path d="M50 122 70 46c2-7 8-12 16-12h188c8 0 14 5 16 12l20 76Z" fill="#fff" />
      <path d="M14 232v-62c0-20 12-32 30-36l20-4h232l20 4c18 4 30 16 30 36v62c0 10-6 16-16 16H30c-10 0-16-6-16-16Z" />
      <rect x="40" y="154" width="52" height="42" rx="16" fill="var(--yes)" />
      <rect x="268" y="154" width="52" height="42" rx="16" fill="var(--yes)" />
      <path fill="var(--ink)" stroke="none" d="M124 160h112a11 11 0 0 1 0 22H124a11 11 0 0 1 0-22Z" />
      <rect x="112" y="196" width="136" height="36" rx="7" fill="#fff" />
      {children}
    </g>
  </>
);

/** Work clothes, for an owner who is only a head: they go under the mechanic's. */
export const Shoulders = () => <path className="k" d="M76 300v-88c0-20 14-32 32-32h80c18 0 32 12 32 32v88Z" fill="var(--mid)" />;

/* The owners alone, for the pictures where nothing weighs on them or something else does. */
export const Dentist = ({ children }: { children?: ReactNode }) => (
  <g className="g-who">
    <path className="k" d="M76 300V166a54 54 0 0 1 108 0v134Z" fill="var(--pale)" />
    <path className="k" d="M72 164a58 54 0 0 1 116 0c-34-15-82-15-116 0Z" fill="var(--mid)" />
    <path className="k w" d="M76 198c34-10 74-10 108 0v102H76Z" />
    <path d="M104 212c18-3 34-3 52 0" stroke="var(--ink)" strokeWidth="6" />
    <Eyes a={112} b={148} y={178} />
    {children}
  </g>
);

export const Receptionist = () => (
  <g className="g-who">
    <path className="k" d="M84 222v-84a50 50 0 0 1 100 0v84Z" fill="var(--pale)" />
    <Eyes a={117} b={153} y={146} />
    <path className="e" d="M134 168c-8-12-26-10-38 4 11 12 29 12 38 3 9 9 27 9 38-3-12-14-30-16-38-4Z" />
  </g>
);

/** On the garage page the weight is a whole car. */
export const Mechanic = () => (
  <g className="g-who">
    <path className="k" d="M98 186v-76a50 50 0 0 1 100 0v76Z" fill="var(--pale)" />
    <path className="k" d="M94 110c0-36 22-58 54-58s54 22 54 58c-20-8-42-11-64-9-30 3-54 15-80 18-10 0-14-8-8-15 10-11 28-10 44 6Z" fill="var(--btn)" />
    <Eyes a={130} b={166} y={130} />
    <g transform="rotate(-7 148 158)">
      <path d="M70 158H226" stroke="var(--o)" strokeWidth="29" />
      <circle className="k w" cx="62" cy="158" r="20" />
      <circle className="k w" cx="234" cy="158" r="20" />
      <path d="M70 158H226" stroke="#fff" strokeWidth="13" />
      <path d="M36 158h28M260 158h-28" stroke="var(--ink)" strokeWidth="15" strokeLinecap="butt" />
    </g>
  </g>
);

/** On the gym page the bar goes from one side of the page to the other. `free`: nothing to hold up any more. */
export const Lifter = ({ children, free = false }: { children?: ReactNode; free?: boolean }) => (
  <g className="g-who">
    <path className="k" d="M62 300V170c0-26 14-38 34-38h68c20 0 34 12 34 38v130Z" fill="var(--btn)" />
    <path className="k" d="M104 20c4-14 14-16 20-8 6-12 18-10 20 2 8-6 18 0 16 12Z" fill="var(--ink)" />
    <path className="k" d="M78 146V70a52 54 0 0 1 104 0v76c-14 16-90 16-104 0Z" fill="var(--pale)" />
    <path d="M78 70c30-13 74-13 104 0V48C152 34 108 34 78 48Z" fill="var(--btn)" />
    <path d="M78 72c30-13 74-13 104 0M82 46c30-12 66-12 96 0" stroke="var(--ink)" strokeWidth="7" />
    {!free && <path className="g-brows" d="M98 78 118 84M162 78 142 84" stroke="var(--ink)" strokeWidth="7" />}
    <Eyes a={113} b={147} y={97} />
    {free
      ? <path d="M106 120q24 22 48 0" stroke="var(--ink)" strokeWidth="7" />
      : (
        <>
          <rect x="98" y="116" width="64" height="26" rx="10" fill="#fff" stroke="var(--ink)" strokeWidth="7" />
          <path d="M114 116v26M130 116v26M146 116v26" stroke="var(--ink)" strokeWidth="5" />
        </>
      )}
    {children}
  </g>
);

/** One owner in their object. `halo` puts a white line around it, for the black gym. */
export default function Giant({ id, words = {}, halo = false, className = "", style }: {
  id: GiantId;
  words?: Words;
  halo?: boolean;
  className?: string;
  style?: CSSProperties;
}) {
  const drawn = DRAWN[id](words);
  return (
    <svg className={`gi gi-${id} ${className}`} viewBox="0 0 260 230" aria-hidden="true" style={style}>
      {halo && <g className="g-halo">{drawn}</g>}
      <g>{drawn}</g>
    </svg>
  );
}
