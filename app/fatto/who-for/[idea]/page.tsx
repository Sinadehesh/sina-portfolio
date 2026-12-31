import HubPage, { hubMetadata, hubViewport, ideas, type Idea } from "@/components/fatto/trade/HubPage";

export const metadata = hubMetadata("en");
export const viewport = hubViewport;
export const dynamicParams = false;
export const generateStaticParams = () => ideas.map((idea) => ({ idea }));

export default async function Page({ params }: { params: Promise<{ idea: Idea }> }) {
  return <HubPage lang="en" idea={(await params).idea} />;
}
