import type { Metadata, Viewport } from "next";
import type { ReactNode } from "react";

import { ActionBar } from "@/components/ActionBar";
import { SiteFooter } from "@/components/SiteFooter";
import { SiteHeader } from "@/components/SiteHeader";
import { getOpenState } from "@/lib/hours";
import { SITE, asset } from "@/lib/site";
import "./globals.css";


const TITLE = "معمل تحاليل في 6 أكتوبر والحصري | معمل أورانج";
const DESCRIPTION =
  "معمل أورانج للتحاليل الطبية في الحصري، 6 أكتوبر. تحاليل دم وسكر وهرمونات وفيتامينات، مع خدمة سحب عينات منزلي في أكتوبر والشيخ زايد. احجز موعدك أونلاين أو على واتساب 01032847185.";

export const metadata: Metadata = {
  metadataBase: new URL(SITE.url),
  title: {
    default: TITLE,
    template: "%s | معمل أورانج",
  },
  description: DESCRIPTION,
  keywords: [
    "معمل تحاليل في 6 أكتوبر",
    "معمل تحاليل الحصري",
    "سحب عينات منزلي 6 أكتوبر",
    "معمل أورانج",
    "Orange Lab",
    "لاسيتيه مول",
    "تحليل CBC",
    "السكر التراكمي",
    "الشيخ زايد",
  ],
  applicationName: "Orange Lab",
  alternates: { canonical: "/" },
  icons: {
    icon: [{ url: asset("/favicon.svg"), type: "image/svg+xml" }],
    shortcut: asset("/favicon.svg"),
    apple: asset("/og.png"),
  },
  openGraph: {
    type: "website",
    locale: "ar_EG",
    siteName: "معمل أورانج للتحاليل الطبية",
    title: TITLE,
    description: DESCRIPTION,
    url: "/",
    images: [{ url: asset("/og.png"), width: 1200, height: 630, alt: "معمل أورانج للتحاليل الطبية – لاسيتيه مول" }],
  },
  twitter: {
    card: "summary_large_image",
    title: TITLE,
    description: DESCRIPTION,
    images: [asset("/og.png")],
  },
  robots: { index: true, follow: true },
  formatDetection: { telephone: true, address: true },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#F26B1D",
};

const structuredData = {
  "@context": "https://schema.org",
  "@type": ["MedicalBusiness", "DiagnosticLab"],
  "@id": `${SITE.url}#lab`,
  name: "Orange Lab - معمل أورانج لتحاليل طبية دقيقة",
  alternateName: ["معمل أورانج للتحاليل الطبية", "Orange Lab La Cité"],
  url: SITE.url,
  image: [`${SITE.url}/img/reception.webp`, `${SITE.url}/img/street-sign.webp`, `${SITE.url}/og.png`],
  logo: `${SITE.url}/og.png`,
  telephone: "+201032847185",
  slogan: SITE.slogan,
  address: {
    "@type": "PostalAddress",
    streetAddress:
      "لاسيتيه مول، المحور المركزي، الحصري – بجوار خير زمان وصيدلية العزبي، أعلى تاكي والراضي للمكسرات، مدخل العمارة خلف الراضي، الدور الأول",
    addressLocality: "قسم أول 6 أكتوبر",
    addressRegion: "الجيزة",
    postalCode: "12564",
    addressCountry: "EG",
  },
  hasMap: SITE.mapsUrl,
  geo: { "@type": "GeoCoordinates", latitude: SITE.geo.lat, longitude: SITE.geo.lng },
  openingHoursSpecification: [
    {
      "@type": "OpeningHoursSpecification",
      dayOfWeek: ["Saturday", "Sunday", "Monday", "Tuesday", "Wednesday"],
      opens: "09:00",
      closes: "22:00",
    },
  ],
  areaServed: ["مدينة 6 أكتوبر", "المتميز", "غرب سوميد", "الشيخ زايد", "الحصري"],
  sameAs: [SITE.facebookUrl, SITE.mapsUrl],
  availableService: [
    { "@type": "MedicalTest", name: "تحاليل دم وسكر وهرمونات وفيتامينات" },
    { "@type": "MedicalTest", name: "سحب عينات منزلي بالحجز" },
  ],
};

export default function RootLayout({ children }: { children: ReactNode }) {
  const openState = getOpenState();

  return (
    <html lang="ar" dir="rtl">
      <body className="antialiased">
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:fixed focus:start-3 focus:top-3 focus:z-[60] focus:rounded-xl focus:bg-white focus:px-4 focus:py-2 focus:font-bold focus:text-brand-dark focus:shadow-lg"
        >
          تخطي إلى المحتوى
        </a>
        <SiteHeader openState={openState} />
        <main id="main">{children}</main>
        <SiteFooter />
        <ActionBar />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
        />
      </body>
    </html>
  );
}
