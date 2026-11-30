// ================================================================
// Index.tsx — beranda IESF
//
// Urutan: hero dengan objek orbit 3D → pita kata berjalan (ikut arah
// gulir) → "Tentang" dengan kartu bertumpuk 3D → event mendatang
// (bergeser mendatar saat digulir) → mitra (pita logo) → berita
// editorial (gambar mengikuti kursor) → ajakan penutup.
// Data tetap dari EVENTS_REGISTRY (+ dashboard) dan newsItems.
// ================================================================
import { lazy, Suspense, useEffect, useLayoutEffect, useRef, useState } from "react";
import {
  AnimatePresence, motion, useMotionValue, useReducedMotion, useScroll, useSpring, useTransform,
  type MotionValue,
} from "framer-motion";
import { X, ArrowRight, ArrowUpRight, MapPin, Calendar } from "lucide-react";
import { useNavigate, Link } from "react-router-dom";
import SiteShell from "@/components/iesf/SiteShell";
import SectionReveal from "@/components/iesf/SectionReveal";
import TeksMuncul from "@/components/iesf/gerak/TeksMuncul";
import PitaBerjalan from "@/components/iesf/gerak/PitaBerjalan";
import KartuMiring from "@/components/iesf/gerak/KartuMiring";
import { pageMeta } from "@/components/iesf/siteData";
import { useLang } from "@/components/LanguageProvider";
import { useTheme } from "@/components/ThemeProvider";
import { getVisibleEvents, type EventMeta } from "@/config/eventRegistry";
import { newsItems } from "@/config/newsData";
import { cn } from "@/lib/utils";

const AdeganOrbit = lazy(() => import("@/components/iesf/gerak/AdeganOrbit"));

const ORGANIZER_LOGOS: { name: string; url: string; width?: number }[] = [
  { name: "Indonesian Centre for Giftedness Innovation (ICGI)", url: "https://res.cloudinary.com/dwhobhexj/image/upload/v1778572483/Logo_ICGI_Bg_Transparant_1_rdvff1.png", width: 100 },
  { name: "INDONESIAN YOUNG SCIENTIST ASSOCIATION (IYSA)", url: "https://res.cloudinary.com/dwhobhexj/image/upload/v1778572483/logo_IYSA_bagus_e6uai3.png", width: 100 },
  { name: "Faculty of Engineering and Technology, IPB University", url: "https://res.cloudinary.com/dwhobhexj/image/upload/v1778572483/Logo_IPB_1_bqies4.png", width: 100 },
];

const PILAR = [
  { kode: "A", judul: "Global Foundation", isi: "The advancement of science, technology, and engineering has become a vital foundation for the future of global society." },
  { kode: "B", judul: "Innovation Platform", isi: "An international academic innovation platform emphasizing scientific exploration, engineering creativity, and interdisciplinary thinking." },
  { kode: "C", judul: "Premier Showcase", isi: "A venue where participants showcase projects, demonstrate analytical skills, and receive evaluations from distinguished academic experts." },
  { kode: "D", judul: "Innovation Ecosystem", isi: "Beyond competition: academic exhibitions, specialised workshops, and networking that outlive the event week." },
  { kode: "E", judul: "Youth Innovation Festival", isi: "Not merely a contest — a festival celebrating education, cultural exchange, and the next generation of scientists and engineers." },
];

const KATA_PITA = ["Engineering", "Science", "Invention", "Research", "Prototype", "Robotics", "Energy", "Environment"];

// ── Label mono kecil dengan nomor bagian ──────────────────────────
const LabelBagian = ({ no, children, className }: { no: string; children: React.ReactNode; className?: string }) => (
  <div className={cn("section-label flex items-center gap-3", className)}>
    <span className="text-foreground/50">{no}</span>
    <span className="h-px w-8 bg-current opacity-50" />
    {children}
  </div>
);

