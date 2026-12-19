"use client";

import { useEffect, useRef, useState } from "react";

const ANGULAR = `@Component({
  selector: 'app-balance',
  template: \`
    <div class="balance">
      {{ balance$ | async }}
    </div>\`
})
export class BalanceComponent {
  balance$ = this.wallet.getBalance();
  constructor(
    private wallet: WalletService
  ) {}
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
  "Still Angular. Big codebase. No pressure.",
  "Rewriting one route at a time…",
  "Angular and React, side by side for a while.",
  "Almost there. Deleting old code feels amazing.",
];
const LANDED = "Landed. 100% React and Next.js.";

// The arc is a half circle in viewBox units.
const CX = 480;
const CY = 484;
const R = 396;
const ARC = `M${CX - R} ${CY}a${R} ${R} 0 0 1 ${R * 2} 0`;

const KEY_STEPS: Record<string, number> = {
  ArrowRight: 5, ArrowUp: 5, ArrowLeft: -5, ArrowDown: -5, PageUp: 20, PageDown: -20, Home: -100, End: 100,
};

export default function MigrationSlider() {
  const svg = useRef<SVGSVGElement>(null);
  const [v, setV] = useState(55);
  const [dragging, setDragging] = useState(false);

  // On phones both code samples share one column, so start with Angular only.
  useEffect(() => {
    if (window.matchMedia("(max-width: 767px)").matches) setV(0);
  }, []);

  const move = (next: number) => setV(Math.max(0, Math.min(100, next)));

  function drag(e: React.PointerEvent) {
    const matrix = svg.current?.getScreenCTM();
    if (!dragging || !matrix) return;
    const p = new DOMPoint(e.clientX, e.clientY).matrixTransform(matrix.inverse());
    // Below the arc's feet, snap to the nearest end.
    const angle = p.y > CY ? (p.x < CX ? 0 : Math.PI) : Math.atan2(CY - p.y, CX - p.x);
    move((angle / Math.PI) * 100);
  }

  function onKeyDown(e: React.KeyboardEvent) {
    const step = KEY_STEPS[e.key];
    if (!step) return;
    e.preventDefault();
    move(v + step);
  }

  const message = v >= 99 ? LANDED : MESSAGES[Math.floor(v / 25)];
  const angle = Math.PI * (1 + v / 100);
  // Rounded so the server and the browser print the same string.
  const x = (CX + R * Math.cos(angle)).toFixed(2);
  const y = (CY + R * Math.sin(angle)).toFixed(2);

  return (
    <>
      <div className="arcbox">
        <svg ref={svg} viewBox="0 0 960 490">
          <defs>
            <linearGradient id="arc-progress">
              <stop stopColor="#2000EA" />
              <stop offset=".5" stopColor="#5B45D6" />
              <stop offset="1" stopColor="#C4BBF6" />
            </linearGradient>
          </defs>
          <g fill="none" strokeWidth="88">
            <path d={ARC} stroke="#9E92E7" strokeOpacity=".2" />
            <path d={ARC} pathLength={1} stroke="url(#arc-progress)" strokeDasharray={`${v / 100} 2`} />
          </g>
          <g
            id="knob"
            tabIndex={0}
            role="slider"
            aria-label="Migration progress"
            aria-valuemin={0}
            aria-valuemax={100}
            aria-valuenow={Math.round(v)}
            aria-valuetext={message}
            transform={`translate(${x} ${y}) rotate(${(v * 1.8).toFixed(2)})`}
            onPointerDown={(e) => {
              e.currentTarget.setPointerCapture(e.pointerId);
              setDragging(true);
            }}
            onPointerMove={drag}
            onPointerUp={() => setDragging(false)}
            onPointerCancel={() => setDragging(false)}
            onKeyDown={onKeyDown}
          >
            <circle r="68" fill="transparent" />
            <circle r="48" fill="#fff" />
            <path transform="scale(2.1) translate(-12 -12)" fill="#2000EA" d="M21 16v-2l-8-5V3.5c0-.83-.67-1.5-1.5-1.5S10 2.67 10 3.5V9l-8 5v2l8-2.5V19l-2 1.5V22l3.5-1 3.5 1v-1.5L13 19v-5.5l8 2.5z" />
          </g>
        </svg>
        <div className="in">
          <h2>The big rewrite</h2>
          <p>
            At Adjarabet we moved the whole platform from Angular to React and Next.js, one piece at a time. Drag the
            plane to run the migration yourself.
          </p>
        </div>
      </div>
      <div className="feet">
        <div>Angular, 2021</div>
        <span aria-live="polite">{message}</span>
        <div>React and Next.js, 2025</div>
      </div>
      <div className="codes">
        <pre className="ng">{ANGULAR}</pre>
        <pre className="re" style={{ clipPath: `inset(0 0 0 ${100 - v}%)` }}>{REACT}</pre>
      </div>
    </>
  );
}
