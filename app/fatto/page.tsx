import type { Metadata } from "next";
import FattoPage, { fattoMetadata } from "@/components/fatto/FattoPage";
import { faqs } from "@/lib/faq";
import { fatto } from "@/lib/fatto";

export const metadata: Metadata = fattoMetadata(fatto);

export default function Page() {
  return <FattoPage copy={fatto} faqs={faqs.filter((f) => f.topic === "local-marketing")} />;
}
