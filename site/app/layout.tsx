import type { Metadata } from "next";
import { Geist } from "next/font/google";
import "./globals.css";

// next/font self-hosts the font at build time, so no request goes to Google at runtime (DSGVO).
const geist = Geist({ variable: "--font-geist-sans", subsets: ["latin"] });

export const metadata: Metadata = {
  title: "Bautackt: Stempeln, Baustellenbericht, E-Rechnung für SHK-Betriebe",
  description:
    "Die Baustellen-App für SHK-Betriebe mit 1 bis 10 Leuten. Funktioniert auch im Keller ohne Netz.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="de" className={`${geist.variable} h-full antialiased`}>
      <body className="min-h-full flex flex-col bg-white text-slate-900">{children}</body>
    </html>
  );
}
