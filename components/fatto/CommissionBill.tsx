"use client";

import { useState } from "react";
import { fattoEuro, type FattoLang } from "@/lib/fatto";
import type { BillCopy } from "@/lib/fatto-hotel";

/** The owner's own sum: what booking sites take, and how many direct nights each package needs. Nothing is sent. */
export default function CommissionBill({ copy, lang, packages }: {
  copy: BillCopy;
  lang: FattoLang;
  packages: { name: string; setup: number; monthly: number }[];
}) {
  const [nights, setNights] = useState(60);
  const [rate, setRate] = useState(120);
  const [commission, setCommission] = useState(18);
  const perNight = (rate * commission) / 100;
  const month = Math.round(nights * perNight);
  const euro = (n: number) => fattoEuro(n, lang);
  const fields = [
    { id: "fh-nights", label: copy.nights, value: nights, set: setNights, min: 5, max: 600, step: 5, show: String(nights) },
    { id: "fh-rate", label: copy.rate, value: rate, set: setRate, min: 40, max: 400, step: 5, show: euro(rate) },
    { id: "fh-commission", label: copy.commission, value: commission, set: setCommission, min: 10, max: 30, step: 1, show: `${commission}%` },
  ];
  return (
    <div className="fh-sum">
      <div className="fh-fields">
        {fields.map((f) => (
          <div key={f.id}>
            <label htmlFor={f.id}>{f.label}</label>
            <output htmlFor={f.id} className="fp-title">{f.show}</output>
            <input id={f.id} type="range" min={f.min} max={f.max} step={f.step} value={f.value}
              aria-valuetext={f.show} onChange={(e) => f.set(Number(e.target.value))} />
          </div>
        ))}
      </div>
      <div className="fh-bill">
        <h3 className="fp-title">{copy.bill}</h3>
        <dl>
          <div><dt>{copy.month}</dt><dd>{euro(month)}</dd></div>
          <div className="fh-total"><dt>{copy.year}</dt><dd className="fp-title">{euro(month * 12)}</dd></div>
        </dl>
        <p className="fh-bill-sub">{copy.packages}</p>
        <dl>
          {packages.map((p) => {
            const need = Math.ceil((p.monthly + p.setup / 12) / perNight);
            return (
              <div key={p.name} className={need > nights ? "fh-no" : ""}>
                <dt>{p.name}</dt>
                <dd>{need > nights ? copy.tooMany : copy.need.replace("{n}", String(need))}</dd>
              </div>
            );
          })}
        </dl>
      </div>
      <p className="fh-note">{copy.note}</p>
    </div>
  );
}
