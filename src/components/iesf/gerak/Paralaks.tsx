// ================================================================
// Paralaks.tsx — pembungkus yang menggeser isinya pelan ke atas/bawah
// mengikuti posisinya di layar saat halaman digulir, sehingga lapisan
// yang berbeda kecepatannya terasa berkedalaman.
//
// `kecepatan` = jarak geser maksimum (px) dari tengah layar; positif =
// tertinggal di belakang (lebih lambat), negatif = melaju di depan.
// Di layar sempit jaraknya dipangkas separuh; "kurangi gerakan" = diam.
// ================================================================
import { useEffect, useRef, useState, type ReactNode } from "react";
import { motion, useReducedMotion, useScroll, useSpring, useTransform } from "framer-motion";

interface Props {
  children: ReactNode;
  kecepatan?: number;
  /** Ikut sedikit membesar saat berada di tengah layar. */
  skala?: boolean;
  className?: string;
}

const Paralaks = ({ children, kecepatan = 40, skala = false, className }: Props) => {
  const ref = useRef<HTMLDivElement>(null);
  const kurang = useReducedMotion();
  const [sempit, setSempit] = useState(false);

  useEffect(() => {
    const ukur = () => setSempit(window.innerWidth < 768);
    ukur();
    window.addEventListener("resize", ukur);
    return () => window.removeEventListener("resize", ukur);
  }, []);

  const jarak = kurang ? 0 : sempit ? kecepatan / 2 : kecepatan;
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const y = useSpring(useTransform(scrollYProgress, [0, 1], [jarak, -jarak]), { stiffness: 90, damping: 22, mass: 0.4 });
  const s = useTransform(scrollYProgress, [0, 0.5, 1], skala && !kurang ? [0.96, 1, 0.96] : [1, 1, 1]);

  return (
    <motion.div ref={ref} style={{ y, scale: s }} className={className}>
      {children}
    </motion.div>
  );
};

export default Paralaks;
