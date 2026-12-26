import { useCallback, useEffect, useState } from "react";
import { motion, AnimatePresence } from "motion/react";

interface PreloaderProps {
  onComplete?: () => void;
}

interface GreetingItem {
  text: string;
  duration: number;
  isHero?: boolean;
}

const GREETINGS: GreetingItem[] = [
  { text: "Hello", duration: 450 },
  { text: "Привет", duration: 450 },
  { text: "こんにちは", duration: 450 },
  { text: "Xin chào", duration: 450, isHero: true },
];

export default function Preloader({ onComplete }: PreloaderProps) {
  const [index, setIndex] = useState(0);
  const [done, setDone] = useState(false);

  const finish = useCallback(() => {
    setDone(true);
    onComplete?.();
  }, [onComplete]);

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (prefersReducedMotion) {
      finish();
      return;
    }

    if (done) return;

    const current = GREETINGS[index];
    const timer = window.setTimeout(() => {
      if (index < GREETINGS.length - 1) {
        setIndex((prev) => prev + 1);
      } else {
        finish();
      }
    }, current.duration);

    return () => window.clearTimeout(timer);
  }, [index, done, finish]);

  const currentGreeting = GREETINGS[index];

  return (
    <AnimatePresence>
      {!done && (
        <motion.div
          key="portfolio-preloader"
          initial={{ y: 0 }}
          exit={{
            y: "-100%",
            transition: { duration: 0.65, ease: [0.76, 0, 0.24, 1] },
          }}
          onClick={finish}
          role="status"
          aria-live="polite"
          aria-label="Loading portfolio"
          className="fixed inset-0 z-[9990] flex flex-col items-center justify-center bg-bg text-fg overflow-hidden select-none cursor-pointer px-6"
        >
          {/* Ambient radial glow */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[34rem] h-[34rem] sm:w-[44rem] sm:h-[44rem] rounded-full blur-3xl opacity-25"
            style={{
              background:
                "radial-gradient(circle, var(--accent) 0%, transparent 65%)",
            }}
          />

          {/* 3D Stage */}
          <div className="preloader-3d-stage relative flex flex-col items-center justify-center w-full max-w-2xl h-64 sm:h-80">
            {/* Orbital Ring 1 */}
            <div
              aria-hidden="true"
              className="preloader-3d-preserve pointer-events-none absolute w-[260px] h-[260px] sm:w-[360px] sm:h-[360px] rounded-full border border-accent/40 preloader-orbit-1"
              style={{
                boxShadow: "0 0 24px color-mix(in srgb, var(--accent) 18%, transparent)",
              }}
            >
              <span
                className="absolute -top-1.5 left-1/2 -translate-x-1/2 w-3 h-3 rounded-full bg-accent"
                style={{
                  boxShadow:
                    "0 0 12px var(--accent), 0 0 24px color-mix(in srgb, var(--accent) 70%, transparent)",
                }}
              />
            </div>

            {/* Orbital Ring 2 */}
            <div
              aria-hidden="true"
              className="preloader-3d-preserve pointer-events-none absolute w-[320px] h-[320px] sm:w-[440px] sm:h-[440px] rounded-full border border-fg/15 preloader-orbit-2"
            />

            {/* 3D Prism-Flip Greeting Text */}
            <div className="preloader-3d-preserve relative z-10 flex flex-col items-center justify-center min-h-[100px] sm:min-h-[128px]">
              <AnimatePresence mode="wait">
                <motion.div
                  key={currentGreeting.text}
                  initial={{
                    rotateX: -72,
                    y: 26,
                    scale: 0.9,
                    opacity: 0,
                  }}
                  animate={{
                    rotateX: 0,
                    y: 0,
                    scale: 1,
                    opacity: 1,
                    transition: {
                      duration: currentGreeting.isHero ? 0.42 : 0.2,
                      ease: [0.22, 1, 0.36, 1],
                    },
                  }}
                  exit={{
                    rotateX: 72,
                    y: -24,
                    scale: 0.92,
                    opacity: 0,
                    transition: {
                      duration: 0.16,
                      ease: [0.55, 0, 1, 0.45],
                    },
                  }}
                  style={{ transformOrigin: "50% 50% -24px" }}
                  className="preloader-3d-preserve flex flex-col items-center"
                >
                  <span
                    className={
                      currentGreeting.isHero
                        ? "preloader-3d-text preloader-float-3d inline-block text-5xl sm:text-7xl md:text-8xl font-black tracking-tight text-fg leading-none"
                        : "inline-block text-4xl sm:text-6xl font-bold tracking-tight text-fg/85 leading-none"
                    }
                  >
                    {currentGreeting.text}
                  </span>

                  {currentGreeting.isHero && (
                    <motion.div
                      initial={{ scaleX: 0, opacity: 0 }}
                      animate={{ scaleX: 1, opacity: 1 }}
                      transition={{
                        delay: 0.12,
                        duration: 0.45,
                        ease: [0.22, 1, 0.36, 1],
                      }}
                      className="mt-4 h-1 w-28 sm:w-40 rounded-full bg-accent origin-center"
                      style={{
                        boxShadow:
                          "0 0 16px color-mix(in srgb, var(--accent) 65%, transparent)",
                      }}
                    />
                  )}
                </motion.div>
              </AnimatePresence>
            </div>
          </div>

          {/* Subtitle & Step Indicator */}
          <div className="relative z-10 mt-6 flex flex-col items-center gap-4">
            <motion.p
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.15, duration: 0.4 }}
              className="text-sm sm:text-base font-medium tracking-wide text-fg-muted"
            >
              Trần Anh Đức <span className="text-accent mx-1.5">·</span> Portfolio
            </motion.p>

            <div className="flex items-center gap-2" aria-hidden="true">
              {GREETINGS.map((item, i) => (
                <span
                  key={item.text}
                  className={`h-1.5 rounded-full transition-all duration-300 ${
                    i === index
                      ? "w-7 bg-accent"
                      : i < index
                        ? "w-2 bg-accent/50"
                        : "w-2 bg-fg/20"
                  }`}
                />
              ))}
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
