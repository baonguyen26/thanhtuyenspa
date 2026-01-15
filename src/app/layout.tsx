import type { Metadata } from "next";
import { Playfair_Display, Be_Vietnam_Pro, Allura, Poiret_One } from "next/font/google";
import "./globals.css";
import { BRAND_NAME, BRAND_TAGLINE } from "@/lib/constants";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";

const playfair = Playfair_Display({
  variable: "--font-playfair",
  subsets: ["latin", "vietnamese"],
  weight: ["400", "500", "600", "700", "800", "900"],
});

const beVietnam = Be_Vietnam_Pro({
  variable: "--font-be-vietnam",
  subsets: ["latin", "vietnamese"],
  weight: ["100", "200", "300", "400", "500", "600", "700", "800", "900"],
});

const allura = Allura({
  variable: "--font-allura",
  subsets: ["latin", "vietnamese"],
  weight: ["400"],
});

const poiretOne = Poiret_One({
  variable: "--font-poiret",
  subsets: ["latin", "latin-ext"],
  weight: ["400"],
});

export const metadata: Metadata = {
  title: {
    template: `%s | ${BRAND_NAME}`,
    default: `${BRAND_NAME} - ${BRAND_TAGLINE}`,
  },
  description: "Trải nghiệm dịch vụ chăm sóc sắc đẹp cao cấp tại Thanh Tuyền Spa & Beauty. Gội đầu dưỡng sinh, chăm sóc da, massage chuyên sâu.",
  keywords: ["spa", "beauty", "chăm sóc da", "gội đầu dưỡng sinh", "massage", "Thanh Tuyền Spa"],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="vi" className="scroll-smooth">
      <body
        className={`${playfair.variable} ${beVietnam.variable} ${allura.variable} ${poiretOne.variable} font-sans antialiased`}
      >
        <div className="noise-overlay" aria-hidden="true" />
        <div className="flex min-h-screen flex-col">
          {children}
        </div>
      </body>
    </html>
  );
}
