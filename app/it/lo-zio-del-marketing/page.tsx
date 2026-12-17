import type { Metadata } from "next";
import LoZioPage, { loZioMetadata } from "@/components/lozio/LoZioPage";
import { loZioFaqIt, loZioIt } from "@/lib/lozio";

export const metadata: Metadata = loZioMetadata(loZioIt);

/** The Italian version of /lo-zio-del-marketing, for owners in Torino. */
export default function Page() {
  return <LoZioPage copy={loZioIt} faqs={loZioFaqIt} />;
}
