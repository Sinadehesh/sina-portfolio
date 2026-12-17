import type { Metadata } from "next";
import LoZioPage, { loZioMetadata } from "@/components/lozio/LoZioPage";
import { faqs } from "@/lib/faq";
import { loZio } from "@/lib/lozio";

export const metadata: Metadata = loZioMetadata(loZio);

export default function Page() {
  return <LoZioPage copy={loZio} faqs={faqs.filter((f) => f.topic === "local-marketing")} />;
}
