import type { Metadata, Viewport } from "next";
import { Sora, IBM_Plex_Sans } from "next/font/google";
import "./globals.css";
import { site, doctor } from "@/content/site";
import { Analytics } from "@/components/Analytics";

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
    default: site.title,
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
    title: site.ogTitle,
    description: site.ogDescription,
    images: [{ url: "/assets/og-image.jpg", width: 1200, height: 630, alt: "A macro photograph of a human eye beside the words: See your practice clearly. PPMS for ophthalmology." }],
  },
  twitter: {
    card: "summary_large_image",
    title: site.ogTitle,
    description: site.ogDescription,
    images: ["/assets/og-image.jpg"],
  },
  authors: [{ name: doctor.name }],
  other: { "geo.region": "IN-KA", "geo.placename": "Bengaluru", "content-language": "en-IN" },
  // Icons live under /assets (not the app/ file convention) so they don't collide with the
  // PPMS app's own /favicon.ico when both share ppmsai.com.
  icons: {
    icon: [
      { url: "/assets/favicon.ico", sizes: "48x48" },
      { url: "/assets/icon.png", type: "image/png", sizes: "512x512" },
    ],
    apple: [{ url: "/assets/apple-icon.png", sizes: "180x180" }],
  },
};

export const viewport: Viewport = {
  themeColor: "#f8fafc",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en-IN" className={`${sora.variable} ${plex.variable}`}>
      <body>
        <noscript>
          <style>{`:root{--clarity:1}`}</style>
        </noscript>
        {children}
        <Analytics />
      </body>
    </html>
  );
}
