"use client";

import { useSearchParams } from "next/navigation";
import { Suspense } from "react";

import { TestsExplorer } from "@/components/TestsExplorer";
import type { TestItem } from "@/lib/content";

/**
 * The site is exported as static files, so the server cannot read search params.
 * The explorer reads its prefill (a search term, a category) from the URL in the
 * browser instead.
 */
function Inner({ tests }: { tests: TestItem[] }) {
  const params = useSearchParams();
  return (
    <TestsExplorer
      tests={tests}
      initialQuery={params.get("q") ?? ""}
      initialCategory={params.get("category") ?? ""}
    />
  );
}

export function TestsExplorerWithParams({ tests }: { tests: TestItem[] }) {
  return (
    <Suspense fallback={<TestsExplorer tests={tests} />}>
      <Inner tests={tests} />
    </Suspense>
  );
}
