"use client";

import { useEffect, useState } from "react";

/** The HTML carries the year it was built in; the browser corrects it after New Year. */
export function CurrentYear({ builtIn }: { builtIn: number }) {
  const [year, setYear] = useState(builtIn);
  useEffect(() => {
    const refresh = () => setYear(new Date().getFullYear());
    refresh();
  }, []);
  return <>{year}</>;
}
