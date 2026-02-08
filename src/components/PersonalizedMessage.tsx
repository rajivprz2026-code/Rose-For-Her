import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

const messages = [
  "roses bloom brighter because you exist 🌹",
  "every petal whispers your name today 🌸",
  "you deserve a garden full of love 💐",
  "may your day be as beautiful as a rose in bloom 🌷",
  "love is in the air, and it's all for you 💕",
];

const PersonalizedMessage = () => {
  const [name, setName] = useState("");
  const [submitted, setSubmitted] = useState(false);
  const [message, setMessage] = useState("");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim()) return;
    const randomMsg = messages[Math.floor(Math.random() * messages.length)];
    setMessage(randomMsg);
    setSubmitted(true);
  };

  const reset = () => {
    setSubmitted(false);
    setName("");
    setMessage("");
  };

  return (
    <section className="min-h-[70vh] flex flex-col items-center justify-center py-20 px-4 bg-gradient-sky">
      <motion.h2
        className="font-heading text-4xl md:text-5xl text-gradient-rose mb-3 text-center"
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
      >
        A Special Message
      </motion.h2>
      <motion.p
        className="font-body text-muted-foreground text-lg mb-10 text-center"
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        transition={{ delay: 0.2 }}
      >
        Enter your name for a personalized Rose Day wish ✨
      </motion.p>

      <AnimatePresence mode="wait">
        {!submitted ? (
          <motion.form
            key="form"
            onSubmit={handleSubmit}
            className="flex flex-col items-center gap-4 w-full max-w-sm"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
          >
            <input
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="Your lovely name..."
              className="w-full px-5 py-3 rounded-xl border-2 border-border bg-card text-foreground font-body text-center text-lg focus:outline-none focus:border-primary transition-colors placeholder:text-muted-foreground"
            />
            <motion.button
              type="submit"
              className="px-8 py-3 rounded-xl bg-gradient-rose text-primary-foreground font-body font-semibold text-lg shadow-lg"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              Get My Rose Day Wish 🌹
            </motion.button>
          </motion.form>
        ) : (
          <motion.div
            key="result"
            className="flex flex-col items-center gap-6 max-w-lg px-4"
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0 }}
            transition={{ type: "spring", stiffness: 100 }}
          >
            <motion.div
              className="text-6xl"
              animate={{ rotate: [0, -10, 10, -5, 5, 0] }}
              transition={{ duration: 1, delay: 0.3 }}
            >
              🌹
            </motion.div>
            <div className="text-center">
              <h3 className="font-heading text-3xl md:text-4xl text-foreground mb-4">
                Dear <span className="text-gradient-rose italic">Kanchuu</span>,
              </h3>
              <p className="font-body text-xl text-muted-foreground leading-relaxed">
                {message}
              </p>
            </div>
            <motion.p
              className="font-heading text-lg text-primary italic"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.8 }}
            >
              Happy Rose Day! 💐
            </motion.p>
            <motion.button
              onClick={reset}
              className="mt-4 px-6 py-2 rounded-lg border-2 border-primary text-primary font-body font-medium hover:bg-primary hover:text-primary-foreground transition-colors"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              Try Another Name
            </motion.button>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
};

export default PersonalizedMessage;
