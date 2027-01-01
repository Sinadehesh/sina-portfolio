import { Icon } from "./icons";

/** What a phone shows when a date that its owner saved in the calendar has come. Nobody sends it. */
export default function Nudge({ bell, title, from }: { bell: string; title: string; from: string }) {
  return (
    <p className="tr-nudge">
      <span className="tr-nudge-icon"><Icon name="bell" /></span>
      <span><small>{bell}</small> <b>{title}</b> {from}</span>
    </p>
  );
}
