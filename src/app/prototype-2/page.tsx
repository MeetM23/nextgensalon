import type { Metadata } from "next";
import LandingV2 from "@/components/LandingV2";

export const metadata: Metadata = {
  title: "NextGen Salon — Premier Hair & Beauty Studio",
  description:
    "Expert hair, skin, makeup, and nail artistry in Bodakdev, Ahmedabad.",
};

export default function PrototypeV2Page() {
  return <LandingV2 />;
}
