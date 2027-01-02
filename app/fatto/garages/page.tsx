import TradePage, { tradeMetadata, tradeViewport } from "@/components/fatto/trade/TradePage";

export const metadata = tradeMetadata("garage", "en");
export const viewport = tradeViewport("garage");

export default function Page() {
  return <TradePage id="garage" lang="en" />;
}
