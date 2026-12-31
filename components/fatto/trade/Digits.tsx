import { fattoEuro, type FattoLang } from "@/lib/fatto";

/** How wide each digit is in Fredoka 700, in em, so that "1" doesn't leave a hole when the digits roll. */
const WIDE = [0.565, 0.379, 0.566, 0.565, 0.551, 0.493, 0.521, 0.522, 0.541, 0.521];

/** A number whose digits roll like a meter. Screen readers get the plain number. */
export default function Digits({ value, lang, euro = false }: { value: number; lang: FattoLang; euro?: boolean }) {
  const text = euro ? fattoEuro(value, lang) : String(value);
  const chars = [...text];
  return (
    <span className="tr-digits">
      <span className="sr-only">{text}</span>
      <span aria-hidden="true">
        {chars.map((c, i) => {
          const key = chars.length - i;
          return /\d/.test(c)
            ? <span key={key} className="tr-digit" style={{ width: `${WIDE[Number(c)]}em` }}><span style={{ transform: `translateY(${Number(c) * -10}%)` }}>{"0123456789".split("").map((d) => <b key={d}>{d}</b>)}</span></span>
            : <span key={`${key}${c}`}>{c}</span>;
        })}
      </span>
    </span>
  );
}
