import type { Metadata } from "next";
import { SITE } from "./site";

export function sharing(path: string, title: string, description: string): Metadata {
  const root = SITE.url.replace(/\/+$/, "");
  const url = `${root}${path}/`;
  const image = `${root}/og.png`;
  const text = { title: path ? `${title} | معمل أورانج` : title, description };
  return {
    alternates: { canonical: url },
    openGraph: {
      ...text, url, type: "website", locale: "ar_EG", siteName: "معمل أورانج للتحاليل الطبية",
      images: [{ url: image, width: 1200, height: 630, alt: "معمل أورانج للتحاليل الطبية – لاسيتيه مول" }],
    },
    twitter: { ...text, card: "summary_large_image", images: [image] },
  };
}
