import { useEffect, useState } from "react";

interface VoiceNarratorProps {
  text: string;
}

export function VoiceNarrator({ text }: VoiceNarratorProps) {
  const [enabled, setEnabled] = useState(false);
  const [supported, setSupported] = useState(false);

  useEffect(() => {
    if (typeof window !== "undefined" && "speechSynthesis" in window) {
      setSupported(true);
    }
  }, []);

  useEffect(() => {
    if (!enabled || !supported) return;
    if (typeof window === "undefined") return;

    const synth = window.speechSynthesis;
    synth.cancel();
    const utterance = new SpeechSynthesisUtterance(text);
    utterance.rate = 1.05;
    utterance.pitch = 1;
    synth.speak(utterance);

    return () => synth.cancel();
  }, [enabled, supported, text]);

  if (!supported) {
    return null;
  }

  return (
    <button
      type="button"
      onClick={() => setEnabled((v) => !v)}
      className={`btn-secondary !rounded-xl !px-3 !py-2 text-sm ${
        enabled ? "!border-brand-500/50 !text-brand-400" : ""
      }`}
      aria-pressed={enabled}
    >
      <span>{enabled ? "Voice on" : "Voice off"}</span>
    </button>
  );
}

