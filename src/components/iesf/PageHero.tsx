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
        className="section-label">
        <Icon className="h-3.5 w-3.5" />
        {eyebrow}
      </motion.div>
      <TeksMuncul as="h1" teks={title} langsung className="mt-5 max-w-4xl text-4xl leading-tight md:text-5xl" />
      <motion.div initial={{ scaleX: 0 }} animate={{ scaleX: 1 }} transition={{ duration: 1.1, delay: 0.3, ease: [0.22, 1, 0.36, 1] }}
        className="mt-8 h-1 w-24 origin-left rounded-full bg-gradient-to-r from-primary to-[#F9B90B]" />
      <motion.p initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7, delay: 0.45 }}
        className="mt-6 max-w-2xl leading-8 text-muted-foreground">
        {description}
      </motion.p>
    </section>
  );
};

export default PageHero;
