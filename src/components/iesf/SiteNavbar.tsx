// ================================================================
// SiteNavbar.tsx — bilah atas berbentuk kapsul yang mengapung.
// Lebar penuh & transparan di puncak halaman, lalu mengecil menjadi
// kapsul padat saat digulir; menyembunyikan diri saat menggulir ke
// bawah dan kembali saat menggulir ke atas. Penanda tautan aktif
// meluncur antar-menu (layoutId).
// ================================================================
import { Menu, X, Sun, Moon, ArrowUpRight } from "lucide-react";
import { useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { AnimatePresence, motion, useMotionValueEvent, useScroll } from "framer-motion";
import { useTheme } from "@/components/ThemeProvider";
import { useLang } from "@/components/LanguageProvider";
import { cn } from "@/lib/utils";

const NAV_ITEMS = [
  { label: { en: "Home",            id: "Beranda"         }, href: "/" },
  { label: { en: "Upcoming Events", id: "Event Mendatang" }, href: "/events" },
  { label: { en: "Past Events",     id: "Event Lalu"      }, href: "/past-events" },
  { label: { en: "FAQ",             id: "FAQ"             }, href: "/faq" },
  { label: { en: "Contact Us",      id: "Kontak"          }, href: "/contact" },
  { label: { en: "News",            id: "Berita"          }, href: "/news" },
];

const aktifDi = (path: string, href: string) => (href === "/" ? path === "/" : path === href || path.startsWith(`${href}/`));

const ThemeToggle = () => {
  const { theme, toggle } = useTheme();
  return (
    <button onClick={toggle} aria-label="Toggle theme"
      className="grid h-9 w-9 place-items-center overflow-hidden rounded-full border border-border bg-surface transition-colors hover:border-foreground/50">
      <AnimatePresence mode="wait" initial={false}>
        <motion.span key={theme} initial={{ y: 14, rotate: -90, opacity: 0 }} animate={{ y: 0, rotate: 0, opacity: 1 }}
          exit={{ y: -14, rotate: 90, opacity: 0 }} transition={{ duration: 0.25 }}>
          {theme === "dark" ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
        </motion.span>
      </AnimatePresence>
    </button>
  );
};

const SiteNavbar = () => {
  const [open, setOpen] = useState(false);
  const [padat, setPadat] = useState(false);
  const [sembunyi, setSembunyi] = useState(false);
  const { lang } = useLang();
  const { pathname } = useLocation();
  const { scrollY } = useScroll();

  useMotionValueEvent(scrollY, "change", (y) => {
    const lalu = scrollY.getPrevious() ?? 0;
    setPadat(y > 40);
    setSembunyi(y > 420 && y > lalu && !open);
  });

  return (
    <motion.header
      className="sticky top-0 z-50 px-3 pt-3 md:px-6"
      animate={{ y: sembunyi ? -110 : 0 }}
      transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
    >
      <nav className={cn(
        "mx-auto flex items-center justify-between gap-4 rounded-full border px-3 py-2 transition-all duration-500",
        padat
          ? "max-w-5xl border-foreground/15 bg-background/85 shadow-[0_12px_30px_-18px_hsl(var(--foreground)/0.45)] backdrop-blur-md"
          : "max-w-[1400px] border-transparent bg-transparent",
      )}>
        <Link to="/" className="group flex items-center gap-2 pl-2" aria-label="IESF home">
          <motion.img src="/logo.png" alt="IESF" className="h-8 w-auto object-contain dark:brightness-[1.8] dark:saturate-150"
            whileHover={{ rotate: -6, scale: 1.06 }} transition={{ type: "spring", stiffness: 300, damping: 14 }} />
          <span className="hidden font-mono text-[10px] uppercase leading-tight tracking-[0.18em] text-muted-foreground sm:block">
            Engineering<br />Science Fair
          </span>
        </Link>

        <div className="hidden items-center gap-1 lg:flex">
          {NAV_ITEMS.map((item) => {
            const aktif = aktifDi(pathname, item.href);
            return (
              <Link key={item.href} to={item.href}
                className={cn("relative rounded-full px-3.5 py-2 text-sm transition-colors", aktif ? "text-background" : "text-foreground/75 hover:text-foreground")}>
                {aktif && (
                  <motion.span layoutId="nav-aktif" className="absolute inset-0 -z-0 rounded-full bg-foreground"
                    transition={{ type: "spring", stiffness: 380, damping: 32 }} />
                )}
                <span className="relative z-10">{item.label[lang]}</span>
              </Link>
            );
          })}
        </div>

        <div className="flex items-center gap-2">
          <ThemeToggle />
          <Link to="/register" className="hidden items-center gap-1.5 rounded-full bg-accent px-4 py-2 text-sm font-semibold text-accent-foreground ring-1 ring-foreground transition-transform hover:-translate-y-0.5 md:inline-flex">
            Register <ArrowUpRight className="h-4 w-4" />
          </Link>
          <button type="button" onClick={() => setOpen((v) => !v)} aria-label="Toggle navigation" aria-expanded={open}
            className="grid h-9 w-9 place-items-center rounded-full bg-foreground text-background lg:hidden">
            {open ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
          </button>
        </div>
      </nav>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: -12, scale: 0.98 }} animate={{ opacity: 1, y: 0, scale: 1 }} exit={{ opacity: 0, y: -8, scale: 0.98 }}
            transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
            className="mx-auto mt-2 max-w-5xl overflow-hidden rounded-3xl border border-foreground/15 bg-background/95 p-3 backdrop-blur-md lg:hidden"
          >
            <motion.ul initial="a" animate="b" transition={{ staggerChildren: 0.04 }} className="grid">
              {NAV_ITEMS.map((item, i) => (
                <motion.li key={item.href} variants={{ a: { opacity: 0, x: -12 }, b: { opacity: 1, x: 0 } }}>
                  <Link to={item.href} onClick={() => setOpen(false)}
                    className={cn("flex items-baseline gap-3 rounded-2xl px-4 py-3 font-display text-2xl transition-colors",
                      aktifDi(pathname, item.href) ? "bg-foreground text-background" : "hover:bg-panel")}>
                    <span className="font-mono text-[10px] opacity-60">0{i + 1}</span>{item.label[lang]}
                  </Link>
                </motion.li>
              ))}
            </motion.ul>
            <Link to="/register" onClick={() => setOpen(false)} className="btn-star mt-3 w-full justify-center">
              Register now <ArrowUpRight className="h-4 w-4" />
            </Link>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.header>
  );
};

export default SiteNavbar;
