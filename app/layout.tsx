import type { Metadata, Viewport } from "next";
import { Playfair_Display, DM_Sans } from "next/font/google";
import StoreLayoutShell from "@/components/StoreLayoutShell";
import { Toaster } from "react-hot-toast";
import { STORE_INFO } from "@/lib/storeConfig";
import "@/styles/globals.css";

const playfair = Playfair_Display({
  subsets: ["latin"],
  variable: "--font-playfair",
  display: "swap",
});

const dmSans = DM_Sans({
  subsets: ["latin"],
  weight: ["300", "400", "500"],
  variable: "--font-dm-sans",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(STORE_INFO.siteUrl),
  title: {
    default: `${STORE_INFO.name} — ${STORE_INFO.tagline}`,
    template: `%s | ${STORE_INFO.name}`,
  },
  description: STORE_INFO.description,
  keywords: STORE_INFO.keywords,
  alternates: {
    canonical: "/",
  },
  openGraph: {
    type: "website",
    locale: "en_IN",
    url: "/",
    siteName: STORE_INFO.name,
    title: `${STORE_INFO.name} — ${STORE_INFO.tagline}`,
    description: STORE_INFO.description,
  },
  twitter: {
    card: "summary",
    title: `${STORE_INFO.name} — ${STORE_INFO.tagline}`,
    description: STORE_INFO.description,
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  maximumScale: 5,
  themeColor: "#FAF8F4",
};

const storeJsonLd = {
  "@context": "https://schema.org",
  "@type": ["Store", "ElectronicsStore"],
  "@id": `${STORE_INFO.siteUrl}/#store`,
  name: STORE_INFO.name,
  description: STORE_INFO.description,
  url: STORE_INFO.siteUrl,
  telephone: STORE_INFO.whatsapp,
  email: STORE_INFO.email,
  vatID: STORE_INFO.gstin,
  priceRange: "₹",
  sameAs: [STORE_INFO.instagram],
  hasMap: STORE_INFO.mapsLink,
  address: {
    "@type": "PostalAddress",
    streetAddress: STORE_INFO.structuredAddress.streetAddress,
    addressLocality: STORE_INFO.structuredAddress.addressLocality,
    addressRegion: STORE_INFO.structuredAddress.addressRegion,
    postalCode: STORE_INFO.structuredAddress.postalCode,
    addressCountry: STORE_INFO.structuredAddress.addressCountry,
  },
  geo: {
    "@type": "GeoCoordinates",
    latitude: STORE_INFO.geo.latitude,
    longitude: STORE_INFO.geo.longitude,
  },
  openingHoursSpecification: [
    {
      "@type": "OpeningHoursSpecification",
      dayOfWeek: [
        "Saturday",
        "Sunday",
        "Monday",
        "Tuesday",
        "Wednesday",
        "Thursday",
      ],
      opens: "11:30",
      closes: "22:30",
    },
    {
      "@type": "OpeningHoursSpecification",
      dayOfWeek: ["Friday"],
      opens: "15:30",
      closes: "22:30",
    },
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${playfair.variable} ${dmSans.variable}`}>
      <body
        className="bg-[var(--bg)] text-[var(--ink)] antialiased selection:bg-[var(--accent-soft)] selection:text-[var(--ink)]"
        style={{ backgroundColor: "#FAF8F4", color: "#1C1917" }}
      >
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(storeJsonLd) }}
        />
        <StoreLayoutShell>{children}</StoreLayoutShell>
        <Toaster
          position="bottom-center"
          toastOptions={{
            duration: 1400,
            style: {
              background: "#1C1917",
              color: "#FAF8F4",
              borderRadius: "0px",
              borderLeft: "3px solid #A64B2A",
              fontSize: "13px",
              fontFamily: "var(--font-dm-sans), sans-serif",
              padding: "10px 18px",
              boxShadow: "0 4px 12px rgba(28,25,23,0.12)",
            },
          }}
        />
      </body>
    </html>
  );
}
