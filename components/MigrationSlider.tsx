"use client";

import { useState } from "react";

const ANGULAR = `@Component({
  selector: 'app-balance',
  template: \`
    <div class="balance">
      {{ balance$ | async | currency:'GEL' }}
    </div>\`
})
export class BalanceComponent {
  balance$ = this.wallet.getBalance();
  constructor(private wallet: WalletService) {}
}`;

const REACT = `export function Balance() {
  const { data } = useQuery({
    queryKey: ['balance'],
    queryFn: wallet.getBalance,
  });

  return (
    <div className="balance">
      {formatMoney(data, 'GEL')}
    </div>
  );
}`;

const MESSAGES = [
  "Still Angular. Customers are betting. No pressure.",
  "Rewriting one route at a time…",
  "Both frameworks live side by side. Nobody noticed.",
  "Almost there. Deleting old code feels amazing.",
  "Landed. 100% React + Next.js, zero downtime. 🎉",
];

export default function MigrationSlider() {
  const [v, setV] = useState(0);
  const message = MESSAGES[Math.min(4, Math.floor(v / 20.01))];

  return (
    <>
      <div className="sky" aria-hidden="true">
        <div className="track" />
        <div className="plane" style={{ left: `${v}%` }}>✈️</div>
        <span className="lbl">Angular · 2021</span>
        <span className="lbl r">React + Next.js · 2025</span>
      </div>
      <input
        type="range"
        min={0}
        max={100}
        value={v}
        onChange={(e) => setV(Number(e.target.value))}
        aria-label="Migration progress"
      />
      <div className="code">
        <pre className="ng">{ANGULAR}</pre>
        <pre className="re" style={{ clipPath: `inset(0 0 0 ${100 - v}%)` }}>{REACT}</pre>
        <div className="seam" style={{ left: `${100 - v}%`, opacity: v > 0 && v < 100 ? 1 : 0 }} />
      </div>
      <p className="status" aria-live="polite">{message}</p>
    </>
  );
}
