// ================================================================
// PitaBerjalan.tsx — pita teks/logo yang berjalan terus (loop), dan
// mengikuti arah serta kecepatan gulir pengunjung: gulir ke bawah →
// pita melaju, gulir ke atas → pita berbalik arah.
// ================================================================
import { useRef, type ReactNode } from "react";
import {
  motion, useAnimationFrame, useMotionValue, useReducedMotion, useScroll,
  useSpring, useTransform, useVelocity, wrap,
} from "framer-motion";
import { cn } from "@/lib/utils";

interface Props {
  children: ReactNode;
  /** Persen lebar per detik saat diam. Negatif = ke kanan. */
  laju?: number;
  className?: string;
  ikutGulir?: boolean;
}

const PitaBerjalan = ({ children, laju = 3, className, ikutGulir = true }: Props) => {
  const kurang = useReducedMotion();
  const x = useMotionValue(0);
  const { scrollY } = useScroll();
  const kecepatan = useSpring(useVelocity(scrollY), { damping: 50, stiffness: 400 });
  const faktor = useTransform(kecepatan, [-1500, 0, 1500], [-4, 0, 4], { clamp: false });
  const arah = useRef(1);
  const geser = useTransform(x, (v) => `${wrap(-50, 0, v)}%`);

  useAnimationFrame((_, delta) => {
    if (kurang) return;
    let langkah = arah.current * laju * (delta / 1000);
    if (ikutGulir) {
      const f = faktor.get();
      if (f < 0) arah.current = -1; else if (f > 0) arah.current = 1;
      langkah += langkah * Math.abs(f);
    }
    x.set(x.get() - langkah);
  });

  return (
    <div className={cn("overflow-hidden whitespace-nowrap", className)}>
      <motion.div className="flex w-max" style={{ x: geser }}>
        <div className="flex shrink-0 items-center">{children}</div>
        <div className="flex shrink-0 items-center" aria-hidden>{children}</div>
      </motion.div>
    </div>
  );
};

export default PitaBerjalan;
