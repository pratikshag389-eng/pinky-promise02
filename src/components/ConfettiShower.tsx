import { useEffect, useRef } from 'react';

interface ConfettiPiece {
  x: number;
  y: number;
  vx: number;
  vy: number;
  size: number;
  color: string;
  rotation: number;
  vRot: number;
  shape: 'rect' | 'heart' | 'circle';
  opacity: number;
}

const CONFETTI_COLORS = [
  '#FF69A4',
  '#FFD6E7',
  '#F8BBD0',
  '#E8DDF8',
  '#FFB3D1',
  '#F7C873',
];

export function ConfettiShower({ burstKey }: { burstKey: number }) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const mediaQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
    if (mediaQuery.matches) return;

    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const resize = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };
    resize();
    window.addEventListener('resize', resize);

    const pieces: ConfettiPiece[] = Array.from({ length: 110 }, (_, idx) => {
      const fromTop = idx < 65;
      return {
        x: Math.random() * canvas.width,
        y: fromTop ? -20 - Math.random() * 260 : canvas.height * 0.45,
        vx: (Math.random() - 0.5) * (fromTop ? 3.2 : 9),
        vy: fromTop ? 2.2 + Math.random() * 3.5 : -7 - Math.random() * 6,
        size: 6 + Math.random() * 7,
        color: CONFETTI_COLORS[idx % CONFETTI_COLORS.length],
        rotation: Math.random() * Math.PI * 2,
        vRot: (Math.random() - 0.5) * 0.14,
        shape: idx % 3 === 0 ? 'heart' : idx % 3 === 1 ? 'rect' : 'circle',
        opacity: 0.92,
      };
    });

    let rafId = 0;
    const startTime = performance.now();

    const drawHeart = (
      context: CanvasRenderingContext2D,
      size: number
    ) => {
      const s = size * 0.55;
      context.beginPath();
      context.moveTo(0, s * 0.4);
      context.bezierCurveTo(-s, -s * 0.5, -s * 1.4, s * 0.6, 0, s * 1.35);
      context.bezierCurveTo(s * 1.4, s * 0.6, s, -s * 0.5, 0, s * 0.4);
      context.fill();
    };

    const tick = (now: number) => {
      const elapsed = now - startTime;
      ctx.clearRect(0, 0, canvas.width, canvas.height);

      let active = 0;
      for (const p of pieces) {
        p.x += p.vx;
        p.y += p.vy;
        p.vy += 0.08;
        p.vx *= 0.992;
        p.rotation += p.vRot;

        if (elapsed > 3600) {
          p.opacity = Math.max(0, p.opacity - 0.015);
        }

        if (p.opacity > 0.01 && p.y < canvas.height + 40) {
          active++;
          ctx.save();
          ctx.translate(p.x, p.y);
          ctx.rotate(p.rotation);
          ctx.globalAlpha = p.opacity;
          ctx.fillStyle = p.color;

          if (p.shape === 'rect') {
            ctx.fillRect(-p.size / 2, -p.size / 3, p.size, p.size * 0.65);
          } else if (p.shape === 'circle') {
            ctx.beginPath();
            ctx.arc(0, 0, p.size * 0.4, 0, Math.PI * 2);
            ctx.fill();
          } else {
            drawHeart(ctx, p.size);
          }
          ctx.restore();
        }
      }

      if (active > 0) {
        rafId = requestAnimationFrame(tick);
      }
    };

    rafId = requestAnimationFrame(tick);

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener('resize', resize);
    };
  }, [burstKey]);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="fixed inset-0 pointer-events-none z-40"
    />
  );
}
