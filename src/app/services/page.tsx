import type { Metadata } from "next";
import SalonLanding from "@/components/SalonLanding";

export const metadata: Metadata = {
  title: "Services — Hair, Skin, Bridal & Grooming | NextGen Salon, Bodakdev",
  description:
    "Hair artistry, skin and nails, bridal and occasion looks, and grooming for men at NextGen Salon, Bodakdev, Ahmedabad.",
};

export default function ServicesPage() {
  return <SalonLanding page="services" />;
}
