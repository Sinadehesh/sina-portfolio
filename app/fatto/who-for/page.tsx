import HubPage, { hubMetadata, hubViewport } from "@/components/fatto/trade/HubPage";

export const metadata = hubMetadata("en");
export const viewport = hubViewport;

export default function Page() {
  return <HubPage lang="en" />;
}
