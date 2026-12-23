"use client";

import { useEffect, useRef } from "react";
import SiteIllustration from "@/components/SiteIllustration";

const OUT = "cubic-bezier(.22,1,.36,1)";

// One four-second story per visit to the card: both windows rise, the odds change
// on both sites at once, one is picked, and a deposit goes through. It does not
// loop, so it never competes with the text. With reduced motion nothing moves.
function buildStory(card: Element): Animation[] {
  const all: Animation[] = [];
  const add = (target: Element | null, frames: PropertyIndexedKeyframes, options: KeyframeAnimationOptions) => {
    if (!target) return;
    const a = target.animate(frames, { easing: OUT, fill: "both", ...options });
    a.pause();
    all.push(a);
  };

  add(card.querySelector(".arch path"), { strokeDashoffset: [1, 0] }, { duration: 1100 });
  add(card.querySelector(".b2"), { transform: ["translateY(100%)", "none"] }, { duration: 800 });
  add(card.querySelector(".b1"), { transform: ["translateY(100%)", "none"] }, { duration: 700, delay: 110 });

  card.querySelectorAll(".br").forEach((site) => {
    const q = (s: string) => site.querySelector(s);

    for (const [cell, delay] of [[".roll-1", 1000], [".roll-0", 1350], [".roll-2", 1900]] as const) {
      add(q(`${cell} .old`), { transform: ["none", "translateY(-110%)"], opacity: [1, 0] }, { duration: 320, delay });
      add(q(`${cell} .new`), { transform: ["translateY(110%)", "none"], opacity: [0, 1] }, { duration: 320, delay });
      add(q(cell), { backgroundColor: ["#ece9fb", "#9e92e7", "#ece9fb"] }, { duration: 900, delay, fill: "none" });
    }
    add(q(".roll-1"), { backgroundColor: ["#ece9fb", "#2000ea"], color: ["#2000ea", "#fff"] }, { duration: 200, delay: 2500, fill: "forwards" });

    add(q(".dep"), { transform: ["none", "scale(.97)", "none"] }, { duration: 260, delay: 2850, fill: "none" });
    add(q(".fill"), { transform: ["scaleX(0)", "scaleX(1)"] }, { duration: 850, delay: 2950, easing: "cubic-bezier(.65,0,.35,1)" });
    add(q(".lb"), { opacity: [1, 0], transform: ["none", "translateY(-8px)"] }, { duration: 200, delay: 3700 });
    add(q(".ok"), { opacity: [0, 1], transform: ["translateY(8px)", "none"] }, { duration: 260, delay: 3760 });
    add(q(".ok path"), { strokeDashoffset: [1, 0] }, { duration: 300, delay: 3850 });
  });
  return all;
}

export default function AdjarabetMocks() {
  const root = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const card = root.current?.closest(".adj");
    // The arch sits behind the windows and never moves, so it is a steady thing to observe.
    const arch = card?.querySelector(".arch");
    if (!card || !arch || matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    let story: Animation[] = [];
    const clear = () => story.forEach((a) => a.cancel());
    const io = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) {
          // Out of view: rewind to the first frame, ready for the next visit.
          clear();
          story = buildStory(card);
        } else if (entry.intersectionRatio >= 0.3) {
          if (!story.length) story = buildStory(card);
          story.forEach((a) => a.playState === "paused" && a.play());
        }
      },
      { threshold: [0, 0.3] },
    );
    io.observe(arch);
    return () => {
      io.disconnect();
      clear();
    };
  }, []);

  return (
    <div className="mocks" ref={root}>
      <SiteIllustration className="b1" domain="adjarabet.com" country="Georgia" />
      <SiteIllustration className="b2" domain="adjarabet.am" country="Armenia" />
    </div>
  );
}
