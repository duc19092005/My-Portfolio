import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "motion/react";

interface PreloaderProps {
  onComplete?: () => void;
}

const STATUS_STAGES = [
  { threshold: 0, label: "BOOTING PORTFOLIO KERNEL..." },
  { threshold: 30, label: "SYNCING DUC19092005/KLTN..." },
  { threshold: 62, label: "MOUNTING GALAXIAD-CINEMA-CORE..." },
  { threshold: 90, label: "CALIBRATING MOTION & TELEMETRY..." },
  { threshold: 100, label: "SYSTEM READY" },
];

export default function Preloader({ onComplete }: PreloaderProps) {
  const [progress, setProgress] = useState(0);
  const [done, setDone] = useState(false);

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (prefersReducedMotion) {
      setProgress(100);
      setDone(true);
      onComplete?.();
      return;
    }

    const duration = 1450;
    const start = performance.now();
    let frameId = 0;

    const tick = (now: number) => {
      const elapsed = now - start;
      const t = Math.min(elapsed / duration, 1);
      // Smooth easeOutCubic curve from 0 to 100
      const eased = 1 - Math.pow(1 - t, 3);
      const next = Math.min(100, Math.round(eased * 100));
      setProgress(next);

      if (t < 1) {
        frameId = window.requestAnimationFrame(tick);
      } else {
        window.setTimeout(() => {
          setDone(true);
          onComplete?.();
        }, 220);
      }
    };

    frameId = window.requestAnimationFrame(tick);

    return () => window.cancelAnimationFrame(frameId);
  }, [onComplete]);

  const currentStatus =
    [...STATUS_STAGES].reverse().find((stage) => progress >= stage.threshold)?.label ??
    STATUS_STAGES[0].label;

  return (
    <AnimatePresence>
      {!done && (
        <motion.div
          key="portfolio-preloader"
          initial={{ opacity: 1 }}
          exit={{
            opacity: 0,
            y: "-4%",
            transition: { duration: 0.5, ease: [0.16, 1, 0.3, 1] },
          }}
          className="fixed inset-0 z-[9990] flex flex-col items-center justify-center bg-bg text-fg px-6 select-none"
        >
          {/* Subtle looping grid backdrop */}
          <div className="bg-grid-loop absolute inset-0 opacity-40 pointer-events-none" />

          <div className="relative z-10 w-full max-w-md">
            <div className="flex items-center justify-between font-mono text-xs text-fg-subtle mb-3">
              <span className="tracking-widest uppercase">~/duc19092005</span>
              <span className="text-accent font-semibold">PORTFOLIO v2.0</span>
            </div>

            {/* Large Counter */}
            <div className="flex items-baseline justify-between mb-4">
              <span className="font-mono text-xs sm:text-sm text-fg-muted tracking-wider">
                {currentStatus}
              </span>
              <span className="font-mono text-4xl sm:text-5xl font-black tracking-tight text-fg tabular-nums">
                {String(progress).padStart(2, "0")}
                <span className="text-accent text-2xl sm:text-3xl">%</span>
              </span>
            </div>

            {/* Progress Track */}
            <div className="h-2 w-full rounded-full bg-bg-muted border border-border overflow-hidden">
              <motion.div
                className="h-full rounded-full bg-gradient-to-r from-accent via-sky-400 to-emerald-400"
                style={{ width: `${progress}%` }}
                transition={{ ease: "linear", duration: 0.05 }}
              />
            </div>

            {/* Bottom telemetry hint */}
            <div className="mt-4 flex items-center justify-between font-mono text-[11px] text-fg-subtle">
              <span>KLTN · GALAXIAD-CINEMA-CORE</span>
              <span>{progress < 100 ? "LOADING..." : "100%"}</span>
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
