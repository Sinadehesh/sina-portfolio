import HubPage, { hubMetadata, hubViewport } from "@/components/fatto/trade/HubPage";

export const metadata = hubMetadata("it");
export const viewport = hubViewport;

export default function Page() {
  return <HubPage lang="it" />;
}
