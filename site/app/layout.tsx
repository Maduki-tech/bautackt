import type { Metadata } from "next";
import { Archivo } from "next/font/google";
import { SITE_URL } from "../lib/config";
import "./globals.css";

// next/font self-hosts the font at build time, so no request goes to Google at runtime (DSGVO).
const archivo = Archivo({ variable: "--font-archivo", subsets: ["latin"], weight: ["400", "500", "600", "700", "800"] });

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: "Bautackt: Stempeln, Baustellenbericht, E-Rechnung für SHK-Betriebe",
  description:
    "Stempeln, Bericht und geprüfte E-Rechnung noch beim Kunden. Für SHK-Betriebe mit 1 bis 10 Leuten, auch im Keller ohne Netz.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="de" className={`${archivo.variable} h-full antialiased`}>
      <body className="flex min-h-full flex-col bg-white font-sans text-ink">{children}</body>
    </html>
  );
}
