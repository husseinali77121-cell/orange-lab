"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";

const SUGGESTIONS = ["CBC", "سكر", "غدة", "فيتامين د", "صورة الدهون", "مزرعة بول"];

export function QuickSearch() {
  const router = useRouter();
  const [value, setValue] = useState("");

  function go(term: string) {
    const query = term.trim();
    router.push(query ? `/tests?q=${encodeURIComponent(query)}` : "/tests");
  }

  return (
    <div className="space-y-3">
      <form
        onSubmit={(event) => {
          event.preventDefault();
          go(value);
        }}
        className="card flex flex-col gap-3 sm:flex-row sm:items-center"
        role="search"
      >
        <label className="sr-only" htmlFor="quick-search">
          ابحث عن تحليل
        </label>
        <input
          id="quick-search"
          value={value}
          onChange={(event) => setValue(event.target.value)}
          className="field"
          placeholder="ابحث بالعربي أو الإنجليزي… (CBC، سكر، غدة، فيتامين د)"
          autoComplete="off"
          enterKeyHint="search"
        />
        <button type="submit" className="btn btn-primary sm:shrink-0">
          🔎 ابحث
        </button>
      </form>
      <div className="flex flex-wrap items-center gap-2 text-[13px] text-muted">
        <span className="font-semibold">بحث سريع:</span>
        {SUGGESTIONS.map((term) => (
          <button
            key={term}
            type="button"
            onClick={() => go(term)}
            className="rounded-full border border-line bg-white px-3 py-1 font-semibold text-ink transition hover:border-brand hover:text-brand-dark"
          >
            {term}
          </button>
        ))}
      </div>
    </div>
  );
}
