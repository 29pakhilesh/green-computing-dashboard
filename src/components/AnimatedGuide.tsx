import { useEffect, useState } from "react";
import {
  AnimatePresence,
  motion,
  useMotionValue,
  useSpring,
  useTransform
} from "framer-motion";
import { HARDWARE_DB } from "../data/hardware";
import type { SectionKey } from "./Layout";

interface AnimatedGuideProps {
  message: string;
  activeSection: SectionKey;
  onNavigate: (section: SectionKey) => void;
}

const sections: { key: SectionKey; label: string }[] = [
  { key: "home", label: "Home" },
  { key: "calculator", label: "Calculator" },
  { key: "hardware", label: "Hardware" },
  { key: "compare", label: "Compare" },
  { key: "cases", label: "Case Studies" }
];

const SPRING = { stiffness: 90, damping: 22, mass: 0.85 };

function useScrollProgress() {
  const progress = useMotionValue(0);
  const smoothProgress = useSpring(progress, SPRING);

  useEffect(() => {
    const update = () => {
      const el = document.documentElement;
      const max = Math.max(1, el.scrollHeight - window.innerHeight);
      progress.set(Math.min(1, Math.max(0, window.scrollY / max)));
    };

    update();
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update, { passive: true });
    return () => {
      window.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
    };
  }, [progress]);

  return smoothProgress;
}

function GuideIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" aria-hidden className="text-brand-400">
      <path d="M12 3C7.03 3 3 7.03 3 12s4.03 9 9 9 9-4.03 9-9-4.03-9-9-9Z" stroke="currentColor" strokeWidth="1.75" />
      <path d="M12 8v5M12 16.5h.01" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" />
    </svg>
  );
}

export function AnimatedGuide({ message, activeSection, onNavigate }: AnimatedGuideProps) {
  const scrollProgress = useScrollProgress();
  const progressPercent = useTransform(scrollProgress, (v) => `${Math.round(v * 100)}%`);
  const progressWidth = useTransform(scrollProgress, (v) => `${v * 100}%`);
  const [displayMessage, setDisplayMessage] = useState(message);
  const [progressLabel, setProgressLabel] = useState("0%");

  useEffect(() => {
    const t = window.setTimeout(() => setDisplayMessage(message), 120);
    return () => window.clearTimeout(t);
  }, [message]);

  useEffect(() => {
    return progressPercent.on("change", (v) => setProgressLabel(v));
  }, [progressPercent]);

  return (
    <aside
      className="pointer-events-none fixed bottom-24 top-24 z-30 hidden w-[280px] xl:w-[300px] lg:block"
      style={{
        right: "max(1rem, calc((100vw - min(100vw, 1680px)) / 2 + 1rem))"
      }}
      aria-live="polite"
      aria-label="Section guide"
    >
      <div className="pointer-events-auto flex h-full flex-col gap-4 overflow-hidden">
        <div className="section-card flex min-h-0 flex-1 flex-col overflow-y-auto overscroll-contain">
          <div className="border-b border-slate-800/80 bg-slate-900/40 px-4 py-3">
            <div className="flex items-center gap-2.5">
              <div className="flex h-7 w-7 shrink-0 items-center justify-center rounded-lg border border-brand-500/25 bg-brand-500/10">
                <GuideIcon />
              </div>
              <div className="min-w-0">
                <p className="text-sm font-semibold text-slate-100">Section guide</p>
                <p className="text-sm text-slate-500">Fixed on screen</p>
              </div>
            </div>
          </div>

          <div className="px-4 py-3.5">
            <AnimatePresence mode="wait">
              <motion.p
                key={displayMessage}
                initial={{ opacity: 0, y: 4 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -4 }}
                transition={{ duration: 0.25, ease: "easeOut" }}
                className="text-base leading-relaxed text-slate-300"
              >
                {displayMessage}
              </motion.p>
            </AnimatePresence>
          </div>

          <div className="border-t border-slate-800/60 px-4 py-3">
            <p className="text-sm font-medium uppercase tracking-wider text-slate-500">
              Jump to section
            </p>
            <div className="mt-2 flex flex-col gap-1">
              {sections.map(({ key, label }) => (
                <button
                  key={key}
                  type="button"
                  onClick={() => onNavigate(key)}
                  className={`rounded-lg px-3 py-2.5 text-left text-sm font-medium transition-colors ${
                    activeSection === key
                      ? "bg-brand-500/15 text-brand-400"
                      : "text-slate-400 hover:bg-slate-800/60 hover:text-slate-200"
                  }`}
                >
                  {label}
                </button>
              ))}
            </div>
          </div>

          <div className="border-t border-slate-800/60 px-4 py-3">
            <div className="flex items-center justify-between gap-3">
              <span className="text-sm font-medium uppercase tracking-wider text-slate-500">
                Page progress
              </span>
              <span className="text-sm font-medium tabular-nums text-slate-400">
                {progressLabel}
              </span>
            </div>
            <div className="mt-2 h-1 overflow-hidden rounded-full bg-slate-800">
              <motion.div
                className="h-full rounded-full bg-gradient-to-r from-brand-500 to-accent-cyan"
                style={{ width: progressWidth }}
              />
            </div>
          </div>
        </div>

        <div className="section-card shrink-0 p-4">
          <p className="text-sm font-medium uppercase tracking-wider text-slate-500">
            At a glance
          </p>
          <dl className="mt-3 space-y-2.5">
            <div className="flex items-center justify-between gap-2 text-sm">
              <dt className="text-slate-500">Devices in DB</dt>
              <dd className="font-semibold text-slate-200">{HARDWARE_DB.length}</dd>
            </div>
            <div className="flex items-center justify-between gap-2 text-sm">
              <dt className="text-slate-500">Categories</dt>
              <dd className="font-semibold text-slate-200">5 types</dd>
            </div>
          </dl>
        </div>
      </div>
    </aside>
  );
}
