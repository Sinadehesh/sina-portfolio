import type { Metadata, Viewport } from "next";
import FattoPage, { fattoMetadata, fattoViewport } from "@/components/fatto/FattoPage";
import { faqs } from "@/lib/faq";
import { fatto } from "@/lib/fatto";

export const metadata: Metadata = fattoMetadata(fatto);
export const viewport: Viewport = fattoViewport;

export default function Page() {
  return <FattoPage copy={fatto} faqs={faqs.filter((f) => f.topic === "local-marketing")} />;
}
