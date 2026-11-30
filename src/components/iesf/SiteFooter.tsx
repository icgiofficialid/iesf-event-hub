// ================================================================
// SiteFooter.tsx — kaki halaman bertinta gelap dengan tanda kata "IESF"
// raksasa yang huruf-hurufnya naik bergantian saat footer masuk layar.
// ================================================================
import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { footerColumns } from "@/components/iesf/siteData";
import { NavLink } from "@/components/NavLink";
import { useLang } from "@/components/LanguageProvider";
import PitaBerjalan from "@/components/iesf/gerak/PitaBerjalan";

const linkMap: Record<string, string> = {
  "About IESF": "/about",
  "Timeline": "/registration#timeline",
  "Registration": "/#register",
  "FAQ": "/faq",
  "Contact Team": "/contact",
  "WhatsApp Help": "https://wa.me/628139905880",
  "Email Support": "mailto:iesfofficial.icgi@gmail.com",
  "Instagram": "https://www.instagram.com/iesfofficial.icgi?igsh=MWdnM3I3cGk5cTBlNg==",
  "YouTube": "https://www.youtube.com/@icgiofficial",
};

const HURUF = ["I", "E", "S", "F"];

const SiteFooter = () => {
  const { lang } = useLang();
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end end"] });

  return (
    <footer ref={ref} className="relative mt-24 overflow-hidden bg-[#0B0F2E] text-[#F3EFE4]">
      <div className="border-y border-white/10 py-4">
        <PitaBerjalan laju={2}>
          {Array.from({ length: 6 }).map((_, i) => (
            <a key={i} href="mailto:iesfofficial.icgi@gmail.com" className="mx-6 inline-flex items-center gap-4 font-display text-2xl md:text-4xl">
              Let&rsquo;s build something <span className="text-[#F9B90B]">✦</span> iesfofficial.icgi@gmail.com <span className="text-[#F9B90B]">✦</span>
            </a>
          ))}
        </PitaBerjalan>
      </div>

      <div className="container grid gap-12 py-14 md:grid-cols-[1.3fr_1fr]">
        <div className="space-y-5">
          <p className="font-mono text-[11px] uppercase tracking-[0.22em] text-white/50">International Engineering Science Fair · by ICGI</p>
          <p className="max-w-md text-lg leading-relaxed text-white/80">
            An international stage where young engineers and scientists test ideas, defend them in front of experts, and leave with a network.
          </p>
          <a href="https://www.instagram.com/iesfofficial.icgi?igsh=MWdnM3I3cGk5cTBlNg==" target="_blank" rel="noopener noreferrer"
            className="inline-flex items-center gap-2 border-b border-white/40 pb-1 text-sm hover:border-[#F9B90B] hover:text-[#F9B90B]">
            Follow @iesfofficial.icgi <ArrowUpRight className="h-4 w-4" />
          </a>
        </div>

        <div className="grid grid-cols-2 gap-8 sm:grid-cols-4 md:grid-cols-2 lg:grid-cols-4">
          {footerColumns.map((column) => (
            <div key={typeof column.title === "string" ? column.title : column.title[lang]}>
              <h3 className="font-mono text-[11px] font-normal uppercase tracking-[0.22em] text-white/50">
                {typeof column.title === "string" ? column.title : column.title[lang]}
              </h3>
              <ul className="mt-4 space-y-2.5 text-sm">
                {column.links.map((link) => {
                  const linkText = typeof link === "string" ? link : link[lang];
                  const href = linkMap[linkText] ?? "/";
                  const luar = /^(https?:|mailto:)/.test(href);
                  const kelas = "group inline-flex items-center gap-1 text-white/80 transition-colors hover:text-[#F9B90B]";
                  return (
                    <li key={linkText}>
                      {luar ? (
                        <a href={href} target="_blank" rel="noopener noreferrer" className={kelas}>
                          {linkText}<ArrowUpRight className="h-3 w-3 opacity-0 transition-opacity group-hover:opacity-100" />
                        </a>
                      ) : (
                        <NavLink to={href} className={kelas}>{linkText}</NavLink>
                      )}
                    </li>
                  );
                })}
              </ul>
            </div>
          ))}
        </div>
      </div>

      {/* Tanda kata raksasa: tiap huruf naik dengan tempo berbeda. */}
      <div className="container flex select-none items-end justify-between overflow-hidden pb-2" aria-hidden>
        {HURUF.map((h, i) => (
          <Huruf key={h} h={h} i={i} p={scrollYProgress} />
        ))}
      </div>

      <div className="container flex flex-col gap-2 border-t border-white/10 py-5 text-xs text-white/50 sm:flex-row sm:justify-between">
        <p>© {new Date().getFullYear()} International Engineering Science Fair (IESF). All rights reserved.</p>
        <p className="font-mono uppercase tracking-[0.18em]">Organised by Indonesian Centre for Giftedness Innovation</p>
      </div>
    </footer>
  );
};

const Huruf = ({ h, i, p }: { h: string; i: number; p: ReturnType<typeof useScroll>["scrollYProgress"] }) => {
  const y = useTransform(p, [0.2 + i * 0.08, 0.9], ["100%", "0%"]);
  return (
    <motion.span style={{ y }}
      className={`font-display text-[27vw] font-extrabold leading-[0.78] tracking-[-0.06em] md:text-[24vw] ${i === 3 ? "text-[#F9B90B]" : ""}`}>
      {h}
    </motion.span>
  );
};

export default SiteFooter;
