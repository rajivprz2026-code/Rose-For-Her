import { motion } from "framer-motion";

const HeroSection = () => {
  return (
    <section className="relative min-h-screen flex flex-col items-center justify-center px-4 overflow-hidden bg-gradient-sky">
      {/* Decorative circles */}
      <motion.div
        className="absolute w-96 h-96 rounded-full opacity-20"
        style={{ background: "hsl(340, 60%, 75%)", top: "-10%", right: "-10%" }}
        animate={{ scale: [1, 1.1, 1], rotate: [0, 10, 0] }}
        transition={{ repeat: Infinity, duration: 8, ease: "easeInOut" }}
      />
      <motion.div
        className="absolute w-64 h-64 rounded-full opacity-15"
        style={{ background: "hsl(340, 70%, 45%)", bottom: "10%", left: "-5%" }}
        animate={{ scale: [1, 1.15, 1] }}
        transition={{ repeat: Infinity, duration: 6, ease: "easeInOut" }}
      />

      <motion.div
        className="text-7xl md:text-9xl mb-6"
        initial={{ scale: 0 }}
        animate={{ scale: 1, rotate: [0, -10, 10, 0] }}
        transition={{ type: "spring", stiffness: 100, delay: 0.2 }}
      >
        🌹
      </motion.div>

      <motion.h1
        className="font-heading text-5xl md:text-7xl lg:text-8xl text-gradient-rose text-center mb-4 leading-tight"
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.4, duration: 0.8 }}
      >
        Happy Rose Day Kanchuu
      </motion.h1>

      <motion.p
        className="font-body text-lg md:text-xl text-muted-foreground text-center max-w-lg mb-8"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.7, duration: 0.6 }}
      >
        Where every petal tells a story of love, beauty, and affection 🌸🤧
      </motion.p>



      {/* Scroll indicator */}
      <motion.div
        className="absolute bottom-10 flex flex-col items-center gap-2"
        animate={{ y: [0, 8, 0] }}
        transition={{ repeat: Infinity, duration: 2 }}
      >
        <span className="font-body text-sm text-muted-foreground">Scroll to explore</span>
        <div className="w-5 h-8 rounded-full border-2 border-muted-foreground flex justify-center pt-1">
          <motion.div
            className="w-1.5 h-1.5 rounded-full bg-muted-foreground"
            animate={{ y: [0, 12, 0] }}
            transition={{ repeat: Infinity, duration: 1.5 }}
          />
        </div>
      </motion.div>
    </section>
  );
};

export default HeroSection;
