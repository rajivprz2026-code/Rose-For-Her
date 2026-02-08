import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";

interface LoadingHeartProps {
  onComplete: () => void;
}

const LoadingHeart = ({ onComplete }: LoadingHeartProps) => {
  const [phase, setPhase] = useState<"drawing" | "filling" | "bloom" | "done">("drawing");

  useEffect(() => {
    const timer1 = setTimeout(() => setPhase("filling"), 2000);
    const timer2 = setTimeout(() => setPhase("bloom"), 3200);
    const timer3 = setTimeout(() => setPhase("done"), 4500);
    const timer4 = setTimeout(onComplete, 5000);
    return () => {
      clearTimeout(timer1);
      clearTimeout(timer2);
      clearTimeout(timer3);
      clearTimeout(timer4);
    };
  }, [onComplete]);

  // Generate floating particles
  const particles = Array.from({ length: 15 }, (_, i) => ({
    id: i,
    x: Math.random() * 100,
    delay: Math.random() * 2,
    duration: 3 + Math.random() * 2,
    size: 4 + Math.random() * 6,
  }));

  // Heart SVG path - a complete closed heart shape
  const heartPath = "M 256 448 C 256 448 48 272 48 160 C 48 89 106 32 176 32 C 218 32 256 56 256 56 C 256 56 294 32 336 32 C 406 32 464 89 464 160 C 464 272 256 448 256 448 Z";

  return (
    <AnimatePresence>
      {phase !== "done" && (
        <motion.div
          className="fixed inset-0 z-[100] flex items-center justify-center overflow-hidden"
          style={{
            background: "linear-gradient(135deg, #fdf2f8 0%, #fce7f3 30%, #fbcfe8 60%, #f9a8d4 100%)",
          }}
          exit={{ opacity: 0, scale: 1.05 }}
          transition={{ duration: 0.8, ease: "easeInOut" }}
          key="loading"
        >
          {/* Floating particles background */}
          <div className="absolute inset-0 overflow-hidden pointer-events-none">
            {particles.map((p) => (
              <motion.div
                key={p.id}
                className="absolute rounded-full"
                style={{
                  left: `${p.x}%`,
                  bottom: "-20px",
                  width: p.size,
                  height: p.size,
                  background: `hsla(340, 80%, ${60 + Math.random() * 20}%, 0.5)`,
                }}
                animate={{
                  y: [0, -window.innerHeight - 100],
                  opacity: [0, 0.8, 0.8, 0],
                }}
                transition={{
                  duration: p.duration,
                  delay: p.delay,
                  repeat: Infinity,
                  ease: "linear",
                }}
              />
            ))}
          </div>

          {/* Glowing backdrop */}
          <motion.div
            className="absolute w-80 h-80 rounded-full blur-3xl"
            style={{
              background: "radial-gradient(circle, rgba(244,114,182,0.3) 0%, transparent 70%)",
            }}
            animate={{
              scale: [1, 1.2, 1],
              opacity: [0.4, 0.7, 0.4],
            }}
            transition={{
              duration: 2,
              repeat: Infinity,
              ease: "easeInOut",
            }}
          />

          <div className="relative flex flex-col items-center z-10">
            {/* Heart SVG with drawing animation */}
            <svg
              viewBox="0 0 512 512"
              className="w-48 h-48 md:w-56 md:h-56"
            >
              <defs>
                <linearGradient id="heartGrad" x1="0%" y1="0%" x2="100%" y2="100%">
                  <stop offset="0%" stopColor="#fda4af" />
                  <stop offset="50%" stopColor="#e11d48" />
                  <stop offset="100%" stopColor="#9f1239" />
                </linearGradient>
                <filter id="glow">
                  <feGaussianBlur stdDeviation="4" result="coloredBlur" />
                  <feMerge>
                    <feMergeNode in="coloredBlur" />
                    <feMergeNode in="SourceGraphic" />
                  </feMerge>
                </filter>
              </defs>

              {/* Heart outline that draws itself */}
              <motion.path
                d={heartPath}
                fill="none"
                stroke="url(#heartGrad)"
                strokeWidth="6"
                strokeLinecap="round"
                strokeLinejoin="round"
                filter="url(#glow)"
                initial={{ pathLength: 0 }}
                animate={{ pathLength: 1 }}
                transition={{ duration: 1.8, ease: "easeInOut" }}
              />

              {/* Heart fill that appears after drawing */}
              <motion.path
                d={heartPath}
                fill="url(#heartGrad)"
                stroke="none"
                filter="url(#glow)"
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{
                  opacity: phase === "filling" || phase === "bloom" ? 1 : 0,
                  scale: phase === "filling" || phase === "bloom" ? 1 : 0.8,
                }}
                style={{ originX: "256px", originY: "240px" }}
                transition={{ duration: 0.6, ease: "easeOut" }}
              />
            </svg>

            {/* Sparkles around heart */}
            {phase === "bloom" && (
              <>
                {[0, 1, 2, 3, 4, 5].map((i) => (
                  <motion.div
                    key={i}
                    className="absolute w-2 h-2 bg-yellow-300 rounded-full"
                    style={{
                      top: `${50 + Math.sin(i * Math.PI / 3) * 40}%`,
                      left: `${50 + Math.cos(i * Math.PI / 3) * 40}%`,
                    }}
                    initial={{ scale: 0, opacity: 0 }}
                    animate={{
                      scale: [0, 1.5, 0],
                      opacity: [0, 1, 0],
                    }}
                    transition={{
                      delay: i * 0.1,
                      duration: 0.8,
                      repeat: Infinity,
                      repeatDelay: 0.3,
                    }}
                  />
                ))}
              </>
            )}

            {/* Text */}
            <motion.h1
              className="mt-8 font-heading text-3xl md:text-4xl text-rose-600 tracking-wide"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 1.2, duration: 0.8 }}
              style={{ textShadow: "0 2px 10px rgba(225, 29, 72, 0.3)" }}
            >
              Happy Rose Day
            </motion.h1>

            <motion.p
              className="mt-2 font-body text-lg text-rose-500 italic"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 1.8, duration: 0.8 }}
            >
              For my special Kanchuu 💕
            </motion.p>

            {/* Loading dots */}
            <motion.div
              className="mt-6 flex gap-2"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 2.2 }}
            >
              {[0, 1, 2].map((i) => (
                <motion.div
                  key={i}
                  className="w-2.5 h-2.5 rounded-full bg-rose-400"
                  animate={{
                    y: [0, -10, 0],
                    scale: [1, 1.2, 1],
                  }}
                  transition={{
                    repeat: Infinity,
                    duration: 0.7,
                    delay: i * 0.15,
                    ease: "easeInOut",
                  }}
                />
              ))}
            </motion.div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

export default LoadingHeart;