// ── HERO ──────────────────────────────────────────────────────────
const Hero = ({ next }: { next?: EventMeta }) => {
  const { theme } = useTheme();
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const yTeks = useTransform(scrollYProgress, [0, 1], ["0%", "35%"]);
  const pudar = useTransform(scrollYProgress, [0, 0.7], [1, 0]);
  const [koor, setKoor] = useState({ x: 0, y: 0 });

  useEffect(() => {
    const f = (e: PointerEvent) => setKoor({ x: Math.round((e.clientX / window.innerWidth) * 1000), y: Math.round((e.clientY / window.innerHeight) * 1000) });
    window.addEventListener("pointermove", f, { passive: true });
    return () => window.removeEventListener("pointermove", f);
  }, []);

  return (
    <section ref={ref} className="relative -mt-[72px] overflow-hidden pt-[72px]">
      <div className="container grid min-h-[calc(100svh-24px)] items-center gap-6 py-10 lg:grid-cols-[1.05fr_1fr] lg:py-0">
        <motion.div style={{ y: yTeks, opacity: pudar }} className="relative z-10 order-2 lg:order-1">
          <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}
            className="inline-flex items-center gap-2 rounded-full border border-foreground/20 bg-surface px-3 py-1.5 font-mono text-[11px] uppercase tracking-[0.16em]">
            <span className="h-2 w-2 animate-blink rounded-full bg-accent ring-1 ring-foreground/40" />
            International Engineering Science Fair · by ICGI
          </motion.div>

          <TeksMuncul as="h1" langsung tunda={0.15} sorot={["stage."]}
            teks="Engineer the idea. Defend it on a world stage."
            className="mt-6 text-[clamp(2.6rem,6.2vw,5.4rem)] font-bold leading-[0.92]" />

          <motion.p initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8, delay: 0.75 }}
            className="mt-7 max-w-xl text-lg leading-relaxed text-muted-foreground">
            A global portal for academic innovation competitions. Find a fair, register your team, and present your
            project to jurors from across the world.
          </motion.p>

          <motion.div initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8, delay: 0.9 }}
            className="mt-9 flex flex-wrap gap-4">
            <Link to="/register" className="btn-star">Register your team <ArrowUpRight className="h-4 w-4" /></Link>
            <Link to="/events" className="btn-line">See upcoming fairs <ArrowRight className="h-4 w-4" /></Link>
          </motion.div>

          {next && (
            <motion.dl initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.8, delay: 1.1 }}
              className="mt-12 grid max-w-xl grid-cols-3 divide-x divide-foreground/15 border-y border-foreground/15 font-mono text-[11px] uppercase tracking-[0.12em]">
              {[["Next fair", next.subtitle || next.title], ["Where", next.location.split(",")[0]], ["Status", next.registrationOpen ? "Registration open" : next.status === "ongoing" ? "Happening now" : "Coming soon"]].map(([k, v]) => (
                <div key={k} className="px-3 py-3 first:pl-0">
                  <dt className="text-muted-foreground">{k}</dt>
                  <dd className="mt-1 truncate normal-case tracking-normal text-foreground">{v}</dd>
                </div>
              ))}
            </motion.dl>
          )}
        </motion.div>

        {/* Objek 3D di dalam bingkai gambar teknik */}
        <motion.div initial={{ opacity: 0, scale: 0.92 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 1.2, ease: [0.22, 1, 0.36, 1] }}
          className="crop-marks relative order-1 aspect-square w-full lg:order-2">
          <Suspense fallback={null}>
            <AdeganOrbit gelap={theme === "dark"} gulir={scrollYProgress} className="absolute inset-0" />
          </Suspense>
          <div className="pointer-events-none absolute left-3 top-3 font-mono text-[10px] uppercase tracking-[0.18em] text-muted-foreground">
            Fig. 01 — Orbit of ideas
          </div>
          <div className="pointer-events-none absolute bottom-3 right-3 text-right font-mono text-[10px] uppercase tracking-[0.18em] text-muted-foreground">
            x {String(koor.x).padStart(4, "0")} · y {String(koor.y).padStart(4, "0")}
          </div>
        </motion.div>
      </div>

      <motion.div style={{ opacity: pudar }} className="pointer-events-none absolute bottom-6 left-1/2 hidden -translate-x-1/2 flex-col items-center gap-2 lg:flex">
        <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-muted-foreground">Scroll</span>
        <span className="relative h-10 w-px overflow-hidden bg-foreground/20">
          <motion.span className="absolute inset-x-0 top-0 h-1/2 bg-foreground" animate={{ y: ["-100%", "200%"] }} transition={{ duration: 1.6, repeat: Infinity, ease: "easeInOut" }} />
        </span>
      </motion.div>
    </section>
  );
};

