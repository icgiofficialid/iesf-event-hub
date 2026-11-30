import { ReactNode } from "react";
import { motion, useReducedMotion } from "framer-motion";

type SectionRevealProps = {
  children: ReactNode;
  className?: string;
  delay?: number;
  y?: number;
  x?: number;
};

/**
 * Muncul saat masuk layar: naik, menajam dari kabur, dan sedikit
 * membesar — dipakai di seluruh halaman.
 */
const SectionReveal = ({ children, className, delay = 0, y = 36, x = 0 }: SectionRevealProps) => {
  const kurang = useReducedMotion();
  return (
    <motion.div
      className={className}
      initial={kurang ? false : { opacity: 0, y, x, filter: "blur(8px)", scale: 0.985 }}
      whileInView={{ opacity: 1, y: 0, x: 0, filter: "blur(0px)", scale: 1 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: 0.9, delay, ease: [0.22, 1, 0.36, 1] }}
    >
      {children}
    </motion.div>
  );
};

export default SectionReveal;
