import type { Metadata, Viewport } from "next";
import { Plus_Jakarta_Sans, JetBrains_Mono } from "next/font/google";
import "./globals.css";

const sans = Plus_Jakarta_Sans({
  subsets: ["latin"],
  variable: "--font-sans",
  display: "swap",
});

const mono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-mono",
  weight: ["400", "500"],
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://avad.biz"),
  title: "Advance Voice & Data — Business Voice, Connectivity & IT | Haslemere",
  description:
    "Haslemere-based managed service provider delivering business VoIP, connectivity, networking and managed IT for local organisations. Call 01428 778899 for a free quotation.",
  icons: { icon: "/Aavd-Logo-Large.png" },
  openGraph: {
    title: "Advance Voice & Data",
    description: "Smart Data. Clear Voice. Stronger Connections.",
    url: "https://avad.biz",
    siteName: "Advance Voice & Data",
    locale: "en_GB",
    type: "website",
  },
};

export const viewport: Viewport = {
  themeColor: "#0F2942",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en-GB" className={`${sans.variable} ${mono.variable}`}>
      <body className="font-sans">{children}</body>
    </html>
  );
}
