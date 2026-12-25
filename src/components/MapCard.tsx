"use client";

import { useState } from "react";

import { FULL_ADDRESS, SITE } from "@/lib/site";

export function MapCard() {
  const [loaded, setLoaded] = useState(false);
  const [copied, setCopied] = useState(false);

  async function copyAddress() {
    const text = `${FULL_ADDRESS}\n${SITE.mapsUrl}`;
    try {
      if (navigator.clipboard) {
        await navigator.clipboard.writeText(text);
      } else {
        window.prompt("انسخ العنوان:", text);
        return;
      }
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2200);
    } catch {
      window.prompt("انسخ العنوان:", text);
    }
  }

  async function shareLocation() {
    const payload = {
      title: "معمل أورانج – لاسيتيه مول",
      text: FULL_ADDRESS,
      url: SITE.mapsUrl,
    };
    if (typeof navigator.share === "function") {
      try {
        await navigator.share(payload);
        return;
      } catch (error) {
        if (error instanceof Error && error.name === "AbortError") return; // closed the share list on purpose
      }
    }
    window.open(`https://wa.me/?text=${encodeURIComponent(`${payload.text}\n${payload.url}`)}`, "_blank");
  }

  return (
    <div className="space-y-3">
      <div className="map-frame relative aspect-[16/10] overflow-hidden rounded-card border border-line bg-brand-soft">
        {loaded ? (
          <iframe
            src={SITE.mapsEmbedUrl}
            title="خريطة معمل أورانج – لاسيتيه مول، الحصري، 6 أكتوبر"
            loading="lazy"
            allowFullScreen
            referrerPolicy="no-referrer-when-downgrade"
          />
        ) : (
          <div className="absolute inset-0 grid place-items-center p-6 text-center">
            <div className="space-y-2.5">
              <span className="block text-4xl" aria-hidden="true">
                🗺️
              </span>
              <p className="text-lg font-extrabold">خريطة الفرع</p>
              <button type="button" onClick={() => setLoaded(true)} className="btn btn-primary btn-sm">
                اعرض الخريطة
              </button>
              <p className="text-[12.5px] text-muted">الخريطة بتتحمّل من Google Maps عند الطلب للحفاظ على سرعة الموقع.</p>
            </div>
          </div>
        )}
      </div>

      <div className="flex flex-wrap gap-2">
        <a
          href={SITE.mapsUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="btn btn-primary btn-sm"
        >
          🗺️ افتح الاتجاهات
        </a>
        <button type="button" onClick={copyAddress} className="btn btn-light btn-sm">
          {copied ? "✅ تم النسخ" : "📋 نسخ العنوان"}
        </button>
        <button type="button" onClick={shareLocation} className="btn btn-light btn-sm">
          🔗 مشاركة الموقع
        </button>
      </div>
    </div>
  );
}