// ── PITA KATA ─────────────────────────────────────────────────────
const PitaKata = () => (
  <section aria-hidden className="relative -rotate-[1.5deg] border-y border-foreground/80 bg-foreground py-3 text-background">
    <PitaBerjalan laju={2.6}>
      {KATA_PITA.map((k) => (
        <span key={k} className="mx-6 inline-flex items-center gap-6 font-display text-[clamp(2.2rem,6vw,5rem)] font-bold uppercase leading-none">
          {k}<span className="text-accent">✦</span>
        </span>
      ))}
    </PitaBerjalan>
    <div className="mt-2 opacity-90">
      <PitaBerjalan laju={-2}>
        {KATA_PITA.map((k) => (
          <span key={k} className="mx-6 inline-flex items-center gap-6 font-mono text-sm uppercase tracking-[0.3em]">
            {k} / {k.length.toString().padStart(2, "0")}
          </span>
        ))}
      </PitaBerjalan>
    </div>
  </section>
);

// ── TENTANG: kartu bertumpuk ──────────────────────────────────────
const KartuPilar = ({ p, i, total, progres }: { p: typeof PILAR[number]; i: number; total: number; progres: MotionValue<number> }) => {
  const mulai = i / total;
  const skala = useTransform(progres, [mulai, 1], [1, 1 - (total - i) * 0.04]);
  const miring = useTransform(progres, [mulai, Math.min(1, mulai + 0.35)], [0, -8]);
  const gelap = i % 2 === 1;
  return (
    <div className={cn("sticky", i < total - 1 && "mb-[14vh]")} style={{ top: `calc(7rem + ${i * 28}px)` }}>
      <motion.article style={{ scale: skala, rotateX: miring, transformPerspective: 1200 }}
        className={cn("crop-marks flex h-[min(62vh,480px)] origin-top flex-col justify-between rounded-[28px] border p-7 md:p-10",
          gelap ? "border-foreground bg-foreground text-background" : "border-foreground/25 bg-surface")}>
        <div className="flex items-start justify-between gap-6 font-mono text-[11px] uppercase tracking-[0.2em] opacity-70">
          <span>Pillar {p.kode}</span>
          <span>{String(i + 1).padStart(2, "0")} / {String(total).padStart(2, "0")}</span>
        </div>
        <div>
          <h3 className="max-w-2xl text-4xl font-bold leading-[0.95] md:text-6xl">{p.judul}</h3>
          <p className={cn("mt-6 max-w-xl text-base leading-relaxed md:text-lg", gelap ? "text-background/75" : "text-muted-foreground")}>{p.isi}</p>
        </div>
        <span className={cn("font-display text-7xl font-extrabold leading-none md:text-8xl", gelap ? "text-accent" : "text-outline")}>{p.kode}</span>
      </motion.article>
    </div>
  );
};

const Tentang = () => {
  const { lang } = useLang();
  const meta = pageMeta.about;
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end end"] });
  return (
    <section className="container grid gap-10 py-24 md:py-32 lg:grid-cols-[0.8fr_1.2fr] lg:gap-16">
      <div className="lg:sticky lg:top-28 lg:self-start">
        <LabelBagian no="02">{meta.eyebrow[lang]}</LabelBagian>
        <TeksMuncul teks={meta.title[lang]} className="mt-6 text-4xl font-bold leading-[0.98] md:text-6xl" />
        <SectionReveal delay={0.1}>
          <p className="mt-6 max-w-md text-lg leading-relaxed text-muted-foreground">{meta.description[lang]}</p>
        </SectionReveal>
        <div className="mt-10 hidden h-1 w-full max-w-xs overflow-hidden rounded-full bg-foreground/10 lg:block">
          <motion.div style={{ scaleX: scrollYProgress }} className="h-full origin-left bg-accent" />
        </div>
      </div>
      <div ref={ref} className="relative">
        {PILAR.map((p, i) => <KartuPilar key={p.kode} p={p} i={i} total={PILAR.length} progres={scrollYProgress} />)}
      </div>
    </section>
  );
};

