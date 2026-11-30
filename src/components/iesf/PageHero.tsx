import { LucideIcon } from "lucide-react";
import { motion } from "framer-motion";

import TeksMuncul from "@/components/iesf/gerak/TeksMuncul";

type PageHeroProps = {
  eyebrow: string;
  title: string;
  description: string;
  icon: LucideIcon;
};

/** Kepala halaman dalam: label mono, judul besar per kata, garis ukur. */
const PageHero = ({ eyebrow, title, description, icon: Icon }: PageHeroProps) => {
  return (
    <section className="container pt-14 pb-10 md:pt-20 md:pb-14">
      <motion.div initial={{ opacity: 0, x: -12 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.6 }}
        className="section-label flex items-center gap-3">
        <span className="grid h-7 w-7 place-items-center rounded-full border border-foreground/30"><Icon className="h-3.5 w-3.5" /></span>
        {eyebrow}
      </motion.div>
      <TeksMuncul as="h1" teks={title} langsung className="mt-6 max-w-4xl text-4xl leading-[1.02] md:text-6xl" />
      <motion.div initial={{ scaleX: 0 }} animate={{ scaleX: 1 }} transition={{ duration: 1.1, delay: 0.3, ease: [0.22, 1, 0.36, 1] }}
        className="mt-8 h-px origin-left bg-foreground/30" />
      <motion.p initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7, delay: 0.45 }}
        className="mt-6 max-w-2xl leading-8 text-muted-foreground">
        {description}
      </motion.p>
    </section>
  );
};

export default PageHero;
