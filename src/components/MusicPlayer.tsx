import { useState, useRef, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";

const MusicPlayer = () => {
  const [playing, setPlaying] = useState(false);
  const [visible, setVisible] = useState(true);
  const audioRef = useRef<HTMLAudioElement | null>(null);

  useEffect(() => {
    // Use a royalty-free romantic melody via Web Audio API
    const ctx = new (window.AudioContext || (window as any).webkitAudioContext)();
    audioRef.current = null;

    // Create a simple gentle melody
    const playMelody = () => {
      const notes = [523.25, 659.25, 783.99, 659.25, 523.25, 587.33, 659.25, 523.25];
      const duration = 0.8;
      
      notes.forEach((freq, i) => {
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        osc.type = "sine";
        osc.frequency.value = freq;
        gain.gain.setValueAtTime(0, ctx.currentTime + i * duration);
        gain.gain.linearRampToValueAtTime(0.08, ctx.currentTime + i * duration + 0.1);
        gain.gain.linearRampToValueAtTime(0, ctx.currentTime + (i + 1) * duration);
        osc.connect(gain);
        gain.connect(ctx.destination);
        osc.start(ctx.currentTime + i * duration);
        osc.stop(ctx.currentTime + (i + 1) * duration);
      });
    };

    if (playing) {
      playMelody();
      const interval = setInterval(playMelody, notes_duration());
      function notes_duration() { return 0.8 * 8 * 1000; }
      return () => {
        clearInterval(interval);
        ctx.close();
      };
    } else {
      ctx.close();
    }
  }, [playing]);

  if (!visible) return null;

  return (
    <motion.div
      className="fixed bottom-6 right-6 z-50"
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 2 }}
    >
      <motion.button
        onClick={() => setPlaying(!playing)}
        className="flex items-center gap-2 px-4 py-3 rounded-full bg-card border-2 border-border shadow-lg font-body text-sm font-medium text-foreground"
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.95 }}
      >
        {playing ? (
          <>
            <motion.span
              className="flex gap-0.5"
              animate={{ opacity: [1, 0.5, 1] }}
              transition={{ repeat: Infinity, duration: 1 }}
            >
              {[1, 2, 3].map((i) => (
                <motion.div
                  key={i}
                  className="w-1 bg-primary rounded-full"
                  animate={{ height: [8, 16, 8] }}
                  transition={{ repeat: Infinity, duration: 0.6, delay: i * 0.15 }}
                />
              ))}
            </motion.span>
            <span>Playing</span>
          </>
        ) : (
          <>
            <span>🎵</span>
            <span>Play Music</span>
          </>
        )}
      </motion.button>
    </motion.div>
  );
};

export default MusicPlayer;
