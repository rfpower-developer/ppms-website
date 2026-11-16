import type { Metadata, Viewport } from "next";
import { Sora, IBM_Plex_Sans } from "next/font/google";
import "./globals.css";
import { site, doctor } from "@/content/site";

const sora = Sora({
  variable: "--font-sora",
  subsets: ["latin"],
  weight: ["500", "600"],
  display: "swap",
});

const plex = IBM_Plex_Sans({
  variable: "--font-plex",
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: {
    default: "PPMS: Ophthalmology practice management, designed by a doctor",
    template: "%s · PPMS",
  },
  description: site.description,
  applicationName: "PPMS",
  keywords: [
    "ophthalmology practice management software",
    "eye clinic software",
    "ophthalmic EMR",
    "eye hospital management system",
    "OPD queue management",
    "IOL records",
  ],
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    url: "/",
    siteName: "PPMS",
    locale: site.locale,
    title: "PPMS: See your practice clearly",
    description: site.description,
    images: [{ url: "/og-image.jpg", width: 1200, height: 630, alt: "A macro photograph of a human eye beside the words: See your practice clearly. PPMS for ophthalmology." }],
  },
  twitter: {
    card: "summary_large_image",
    title: "PPMS: See your practice clearly",
    description: site.description,
    images: ["/og-image.jpg"],
  },
  authors: [{ name: doctor.name }],
};

export const viewport: Viewport = {
  themeColor: "#e7e9e6",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${sora.variable} ${plex.variable}`}>
      <body>
        <noscript>
          <style>{`:root{--clarity:1}`}</style>
        </noscript>
        {children}
      </body>
    </html>
  );
}
