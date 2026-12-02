// ================================================================
// SiteFooter.tsx — kaki halaman navy yang tenang: logo + deskripsi,
// kolom tautan, dan baris hak cipta. Kolom muncul bergeser satu per satu.
// ================================================================
import { motion } from "framer-motion";
import { ArrowUpRight, Instagram, Mail, Youtube } from "lucide-react";
import { footerColumns } from "@/components/iesf/siteData";
import { NavLink } from "@/components/NavLink";
import { useLang } from "@/components/LanguageProvider";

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

const SOSIAL = [
  { ikon: Instagram, href: linkMap.Instagram, label: "Instagram" },
  { ikon: Youtube, href: linkMap.YouTube, label: "YouTube" },
  { ikon: Mail, href: linkMap["Email Support"], label: "Email" },
];

const SiteFooter = () => {
  const { lang } = useLang();
  return (
    <footer className="relative mt-20 overflow-hidden bg-[#0E1336] text-white">
      <div aria-hidden className="pointer-events-none absolute -top-40 left-1/2 h-80 w-[60rem] -translate-x-1/2 rounded-full bg-[#1F5FD0]/25 blur-3xl" />
      <div className="container relative grid gap-12 py-16 md:grid-cols-[1.3fr_1fr]">
        <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.7 }}
          className="space-y-5">
          <img src="/logo.png" alt="IESF" className="h-10 w-auto brightness-[1.8] saturate-150" />
          <p className="max-w-md leading-relaxed text-white/70">
            International Engineering Science Fair — an international stage where young engineers and scientists test
            ideas, present them to experts, and grow their network.
          </p>
          <div className="flex gap-3">
            {SOSIAL.map(({ ikon: Ikon, href, label }) => (
              <a key={label} href={href} target="_blank" rel="noopener noreferrer" aria-label={label}
                className="grid h-10 w-10 place-items-center rounded-full bg-white/10 transition-all hover:-translate-y-1 hover:bg-[#F9B90B] hover:text-[#0E1336]">
                <Ikon className="h-4 w-4" />
              </a>
            ))}
          </div>
        </motion.div>

        <div className="grid grid-cols-2 gap-8 sm:grid-cols-4 md:grid-cols-2 lg:grid-cols-4">
          {footerColumns.map((column, i) => (
            <motion.div key={typeof column.title === "string" ? column.title : column.title[lang]}
              initial={{ opacity: 0, x: 24 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ duration: 0.6, delay: i * 0.08 }}>
              <h3 className="text-sm font-semibold text-white">
                {typeof column.title === "string" ? column.title : column.title[lang]}
              </h3>
              <ul className="mt-4 space-y-2.5 text-sm">
                {column.links.map((link) => {
                  const linkText = typeof link === "string" ? link : link[lang];
                  const href = linkMap[linkText] ?? "/";
                  const luar = /^(https?:|mailto:)/.test(href);
                  const kelas = "group inline-flex items-center gap-1 text-white/65 transition-colors hover:text-white";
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
            </motion.div>
          ))}
        </div>
      </div>

      <div className="container relative flex flex-col gap-2 border-t border-white/10 py-6 text-xs text-white/50 sm:flex-row sm:justify-between">
        <p>© {new Date().getFullYear()} International Engineering Science Fair (IESF). All rights reserved.</p>
        <p>Organised by Indonesian Centre for Giftedness Innovation (ICGI)</p>
      </div>
    </footer>
  );
};

export default SiteFooter;
