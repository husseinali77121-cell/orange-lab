import Link from "next/link";

import { CurrentYear } from "@/components/CurrentYear";
import { Logo, PhoneIcon, WhatsAppIcon } from "@/components/Icons";
import { BOOKING_URL, DISCLAIMER, NAV_LINKS, SITE, WA, telLink, waLink } from "@/lib/site";

export function SiteFooter() {
  return (
    <footer className="border-t border-line bg-white">
      <div className="wrap grid gap-8 py-10 md:grid-cols-[1.4fr_1fr_1fr]">
        <div>
          <div className="flex items-center gap-2.5">
            <Logo className="size-11" />
            <span className="leading-tight">
              <span className="block text-[1.05rem] font-extrabold">Orange Lab</span>
              <span className="block text-[12px] font-semibold text-muted">معمل أورانج للتحاليل الطبية</span>
            </span>
          </div>
          <p className="mt-4 text-[14.5px] text-muted">
            📍 لاسيتيه مول – المحور المركزي – الحصري – 6 أكتوبر
            <br />
            {SITE.branch.landmarks} · {SITE.branch.entrance} · {SITE.branch.floor}
          </p>
          <p className="mt-3 text-[14px] font-semibold text-ink/80">
            🕘 السبت – الأربعاء: 9 ص – 10 م · الخميس والجمعة مغلق
            <br />
            🏠 السحب المنزلي بالحجز المسبق
          </p>
          <p className="mt-3 text-[15px] font-bold text-brand-dark">{SITE.slogan}</p>
        </div>

        <nav aria-label="روابط الموقع">
          <h2 className="text-base font-extrabold">روابط</h2>
          <ul className="mt-3 space-y-2 text-[15px] font-semibold text-muted">
            {NAV_LINKS.map((link) => (
              <li key={link.href}>
                <Link href={link.href} className="hover:text-brand-dark">
                  {link.label}
                </Link>
              </li>
            ))}
            <li>
              <a href={BOOKING_URL} className="hover:text-brand-dark">
                احجز موعد
              </a>
            </li>
            <li>
              <Link href="/privacy" className="hover:text-brand-dark">
                سياسة الخصوصية
              </Link>
            </li>
          </ul>
        </nav>

        <div>
          <h2 className="text-base font-extrabold">تواصل</h2>
          <ul className="mt-3 space-y-2.5 text-[15px] font-semibold">
            <li>
              <a
                href={telLink()}
                className="inline-flex items-center gap-2 text-ink hover:text-brand-dark"
                dir="ltr"
              >
                <PhoneIcon className="size-4 text-brand" />
                {SITE.phoneDisplay}
              </a>
            </li>
            <li>
              <a
                href={waLink(WA.general)}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 text-ink hover:text-wa"
              >
                <WhatsAppIcon className="size-4 text-wa" />
                واتساب
              </a>
            </li>
            <li>
              <a
                href={SITE.facebookUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 text-ink hover:text-brand-dark"
              >
                📘 فيسبوك
              </a>
            </li>
            <li>
              <a
                href={SITE.mapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 text-ink hover:text-brand-dark"
              >
                🗺️ جوجل ماب
              </a>
            </li>
            <li>
              <Link href="/reviews" className="inline-flex items-center gap-2 text-ink hover:text-brand-dark">
                ⭐ تقييمات العملاء
              </Link>
            </li>
          </ul>
        </div>
      </div>

      <div className="border-t border-line bg-cream">
        <div className="wrap space-y-2 py-5 pb-24 text-[12.5px] text-muted lg:pb-5">
          <p>{DISCLAIMER}</p>
          <p>
            © <CurrentYear builtIn={new Date().getFullYear()} /> Orange Lab – معمل أورانج للتحاليل الطبية. كل الحقوق محفوظة.
          </p>
        </div>
      </div>
    </footer>
  );
}
