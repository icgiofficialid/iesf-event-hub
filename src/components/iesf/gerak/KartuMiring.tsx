// ================================================================
// KartuMiring.tsx — kartu yang memiring 3D mengikuti kursor, dengan
// kilap tipis yang ikut bergerak. Di layar sentuh tetap datar.
// ================================================================
import { useRef, type ReactNode } from "react";
import { motion, useMotionTemplate, useMotionValue, useReducedMotion, useSpring, useTransform } from "framer-motion";
import { cn } from "@/lib/utils";

interface Props {
  children: ReactNode;
  className?: string;
  /** Sudut maksimum (derajat). */
  sudut?: number;
}

const KartuMiring = ({ children, className, sudut = 10 }: Props) => {
  const ref = useRef<HTMLDivElement>(null);
  const kurang = useReducedMotion();
  const px = useMotionValue(0.5);
  const py = useMotionValue(0.5);
  const pegas = { stiffness: 220, damping: 20, mass: 0.6 };
  const rx = useSpring(useTransform(py, [0, 1], [sudut, -sudut]), pegas);
  const ry = useSpring(useTransform(px, [0, 1], [-sudut, sudut]), pegas);
  const kx = useTransform(px, (v) => `${v * 100}%`);
  const ky = useTransform(py, (v) => `${v * 100}%`);
  const kilap = useMotionTemplate`radial-gradient(420px circle at ${kx} ${ky}, rgba(255,255,255,0.22), transparent 45%)`;

  const gerak = (e: React.PointerEvent) => {
    if (kurang || e.pointerType !== "mouse" || !ref.current) return;
    const r = ref.current.getBoundingClientRect();
    px.set((e.clientX - r.left) / r.width);
    py.set((e.clientY - r.top) / r.height);
  };
  const lepas = () => { px.set(0.5); py.set(0.5); };

  return (
    <div className={cn("perspective", className)}>
      <motion.div ref={ref} onPointerMove={gerak} onPointerLeave={lepas}
        style={{ rotateX: rx, rotateY: ry }} className="preserve-3d relative h-full">
        {children}
        <motion.div aria-hidden className="pointer-events-none absolute inset-0 rounded-[inherit] mix-blend-soft-light"
          style={{ background: kilap }} />
      </motion.div>
    </div>
  );
};

export default KartuMiring;
