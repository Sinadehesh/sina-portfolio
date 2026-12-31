import TradePage, { tradeMetadata, tradeViewport } from "@/components/fatto/trade/TradePage";

export const metadata = tradeMetadata("garage", "it");
export const viewport = tradeViewport("garage");

export default function Page() {
  return <TradePage id="garage" lang="it" />;
}
