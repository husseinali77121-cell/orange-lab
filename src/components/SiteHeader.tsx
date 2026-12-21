"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";

import { Logo, PhoneIcon, WhatsAppIcon } from "@/components/Icons";
import type { OpenState } from "@/lib/hours";
import { NAV_LINKS, SITE, WA, telLink, waLink } from "@/lib/site";

const LINKS = NAV_LINKS.filter((link) => link.href !== "/");

export function SiteHeader({ openState }: { openState: OpenState }) {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);

  useEffect(() => {
    setOpen(false);
  }, [pathname]);

  const isActive = (href: string) =>
    href === "/" ? pathname === "/" : pathname === href || pathname.startsWith(`${href}/`);

  return (
    <header className="sticky top-0 z-40 border-b border-line bg-cream/95 backdrop-blur">
      <div className="hidden border-b border-line/60 bg-brand-soft/50 sm:block">
        <div className="wrap flex h-9 items-center justify-between gap-3 text-[12.5px] font-semibold text-ink/80">
          <span className="flex items-center gap-2">
            <span
              className={`size-2 rounded-full ${openState.isOpen ? "bg-wa" : "bg-brand"}`}
              aria-hidden="true"
            />
            {openState.short} · السبت–الأربعاء 9 ص–10 م
          </span>
          <span className="hidden md:inline">📍 لاسيتيه مول – الحصري – 6 أكتوبر</span>
          <a href={telLink()} className="inline-flex items-center gap-1.5 hover:text-brand-dark" dir="ltr">
            <PhoneIcon className="size-3.5" />
            {SITE.phoneDisplay}
          </a>
        </div>
      </div>

      <div className="wrap flex h-16 items-center gap-3">
        <Link href="/" className="flex items-center gap-2.5" aria-label="معمل أورانج – الصفحة الرئيسية">
          <Logo className="size-11 shrink-0" />
          <span className="leading-tight">
            <span className="block text-[1.05rem] font-extrabold text-ink">Orange Lab</span>
            <span className="hidden text-[11.5px] font-semibold text-muted min-[380px]:block">
              معمل أورانج للتحاليل الطبية
            </span>
          </span>
        </Link>

        <nav className="ms-auto hidden items-center gap-0.5 lg:flex" aria-label="القائمة الرئيسية">
          {LINKS.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className={`rounded-[10px] px-2.5 py-2 text-[14px] font-semibold transition ${
                isActive(link.href) ? "bg-brand-soft text-brand-dark" : "text-ink hover:bg-brand-soft/70"
              }`}
            >
              {link.label}
            </Link>
          ))}
        </nav>

        <div className="ms-auto hidden items-center gap-2 lg:ms-2 lg:flex">
          <Link href="/booking" className="btn btn-primary btn-sm whitespace-nowrap">
            احجز موعد
          </Link>
          <a
            href={waLink(WA.general)}
            target="_blank"
            rel="noopener noreferrer"
            className="btn btn-wa btn-sm"
            aria-label="تواصل معنا على واتساب"
          >
            <WhatsAppIcon className="size-5" />
          </a>
        </div>

        <button
          type="button"
          onClick={() => setOpen((value) => !value)}
          className="ms-auto grid size-11 place-items-center rounded-xl border border-line bg-white lg:hidden"
          aria-expanded={open}
          aria-controls="mobile-nav"
          aria-label={open ? "إغلاق القائمة" : "فتح القائمة"}
        >
          <span className="sr-only">القائمة</span>
          <span className="flex w-5 flex-col gap-[5px]" aria-hidden="true">
            <span
              className={`h-[2.5px] rounded-full bg-ink transition ${open ? "translate-y-[7.5px] rotate-45" : ""}`}
            />
            <span className={`h-[2.5px] rounded-full bg-ink transition ${open ? "opacity-0" : ""}`} />
            <span
              className={`h-[2.5px] rounded-full bg-ink transition ${open ? "-translate-y-[7.5px] -rotate-45" : ""}`}
            />
          </span>
        </button>
      </div>

      {open && (
        <nav
          id="mobile-nav"
          className="wrap grid gap-1 border-t border-line bg-white pb-4 pt-3 lg:hidden"
          aria-label="القائمة على الموبايل"
        >
          <Link
            href="/"
            className={`rounded-xl px-3 py-2.5 font-semibold ${isActive("/") ? "bg-brand-soft text-brand-dark" : "hover:bg-brand-soft/60"}`}
          >
            الرئيسية
          </Link>
          {LINKS.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className={`rounded-xl px-3 py-2.5 font-semibold ${
                isActive(link.href) ? "bg-brand-soft text-brand-dark" : "hover:bg-brand-soft/60"
              }`}
            >
              {link.label}
            </Link>
          ))}
          <div className="mt-2 grid grid-cols-2 gap-2">
            <Link href="/booking" className="btn btn-primary btn-sm">
              احجز موعد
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
          <p className="mt-2 px-1 text-[13px] font-semibold text-muted">
            🕘 السبت–الأربعاء 9 ص–10 م · الخميس والجمعة مغلق
          </p>
        </nav>
      )}
    </header>
  );
}
