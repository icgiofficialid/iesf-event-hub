// ================================================================
// GulirHalus.tsx — gulir halus (Lenis) untuk seluruh situs.
//
// Dipasang sekali di App. Pengunjung yang memilih "kurangi gerakan" di
// sistemnya tetap memakai gulir bawaan peramban. Instans Lenis disimpan
// di window.__lenis supaya ScrollToTop dan tautan jangkar (#gallery)
// ikut memakai gulir yang sama.
// ================================================================
import { useEffect } from "react";
import Lenis from "lenis";

declare global {
  interface Window { __lenis?: Lenis }
}

const GulirHalus = () => {
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const lenis = new Lenis({ duration: 1.15, easing: (t) => 1 - Math.pow(1 - t, 4), anchors: { offset: -88 } });
    window.__lenis = lenis;
    let raf = 0;
    const jalan = (t: number) => { lenis.raf(t); raf = requestAnimationFrame(jalan); };
    raf = requestAnimationFrame(jalan);
    return () => { cancelAnimationFrame(raf); lenis.destroy(); delete window.__lenis; };
  }, []);
  return null;
};

export default GulirHalus;
