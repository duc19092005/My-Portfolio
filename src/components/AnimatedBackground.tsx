/**
 * Calm static architectural backdrop:
 * - Faint masked grid that gently fades toward the edges
 * - Soft top-center radial accent light (zero canvas/animation overhead)
 */
export default function AnimatedBackground() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-0 overflow-hidden select-none"
    >
      <div
        className="bg-grid-loop absolute inset-0 opacity-80 dark:opacity-70"
        style={{
          maskImage:
            "radial-gradient(ellipse 80% 60% at 50% 0%, #000 35%, transparent 100%)",
          WebkitMaskImage:
            "radial-gradient(ellipse 80% 60% at 50% 0%, #000 35%, transparent 100%)",
        }}
      />
      <div
        className="absolute -top-40 left-1/2 -translate-x-1/2 w-[56rem] h-[28rem] rounded-full opacity-[0.07] dark:opacity-[0.11] blur-3xl"
        style={{
          background: "radial-gradient(circle, var(--accent) 0%, transparent 70%)",
        }}
      />
    </div>
  );
}
