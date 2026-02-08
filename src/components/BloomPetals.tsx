import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

interface BloomPetalsProps {
  active: boolean;
  color: string;
  onComplete?: () => void;
}

interface Petal {
  id: number;
  startX: number;
  startY: number;
  endX: number;
  endY: number;
  scale: number;
  rotation: number;
  rotationEnd: number;
  delay: number;
  size: number;
}

const BloomPetals = ({ active, color, onComplete }: BloomPetalsProps) => {
  const [petals, setPetals] = useState<Petal[]>([]);
  const [phase, setPhase] = useState<"burst" | "cover" | "fade">("burst");

  useEffect(() => {
    if (!active) {
      setPetals([]);
      setPhase("burst");
      return;
    }

    // Generate many petals to cover the entire screen
    const generated: Petal[] = Array.from({ length: 300 }, (_, i) => {
      // Random starting positions from edges and center
      const startFromCenter = Math.random() > 0.3;
      const startX = startFromCenter
        ? window.innerWidth / 2 + (Math.random() - 0.5) * 100
        : Math.random() * window.innerWidth;
      const startY = startFromCenter
        ? window.innerHeight / 2 + (Math.random() - 0.5) * 100
        : Math.random() * window.innerHeight;

      // Final positions - spread across entire screen
      const endX = Math.random() * window.innerWidth;
      const endY = Math.random() * window.innerHeight;

      return {
        id: i,
        startX,
        startY,
        endX,
        endY,
        scale: 0.8 + Math.random() * 1.5,
        rotation: Math.random() * 360,
        rotationEnd: Math.random() * 720 - 360,
        delay: Math.random() * 0.8,
        size: 25 + Math.random() * 35,
      };
    });
    setPetals(generated);

    // Phase 1: Burst and spread (0-2s)
    setPhase("burst");

    // Phase 2: Cover screen (2-3.5s)
    const coverTimer = setTimeout(() => setPhase("cover"), 2000);

    // Phase 3: Fade out to reveal dialog (3.5-5s)
    const fadeTimer = setTimeout(() => setPhase("fade"), 3500);

    // Complete
    const completeTimer = setTimeout(() => {
      onComplete?.();
    }, 5000);

    return () => {
      clearTimeout(coverTimer);
      clearTimeout(fadeTimer);
      clearTimeout(completeTimer);
    };
  }, [active, onComplete]);

  // Generate petal colors based on the passed color prop
  const generatePetalColors = (baseColor: string) => {
    // Parse HSL values from the color string
    const hslMatch = baseColor.match(/hsl\((\d+),\s*(\d+)%?,\s*(\d+)%?\)/);
    if (hslMatch) {
      const h = parseInt(hslMatch[1]);
      const s = parseInt(hslMatch[2]);
      const l = parseInt(hslMatch[3]);

      // Create variations of the color
      return [
        `hsl(${h}, ${Math.min(s + 5, 100)}%, ${Math.max(l - 10, 20)}%)`, // Darker
        `hsl(${h}, ${s}%, ${l}%)`, // Base
        `hsl(${h}, ${Math.max(s - 5, 40)}%, ${Math.min(l + 10, 70)}%)`, // Lighter
        `hsl(${(h + 5) % 360}, ${s}%, ${l}%)`, // Slight hue shift
        `hsl(${(h - 5 + 360) % 360}, ${Math.min(s + 10, 100)}%, ${Math.max(l - 5, 25)}%)`, // Another variation
      ];
    }
    // Fallback to the base color if parsing fails
    return [baseColor, baseColor, baseColor, baseColor, baseColor];
  };

  const petalColors = generatePetalColors(color);

  return (
    <AnimatePresence>
      {active && (
        <motion.div
          className="fixed inset-0 pointer-events-none z-[60] overflow-hidden"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.5 }}
        >
          {/* Background that fills with selected color during cover phase */}
          <motion.div
            className="absolute inset-0"
            style={{ backgroundColor: petalColors[0] }}
            initial={{ opacity: 0 }}
            animate={{
              opacity: phase === "cover" ? 0.95 : phase === "fade" ? 0 : 0
            }}
            transition={{ duration: phase === "fade" ? 1.5 : 0.8 }}
          />

          {/* Central burst effect */}
          <motion.div
            className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-64 h-64 rounded-full blur-3xl"
            style={{ backgroundColor: "hsl(45, 100%, 70%)" }}
            initial={{ scale: 0, opacity: 0 }}
            animate={{
              scale: [0, 2, 3],
              opacity: [0, 0.9, 0]
            }}
            transition={{ duration: 1.5, ease: "easeOut" }}
          />

          {/* Petals */}
          {petals.map((p, i) => {
            const petalColor = petalColors[i % petalColors.length];

            return (
              <motion.div
                key={p.id}
                className="absolute"
                style={{
                  width: p.size,
                  height: p.size,
                  left: 0,
                  top: 0,
                }}
                initial={{
                  x: p.startX,
                  y: p.startY,
                  scale: 0,
                  opacity: 0,
                  rotate: p.rotation,
                }}
                animate={{
                  x: p.endX,
                  y: p.endY,
                  scale: phase === "fade" ? p.scale * 0.5 : p.scale,
                  opacity: phase === "fade" ? 0 : [0, 1, 1, 1],
                  rotate: p.rotation + p.rotationEnd,
                }}
                transition={{
                  duration: phase === "fade" ? 1.5 : 2.5 + Math.random() * 1.5,
                  delay: phase === "fade" ? Math.random() * 0.3 : p.delay,
                  ease: "easeOut",
                }}
              >
                <svg
                  viewBox="0 0 40 40"
                  fill="none"
                  style={{ width: "100%", height: "100%" }}
                >
                  {/* Petal shape - realistic rose petal */}
                  <path
                    d="M 20 0 
                       C 8 5, 0 15, 5 28 
                       Q 10 38, 20 40 
                       Q 30 38, 35 28 
                       C 40 15, 32 5, 20 0"
                    fill={petalColor}
                  />
                  {/* Inner highlight */}
                  <path
                    d="M 20 5 
                       C 12 9, 8 16, 10 25 
                       Q 15 32, 20 35 
                       Q 25 32, 30 25 
                       C 32 16, 28 9, 20 5"
                    fill="hsl(350, 75%, 65%)"
                    opacity="0.5"
                  />
                </svg>
              </motion.div>
            );
          })}

          {/* Second wave of petals for fuller coverage */}
          {phase === "cover" && petals.slice(0, 100).map((p, i) => {
            const petalColor = petalColors[(i + 2) % petalColors.length];

            return (
              <motion.div
                key={`extra-${p.id}`}
                className="absolute"
                style={{
                  width: p.size * 1.2,
                  height: p.size * 1.2,
                  left: 0,
                  top: 0,
                }}
                initial={{
                  x: Math.random() * window.innerWidth,
                  y: -50,
                  scale: 0,
                  opacity: 0,
                  rotate: p.rotation,
                }}
                animate={{
                  x: p.endX,
                  y: p.endY + 100,
                  scale: phase === "fade" ? 0 : p.scale,
                  opacity: phase === "fade" ? 0 : 1,
                  rotate: p.rotation + 180,
                }}
                transition={{
                  duration: 2,
                  delay: i * 0.01,
                  ease: "easeOut",
                }}
              >
                <svg
                  viewBox="0 0 40 40"
                  fill="none"
                  style={{ width: "100%", height: "100%" }}
                >
                  <path
                    d="M 20 0 
                       C 8 5, 0 15, 5 28 
                       Q 10 38, 20 40 
                       Q 30 38, 35 28 
                       C 40 15, 32 5, 20 0"
                    fill={petalColor}
                  />
                </svg>
              </motion.div>
            );
          })}
        </motion.div>
      )}
    </AnimatePresence>
  );
};

export default BloomPetals;
