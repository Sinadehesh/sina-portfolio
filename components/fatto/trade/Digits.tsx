import { fattoEuro, type FattoLang } from "@/lib/fatto";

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
            ? <span key={key} className="tr-digit"><span style={{ transform: `translateY(${Number(c) * -10}%)` }}>{"0123456789".split("").map((d) => <b key={d}>{d}</b>)}</span></span>
            : <span key={`${key}${c}`}>{c}</span>;
        })}
      </span>
    </span>
  );
}
