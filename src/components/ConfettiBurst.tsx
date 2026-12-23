import { useEffect, useState } from 'react';

interface ConfettiPiece {
  id: number;
  x: number;
  y: number;
  vx: number;
  vy: number;
  color: string;
  size: number;
  rot: number;
}

const PALETTE = ['#2563eb', '#0ea5e9', '#10b981', '#f59e0b', '#f97316', '#7c3aed', '#ec4899'];

export function ConfettiBurst({ trigger }: { trigger: number }) {
  const [pieces, setPieces] = useState<ConfettiPiece[]>([]);

  useEffect(() => {
    if (trigger <= 0) return;

    const initial: ConfettiPiece[] = Array.from({ length: 42 }, (_, idx) => {
      const angle = (Math.PI * 2 * idx) / 42 + (Math.random() - 0.5) * 0.35;
      const speed = 3 + Math.random() * 6;
      return {
        id: idx,
        x: 50,
        y: 45,
        vx: Math.cos(angle) * speed,
        vy: Math.sin(angle) * speed - 2.5,
        color: PALETTE[idx % PALETTE.length],
        size: 6 + Math.random() * 6,
        rot: Math.random() * 360,
      };
    });
    setPieces(initial);

    let frameId = 0;
    let frameCount = 0;
    const step = () => {
      frameCount += 1;
      setPieces((prev) =>
        prev.map((p) => ({
          ...p,
          x: p.x + p.vx * 0.45,
          y: p.y + p.vy * 0.45,
          vy: p.vy + 0.16,
          rot: p.rot + 8,
        }))
      );
      if (frameCount < 65) {
        frameId = requestAnimationFrame(step);
      } else {
        setPieces([]);
      }
    };
    frameId = requestAnimationFrame(step);
    return () => cancelAnimationFrame(frameId);
  }, [trigger]);

  if (pieces.length === 0) return null;

  return (
    <div className="fixed inset-0 pointer-events-none z-50 overflow-hidden" aria-hidden="true">
      {pieces.map((p) => (
        <span
          key={p.id}
          className="absolute rounded-sm"
          style={{
            left: `${p.x}%`,
            top: `${p.y}%`,
            width: `${p.size}px`,
            height: `${p.size * 0.6}px`,
            backgroundColor: p.color,
            transform: `translate(-50%, -50%) rotate(${p.rot}deg)`,
            opacity: Math.max(0, 1 - p.y / 110),
          }}
        />
      ))}
    </div>
  );
}
