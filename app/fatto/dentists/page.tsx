import TradePage, { tradeMetadata, tradeViewport } from "@/components/fatto/trade/TradePage";

export const metadata = tradeMetadata("dentist", "en");
export const viewport = tradeViewport("dentist");

export default function Page() {
  return <TradePage id="dentist" lang="en" />;
}
