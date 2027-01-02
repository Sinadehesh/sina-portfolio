import type { Offer } from "schema-dts";
import { absoluteUrl } from "./schema";

/** One Fatto! package for search engines: what it costs once, and every month. */
export const packageOffer = (p: {
  name: string;
  description: string;
  path: string;
  prices: { setup: number; monthly: number };
  words: { setup: string; monthly: string };
}): Offer => ({
  "@type": "Offer",
  name: p.name,
  description: p.description,
  url: absoluteUrl(`${p.path}#price`),
  priceSpecification: [
    { "@type": "UnitPriceSpecification", name: p.words.setup, price: p.prices.setup, priceCurrency: "EUR" },
    { "@type": "UnitPriceSpecification", name: p.words.monthly, price: p.prices.monthly, priceCurrency: "EUR", unitCode: "MON" },
  ],
});