// ── EVENT: tiket ─────────────────────────────────────────────────
const TiketEvent = ({ event }: { event: EventMeta }) => {
  const navigate = useNavigate();
  const isOngoing = event.status === "ongoing";
  const akronim = (event.subtitle || event.title).split(" ")[0];
  return (
    <KartuMiring className="h-full w-[min(84vw,360px)] shrink-0">
      <button type="button" onClick={() => navigate(`/events/${event.slug}`)}
        className={cn("group relative flex h-[500px] w-full flex-col overflow-hidden rounded-[26px] border border-foreground/80 bg-gradient-to-br text-left text-white", event.heroGradient ?? "from-[#23288A] to-[#1F5FD0]")}>
        {event.coverImage && <img src={event.coverImage} alt="" className="absolute inset-0 h-full w-full object-contain opacity-25 mix-blend-luminosity" />}
        <div className="noise absolute inset-0" />
        <div className="relative flex items-center justify-between p-5 font-mono text-[10px] uppercase tracking-[0.2em]">
          <span className="inline-flex items-center gap-2 rounded-full bg-black/25 px-2.5 py-1">
            <span className={cn("h-1.5 w-1.5 rounded-full", isOngoing ? "bg-emerald-300" : "bg-[#F9B90B]")} />
            {isOngoing ? "Ongoing" : event.registrationOpen ? "Registration open" : "Coming soon"}
          </span>
          <span className="opacity-70">IESF</span>
        </div>
        <div className="relative flex flex-1 items-center justify-center overflow-hidden">
          <motion.span className="font-display text-[5.5rem] font-extrabold leading-none tracking-[-0.06em] text-white/15 transition-transform duration-700 group-hover:-translate-y-2 group-hover:text-white/25"
            style={{ transform: "translateZ(40px)" }}>
            {akronim}
          </motion.span>
        </div>
        {/* Sobekan tiket */}
        <div className="relative mx-5 border-t-2 border-dashed border-white/40" />
        <span className="absolute left-[-11px] bottom-[148px] h-5 w-5 rounded-full border border-foreground/80 bg-background" />
        <span className="absolute right-[-11px] bottom-[148px] h-5 w-5 rounded-full border border-foreground/80 bg-background" />
        <div className="relative space-y-2 p-5">
          <h3 className="line-clamp-2 text-xl font-bold leading-tight">{event.title}</h3>
          <p className="flex items-center gap-1.5 text-xs text-white/75"><MapPin className="h-3 w-3 shrink-0" />{event.location}</p>
          <p className="flex items-center gap-1.5 text-xs text-white/75"><Calendar className="h-3 w-3 shrink-0" />{event.dateRange}</p>
          <span className="mt-2 inline-flex items-center gap-1.5 font-mono text-[11px] uppercase tracking-[0.16em] text-[#F9B90B]">
            View details <ArrowRight className="h-3 w-3 transition-transform group-hover:translate-x-1" />
          </span>
        </div>
      </button>
    </KartuMiring>
  );
};

