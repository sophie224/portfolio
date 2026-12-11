"use client";

import { useState } from "react";

type Mode = "recruiter" | "engineer";

export default function ModeToggle() {
  const [mode, setMode] = useState<Mode>("recruiter");

  function choose(next: Mode) {
    setMode(next);
    document.body.classList.remove("mode-recruiter", "mode-engineer");
    document.body.classList.add(`mode-${next}`);
  }

  return (
    <div className="pill" role="group" aria-label="View mode">
      <button aria-pressed={mode === "recruiter"} onClick={() => choose("recruiter")}>
        👀 <span>Recruiter</span>
      </button>
      <button aria-pressed={mode === "engineer"} onClick={() => choose("engineer")}>
        🛠 <span>Engineer</span>
      </button>
    </div>
  );
}
