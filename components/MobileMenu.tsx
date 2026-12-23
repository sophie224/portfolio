"use client";

import { useEffect, useRef, useState } from "react";

type Props = { links: { href: string; label: string }[]; cv: string };

// Replaces the section links on screens too narrow for them.
export default function MobileMenu({ links, cv }: Props) {
  const [open, setOpen] = useState(false);
  const root = useRef<HTMLDivElement>(null);
  const button = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!open) return;
    function onKey(e: KeyboardEvent) {
      if (e.key !== "Escape") return;
      setOpen(false);
      button.current?.focus();
    }
    // Covers both a tap outside and tabbing out of the panel.
    function onLeave(e: Event) {
      if (!root.current?.contains(e.target as Node)) setOpen(false);
    }
    document.addEventListener("keydown", onKey);
    document.addEventListener("pointerdown", onLeave);
    document.addEventListener("focusin", onLeave);
    return () => {
      document.removeEventListener("keydown", onKey);
      document.removeEventListener("pointerdown", onLeave);
      document.removeEventListener("focusin", onLeave);
    };
  }, [open]);

  const close = () => setOpen(false);

  return (
    <div className={open ? "menu open" : "menu"} ref={root}>
      <button
        ref={button}
        aria-label={open ? "Close menu" : "Open menu"}
        aria-expanded={open}
        aria-controls="menu-panel"
        onClick={() => setOpen(!open)}
      >
        <svg viewBox="0 0 22 22" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" aria-hidden="true">
          <line className="l1" x1="2" x2="20" y1="7" y2="7" />
          <line className="l2" x1="2" x2="20" y1="15" y2="15" />
        </svg>
      </button>
      <nav className="panel" id="menu-panel" aria-label="Menu">
        {links.map((l) => (
          <a key={l.href} href={l.href} onClick={close}>{l.label}</a>
        ))}
        <a className="btn blue rec-only" href={cv} download onClick={close}>Download CV</a>
      </nav>
    </div>
  );
}
