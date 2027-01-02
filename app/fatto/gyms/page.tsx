import TradePage, { tradeMetadata, tradeViewport } from "@/components/fatto/trade/TradePage";

export const metadata = tradeMetadata("gym", "en");
export const viewport = tradeViewport("gym");

export default function Page() {
  return <TradePage id="gym" lang="en" />;
}
