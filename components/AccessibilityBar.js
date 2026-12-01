"use client";

import { useEffect, useState } from "react";

const SIZES = [
  { id: "", label: "A", name: "Testo normale" },
  { id: "text-lg", label: "A+", name: "Testo grande" },
  { id: "text-xl", label: "A++", name: "Testo molto grande" },
];

function load(key, fallback) {
  try {
    const v = window.localStorage.getItem(key);
    return v === null ? fallback : JSON.parse(v);
  } catch {
    return fallback;
  }
}
function save(key, value) {
  try {
    window.localStorage.setItem(key, JSON.stringify(value));
  } catch {
    /* il browser può bloccare la memoria locale: non è un problema */
  }
}

export default function AccessibilityBar() {
  const [size, setSize] = useState("");
  const [contrast, setContrast] = useState(false);

  useEffect(() => {
    setSize(load("pc-size", ""));
    setContrast(load("pc-contrast", false));
  }, []);

  useEffect(() => {
    const html = document.documentElement;
    html.classList.remove("text-lg", "text-xl");
    if (size) html.classList.add(size);
    html.classList.toggle("contrast", contrast);
    save("pc-size", size);
    save("pc-contrast", contrast);
  }, [size, contrast]);

  return (
    <div className="a11y" role="group" aria-label="Accessibilità">
      {SIZES.map((s) => (
        <button
          key={s.label}
          type="button"
          aria-pressed={size === s.id}
          aria-label={s.name}
          title={s.name}
          onClick={() => setSize(s.id)}
        >
          {s.label}
        </button>
      ))}
      <button
        type="button"
        aria-pressed={contrast}
        title="Alto contrasto"
        onClick={() => setContrast((c) => !c)}
      >
        ◐ Contrasto
      </button>
    </div>
  );
}
