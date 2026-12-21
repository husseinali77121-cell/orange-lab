"use client";

import { useSearchParams } from "next/navigation";
import { Suspense } from "react";

import { BookingForm } from "@/components/BookingForm";
import type { TestItem } from "@/lib/content";
import { cairoDateInputValue } from "@/lib/format";

/**
 * The site is exported as static files, so the server cannot read search params.
 * The form reads its prefill (the service type, the chosen tests) from the URL in
 * the browser instead. The fallback is the same form with no prefill, so the
 * exported HTML carries the whole page instead of an empty shell.
 */
function Inner({ tests }: { tests: TestItem[] }) {
  const params = useSearchParams();
  const typeParam = params.get("type");
  const initialSlugs = (params.get("tests") ?? "")
    .split(",")
    .map((slug) => slug.trim())
    .filter(Boolean);

  return (
    <BookingForm
      tests={tests}
      initialType={typeParam === "home" ? "home" : "lab"}
      initialSlugs={initialSlugs}
      minDate={cairoDateInputValue(0)}
      maxDate={cairoDateInputValue(60)}
    />
  );
}

export function BookingFormWithParams({ tests }: { tests: TestItem[] }) {
  return (
    <Suspense
      fallback={
        <BookingForm
          tests={tests}
          initialType="lab"
          initialSlugs={[]}
          minDate={cairoDateInputValue(0)}
          maxDate={cairoDateInputValue(60)}
        />
      }
    >
      <Inner tests={tests} />
    </Suspense>
  );
}
