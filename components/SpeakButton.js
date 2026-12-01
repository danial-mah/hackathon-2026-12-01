"use client";

import { useEffect, useState } from "react";

// Legge ad alta voce un testo con la sintesi vocale del browser (nessun servizio esterno).
export default function SpeakButton({ text, label = "Ascolta" }) {
  const [supported, setSupported] = useState(false);
  const [speaking, setSpeaking] = useState(false);

  useEffect(() => {
    setSupported(typeof window !== "undefined" && "speechSynthesis" in window);
    return () => {
      if (typeof window !== "undefined" && "speechSynthesis" in window) window.speechSynthesis.cancel();
    };
  }, []);

  if (!supported) return null;

  function toggle() {
    const synth = window.speechSynthesis;
    if (speaking) {
      synth.cancel();
      setSpeaking(false);
      return;
    }
    synth.cancel();
    const u = new SpeechSynthesisUtterance(text);
    u.lang = "it-IT";
    u.rate = 0.92;
    const voice = synth.getVoices().find((v) => v.lang && v.lang.startsWith("it"));
    if (voice) u.voice = voice;
    u.onend = () => setSpeaking(false);
    u.onerror = () => setSpeaking(false);
    setSpeaking(true);
    synth.speak(u);
  }

  return (
    <button type="button" className="btn secondary" onClick={toggle} aria-pressed={speaking}>
      {speaking ? "⏹ Ferma lettura" : `🔊 ${label}`}
    </button>
  );
}
