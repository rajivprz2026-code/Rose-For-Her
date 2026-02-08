import { useState, useCallback, useMemo } from "react";
import { motion, AnimatePresence } from "framer-motion";
import BloomPetals from "@/components/BloomPetals";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
  DialogFooter,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";

const stages = [
  { label: "Seed 🌰", message: "Plant a seed of love..." },
  { label: "Sprout 🌱", message: "A tiny sprout appears! \n Kai hola jasto xa" },
  { label: "Growing 🌿", message: "Growing taller with care..." },
  { label: "Budding 🌷", message: "A bud is forming! Thik Thik" },
  { label: "Blooming 🌹", message: "Your rose is blooming! 🎉" },
];

interface WaterTheRoseProps {
  roseColor?: string;
  roseName?: string;
}

const WaterTheRose = ({ roseColor, roseName }: WaterTheRoseProps) => {
  const [stage, setStage] = useState(0);
  const [watering, setWatering] = useState(false);
  const [showBloomPetals, setShowBloomPetals] = useState(false);
  const [showDialog, setShowDialog] = useState(false);
  const current = stages[stage];
  const isComplete = stage === stages.length - 1;

  // Use passed color or default
  const finalColor = roseColor || "hsl(345, 80%, 50%)";

  // Create color palette for depth
  const colorPalette = useMemo(() => {
    const hslMatch = finalColor.match(/hsl\((\d+),\s*(\d+)%,\s*(\d+)%\)/);
    if (hslMatch) {
      const h = parseInt(hslMatch[1]);
      const s = parseInt(hslMatch[2]);
      const l = parseInt(hslMatch[3]);
      return {
        darkest: `hsl(${h}, ${s}%, ${Math.max(l - 20, 15)}%)`,
        dark: `hsl(${h}, ${s}%, ${Math.max(l - 10, 20)}%)`,
        base: finalColor,
        light: `hsl(${h}, ${Math.max(s - 10, 40)}%, ${Math.min(l + 10, 70)}%)`,
        highlight: `hsl(${h}, ${Math.max(s - 20, 30)}%, ${Math.min(l + 20, 85)}%)`,
      };
    }
    return {
      darkest: "hsl(345, 80%, 30%)",
      dark: "hsl(345, 80%, 40%)",
      base: finalColor,
      light: "hsl(345, 70%, 60%)",
      highlight: "hsl(345, 60%, 75%)",
    };
  }, [finalColor]);

  const water = () => {
    if (isComplete || watering) return;
    setWatering(true);
    setTimeout(() => {
      const nextStage = Math.min(stage + 1, stages.length - 1);
      setStage(nextStage);
      setWatering(false);
      if (nextStage === stages.length - 1) {
        setShowBloomPetals(true);
        setTimeout(() => setShowDialog(true), 2000);
      }
    }, 1500);
  };

  const reset = () => {
    setStage(0);
    setWatering(false);
    setShowBloomPetals(false);
    setShowDialog(false);
  };

  const handleBloomComplete = useCallback(() => {
    setShowBloomPetals(false);
  }, []);

  // Petal path generator - creates realistic petal shapes
  const generatePetalPath = (size: number, curvature: number = 0.5) => {
    const w = size * 0.6;
    const h = size;
    return `M 0 0 
            C ${-w * curvature} ${-h * 0.3}, ${-w} ${-h * 0.6}, ${-w * 0.3} ${-h} 
            Q 0 ${-h * 1.1}, ${w * 0.3} ${-h}
            C ${w} ${-h * 0.6}, ${w * curvature} ${-h * 0.3}, 0 0`;
  };

  // Leaf path with serrated edges
  const leafPath = `M 0 0 
    C -5 -8, -15 -12, -25 -8 
    C -30 -6, -35 -2, -38 5
    C -35 8, -30 10, -25 8
    C -15 12, -5 8, 0 0`;

  return (
    <section className="min-h-screen flex flex-col items-center justify-center py-20 px-4 select-none bg-gradient-to-b from-rose-50/50 to-white">
      <BloomPetals active={showBloomPetals} color={finalColor} onComplete={handleBloomComplete} />

      <motion.h2
        className="font-heading text-4xl md:text-5xl text-gradient-rose mb-3 text-center"
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
      >
        Water the Rose
      </motion.h2>
      <motion.p
        className="font-body text-muted-foreground text-lg mb-8 text-center"
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        transition={{ delay: 0.2 }}
      >
        {roseName ? `Grow your ${roseName} with love 💧` : "Falau Afai Rose💧"}
      </motion.p>

      {/* SVG Rose Container */}
      <div className="relative w-full max-w-md h-[450px] flex justify-center mb-8">
        <svg width="350" height="450" viewBox="0 0 350 450" className="overflow-visible drop-shadow-lg">
          <defs>
            {/* Gradient for petals */}
            <radialGradient id="petalGradient" cx="30%" cy="30%">
              <stop offset="0%" stopColor={colorPalette.highlight} />
              <stop offset="50%" stopColor={colorPalette.base} />
              <stop offset="100%" stopColor={colorPalette.dark} />
            </radialGradient>
            <radialGradient id="petalGradientInner" cx="50%" cy="30%">
              <stop offset="0%" stopColor={colorPalette.light} />
              <stop offset="70%" stopColor={colorPalette.base} />
              <stop offset="100%" stopColor={colorPalette.darkest} />
            </radialGradient>
            {/* Leaf gradient */}
            <linearGradient id="leafGradient" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="hsl(120, 45%, 45%)" />
              <stop offset="100%" stopColor="hsl(120, 40%, 30%)" />
            </linearGradient>
            {/* Stem gradient */}
            <linearGradient id="stemGradient" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="hsl(120, 40%, 30%)" />
              <stop offset="50%" stopColor="hsl(120, 45%, 40%)" />
              <stop offset="100%" stopColor="hsl(120, 40%, 32%)" />
            </linearGradient>
          </defs>

          {/* === SEED STAGE === */}
          {stage === 0 && (
            <motion.g initial={{ scale: 0 }} animate={{ scale: 1 }} transition={{ type: "spring", delay: 0.3 }}>
              <ellipse cx="175" cy="385" rx="8" ry="5" fill="hsl(30, 50%, 35%)" />
              <ellipse cx="175" cy="384" rx="5" ry="3" fill="hsl(30, 45%, 45%)" />
            </motion.g>
          )}

          {/* === SPROUT STAGE === */}
          {stage >= 1 && (
            <motion.g>
              {/* Main stem - grows taller each stage */}
              <motion.path
                d={
                  stage === 1
                    ? "M 175 385 Q 173 365 175 350"
                    : stage === 2
                      ? "M 175 385 Q 170 340 175 280"
                      : stage === 3
                        ? "M 175 385 Q 168 320 175 200"
                        : "M 175 385 Q 165 300 175 170"
                }
                stroke="url(#stemGradient)"
                strokeWidth={stage >= 3 ? "8" : "6"}
                strokeLinecap="round"
                fill="none"
                initial={{ pathLength: 0 }}
                animate={{ pathLength: 1 }}
                transition={{ duration: 1.2, ease: "easeOut" }}
              />

              {/* Thorns - appear from growing stage */}
              {stage >= 2 && (
                <>
                  <motion.path
                    d="M 172 320 L 165 315 L 170 322"
                    fill="hsl(120, 35%, 35%)"
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    transition={{ delay: 0.8 }}
                  />
                  <motion.path
                    d="M 178 280 L 185 275 L 180 282"
                    fill="hsl(120, 35%, 35%)"
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    transition={{ delay: 1 }}
                  />
                </>
              )}
            </motion.g>
          )}

          {/* === LEAVES === */}
          {stage >= 2 && (
            <motion.g>
              {/* Left leaf cluster */}
              <motion.g
                style={{ originX: "175px", originY: "300px" }}
                initial={{ scale: 0, rotate: 30 }}
                animate={{ scale: 1, rotate: 0 }}
                transition={{ delay: 0.5, type: "spring", stiffness: 80 }}
              >
                <path
                  d="M 175 300 C 155 295 130 280 120 260 C 135 255 155 265 175 295"
                  fill="url(#leafGradient)"
                />
                {/* Leaf veins */}
                <path d="M 175 298 Q 150 285 125 265" stroke="hsl(120, 35%, 35%)" strokeWidth="1" fill="none" opacity="0.5" />
              </motion.g>

              {/* Right leaf cluster */}
              <motion.g
                style={{ originX: "175px", originY: "340px" }}
                initial={{ scale: 0, rotate: -30 }}
                animate={{ scale: 1, rotate: 0 }}
                transition={{ delay: 0.7, type: "spring", stiffness: 80 }}
              >
                <path
                  d="M 175 340 C 195 335 220 320 230 300 C 215 295 195 305 175 335"
                  fill="url(#leafGradient)"
                />
                <path d="M 175 338 Q 200 325 225 305" stroke="hsl(120, 35%, 35%)" strokeWidth="1" fill="none" opacity="0.5" />
              </motion.g>

              {/* Extra small leaves for detail */}
              {stage >= 3 && (
                <motion.g
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  transition={{ delay: 0.9 }}
                >
                  <path
                    d="M 175 250 C 160 248 145 240 140 225 C 150 222 165 230 175 248"
                    fill="url(#leafGradient)"
                    opacity="0.9"
                  />
                </motion.g>
              )}
            </motion.g>
          )}

          {/* === BUD STAGE === */}
          <AnimatePresence>
            {stage === 3 && (
              <motion.g
                style={{ originX: "175px", originY: "200px" }}
                initial={{ scale: 0, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                exit={{ scale: 0.5, opacity: 0 }}
                transition={{ type: "spring", stiffness: 100 }}
              >
                {/* Sepals wrapping the bud */}
                <path
                  d="M 175 200 C 160 198 150 180 155 160 C 165 155 175 158 175 158 C 175 158 185 155 195 160 C 200 180 190 198 175 200"
                  fill="hsl(120, 40%, 38%)"
                />
                {/* Closed bud petals */}
                <motion.path
                  d="M 175 198 C 165 195 160 175 168 160 C 175 158 182 160 182 160 C 190 175 185 195 175 198"
                  fill={colorPalette.dark}
                  initial={{ scale: 0.8 }}
                  animate={{ scale: 1 }}
                  transition={{ delay: 0.3 }}
                />
                <motion.path
                  d="M 175 195 C 168 192 165 178 172 165 C 178 165 185 178 178 192 L 175 195"
                  fill={colorPalette.base}
                  initial={{ scale: 0.7 }}
                  animate={{ scale: 1 }}
                  transition={{ delay: 0.5 }}
                />
              </motion.g>
            )}
          </AnimatePresence>

          {/* === BLOOMING STAGE - FULL ROSE === */}
          {stage === 4 && (
            <motion.g style={{ originX: "175px", originY: "170px" }}>
              {/* Open sepals */}
              {[0, 1, 2, 3, 4].map((i) => (
                <motion.path
                  key={`sepal-${i}`}
                  d="M 0 0 C -8 -5 -12 -20 -5 -35 C 0 -38 5 -35 5 -35 C 12 -20 8 -5 0 0"
                  fill="hsl(120, 40%, 35%)"
                  style={{
                    originX: "175px",
                    originY: "175px",
                    x: 175,
                    y: 175,
                  }}
                  initial={{ rotate: 0, scale: 0 }}
                  animate={{ rotate: i * 72, scale: 1 }}
                  transition={{ delay: 0.1 + i * 0.05, type: "spring" }}
                />
              ))}

              {/* Outer petals - Layer 1 (largest) */}
              {[0, 1, 2, 3, 4, 5].map((i) => (
                <motion.path
                  key={`outer-${i}`}
                  d={generatePetalPath(55, 0.6)}
                  fill={colorPalette.dark}
                  style={{
                    originX: "175px",
                    originY: "170px",
                    x: 175,
                    y: 170,
                  }}
                  initial={{ rotate: 0, scale: 0, opacity: 0 }}
                  animate={{
                    rotate: i * 60 + 30,
                    scale: 1,
                    opacity: 1,
                  }}
                  transition={{
                    delay: 0.3 + i * 0.1,
                    type: "spring",
                    stiffness: 60,
                  }}
                />
              ))}

              {/* Middle petals - Layer 2 */}
              {[0, 1, 2, 3, 4, 5, 6, 7].map((i) => (
                <motion.path
                  key={`mid-${i}`}
                  d={generatePetalPath(42, 0.55)}
                  fill="url(#petalGradient)"
                  style={{
                    originX: "175px",
                    originY: "170px",
                    x: 175,
                    y: 170,
                  }}
                  initial={{ rotate: 0, scale: 0, opacity: 0 }}
                  animate={{
                    rotate: i * 45 + 15,
                    scale: 0.95,
                    opacity: 1,
                  }}
                  transition={{
                    delay: 0.6 + i * 0.08,
                    type: "spring",
                    stiffness: 70,
                  }}
                />
              ))}

              {/* Inner petals - Layer 3 */}
              {[0, 1, 2, 3, 4, 5].map((i) => (
                <motion.path
                  key={`inner-${i}`}
                  d={generatePetalPath(32, 0.5)}
                  fill="url(#petalGradientInner)"
                  style={{
                    originX: "175px",
                    originY: "170px",
                    x: 175,
                    y: 170,
                  }}
                  initial={{ rotate: 0, scale: 0, opacity: 0 }}
                  animate={{
                    rotate: i * 60 + 0,
                    scale: 0.85,
                    opacity: 1,
                  }}
                  transition={{
                    delay: 0.9 + i * 0.1,
                    type: "spring",
                    stiffness: 80,
                  }}
                />
              ))}

              {/* Center petals - tight spiral */}
              {[0, 1, 2, 3, 4].map((i) => (
                <motion.path
                  key={`center-${i}`}
                  d={generatePetalPath(22, 0.4)}
                  fill={colorPalette.light}
                  style={{
                    originX: "175px",
                    originY: "170px",
                    x: 175,
                    y: 170,
                  }}
                  initial={{ rotate: 0, scale: 0, opacity: 0 }}
                  animate={{
                    rotate: i * 72 + 36,
                    scale: 0.7,
                    opacity: 1,
                  }}
                  transition={{
                    delay: 1.2 + i * 0.1,
                    type: "spring",
                    stiffness: 90,
                  }}
                />
              ))}

              {/* Very center - highlight */}
              <motion.circle
                cx="175"
                cy="170"
                r="8"
                fill={colorPalette.highlight}
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                transition={{ delay: 1.6, type: "spring" }}
              />
            </motion.g>
          )}

          {/* === WATER DROPS === */}
          <AnimatePresence>
            {watering && (
              <>
                {[0, 1, 2, 3, 4, 5].map((i) => (
                  <motion.g key={i}>
                    <motion.path
                      d={`M ${145 + i * 12 + Math.random() * 10} 80 
                          Q ${147 + i * 12} 90 ${145 + i * 12} 100`}
                      stroke="hsl(200, 80%, 60%)"
                      strokeWidth="3"
                      strokeLinecap="round"
                      fill="none"
                      initial={{ y: 0, opacity: 0 }}
                      animate={{ y: 280, opacity: [0, 1, 1, 0] }}
                      transition={{
                        duration: 1.2,
                        delay: i * 0.15,
                        repeat: Infinity,
                      }}
                    />
                    <motion.circle
                      cx={147 + i * 12 + Math.random() * 8}
                      cy={100}
                      r="4"
                      fill="hsl(200, 85%, 65%)"
                      initial={{ y: 0, opacity: 0, scale: 1 }}
                      animate={{ y: 280, opacity: [0, 1, 1, 0], scale: [1, 1.2, 0.8] }}
                      transition={{
                        duration: 1.2,
                        delay: i * 0.15,
                        repeat: Infinity,
                      }}
                    />
                  </motion.g>
                ))}
              </>
            )}
          </AnimatePresence>

          {/* === POT === */}
          <g>
            {/* Pot rim */}
            <path
              d="M 115 370 L 235 370 L 230 380 L 120 380 Z"
              fill="hsl(20, 55%, 45%)"
            />
            {/* Pot body */}
            <path
              d="M 120 380 L 130 430 L 220 430 L 230 380 Z"
              fill="hsl(20, 50%, 40%)"
            />
            {/* Pot highlight */}
            <path
              d="M 125 385 L 130 420 L 145 420 L 140 385 Z"
              fill="hsl(20, 55%, 50%)"
              opacity="0.5"
            />
            {/* Soil */}
            <ellipse cx="175" cy="378" rx="50" ry="8" fill="hsl(25, 40%, 30%)" />
          </g>
        </svg>
      </div>

      {/* Status */}
      <AnimatePresence mode="wait">
        <motion.p
          key={stage}
          className="font-body text-lg text-foreground font-medium mb-6 min-h-[3rem] whitespace-pre-line text-center"
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -10 }}
        >
          {current.message}
        </motion.p>
      </AnimatePresence>

      {/* Progress dots */}
      <div className="flex gap-3 mb-8">
        {stages.map((_, i) => (
          <motion.div
            key={i}
            className={`w-3 h-3 rounded-full transition-all duration-300 ${i <= stage
              ? "bg-gradient-to-r from-rose-400 to-rose-600 shadow-lg"
              : "bg-muted"
              }`}
            animate={{ scale: i === stage ? 1.3 : 1 }}
          />
        ))}
      </div>

      {/* Button */}
      {!isComplete ? (
        <motion.button
          onClick={water}
          disabled={watering}
          className="px-8 py-3 rounded-xl bg-gradient-rose text-primary-foreground font-body font-semibold text-lg shadow-lg disabled:opacity-60 disabled:cursor-not-allowed"
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
        >
          {watering ? "Watering... 💧" : "Water the Rose 🚿"}
        </motion.button>
      ) : (
        <motion.div
          className="flex flex-col items-center gap-4"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
        >
          <p className="font-heading text-2xl text-primary text-center">
            Dherai Dherai Badai Kanchuu, Timro rose is in fully bloomed! 🎉
          </p>
          <Button
            onClick={reset}
            variant="outline"
            className="px-6 py-2 border-primary text-primary hover:bg-primary/10"
          >
            Plant Again 🌱
          </Button>
        </motion.div>
      )}

      {/* Love Letter Dialog */}
      <Dialog open={showDialog} onOpenChange={setShowDialog}>
        <DialogContent className="max-w-md bg-white/95 backdrop-blur-md border-rose-200 shadow-2xl">
          <DialogHeader>
            <DialogTitle className="text-2xl font-heading text-rose-600 text-center">
              Happy Rose Day, Kanchuu! 🌹
            </DialogTitle>
            <DialogDescription className="text-center font-body text-rose-400">
              A special message just for you...
            </DialogDescription>
          </DialogHeader>
          <div className="py-4">
            <p className="font-body text-lg text-rose-800 leading-relaxed italic text-center">
              "My Dearest Sujana Devkota aka Kanchuu aka Miss aka Suju 🌻, <br /><br />
              Just like yo rose, mero maya for you grows more beautiful every single day. Timi mero lagi tyo sunshine that helps me bloom and the rain that nourishes my soul. <br /><br />
              Happy Rose Day to the most precious person in my life! ❤️
            </p>
          </div>
          <DialogFooter className="sm:justify-center">
            <Button
              className="bg-gradient-rose text-white border-0 hover:opacity-90"
              onClick={() => setShowDialog(false)}
            >
              Close with Love 💝
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </section>
  );
};

export default WaterTheRose;
