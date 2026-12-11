"use client";

import { useEffect, useState } from "react";

export default function PerfBadge() {
  const [stats, setStats] = useState<{ ms: number; kb: number } | null>(null);
  const [hidden, setHidden] = useState(false);

  // Step out of the way once the contact section scrolls into view,
  // so the badge never covers its buttons.
  useEffect(() => {
    const contact = document.getElementById("contact");
    if (!contact) return;
    const io = new IntersectionObserver(([entry]) => setHidden(entry.isIntersecting), { threshold: 0.15 });
    io.observe(contact);
    return () => io.disconnect();
  }, []);

  useEffect(() => {
    // "Visible in" = Largest Contentful Paint: when the main content appeared,
    // which is what a visitor actually waits for. Size = bytes really sent
    // over the network for this visit (cached files count as 0).
    let lcp = 0;
    const po = new PerformanceObserver((list) => {
      const entries = list.getEntries();
      lcp = entries[entries.length - 1].startTime;
    });
    po.observe({ type: "largest-contentful-paint", buffered: true });

    function measure() {
      po.disconnect();
      const nav = performance.getEntriesByType("navigation")[0] as PerformanceNavigationTiming | undefined;
      const ms = Math.round(lcp || nav?.domContentLoadedEventEnd || 0);
      const resources = performance.getEntriesByType("resource") as PerformanceResourceTiming[];
      const bytes = resources.reduce((sum, r) => sum + (r.transferSize || 0), nav?.transferSize || 0);
      setStats({ ms, kb: Math.round(bytes / 1024) });
    }
    if (document.readyState === "complete") setTimeout(measure, 50);
    else window.addEventListener("load", () => setTimeout(measure, 50), { once: true });
    return () => po.disconnect();
  }, []);

  return (
    <div className={hidden ? "perf is-hidden" : "perf"} aria-live="polite" aria-hidden={hidden}>
      {stats ? (
        <>
          ⚡ visible in <b>{stats.ms} ms</b>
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