const EventMendatang = ({ events }: { events: EventMeta[] }) => {
  const navigate = useNavigate();
  const kurang = useReducedMotion();
  const luar = useRef<HTMLElement>(null);
  const jalur = useRef<HTMLDivElement>(null);
  const [jarak, setJarak] = useState(0);
  const [lebar, setLebar] = useState(false);
  const mendatar = lebar && events.length >= 3 && !kurang;

  useLayoutEffect(() => {
    const ukur = () => {
      setLebar(window.innerWidth >= 1024);
      if (jalur.current) setJarak(Math.max(0, jalur.current.scrollWidth - window.innerWidth + 64));
    };
    ukur();
    window.addEventListener("resize", ukur);
    return () => window.removeEventListener("resize", ukur);
  }, [events.length]);

  const { scrollYProgress } = useScroll({ target: luar, offset: ["start start", "end end"] });
  const x = useSpring(useTransform(scrollYProgress, [0, 1], [0, -jarak]), { stiffness: 120, damping: 28 });

  const kepala = (
    <div className="container flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
      <div>
        <LabelBagian no="03">What&rsquo;s coming</LabelBagian>
        <TeksMuncul teks="Upcoming fairs" className="mt-5 text-5xl font-bold leading-none md:text-7xl" />
      </div>
      <button onClick={() => navigate("/events")} className="btn-line self-start sm:self-auto">All events <ArrowRight className="h-4 w-4" /></button>
    </div>
  );

  if (events.length === 0) {
    return (
      <section className="py-24">{kepala}<p className="container mt-10 text-muted-foreground">New fairs will be announced soon.</p></section>
    );
  }

  if (!mendatar) {
    return (
      <section className="py-24 md:py-32">
        {kepala}
        <div className="container mt-12 flex snap-x gap-6 overflow-x-auto pb-6 [scrollbar-width:thin] lg:overflow-visible">
          {events.map((e, i) => (
            <SectionReveal key={e.slug} delay={i * 0.08} className="snap-start"><TiketEvent event={e} /></SectionReveal>
          ))}
          <SectionReveal delay={events.length * 0.08} className="hidden flex-1 lg:block">
            <div className="crop-marks flex h-[500px] flex-col justify-between rounded-[26px] border border-dashed border-foreground/40 p-8">
              <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-muted-foreground">Slot {String(events.length + 1).padStart(2, "0")} — reserved</p>
              <div>
                <p className="font-display text-4xl font-bold leading-[0.95]">More fairs are being engineered.</p>
                <p className="mt-4 max-w-sm text-muted-foreground">New editions are announced here first. Past editions, galleries and curation results live in the archive.</p>
              </div>
              <div className="flex flex-wrap gap-3">
                <button onClick={() => navigate("/events")} className="btn-line">All events <ArrowRight className="h-4 w-4" /></button>
                <button onClick={() => navigate("/past-events")} className="inline-flex items-center gap-2 px-2 text-sm font-semibold underline-offset-4 hover:underline">Past events</button>
              </div>
            </div>
          </SectionReveal>
        </div>
      </section>
    );
  }

  return (
    <section ref={luar} style={{ height: `calc(100vh + ${jarak}px)` }} className="relative">
      <div className="sticky top-0 flex h-screen flex-col justify-center gap-12 overflow-hidden">
        {kepala}
        <motion.div ref={jalur} style={{ x }} className="flex w-max gap-8 pl-[max(2rem,calc((100vw-1400px)/2+2rem))] pr-16">
          {events.map((e) => <TiketEvent key={e.slug} event={e} />)}
        </motion.div>
      </div>
    </section>
  );
};

