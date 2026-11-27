import type { Metadata, Viewport } from "next";
import { Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";

const sans = Plus_Jakarta_Sans({
  subsets: ["latin"],
  variable: "--font-sans",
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
    <html lang="en-GB" className={sans.variable}>
      <body className="font-sans">{children}</body>
    </html>
  );
}
