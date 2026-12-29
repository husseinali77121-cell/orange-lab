import type { Metadata } from "next";
import Link from "next/link";

import { WhatsAppIcon } from "@/components/Icons";
import { WA, waLink } from "@/lib/site";

// Next adds its own noindex to this page; the layout's robots, canonical and share tags are the home page's.
export const metadata: Metadata = {
  title: "الصفحة مش موجودة",
  description: "الصفحة اللي بتدور عليها مش موجودة على موقع معمل أورانج.",
  robots: null,
  alternates: null,
  openGraph: null,
  twitter: null,
};

export default function NotFound() {
  return (
    <section className="hero-bg">
      <div className="wrap grid min-h-[60vh] place-items-center py-16">
        <div className="card max-w-lg space-y-4 text-center">
          <p className="text-5xl" aria-hidden="true">
            🧡
          </p>
          <p className="eyebrow">خطأ 404</p>
          <h1 className="text-2xl font-extrabold sm:text-3xl">الصفحة اللي بتدور عليها مش موجودة</h1>
          <p className="text-[14.5px] text-muted">
            يبدو إن الرابط اتغير أو الصفحة اتشالت. تقدر ترجع للرئيسية، أو تشوف دليل التحاليل، أو تبعت
            لنا على واتساب ونساعدك.
          </p>
          <div className="flex flex-wrap justify-center gap-2.5">
            <Link href="/" className="btn btn-primary btn-sm">
              الصفحة الرئيسية
            </Link>
            <Link href="/tests" className="btn btn-light btn-sm">
              دليل التحاليل
            </Link>
            <a
              href={waLink(WA.general)}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-wa btn-sm"
            >
              <WhatsAppIcon className="size-5" />
              واتساب
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
