import type { Metadata } from "next";
import SalonLanding from "@/components/SalonLanding";

export const metadata: Metadata = {
  title: "Services — Hair, Skin, Nails, Waxing & Makeup | NextGen Salon, Bodakdev",
  description:
    "The full NextGen Salon menu for women and men: haircuts, colour, hair spas, smoothing, facials, waxing, hands and feet, nails, body rituals and makeup in Bodakdev, Ahmedabad.",
};

export default function ServicesPage() {
  return <SalonLanding page="services" />;
}
