// ================================================================
// Partikel.tsx — titik-titik melayang yang tersambung garis tipis bila
// berdekatan (seperti jaring molekul), sedikit menjauh dari kursor.
// Canvas 2D, berhenti saat di luar layar / tab tersembunyi, dan diam
// untuk pengunjung yang memilih "kurangi gerakan".
// ================================================================
import { useEffect, useRef } from "react";
import { cn } from "@/lib/utils";

interface Props {
  className?: string;
  /** Warna titik & garis, format "r,g,b". */
  warna?: string;
  /** Kerapatan: jumlah titik per 10.000 px². */
  rapat?: number;
}

const Partikel = ({ className, warna = "31,95,208", rapat = 0.9 }: Props) => {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const kanvas = ref.current;
    if (!kanvas) return;
    const ctx = kanvas.getContext("2d");
    if (!ctx) return;
    const kurang = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);

    let w = 0, h = 0;
    let titik: Array<{ x: number; y: number; vx: number; vy: number; r: number }> = [];
    const kursor = { x: -9999, y: -9999 };

    const ukur = () => {
      const r = kanvas.getBoundingClientRect();
      w = r.width; h = r.height;
      kanvas.width = Math.round(w * dpr);
      kanvas.height = Math.round(h * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      const n = Math.min(120, Math.round(((w * h) / 10000) * rapat));
      titik = Array.from({ length: n }, () => ({
        x: Math.random() * w,
        y: Math.random() * h,
        vx: (Math.random() - 0.5) * 0.25,
        vy: (Math.random() - 0.5) * 0.25,
        r: 1 + Math.random() * 1.6,
      }));
    };
    ukur();
    const ro = new ResizeObserver(ukur);
    ro.observe(kanvas);

    const onGerak = (e: PointerEvent) => {
      const r = kanvas.getBoundingClientRect();
      kursor.x = e.clientX - r.left;
      kursor.y = e.clientY - r.top;
    };
    const onKeluar = () => { kursor.x = -9999; kursor.y = -9999; };
    window.addEventListener("pointermove", onGerak, { passive: true });
    document.addEventListener("pointerleave", onKeluar);

    let terlihat = true;
    const io = new IntersectionObserver(([e]) => { terlihat = e.isIntersecting; });
    io.observe(kanvas);

    const JARAK = 120;
    const gambar = () => {
      ctx.clearRect(0, 0, w, h);
      for (const p of titik) {
        if (!kurang) {
          // Menjauh pelan dari kursor.
          const dx = p.x - kursor.x, dy = p.y - kursor.y;
          const d2 = dx * dx + dy * dy;
          if (d2 < 140 * 140 && d2 > 0) {
            const f = (1 - Math.sqrt(d2) / 140) * 0.6;
            p.x += (dx / Math.sqrt(d2)) * f;
            p.y += (dy / Math.sqrt(d2)) * f;
          }
          p.x += p.vx; p.y += p.vy;
          if (p.x < 0 || p.x > w) p.vx *= -1;
          if (p.y < 0 || p.y > h) p.vy *= -1;
        }
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(${warna},0.45)`;
        ctx.fill();
      }
      for (let i = 0; i < titik.length; i++) {
        for (let j = i + 1; j < titik.length; j++) {
          const a = titik[i], b = titik[j];
          const d = Math.hypot(a.x - b.x, a.y - b.y);
          if (d < JARAK) {
            ctx.strokeStyle = `rgba(${warna},${0.12 * (1 - d / JARAK)})`;
            ctx.lineWidth = 1;
            ctx.beginPath();
            ctx.moveTo(a.x, a.y);
            ctx.lineTo(b.x, b.y);
            ctx.stroke();
          }
        }
      }
    };

    let raf = 0;
    if (kurang) gambar();
    else {
      const putar = () => {
        if (terlihat && !document.hidden) gambar();
        raf = requestAnimationFrame(putar);
      };
      raf = requestAnimationFrame(putar);
    }

    return () => {
      cancelAnimationFrame(raf);
      ro.disconnect();
      io.disconnect();
      window.removeEventListener("pointermove", onGerak);
      document.removeEventListener("pointerleave", onKeluar);
    };
  }, [warna, rapat]);

  return <canvas ref={ref} aria-hidden className={cn("pointer-events-none h-full w-full", className)} />;
};

export default Partikel;