// ── MITRA ────────────────────────────────────────────────────────
const Mitra = ({ lang }: { lang: "en" | "id" }) => {
  const [selected, setSelected] = useState<typeof ORGANIZER_LOGOS[0] | null>(null);
  const isi = [...ORGANIZER_LOGOS, ...ORGANIZER_LOGOS];
  return (
    <section className="py-20">
      <div className="container mb-10 flex items-end justify-between gap-6">
        <div>
          <LabelBagian no="04">{lang === "id" ? "Mitra & penyelenggara" : "Organised with"}</LabelBagian>
          <TeksMuncul teks={lang === "id" ? "Mitra kami" : "Our partners"} className="mt-5 text-4xl font-bold md:text-5xl" />
        </div>
      </div>
      <div className="mask-fade-x border-y border-foreground/15 py-6">
        <PitaBerjalan laju={1.4}>
          {isi.map((logo, i) => (
            <button key={i} type="button" onClick={() => setSelected(logo)}
              className="group mx-4 flex h-24 w-56 items-center justify-center rounded-2xl border border-foreground/10 bg-surface px-6 transition-all hover:-translate-y-1 hover:border-foreground/40">
              <img src={logo.url} alt={logo.name} className="max-h-14 max-w-[150px] object-contain grayscale transition-all duration-500 group-hover:grayscale-0" />
            </button>
          ))}
        </PitaBerjalan>
      </div>

      <AnimatePresence>
        {selected && (
          <motion.div className="fixed inset-0 z-[80] flex items-center justify-center p-6" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={() => setSelected(null)}>
            <div className="absolute inset-0 bg-background/80 backdrop-blur-sm" />
            <motion.div initial={{ scale: 0.8, rotateX: 25, opacity: 0 }} animate={{ scale: 1, rotateX: 0, opacity: 1 }} exit={{ scale: 0.9, opacity: 0 }}
              transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }} style={{ transformPerspective: 900 }}
              onClick={(e) => e.stopPropagation()}
              className="crop-marks relative z-10 flex w-full max-w-md flex-col items-center gap-6 rounded-3xl border border-foreground bg-surface p-10">
              <button onClick={() => setSelected(null)} aria-label="Close" className="absolute right-4 top-4 rounded-full p-1.5 hover:bg-panel"><X className="h-4 w-4" /></button>
              <img src={selected.url} alt={selected.name} className="max-h-28 max-w-[240px] object-contain" />
              <p className="text-center font-display text-xl font-semibold">{selected.name}</p>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
};

// ── BERITA: baris editorial, gambar mengikuti kursor ─────────────
const Berita = () => {
  const navigate = useNavigate();
  const items = newsItems.slice(0, 4);
  const [aktif, setAktif] = useState<number | null>(null);
  const mx = useMotionValue(0);
  const my = useMotionValue(0);
  const sx = useSpring(mx, { stiffness: 260, damping: 24 });
  const sy = useSpring(my, { stiffness: 260, damping: 24 });
  const ref = useRef<HTMLDivElement>(null);
  if (items.length === 0) return null;

  return (
    <section className="container py-24 md:py-32">
      <div className="flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <LabelBagian no="05">Latest updates</LabelBagian>
          <TeksMuncul teks="News & announcements" className="mt-5 text-4xl font-bold md:text-6xl" />
        </div>
        <button onClick={() => navigate("/news")} className="btn-line self-start sm:self-auto">All news <ArrowRight className="h-4 w-4" /></button>
      </div>

      <div ref={ref} className="relative mt-12 border-t border-foreground/80"
        onPointerMove={(e) => { const r = ref.current!.getBoundingClientRect(); mx.set(e.clientX - r.left); my.set(e.clientY - r.top); }}
        onPointerLeave={() => setAktif(null)}>
        {items.map((item, i) => (
          <SectionReveal key={item.slug} delay={i * 0.06}>
            <button type="button" onPointerEnter={() => setAktif(i)} onClick={() => navigate(`/news/${item.slug}`)}
              className="group grid w-full grid-cols-[1fr_auto] items-center gap-4 border-b border-foreground/20 py-6 text-left md:grid-cols-[140px_1fr_160px_auto] md:gap-8 md:py-8">
              <span className="hidden font-mono text-xs uppercase tracking-[0.14em] text-muted-foreground md:block">{item.date}</span>
              <span className="font-display text-xl font-semibold leading-tight transition-transform duration-500 group-hover:translate-x-3 md:text-3xl">{item.title}</span>
              <span className="hidden font-mono text-[11px] uppercase tracking-[0.18em] text-primary md:block">{item.category}</span>
              <span className="grid h-10 w-10 place-items-center rounded-full border border-foreground/30 transition-all duration-300 group-hover:rotate-[-45deg] group-hover:bg-accent group-hover:text-accent-foreground">
                <ArrowRight className="h-4 w-4" />
              </span>
            </button>
          </SectionReveal>
        ))}

        <motion.div aria-hidden style={{ x: sx, y: sy }}
          className="pointer-events-none absolute left-0 top-0 z-20 hidden md:block">
          <AnimatePresence>
            {aktif !== null && items[aktif]?.coverImage && (
              <motion.img key={aktif} src={items[aktif].coverImage} alt=""
                initial={{ opacity: 0, scale: 0.6, rotate: -8 }} animate={{ opacity: 1, scale: 1, rotate: -3 }} exit={{ opacity: 0, scale: 0.7 }}
                transition={{ duration: 0.3 }}
                className="-translate-x-1/2 -translate-y-1/2 h-44 w-64 rounded-xl border border-foreground object-cover shadow-[6px_6px_0_0_hsl(var(--foreground))]" />
            )}
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  );
};

// ── AJAKAN PENUTUP ───────────────────────────────────────────────
const Ajakan = () => {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const putar = useTransform(scrollYProgress, [0, 1], [-60, 120]);
  const skala = useTransform(scrollYProgress, [0, 0.5], [0.6, 1]);
  return (
    <section ref={ref} className="container py-10">
      <div className="relative overflow-hidden rounded-[36px] border border-foreground bg-primary px-6 py-20 text-primary-foreground md:px-16 md:py-28">
        <motion.svg style={{ rotate: putar, scale: skala }} viewBox="0 0 40 40" aria-hidden
          className="absolute -right-16 -top-16 h-72 w-72 text-accent md:h-[26rem] md:w-[26rem]">
          <path d="M20 0 Q21.5 18.5 40 20 Q21.5 21.5 20 40 Q18.5 21.5 0 20 Q18.5 18.5 20 0Z" fill="currentColor" />
        </motion.svg>
        <div className="relative max-w-3xl">
          <p className="font-mono text-[11px] uppercase tracking-[0.22em] opacity-70">06 — Your move</p>
          <TeksMuncul teks="Your prototype deserves an audience." sorot={["audience."]} className="mt-6 text-4xl font-bold leading-[0.95] md:text-7xl" />
          <SectionReveal delay={0.2} className="mt-10 flex flex-wrap gap-4">
            <Link to="/register" className="btn-star">Register now <ArrowUpRight className="h-4 w-4" /></Link>
            <Link to="/faq" className="inline-flex items-center gap-2 rounded-full border border-current px-6 py-3 text-sm font-semibold transition-colors hover:bg-primary-foreground hover:text-primary">
              Read the FAQ
            </Link>
          </SectionReveal>
        </div>
      </div>
    </section>
  );
};

// ── POPUP NOTIFIKASI EVENT ───────────────────────────────────────
const EventPopup = ({ event, onClose }: { event: EventMeta; onClose: () => void }) => {
  const navigate = useNavigate();
  const isOngoing = event.status === "ongoing";
  return (
    <motion.div
      initial={{ opacity: 0, y: 30, rotate: 4 }} animate={{ opacity: 1, y: 0, rotate: 0 }} exit={{ opacity: 0, y: 16 }}
      transition={{ type: "spring", stiffness: 260, damping: 22 }}
      className="fixed bottom-24 right-4 z-50 w-72 sm:right-6"
    >
      <div className="rounded-2xl border border-foreground bg-surface shadow-[5px_5px_0_0_hsl(var(--foreground))]">
        <div className="cursor-pointer p-4" onClick={() => { navigate(`/events/${event.slug}`); onClose(); }}>
          <div className="mb-3 flex items-center justify-between">
            <span className="inline-flex items-center gap-2 font-mono text-[10px] uppercase tracking-[0.2em]">
              <span className={cn("h-2 w-2 animate-blink rounded-full", isOngoing ? "bg-emerald-500" : "bg-accent")} />
              {isOngoing ? "Now ongoing" : "New fair"}
            </span>
            <button onClick={(e) => { e.stopPropagation(); onClose(); }} aria-label="Close" className="text-muted-foreground hover:text-foreground"><X className="h-3.5 w-3.5" /></button>
          </div>
          <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-muted-foreground">{event.subtitle}</p>
          <p className="mt-1 font-display text-lg font-bold leading-tight">{event.title}</p>
          <p className="mt-1 text-xs text-muted-foreground">{event.location}</p>
          <div className="mt-3 flex items-center justify-between border-t border-border pt-3 text-xs">
            <span className="font-semibold text-primary">{isOngoing ? "Happening now" : event.registrationOpen ? "Registration open" : "Coming soon"}</span>
            <span className="inline-flex items-center gap-1">View <ArrowRight className="h-3 w-3" /></span>
          </div>
        </div>
      </div>
    </motion.div>
  );
};

// ── HALAMAN ──────────────────────────────────────────────────────
const Index = () => {
  const [showPopup, setShowPopup] = useState(false);
  const { lang } = useLang();
  const popupSound = useRef<HTMLAudioElement | null>(null);

  const allVisible = getVisibleEvents();
  const upcomingEvents = allVisible.filter((e) => e.status === "ongoing" || e.status === "upcoming");
  const popupEvent = allVisible.find((e) => e.status === "ongoing") ?? allVisible.find((e) => e.status === "upcoming");

  useEffect(() => {
    if (!popupEvent) return;
    popupSound.current = new Audio("https://assets.mixkit.co/active_storage/sfx/2869/2869-preview.mp3");
    popupSound.current.volume = 0.4;
    const show = setTimeout(() => { setShowPopup(true); popupSound.current?.play().catch(() => {}); }, 2500);
    const hide = setTimeout(() => setShowPopup(false), 9000);
    return () => { clearTimeout(show); clearTimeout(hide); };
  }, [popupEvent]);

  return (
    <SiteShell>
      <Hero next={popupEvent} />
      <PitaKata />
      <Tentang />
      <EventMendatang events={upcomingEvents} />
      <Mitra lang={lang} />
      <Berita />
      <Ajakan />
      <AnimatePresence>
        {showPopup && popupEvent && <EventPopup event={popupEvent} onClose={() => setShowPopup(false)} />}
      </AnimatePresence>
    </SiteShell>
  );
};

export default Index;
