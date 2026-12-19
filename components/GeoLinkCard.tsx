"use client";

import { useEffect, useState } from "react";

// Adjarabet's sites only open in Georgia and Armenia. Visitors from there get a
// clickable card pointing at their country's site; everyone else sees the card
// without a link, so nobody lands on a "not available in your country" page.
const SITES: Record<string, string> = {
  GE: "https://www.adjarabet.com",
  AM: "https://www.adjarabet.am",
};

export default function GeoLinkCard({ className, children }: { className: string; children: React.ReactNode }) {
  const [href, setHref] = useState<string | null>(null);

  useEffect(() => {
    fetch("/api/country")
      .then((r) => r.json())
      .then(({ country }: { country: string | null }) => setHref(country ? SITES[country] ?? null : null))
      .catch(() => setHref(null));
  }, []);

  if (href) {
    return (
      <a className={className} href={href} target="_blank" rel="noopener">
        {children}
        <span className="live">Open the live site</span>
      </a>
    );
  }

  return (
    <div className={className}>
      {children}
      <span className="geo-note">Illustrations for now, screenshots coming soon. The live site opens in Georgia and Armenia only.</span>
    </div>
  );
}
