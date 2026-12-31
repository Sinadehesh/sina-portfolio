/* A flat city: a tilted grid of blocks like Torino's, one slanted avenue, a square, a park and a river.
   Blocks are one path, so the whole map is a handful of elements. */
const TILT = (-26 * Math.PI) / 180;
const at = (x: number, y: number) => {
  const cx = 470, cy = 400;
  return `${(cx + x * Math.cos(TILT) - y * Math.sin(TILT)).toFixed(0)} ${(cy + x * Math.sin(TILT) + y * Math.cos(TILT)).toFixed(0)}`;
};
const block = (x: number, y: number, w: number, h: number) => `M${at(x, y)}L${at(x + w, y)}L${at(x + w, y + h)}L${at(x, y + h)}Z`;

const W = 104, H = 78, GAP = 26;
const blocks = Array.from({ length: 13 }, (_, i) => i - 7).flatMap((i) =>
  Array.from({ length: 13 }, (_, j) => j - 7).flatMap((j) => {
    if ((i === 0 || i === 1) && j === 0) return []; // the square
    if ((i === -4 || i === -3) && (j === 2 || j === 3)) return []; // the park
    const long = (i * 3 + j * 5 + 70) % 9 === 0;
    return [block(i * (W + GAP), j * (H + GAP), W, long ? H + GAP * 1.02 : H)];
  }),
).join("");

export default function CityMap() {
  return (
    <svg viewBox="0 0 1000 800" preserveAspectRatio="xMidYMid slice" aria-hidden="true" className="tr-city">
      <path d={blocks} className="tr-blocks" strokeWidth="14" strokeLinejoin="round" />
      <path d={block(-4 * (W + GAP), 2 * (H + GAP), 2 * W + GAP, 2 * H + GAP)} className="tr-park" strokeWidth="14" strokeLinejoin="round" />
      <path d={`M${at(60, 30)}L${at(620, 330)}`} className="tr-avenue" strokeWidth="34" />
      <path d="M845-40C800 120 905 210 868 350S770 560 838 860" className="tr-river-bank" strokeWidth="128" />
      <path d="M845-40C800 120 905 210 868 350S770 560 838 860" className="tr-river" strokeWidth="96" />
      <path d="M760 238L980 150M720 480L960 560" className="tr-avenue" strokeWidth="24" />
    </svg>
  );
}
