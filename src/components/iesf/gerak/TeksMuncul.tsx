// ================================================================
// TeksMuncul.tsx — judul yang naik kata demi kata dari balik garis
// saat masuk layar (masker per kata, bukan sekadar fade).
// ================================================================
import { motion, useReducedMotion } from "framer-motion";
import type { ElementType } from "react";
import { cn } from "@/lib/utils";

interface Props {
  teks: string;
  as?: ElementType;
  className?: string;
  /** Kata yang diberi warna aksen (cocok persis, tanpa tanda baca). */
  sorot?: string[];
  tunda?: number;
  /** Langsung jalan saat dimuat (hero), bukan menunggu masuk layar. */
  langsung?: boolean;
}

const TeksMuncul = ({ teks, as: Tag = "h2", className, sorot = [], tunda = 0, langsung = false }: Props) => {
  const kurang = useReducedMotion();
  const kata = teks.split(" ");
  const pemicu = langsung
    ? { animate: "tampil" as const }
    : { whileInView: "tampil" as const, viewport: { once: true, amount: 0.6 } };
  return (
    <Tag className={cn("text-balance", className)} aria-label={teks}>
      <motion.span initial={kurang ? "tampil" : "awal"} {...pemicu} aria-hidden
        transition={{ staggerChildren: 0.06, delayChildren: tunda }} className="inline">
        {kata.map((k, i) => (
          <span key={i} className="inline-block overflow-hidden pb-[0.12em] align-bottom">
            <motion.span
              className={cn("inline-block", sorot.includes(k.replace(/[.,!?]/g, "")) && "gradient-text")}
              variants={{ awal: { y: "105%", rotate: 4 }, tampil: { y: "0%", rotate: 0 } }}
              transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
            >
              {k}
            </motion.span>
            {i < kata.length - 1 && " "}
          </span>
        ))}
      </motion.span>
    </Tag>
  );
};

export default TeksMuncul;
