import { ReactNode, useEffect, useState } from "react";
import { motion, useScroll, useSpring } from "framer-motion";
import { ArrowUp } from "lucide-react";

import SiteFooter from "@/components/iesf/SiteFooter";
import SiteNavbar from "@/components/iesf/SiteNavbar";
import ScrollToTop from "@/components/iesf/ScrollToTop";

type SiteShellProps = {
  children: ReactNode;
  showFooter?: boolean;
};

const SiteShell = ({ children, showFooter = true }: SiteShellProps) => {
  const [showTop, setShowTop] = useState(false);
  const { scrollYProgress } = useScroll();
  const progres = useSpring(scrollYProgress, { stiffness: 140, damping: 26, mass: 0.3 });

  useEffect(() => {
    const handleScroll = () => setShowTop(window.scrollY > 600);
    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const keAtas = () => {
    if (window.__lenis) window.__lenis.scrollTo(0, { duration: 1.4 });
    else window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <div className="min-h-screen overflow-x-clip text-foreground">
      <ScrollToTop />
      {/* Garis kemajuan baca — kuning bintang, di tepi paling atas. */}
      <motion.div aria-hidden style={{ scaleX: progres }}
        className="fixed inset-x-0 top-0 z-[70] h-[3px] origin-left bg-gradient-to-r from-primary to-[#F9B90B]" />
      <SiteNavbar />
      <motion.main
        className="relative"
        initial={{ opacity: 0, y: 14 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
      >
        {children}
      </motion.main>
      {showFooter ? <SiteFooter /> : null}

      <motion.button
        type="button"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: showTop ? 1 : 0, y: showTop ? 0 : 20, pointerEvents: showTop ? "auto" : "none" }}
        transition={{ duration: 0.25 }}
        onClick={keAtas}
        className="fixed bottom-6 right-6 z-50 grid h-12 w-12 place-items-center rounded-full bg-primary text-primary-foreground shadow-[0_10px_24px_-10px_hsl(var(--primary)/0.8)] transition-transform hover:-translate-y-0.5"
        aria-label="Scroll to top"
      >
        <ArrowUp className="h-5 w-5" />
      </motion.button>
    </div>
  );
};

export default SiteShell;
