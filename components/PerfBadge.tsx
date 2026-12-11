"use client";

import { useEffect, useState } from "react";

export default function PerfBadge() {
  const [stats, setStats] = useState<{ ms: number; kb: number } | null>(null);

  useEffect(() => {
    function measure() {
      const nav = performance.getEntriesByType("navigation")[0] as PerformanceNavigationTiming | undefined;
      const ms = nav ? Math.round(nav.loadEventEnd || nav.domContentLoadedEventEnd) : 0;
      const resources = performance.getEntriesByType("resource") as PerformanceResourceTiming[];
      const bytes = resources.reduce((sum, r) => sum + (r.transferSize || 0), nav?.transferSize || 0);
      setStats({ ms, kb: Math.round(bytes / 1024) });
    }
    if (document.readyState === "complete") setTimeout(measure, 50);
    else window.addEventListener("load", () => setTimeout(measure, 50), { once: true });
  }, []);

  return (
    <div className="perf" aria-live="polite">
      {stats ? (
        <>
          ⚡ loaded in <b>{stats.ms} ms</b>
          {stats.kb > 0 && (
            <>
              {" · "}
              <b>{stats.kb} KB</b>
            </>
          )}
          <br />
          yes, I measure this stuff
        </>
      ) : (
        "⚡ measuring…"
      )}
    </div>
  );
}
