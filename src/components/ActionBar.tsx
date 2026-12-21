import Link from "next/link";

import { PhoneIcon, WhatsAppIcon } from "@/components/Icons";
import { WA, telLink, waLink } from "@/lib/site";

/** Sticky mobile action bar: WhatsApp / Book / Call. */
export function ActionBar() {
  return (
    <div className="fixed inset-x-0 bottom-0 z-30 border-t border-line bg-cream/95 px-2.5 pb-[max(0.6rem,env(safe-area-inset-bottom))] pt-2.5 backdrop-blur lg:hidden">
      <div className="mx-auto grid max-w-[560px] grid-cols-3 gap-2">
        <a
          href={waLink(WA.general)}
          target="_blank"
          rel="noopener noreferrer"
          className="btn btn-wa min-h-11 px-2 text-[13.5px]"
        >
          <WhatsAppIcon className="size-5" />
          واتساب
        </a>
        <Link href="/booking" className="btn btn-primary min-h-11 px-2 text-[13.5px]">
          احجز موعد
        </Link>
        <a href={telLink()} className="btn btn-light min-h-11 px-2 text-[13.5px]">
          <PhoneIcon className="size-4" />
          اتصال
        </a>
      </div>
    </div>
  );
}
