import { useEffect, useRef } from "react";
import { motion } from "motion/react";

interface Particle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  radius: number;
  phase: number;
  speed: number;
}

/**
 * Full-viewport repeating/looping background layer combining:
 * 1. Seamless infinite drifting architectural grid
 * 2. Slow-orbiting ambient gradientauras
 * 3. 60fps Canvas telemetry wave & connected particle field
 */
export default function AnimatedBackground() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (prefersReducedMotion) return;

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let animationFrameId = 0;
    let width = window.innerWidth;
    let height = window.innerHeight;
    let dpr = Math.min(window.devicePixelRatio || 1, 2);

    const resize = () => {
      width = window.innerWidth;
      height = window.innerHeight;
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = width * dpr;
      canvas.height = height * dpr;
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    resize();
    window.addEventListener("resize", resize);

    const particleCount = Math.min(38, Math.max(18, Math.floor(width / 42)));
    const particles: Particle[] = Array.from({ length: particleCount }, (_, i) => ({
      x: (width / particleCount) * i + Math.random() * 40,
      y: Math.random() * height,
      vx: (Math.random() - 0.5) * 0.28 + 0.12,
      vy: (Math.random() - 0.5) * 0.22,
      radius: Math.random() * 1.6 + 0.8,
      phase: Math.random() * Math.PI * 2,
      speed: 0.008 + Math.random() * 0.01,
    }));

    const isDark = () => document.documentElement.classList.contains("dark");
    let tick = 0;

    const render = () => {
      tick += 0.012;
      ctx.clearRect(0, 0, width, height);

      const dark = isDark();
      const accentRgb = dark ? "6, 182, 212" : "8, 145, 178";
      const secondaryRgb = dark ? "16, 185, 129" : "5, 150, 105";

      // 1. Looping sine-wave telemetry ribbons
      const waves = [
        { amp: 26, freq: 0.0032, speed: 1.0, yRatio: 0.28, alpha: dark ? 0.08 : 0.09, rgb: accentRgb },
        { amp: 18, freq: 0.0048, speed: -0.75, yRatio: 0.62, alpha: dark ? 0.06 : 0.07, rgb: secondaryRgb },
        { amp: 22, freq: 0.0024, speed: 0.55, yRatio: 0.82, alpha: dark ? 0.05 : 0.06, rgb: accentRgb },
      ];

      for (const w of waves) {
        ctx.beginPath();
        ctx.strokeStyle = `rgba(${w.rgb}, ${w.alpha})`;
        ctx.lineWidth = 1.25;
        const baseY = height * w.yRatio;
        for (let x = 0; x <= width; x += 18) {
          const y =
            baseY +
            Math.sin(x * w.freq + tick * w.speed) * w.amp +
            Math.cos(x * w.freq * 0.5 - tick * w.speed * 0.6) * (w.amp * 0.45);
          if (x === 0) ctx.moveTo(x, y);
          else ctx.lineTo(x, y);
        }
        ctx.stroke();
      }

      // 2. Drifting & looping particles + constellation links
      for (let i = 0; i < particles.length; i++) {
        const p = particles[i];
        p.phase += p.speed;
        p.x += p.vx;
        p.y += p.vy + Math.sin(p.phase) * 0.14;

        if (p.x > width + 20) p.x = -20;
        if (p.x < -20) p.x = width + 20;
        if (p.y > height + 20) p.y = -20;
        if (p.y < -20) p.y = height + 20;

        const pulse = 0.45 + 0.55 * Math.sin(p.phase);
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.radius, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(${accentRgb}, ${(dark ? 0.28 : 0.24) * pulse})`;
        ctx.fill();

        for (let j = i + 1; j < particles.length; j++) {
          const q = particles[j];
          const dx = p.x - q.x;
          const dy = p.y - q.y;
          const dist = Math.hypot(dx, dy);
          if (dist < 135) {
            const lineAlpha = (1 - dist / 135) * (dark ? 0.1 : 0.08);
            ctx.beginPath();
            ctx.moveTo(p.x, p.y);
            ctx.lineTo(q.x, q.y);
            ctx.strokeStyle = `rgba(${accentRgb}, ${lineAlpha})`;
            ctx.lineWidth = 0.8;
            ctx.stroke();
          }
        }
      }

      animationFrameId = window.requestAnimationFrame(render);
    };

    animationFrameId = window.requestAnimationFrame(render);

    return () => {
      window.cancelAnimationFrame(animationFrameId);
      window.removeEventListener("resize", resize);
    };
  }, []);

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-0 overflow-hidden select-none"
    >
      {/* Seamless infinite drifting architectural grid */}
      <div className="bg-grid-loop absolute inset-0 opacity-60 dark:opacity-50" />

      {/* Looping orbiting gradient blobs */}
      <motion.div
        className="absolute -top-32 -left-24 h-[460px] w-[460px] rounded-full bg-accent/10 blur-[110px]"
        animate={{
          x: [0, 90, 30, 0],
          y: [0, 60, 120, 0],
          scale: [1, 1.12, 0.96, 1],
        }}
        transition={{
          duration: 18,
          repeat: Infinity,
          ease: "easeInOut",
        }}
      />

      <motion.div
        className="absolute top-1/3 -right-28 h-[520px] w-[520px] rounded-full bg-emerald-500/8 blur-[120px]"
        animate={{
          x: [0, -80, -30, 0],
          y: [0, 90, -50, 0],
          scale: [1, 0.92, 1.1, 1],
        }}
        transition={{
          duration: 22,
          repeat: Infinity,
          ease: "easeInOut",
        }}
      />

      <motion.div
        className="absolute -bottom-36 left-1/3 h-[420px] w-[420px] rounded-full bg-sky-500/8 blur-[110px]"
        animate={{
          x: [0, 70, -60, 0],
          y: [0, -70, -25, 0],
          scale: [1, 1.08, 0.94, 1],
        }}
        transition={{
          duration: 20,
          repeat: Infinity,
          ease: "easeInOut",
        }}
      />

      {/* Live 60fps looping telemetry waves & particles */}
      <canvas ref={canvasRef} className="absolute inset-0 h-full w-full" />

      {/* Subtle radial vignette for crisp content contrast */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,transparent_45%,var(--bg)_100%)] opacity-70" />
    </div>
  );
}
