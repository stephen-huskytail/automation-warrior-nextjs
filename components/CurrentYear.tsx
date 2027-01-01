"use client";

import { useEffect, useState } from "react";

// Footer copyright year (OPS-442). Server HTML shows the year passed in,
// then the browser switches to its current year after hydration. The first
// client render matches the server HTML (no React #418) and the year never goes stale.
export default function CurrentYear({ initial }: { initial: number }) {
  const [year, setYear] = useState(initial);
  useEffect(() => {
    setYear(new Date().getFullYear());
  }, []);
  return <>{year}</>;
}
