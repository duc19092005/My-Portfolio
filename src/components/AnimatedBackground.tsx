import { useEffect, useRef } from "react";

interface Star {
  x: number;
  y: number;
  vx: number;
  vy: number;
  size: number;
  phase: number;
  twinkleSpeed: number;
  isCrossStar: boolean;
}

interface ShootingStar {
  x: number;
  y: number;
  vx: number;
  vy: number;
  length: number;
  life: number;
  maxLife: number;
}

/**
 * Full-viewport repeating/looping space & telemetry background:
 * 1. Seamless infinite drifting architectural grid
 * 2. Multi-layer twinkling & drifting stars + occasional shooting stars
 * 3. Smooth looping telemetry sine waves (zero gradients)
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

    const starCount = Math.min(115, Math.max(55, Math.floor((width * height) / 14500)));
    const stars: Star[] = Array.from({ length: starCount }, (_, i) => {
      const layer = i % 3;
      return {
        x: Math.random() * width,
        y: Math.random() * height,
        vx: (layer + 1) * 0.08 + 0.04,
        vy: -(layer + 1) * 0.03,
        size: layer === 2 ? 2.1 : layer === 1 ? 1.4 : 0.9,
        phase: Math.random() * Math.PI * 2,
        twinkleSpeed: 0.015 + Math.random() * 0.025,
        isCrossStar: i % 9 === 0,
      };
    });

    const shootingStars: ShootingStar[] = [];
    const isDark = () => document.documentElement.classList.contains("dark");
    let tick = 0;
    let shootCooldown = 140;

    const drawCrossStar = (x: number, y: number, r: number, color: string) => {
      ctx.strokeStyle = color;
      ctx.lineWidth = 1;
      ctx.beginPath();
      ctx.moveTo(x - r * 2.4, y);
      ctx.lineTo(x + r * 2.4, y);
      ctx.moveTo(x, y - r * 2.4);
      ctx.lineTo(x, y + r * 2.4);
      ctx.stroke();

      ctx.fillStyle = color;
      ctx.beginPath();
      ctx.arc(x, y, r * 0.7, 0, Math.PI * 2);
      ctx.fill();
    };

    const render = () => {
      tick += 0.012;
      ctx.clearRect(0, 0, width, height);

      const dark = isDark();
      const accentRgb = dark ? "6, 182, 212" : "8, 145, 178";
      const starRgb = dark ? "244, 244, 245" : "24, 24, 27";
      const secondaryRgb = dark ? "16, 185, 129" : "5, 150, 105";

      // 1. Looping sine-wave telemetry ribbons
      const waves = [
        { amp: 24, freq: 0.0032, speed: 1.0, yRatio: 0.3, alpha: dark ? 0.08 : 0.08, rgb: accentRgb },
        { amp: 16, freq: 0.0046, speed: -0.75, yRatio: 0.72, alpha: dark ? 0.06 : 0.06, rgb: secondaryRgb },
      ];

      for (const w of waves) {
        ctx.beginPath();
        ctx.strokeStyle = `rgba(${w.rgb}, ${w.alpha})`;
        ctx.lineWidth = 1.1;
        const baseY = height * w.yRatio;
        for (let x = 0; x <= width; x += 20) {
          const y =
            baseY +
            Math.sin(x * w.freq + tick * w.speed) * w.amp +
            Math.cos(x * w.freq * 0.5 - tick * w.speed * 0.6) * (w.amp * 0.4);
          if (x === 0) ctx.moveTo(x, y);
          else ctx.lineTo(x, y);
        }
        ctx.stroke();
      }

      // 2. Twinkling & drifting starfield
      for (let i = 0; i < stars.length; i++) {
        const s = stars[i];
        s.phase += s.twinkleSpeed;
        s.x += s.vx;
        s.y += s.vy;

        if (s.x > width + 16) s.x = -16;
        if (s.x < -16) s.x = width + 16;
        if (s.y > height + 16) s.y = -16;
        if (s.y < -16) s.y = height + 16;

        const twinkle = 0.25 + 0.75 * (0.5 + 0.5 * Math.sin(s.phase));
        const rgb = i % 4 === 0 ? accentRgb : starRgb;
        const alpha = (dark ? 0.68 : 0.38) * twinkle;

        if (s.isCrossStar) {
          drawCrossStar(s.x, s.y, s.size, `rgba(${rgb}, ${alpha})`);
        } else {
          ctx.beginPath();
          ctx.arc(s.x, s.y, s.size, 0, Math.PI * 2);
          ctx.fillStyle = `rgba(${rgb}, ${alpha})`;
          ctx.fill();
        }
      }

      // 3. Occasional looping shooting stars
      shootCooldown -= 1;
      if (shootCooldown <= 0) {
        shootingStars.push({
          x: Math.random() * width * 0.7,
          y: Math.random() * height * 0.4,
          vx: 7.5 + Math.random() * 3,
          vy: 3.2 + Math.random() * 1.5,
          length: 55 + Math.random() * 35,
          life: 0,
          maxLife: 42,
        });
        shootCooldown = 190 + Math.floor(Math.random() * 160);
      }

      for (let i = shootingStars.length - 1; i >= 0; i--) {
        const st = shootingStars[i];
        st.x += st.vx;
        st.y += st.vy;
        st.life += 1;

        const progress = st.life / st.maxLife;
        const alpha = (1 - progress) * (dark ? 0.65 : 0.45);
        const norm = Math.hypot(st.vx, st.vy) || 1;
        const tailX = st.x - (st.vx / norm) * st.length;
        const tailY = st.y - (st.vy / norm) * st.length;

        ctx.beginPath();
        ctx.moveTo(st.x, st.y);
        ctx.lineTo(tailX, tailY);
        ctx.strokeStyle = `rgba(${accentRgb}, ${alpha})`;
        ctx.lineWidth = 1.6;
        ctx.stroke();

        ctx.beginPath();
        ctx.arc(st.x, st.y, 1.8, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(${starRgb}, ${alpha})`;
        ctx.fill();

        if (st.life >= st.maxLife) {
          shootingStars.splice(i, 1);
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
      <div className="bg-grid-loop absolute inset-0 opacity-50 dark:opacity-40" />

      {/* Live 60fps twinkling starfield & telemetry waves */}
      <canvas ref={canvasRef} className="absolute inset-0 h-full w-full" />
    </div>
  );
}
