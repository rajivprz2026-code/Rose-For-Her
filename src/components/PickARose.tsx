import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Button } from "@/components/ui/button";

interface RoseOption {
  color: string;
  name: string;
  emoji: string;
  meaning: string;
}

const roses: RoseOption[] = [
  { color: "hsl(0, 75%, 50%)", name: "Red Rose", emoji: "🌹", meaning: "A red rose for the love that burns brighter with every heartbeat. You are my forever flame ❤️\n(With you, love always blossoms.)" },
  { color: "hsl(340, 70%, 75%)", name: "Tulip", emoji: "🌷", meaning: "Like a tulip, you appeared quietly and made my world colorful\n(Every moment with you feels like spring.)" },
  { color: "hsl(45, 90%, 65%)", name: "Cherry Blossom", emoji: "🌸", meaning: "Some moments are short, but loving you feels eternal.\n(Like cherry blossoms, you make hearts race.)" },
  { color: "hsl(0, 0%, 95%)", name: "Sunflower", emoji: "🌻", meaning: "No matter where life turns, I’ll always face you.\n(Your Favourite Flower)" },
  { color: "hsl(15, 80%, 55%)", name: "Hibiscus", emoji: "🌺", meaning: "Bold, rare, and breathtaking — just like you.\n(Sensual, irresistible, like a wild hibiscus.)" },
  { color: "hsl(317, 50%, 50%)", name: "bouquet ", emoji: "💐", meaning: "All my feelings, wrapped into one gift for you.\n(All these flowers, yet you outshine them.)" },
];

interface PickARoseProps {
  onRosePicked: (color: string, name: string) => void;
}

const PickARose = ({ onRosePicked }: PickARoseProps) => {
  const [selectedRose, setSelectedRose] = useState<RoseOption | null>(null);

  const handleRoseClick = (rose: RoseOption) => {
    setSelectedRose(rose);
    onRosePicked(rose.color, rose.name);
  };

  const scrollToWater = () => {
    const waterSection = document.getElementById('water');
    if (waterSection) {
      waterSection.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section className="relative min-h-screen flex flex-col items-center justify-center py-20 px-4">
      <motion.h2
        className="font-heading text-4xl md:text-5xl text-gradient-rose mb-3 text-center"
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
      >
        Pick a Flower Kanchuu
      </motion.h2>
      <motion.p
        className="font-body text-muted-foreground text-lg mb-12 text-center"
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        transition={{ delay: 0.2 }}
      >
        Mathi ko man parena ? Afai Roja tani...
        <br />
        Each rose holds a special meaning. Pick one to grow it! 🌱
      </motion.p>

      <div className="grid grid-cols-2 md:grid-cols-3 gap-6 max-w-2xl w-full mb-8">
        {roses.map((rose, i) => (
          <motion.button
            key={rose.name}
            onClick={() => handleRoseClick(rose)}
            className={`relative group flex flex-col items-center p-6 rounded-2xl border-2 transition-colors cursor-pointer ${selectedRose?.name === rose.name
                ? "border-primary bg-primary/10 shadow-lg"
                : "border-border bg-card hover:border-primary/50"
              }`}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.1 }}
            whileHover={{ scale: 1.05, y: -4 }}
            whileTap={{ scale: 0.97 }}
          >
            <span className="text-5xl mb-3">{rose.emoji}</span>
            <span className="font-heading text-sm font-semibold text-foreground">{rose.name}</span>
            {/* Selected indicator */}
            {selectedRose?.name === rose.name && (
              <motion.div
                className="absolute -top-2 -right-2 w-6 h-6 bg-primary rounded-full flex items-center justify-center text-white text-xs"
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                transition={{ type: "spring" }}
              >
                ✓
              </motion.div>
            )}
          </motion.button>
        ))}
      </div>

      {/* Selected rose meaning displayed below */}
      <AnimatePresence mode="wait">
        {selectedRose && (
          <motion.div
            key={selectedRose.name}
            className="text-center mb-8 max-w-md"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.3 }}
          >
            <p className="font-heading text-xl text-primary mb-2">
              {selectedRose.emoji} {selectedRose.name}
            </p>
            <p className="font-body text-muted-foreground whitespace-pre-line">
              {selectedRose.meaning}
            </p>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Navigate to Water section button */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: selectedRose ? 1 : 0.5 }}
        transition={{ delay: 0.3 }}
      >
        <Button
          onClick={scrollToWater}
          disabled={!selectedRose}
          className="px-8 py-3 text-lg bg-gradient-rose text-white border-0 hover:opacity-90 disabled:opacity-50 disabled:cursor-not-allowed"
        >
          Afai Rose Ropxu ma 🌱
        </Button>
      </motion.div>
    </section>
  );
};

export default PickARose;
