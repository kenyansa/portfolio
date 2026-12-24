import { useEffect, useState } from "react";

const counted = "visit-counted";

async function loadVisits(): Promise<number | null> {
  try {
    // Session storage lasts as long as the tab, so moving around or reloading counts once.
    const method = sessionStorage.getItem(counted) ? "GET" : "POST";
    const response = await fetch("/api/visits", { method });
    if (!response.ok) return null;
    sessionStorage.setItem(counted, "yes");
    const { visits } = (await response.json()) as { visits: number | null };
    return visits;
  } catch {
    return null;
  }
}

export function VisitCount() {
  const [visits, setVisits] = useState<number | null>(null);

  useEffect(() => {
    void loadVisits().then(setVisits);
  }, []);

  // The line keeps its height while empty, so nothing moves when the number arrives.
  return (
    <p className="mt-10 min-h-6 text-sm leading-6 text-on-band-soft tabular-nums">
      {visits !== null && `${visits.toLocaleString("en")} visits`}
    </p>
  );
}
