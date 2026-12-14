import type { Metadata } from "next";
import { Josefin_Sans } from "next/font/google";
import localFont from "next/font/local";

const belgiano = localFont({
  src: "../../fonts/belgiano/belgiano-serif-2.ttf",
  weight: "400",
  style: "normal",
  variable: "--font-belgiano",
});

const josefinSans = Josefin_Sans({
  subsets: ["latin"],
  weight: ["300", "400", "600"],
  variable: "--font-josefin-sans",
});

const lato = localFont({
  src: [
    {
      path: "../../fonts/lato/Lato/Lato-Light.ttf",
      weight: "300",
      style: "normal",
    },
    {
      path: "../../fonts/lato/Lato/Lato-Regular.ttf",
      weight: "400",
      style: "normal",
    },
    {
      path: "../../fonts/lato/Lato/Lato-Italic.ttf",
      weight: "400",
      style: "italic",
    },
    {
      path: "../../fonts/lato/Lato/Lato-Bold.ttf",
      weight: "700",
      style: "normal",
    },
  ],
  variable: "--font-lato",
});

export const metadata: Metadata = {
  title: "NextGen Salon — Premier Hair & Beauty Studio",
  description:
    "Refined, warm and quietly confident unisex hair, skin, makeup, and nail art studio in Bodakdev, Ahmedabad.",
};

export default function PrototypeV2Layout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div
      className={`${belgiano.variable} ${josefinSans.variable} ${lato.variable} proto-font-scope bg-proto-surface text-proto-on-surface font-proto-body antialiased selection:bg-proto-champagne-blush selection:text-proto-mulberry-wine`}
    >
      {children}
    </div>
  );
}
