import { useEffect, useState } from "react";

interface Petal {
  id: number;
  left: number;
  size: number;
  duration: number;
  delay: number;
  opacity: number;
  rotation: number;
}

const FallingPetals = () => {
  const [petals, setPetals] = useState<Petal[]>([]);

  useEffect(() => {
    const generated: Petal[] = Array.from({ length: 18 }, (_, i) => ({
      id: i,
      left: Math.random() * 100,
      size: 10 + Math.random() * 16,
      duration: 8 + Math.random() * 10,
      delay: Math.random() * 12,
      opacity: 0.4 + Math.random() * 0.4,
      rotation: Math.random() * 360,
    }));
    setPetals(generated);
  }, []);

  return (
    <div className="fixed inset-0 pointer-events-none z-40 overflow-hidden">
      {petals.map((p) => (
        <div
          key={p.id}
          className="petal"
          style={{
            left: `${p.left}%`,
            width: p.size,
            height: p.size,
            opacity: p.opacity,
            animationDuration: `${p.duration}s`,
            animationDelay: `${p.delay}s`,
            transform: `rotate(${p.rotation}deg)`,
          }}
        >
          <svg viewBox="0 0 30 30" fill="none">
            <ellipse
              cx="15"
              cy="12"
              rx="8"
              ry="12"
              transform="rotate(15 15 12)"
              fill="hsl(345, 80%, 80%)"
              opacity="0.8"
            />
            <ellipse
              cx="15"
              cy="14"
              rx="6"
              ry="9"
              transform="rotate(-10 15 14)"
              fill="hsl(340, 70%, 75%)"
              opacity="0.6"
            />
          </svg>
        </div>
      ))}
    </div>
  );
};

export default FallingPetals;
