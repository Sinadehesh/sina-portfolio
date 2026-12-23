import type { Metadata } from "next";
import FattoPage, { fattoMetadata } from "@/components/fatto/FattoPage";
import { fattoFaqIt, fattoIt } from "@/lib/fatto";

export const metadata: Metadata = fattoMetadata(fattoIt);

/** The Italian version of /fatto, for owners in Torino. */
export default function Page() {
  return <FattoPage copy={fattoIt} faqs={fattoFaqIt} />;
}
