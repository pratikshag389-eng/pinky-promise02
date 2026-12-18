import { useEffect, useRef, useState } from 'react';

interface SparkleParticle {
  id: number;
  x: number;
  y: number;
  kind: 'heart' | 'star';
  color: string;
}

const SPARKLE_COLORS = ['#FF69A4', '#F8BBD0', '#D83B7B', '#C4A7E7'];

export function CursorSparkles() {
  const [particles, setParticles] = useState<SparkleParticle[]>([]);
  const lastSpawnRef = useRef(0);
  const nextIdRef = useRef(1);

  useEffect(() => {
    const mediaQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
    if (mediaQuery.matches) return;

    const handleMove = (e: PointerEvent) => {
      if (e.pointerType !== 'mouse') return;
      const now = performance.now();
      if (now - lastSpawnRef.current < 55) return;
      lastSpawnRef.current = now;

      const id = nextIdRef.current++;
      const particle: SparkleParticle = {
        id,
        x: e.clientX,
        y: e.clientY,
        kind: id % 2 === 0 ? 'heart' : 'star',
        color: SPARKLE_COLORS[id % SPARKLE_COLORS.length],
      };

      setParticles((prev) => [...prev.slice(-11), particle]);

      window.setTimeout(() => {
        setParticles((prev) => prev.filter((p) => p.id !== id));
      }, 620);
    };

    window.addEventListener('pointermove', handleMove, { passive: true });
    return () => window.removeEventListener('pointermove', handleMove);
  }, []);

  if (particles.length === 0) return null;

  return (
    <div
      aria-hidden="true"
      className="fixed inset-0 pointer-events-none z-50 overflow-hidden"
    >
      {particles.map((p) => (
        <div
          key={p.id}
          className="animate-cursor-sparkle absolute"
          style={{ left: p.x, top: p.y, color: p.color }}
        >
          {p.kind === 'heart' ? (
            <svg width="12" height="12" viewBox="0 0 24 24" fill="currentColor">
              <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z" />
            </svg>
          ) : (
            <svg width="13" height="13" viewBox="0 0 24 24" fill="currentColor">
              <path d="M12 2L14.2 9.8L22 12L14.2 14.2L12 22L9.8 14.2L2 12L9.8 9.8L12 2Z" />
            </svg>
          )}
        </div>
      ))}
    </div>
  );
}
