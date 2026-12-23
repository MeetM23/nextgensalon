import type { Metadata } from "next";
import { Josefin_Sans } from "next/font/google";
import localFont from "next/font/local";
import CursorLabel from "@/components/site/CursorLabel";
import "./globals.css";

// Brand typefaces (Brand Guidelines p.10–12)
const belgiano = localFont({
  src: "../fonts/belgiano/belgiano-serif-2.ttf",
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
    { path: "../fonts/lato/Lato/Lato-Light.ttf", weight: "300", style: "normal" },
    { path: "../fonts/lato/Lato/Lato-Regular.ttf", weight: "400", style: "normal" },
    { path: "../fonts/lato/Lato/Lato-Italic.ttf", weight: "400", style: "italic" },
    { path: "../fonts/lato/Lato/Lato-Bold.ttf", weight: "700", style: "normal" },
  ],
  variable: "--font-lato",
});

export const metadata: Metadata = {
  title: "NextGen Salon — Hair, Skin, Bridal & Grooming | Bodakdev, Ahmedabad",
  description:
    "Hair, colour, skin, nails, bridal makeup and men's grooming under one roof in Bodakdev, Ahmedabad. Open daily, 10:00 AM to 8:30 PM.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${belgiano.variable} ${josefinSans.variable} ${lato.variable}`}
    >
      <body className="bg-brand-surface text-brand-on-surface font-brand-body antialiased selection:bg-brand-eucalyptus selection:text-brand-mulberry-wine">
        {children}
        <CursorLabel />
      </body>
    </html>
  );
}
