"use client";

import { useEffect, useState } from "react";
import { getOpenState, type OpenState } from "@/lib/hours";

// The HTML is static. Only display time-sensitive labels after hydration.
export function useLiveHours() {
  const [state, setState] = useState<OpenState | null>(null);
  useEffect(() => {
    const refresh = () => setState(getOpenState());
    refresh();
    const timer = window.setInterval(refresh, 30000);
    document.addEventListener("visibilitychange", refresh);
    return () => {
      window.clearInterval(timer);
      document.removeEventListener("visibilitychange", refresh);
    };
  }, []);
  return state;
}

export function LiveHours() {
  const state = useLiveHours();
  if (!state) return <>مواعيد الفرع</>;
  return (
    <>
      <span className={`size-2 rounded-full ${state.isOpen ? "bg-wa" : "bg-brand"}`} aria-hidden="true" />
      {state.short}
    </>
  );
}
