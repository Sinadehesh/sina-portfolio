import HotelPage, { hotelMetadata, hotelViewport } from "@/components/fatto/HotelPage";
import { hotelIt } from "@/lib/fatto-hotel";

export const metadata = hotelMetadata(hotelIt);
export const viewport = hotelViewport;

export default function Page() {
  return <HotelPage copy={hotelIt} />;
}
