import type { FattoLang } from "@/lib/fatto";
import type { Said, hub } from "@/lib/fatto-trades";
import Digits from "../Digits";
import { Icon, type IconName } from "../icons";
import type { Door } from "./Street";

const ICON: Record<Door["id"], IconName> = { bar: "cup", dentist: "tooth", garage: "car", gym: "dumbbell", hotel: "bed" };

/**
 * Idea C. A year goes by in three seconds and five columns grow: what each trade loses, in euros, with the
 * names of who takes it. It is a real chart: same scale for all five. No scripts: the motion is in the stylesheet.
 */
export default function YearRace({ doors, copy, lang }: { doors: Door[]; copy: Said<typeof hub.race>; lang: FattoLang }) {
  const most = Math.max(...doors.map((d) => copy.lost[d.id].euro));
  return (
    <main className="ra">
      <div className="fp-wrap ra-head">
        <h1 className="fp-title">{copy.h1}</h1>
        <p className="fp-title ra-month" aria-hidden="true"><span>{copy.months.map((m) => <b key={m}>{m}</b>)}</span></p>
      </div>
      <ul className="ra-chart">
        {doors.map(({ id, path }, i) => (
          <li key={id} className={`tr-${id}`} style={{ "--i": i, "--h": copy.lost[id].euro / most } as React.CSSProperties}>
            <a href={path}>
              <span className="ra-lost">
                <b className="fp-title"><Digits value={copy.lost[id].euro} lang={lang} euro /></b>
                <span>{copy.lost[id].to}</span>
              </span>
              <span className="ra-bar">
                <Icon name={ICON[id]} />
                <strong>{copy.names[id]}</strong>
                <Icon name="send" className="ra-go" />
              </span>
            </a>
          </li>
        ))}
      </ul>
      <p className="fp-wrap ra-note">{copy.note}</p>
    </main>
  );
}
