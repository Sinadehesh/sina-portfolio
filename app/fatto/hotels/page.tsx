import TradePage, { tradeMetadata, tradeViewport } from "@/components/fatto/trade/TradePage";

export const metadata = tradeMetadata("hotel", "en");
export const viewport = tradeViewport("hotel");

export default function Page() {
  return <TradePage id="hotel" lang="en" />;
}
