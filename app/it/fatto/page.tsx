import type { Metadata, Viewport } from "next";
import FattoPage, { fattoMetadata, fattoViewport } from "@/components/fatto/FattoPage";
import { fattoFaqIt, fattoIt } from "@/lib/fatto";

export const metadata: Metadata = fattoMetadata(fattoIt);
export const viewport: Viewport = fattoViewport;

/** The Italian version of /fatto, for owners in Torino. */
export default function Page() {
  return <FattoPage copy={fattoIt} faqs={fattoFaqIt} />;
}
