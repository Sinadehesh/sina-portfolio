"use client";

import { useEffect, useRef, useState } from "react";
import { Icon, type IconName } from "./icons";

/** The shop sign over the form: it writes the visitor's own name as they type it. */
export default function Sign({ empty, icon }: { empty: string; icon: IconName }) {
  const ref = useRef<HTMLParagraphElement>(null);
  const [name, setName] = useState("");
  useEffect(() => {
    const box = ref.current?.parentElement;
    const read = (e: Event) => {
      const input = e.target as HTMLInputElement;
      if (input.matches(".ft-compose input")) setName(input.value.trim());
    };
    box?.addEventListener("input", read);
    return () => box?.removeEventListener("input", read);
  }, []);
  const text = name.slice(0, 44) || empty;
  return (
    <p ref={ref} aria-hidden="true" className={`tr-sign ${name ? "is-lit" : ""}`}>
      <Icon name={icon} />
      <span className="fp-title" style={{ fontSize: `${Math.max(1.1, Math.min(2.1, 34 / text.length))}rem` }}>{text}</span>
    </p>
  );
}
