import HotelPage, { hotelMetadata, hotelViewport } from "@/components/fatto/HotelPage";
import { hotelEn } from "@/lib/fatto-hotel";

export const metadata = hotelMetadata(hotelEn);
export const viewport = hotelViewport;

export default function Page() {
  return <HotelPage copy={hotelEn} />;
}
