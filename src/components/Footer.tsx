import { motion } from "framer-motion";

const Footer = () => (
  <footer className="py-12 px-4 text-center">
    <motion.p
      className="font-body text-sm text-muted-foreground"
      initial={{ opacity: 0 }}
      whileInView={{ opacity: 1 }}
      viewport={{ once: true }}
    >
      Made with 💕 by Rajiv for Rose Day 2026
    </motion.p>
  </footer>
);

export default Footer;
