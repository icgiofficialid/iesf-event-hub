// ================================================================
// Index.tsx — beranda IESF ("rapi & ramah")
//
// Urutan: hero (teks + objek orbit 3D + partikel + kartu event
// mengambang) → pita bidang lomba berjalan → tentang (kartu fitur
// yang bergeser masuk) → event mendatang (kartu miring 3D; ≥3 event
// bergeser mendatar saat digulir) → mitra (pita logo) → berita →
// ajakan penutup. Data dari EVENTS_REGISTRY (+ dashboard) & newsItems.
// ================================================================
import { lazy, Suspense, useEffect, useLayoutEffect, useRef, useState } from "react";
import { AnimatePresence, motion, useReducedMotion, useScroll, useSpring, useTransform } from "framer-motion";
import {
  X, ArrowRight, ArrowUpRight, MapPin, Calendar, Globe2, Lightbulb, Award, Network, PartyPopper,
  Cpu, Leaf, Bot, Brain, Dna, Users, Zap, HeartPulse,
} from "lucide-react";
import { useNavigate, Link } from "react-router-dom";
import SiteShell from "@/components/iesf/SiteShell";
import SectionReveal from "@/components/iesf/SectionReveal";
import TeksMuncul from "@/components/iesf/gerak/TeksMuncul";
import PitaBerjalan from "@/components/iesf/gerak/PitaBerjalan";
import KartuMiring from "@/components/iesf/gerak/KartuMiring";
import Partikel from "@/components/iesf/gerak/Partikel";
import Paralaks from "@/components/iesf/gerak/Paralaks";
import { pageMeta } from "@/components/iesf/siteData";
import { useLang } from "@/components/LanguageProvider";
import { useTheme } from "@/components/ThemeProvider";
import { getVisibleEvents, type EventMeta } from "@/config/eventRegistry";
import { newsItems } from "@/config/newsData";
import { cn } from "@/lib/utils";

const AdeganOrbit = lazy(() => import("@/components/iesf/gerak/AdeganOrbit"));

const ORGANIZER_LOGOS: { name: string; url: string }[] = [
  { name: "Indonesian Centre for Giftedness Innovation (ICGI)", url: "https://res.cloudinary.com/dwhobhexj/image/upload/v1778572483/Logo_ICGI_Bg_Transparant_1_rdvff1.png" },
  { name: "Indonesian Young Scientist Association (IYSA)", url: "https://res.cloudinary.com/dwhobhexj/image/upload/v1778572483/logo_IYSA_bagus_e6uai3.png" },
  { name: "Faculty of Engineering and Technology, IPB University", url: "https://res.cloudinary.com/dwhobhexj/image/upload/v1778572483/Logo_IPB_1_bqies4.png" },
];

const PILAR = [
  { ikon: Globe2, judul: "Global Foundation", isi: "Science, technology, and engineering are the foundation of the future — IESF puts young people at the centre of it." },
  { ikon: Lightbulb, judul: "Innovation Platform", isi: "An international platform for scientific exploration, engineering creativity, and interdisciplinary thinking." },
  { ikon: Award, judul: "Premier Showcase", isi: "Present your project, show your analytical skills, and get feedback from distinguished academic jurors." },
  { ikon: Network, judul: "Innovation Ecosystem", isi: "Exhibitions, workshops, and networking that keep going long after the event week ends." },
  { ikon: PartyPopper, judul: "Youth Innovation Festival", isi: "More than a contest — a celebration of education, cultural exchange, and the next generation of scientists and engineers." },
];

const BIDANG = [
  { ikon: Cpu, nama: "Engineering" }, { ikon: Leaf, nama: "Environmental Science" }, { ikon: Bot, nama: "IoT & Robotics" },
  { ikon: Brain, nama: "Artificial Intelligence" }, { ikon: Dna, nama: "Life Sciences" }, { ikon: Users, nama: "Social Sciences" },
  { ikon: Zap, nama: "Physics & Energy" }, { ikon: HeartPulse, nama: "Health & Medicine" },
];

/** Kecepatan paralaks kartu Tentang — berselang supaya kartu bertetangga bergeser berbeda. */
const KECEPATAN_PILAR = [30, 70, 45, 60, 35];

const statusEvent = (e: EventMeta) =>
  e.status === "ongoing" ? "Happening now" : e.registrationOpen ? "Registration open" : "Coming soon";

// ── Kepala seksi seragam ──────────────────────────────────────────
const KepalaSeksi = ({ label, judul, sorot, teks, tengah, aksi }: {
  label: string; judul: string; sorot?: string[]; teks?: string; tengah?: boolean; aksi?: React.ReactNode;
}) => (
  <Paralaks kecepatan={24} className={cn("flex flex-col gap-5", tengah ? "items-center text-center" : "sm:flex-row sm:items-end sm:justify-between")}>
    <div className={cn("max-w-2xl", tengah && "mx-auto")}>
      <SectionReveal y={16}><span className="section-label">{label}</span></SectionReveal>
      <TeksMuncul teks={judul} sorot={sorot} className="mt-4 text-3xl leading-tight md:text-5xl" />
      {teks && (
        <SectionReveal delay={0.1} y={16}>
          <p className="mt-4 text-base leading-relaxed text-muted-foreground md:text-lg">{teks}</p>
        </SectionReveal>
      )}
    </div>
    {aksi && <SectionReveal delay={0.15} y={16} className="shrink-0">{aksi}</SectionReveal>}
  </Paralaks>
);

// ── HERO ──────────────────────────────────────────────────────────
const Hero = ({ next }: { next?: EventMeta }) => {
  const { theme } = useTheme();
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const yTeks = useTransform(scrollYProgress, [0, 1], ["0%", "25%"]);
  const pudar = useTransform(scrollYProgress, [0, 0.75], [1, 0]);
  const yKartu = useTransform(scrollYProgress, [0, 1], ["0%", "-40%"]);

  return (
    <section ref={ref} className="relative -mt-[72px] overflow-hidden pt-[72px]">
      <Partikel className="absolute inset-0" warna={theme === "dark" ? "143,176,255" : "31,95,208"} rapat={0.45} />
      <div className="container relative grid min-h-[calc(100svh-24px)] items-center gap-6 pb-12 pt-16 lg:grid-cols-2 lg:py-0">
        <motion.div style={{ y: yTeks, opacity: pudar }} className="relative z-10">
          <motion.span initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }} className="section-label">
            <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-primary" />
            International Engineering Science Fair · by ICGI
          </motion.span>

          <TeksMuncul as="h1" langsung tunda={0.15} sorot={["impact"]}
            teks="Where young engineers turn ideas into impact."
            className="mt-6 text-[clamp(2.4rem,5.4vw,4.4rem)] leading-[1.05]" />

          <motion.p initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8, delay: 0.7 }}
            className="mt-6 max-w-xl text-lg leading-relaxed text-muted-foreground">
            A global portal for academic innovation competitions. Find a fair, register your team, and present your
            project to jurors from around the world.
          </motion.p>

          <motion.div initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8, delay: 0.85 }}
            className="mt-8 flex flex-wrap gap-3">
            <Link to="/events" className="btn-star">See upcoming fairs <ArrowRight className="h-4 w-4" /></Link>
          </motion.div>
        </motion.div>

        {/* Objek 3D + kartu event yang mengambang */}
        <motion.div initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 1.2, ease: [0.22, 1, 0.36, 1] }}
          className="relative mx-auto aspect-square w-full max-w-[340px] sm:max-w-[560px]">
          <div aria-hidden className="absolute inset-[12%] rounded-full bg-primary/10 blur-3xl" />
          <Suspense fallback={null}>
            <AdeganOrbit gelap={theme === "dark"} gulir={scrollYProgress} className="absolute inset-0" />
          </Suspense>

          {next && (
            <motion.div style={{ y: yKartu }} className="absolute bottom-[6%] left-[-4%] z-10 hidden w-[min(78%,300px)] sm:block">
              <motion.div initial={{ opacity: 0, x: -30 }} animate={{ opacity: 1, x: 0, y: [0, -8, 0] }}
                transition={{ opacity: { delay: 1.1, duration: 0.6 }, x: { delay: 1.1, duration: 0.6 }, y: { duration: 6, repeat: Infinity, ease: "easeInOut" } }}>
                <Link to={`/events/${next.slug}`}
                  className="block rounded-2xl border border-border bg-surface/90 p-4 shadow-[var(--shadow-panel)] backdrop-blur-md transition-transform hover:-translate-y-1">
                  <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-primary">
                    <span className="h-1.5 w-1.5 rounded-full bg-accent" /> Next fair · {statusEvent(next)}
                  </span>
                  <p className="mt-1.5 line-clamp-2 font-bold leading-snug">{next.title}</p>
                  <p className="mt-1 flex items-center gap-1 text-xs text-muted-foreground"><Calendar className="h-3 w-3" />{next.dateRange}</p>
                </Link>
              </motion.div>
            </motion.div>
          )}
        </motion.div>
      </div>

      <motion.div style={{ opacity: pudar }} className="pointer-events-none absolute bottom-6 left-1/2 hidden -translate-x-1/2 lg:block" aria-hidden>
        <span className="flex h-10 w-6 justify-center rounded-full border-2 border-foreground/25 pt-2">
          <motion.span className="h-2 w-1 rounded-full bg-foreground/50" animate={{ y: [0, 12, 0], opacity: [1, 0.2, 1] }} transition={{ duration: 1.8, repeat: Infinity }} />
        </span>
      </motion.div>
    </section>
  );
};

// ── PITA BIDANG ───────────────────────────────────────────────────
const PitaBidang = () => (
  <section aria-label="Competition fields" className="border-y border-border bg-surface/60 py-5 backdrop-blur-sm">
    <Paralaks kecepatan={14}>
    <PitaBerjalan laju={2} className="mask-fade-x">
      {BIDANG.map(({ ikon: Ikon, nama }) => (
        <span key={nama} className="mx-3 inline-flex items-center gap-2.5 rounded-full border border-border bg-surface px-5 py-2.5 text-sm font-semibold shadow-sm">
          <Ikon className="h-4 w-4 text-primary" />{nama}
        </span>
      ))}
    </PitaBerjalan>
    </Paralaks>
  </section>
);

// ── TENTANG ───────────────────────────────────────────────────────
const Tentang = () => {
  const { lang } = useLang();
  const meta = pageMeta.about;
  return (
    <section className="container py-24 md:py-32">
      <KepalaSeksi tengah label={meta.eyebrow[lang]} judul={meta.title[lang]} teks={meta.description[lang]} />
      <div className="mt-14 grid gap-5 md:grid-cols-2 lg:grid-cols-6">
        {PILAR.map(({ ikon: Ikon, judul, isi }, i) => (
          <Paralaks key={judul} kecepatan={KECEPATAN_PILAR[i]} skala
            className={cn(i < 3 ? "lg:col-span-2" : "lg:col-span-3", i === 4 && "md:col-span-2 lg:col-span-3")}>
          <SectionReveal delay={i * 0.08} x={i % 2 === 0 ? -40 : 40} y={0} className="h-full">
            <KartuMiring sudut={5} className="h-full">
              <article className="glow-card group h-full p-7">
                <span className="grid h-12 w-12 place-items-center rounded-xl bg-primary/10 text-primary transition-transform duration-500 group-hover:rotate-[-8deg] group-hover:scale-110">
                  <Ikon className="h-6 w-6" />
                </span>
                <h3 className="mt-5 text-xl">{judul}</h3>
                <p className="mt-2 leading-relaxed text-muted-foreground">{isi}</p>
              </article>
            </KartuMiring>
          </SectionReveal>
          </Paralaks>
        ))}
      </div>
    </section>
  );
};

// ── EVENT ─────────────────────────────────────────────────────────
const KartuEvent = ({ event }: { event: EventMeta }) => {
  const navigate = useNavigate();
  const isOngoing = event.status === "ongoing";
  return (
    <KartuMiring sudut={7} className="h-full w-[min(84vw,340px)] shrink-0">
      <button type="button" onClick={() => navigate(`/events/${event.slug}`)}
        className="group flex h-full w-full flex-col overflow-hidden rounded-3xl border border-border bg-surface text-left shadow-[var(--shadow-panel)] transition-shadow hover:shadow-[var(--shadow-glow)]">
        <div className={cn("relative h-48 overflow-hidden bg-gradient-to-br", event.heroGradient ?? "from-[#23288A] to-[#1F5FD0]")}>
          {event.coverImage && (
            <img src={event.coverImage} alt="" className="absolute inset-0 h-full w-full object-cover opacity-80 transition-transform duration-700 group-hover:scale-110" />
          )}
          <div className="absolute inset-0 bg-gradient-to-t from-black/45 to-transparent" />
          <span className="absolute left-4 top-4 inline-flex items-center gap-1.5 rounded-full bg-white/90 px-3 py-1 text-xs font-semibold text-[#14183f]">
            <span className={cn("h-1.5 w-1.5 rounded-full", isOngoing ? "bg-emerald-500" : event.registrationOpen ? "bg-primary" : "bg-amber-500")} />
            {statusEvent(event)}
          </span>
          <span className="absolute bottom-3 left-4 text-xs font-semibold uppercase tracking-wider text-white/90">{event.subtitle}</span>
        </div>
        <div className="flex flex-1 flex-col gap-2 p-5">
          <h3 className="line-clamp-2 text-lg leading-snug">{event.title}</h3>
          <p className="flex items-center gap-1.5 text-sm text-muted-foreground"><MapPin className="h-3.5 w-3.5 shrink-0" /><span className="truncate">{event.location}</span></p>
          <p className="flex items-center gap-1.5 text-sm text-muted-foreground"><Calendar className="h-3.5 w-3.5 shrink-0" />{event.dateRange}</p>
          <span className="mt-auto inline-flex items-center gap-1.5 pt-3 text-sm font-semibold text-primary">
            View details <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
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
    <div className="container">
      <KepalaSeksi label="What's coming" judul="Upcoming fairs" sorot={["fairs"]}
        aksi={<button onClick={() => navigate("/events")} className="btn-line">All events <ArrowRight className="h-4 w-4" /></button>} />
    </div>
  );

  if (events.length === 0) {
    return <section className="py-24">{kepala}<p className="container mt-8 text-muted-foreground">New fairs will be announced soon.</p></section>;
  }

  if (!mendatar) {
    return (
      <section className="py-24 md:py-28">
        {kepala}
        <div className="container mt-12 flex snap-x gap-6 overflow-x-auto px-1 pb-6 [scrollbar-width:thin] lg:overflow-visible">
          {events.map((e, i) => (
            <Paralaks key={e.slug} kecepatan={i % 2 === 0 ? 30 : 60} className="snap-start">
              <SectionReveal delay={i * 0.1} x={60} y={0} className="h-full"><KartuEvent event={e} /></SectionReveal>
            </Paralaks>
          ))}
          <Paralaks kecepatan={events.length % 2 === 0 ? 30 : 60} className="hidden flex-1 lg:block">
          <SectionReveal delay={events.length * 0.1} x={60} y={0} className="h-full">
            <div className="flex h-full flex-col justify-center rounded-3xl border-2 border-dashed border-border p-8 text-center">
              <span className="mx-auto grid h-12 w-12 place-items-center rounded-full bg-primary/10 text-primary"><Calendar className="h-5 w-5" /></span>
              <p className="mt-4 text-xl font-bold">More fairs coming soon</p>
              <p className="mx-auto mt-2 max-w-xs text-sm text-muted-foreground">New editions are announced here first. Galleries and curation results of past editions live in the archive.</p>
              <button onClick={() => navigate("/past-events")} className="mx-auto mt-5 inline-flex items-center gap-1.5 text-sm font-semibold text-primary hover:underline">
                Browse past events <ArrowRight className="h-4 w-4" />
              </button>
            </div>
          </SectionReveal>
          </Paralaks>
        </div>
      </section>
    );
  }

  return (
    <section ref={luar} style={{ height: `calc(100vh + ${jarak}px)` }} className="relative">
      <div className="sticky top-0 flex h-screen flex-col justify-center gap-10 overflow-hidden">
        {kepala}
        <motion.div ref={jalur} style={{ x }} className="flex w-max gap-6 pl-[max(2rem,calc((100vw-1400px)/2+2rem))] pr-16">
          {events.map((e) => <KartuEvent key={e.slug} event={e} />)}
        </motion.div>
      </div>
    </section>
  );
};

// ── MITRA ─────────────────────────────────────────────────────────
const Mitra = ({ lang }: { lang: "en" | "id" }) => {
  const [selected, setSelected] = useState<typeof ORGANIZER_LOGOS[0] | null>(null);
  const isi = [...ORGANIZER_LOGOS, ...ORGANIZER_LOGOS];
  return (
    <section className="py-20">
      <div className="container">
        <KepalaSeksi tengah label={lang === "id" ? "Mitra & penyelenggara" : "Organised with"} judul={lang === "id" ? "Mitra kami" : "Our partners"} />
      </div>
      <Paralaks kecepatan={40} className="mt-10 mask-fade-x">
        <PitaBerjalan laju={1.4}>
          {isi.map((logo, i) => (
            <button key={i} type="button" onClick={() => setSelected(logo)} title={logo.name}
              className="group mx-3 flex h-24 w-56 items-center justify-center rounded-2xl border border-border bg-surface px-6 shadow-sm transition-all hover:-translate-y-1 hover:shadow-[var(--shadow-panel)]">
              <img src={logo.url} alt={logo.name} className="max-h-14 max-w-[150px] object-contain opacity-80 grayscale transition-all duration-500 group-hover:opacity-100 group-hover:grayscale-0" />
            </button>
          ))}
        </PitaBerjalan>
      </Paralaks>

      <AnimatePresence>
        {selected && (
          <motion.div className="fixed inset-0 z-[80] flex items-center justify-center p-6" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={() => setSelected(null)}>
            <div className="absolute inset-0 bg-background/70 backdrop-blur-sm" />
            <motion.div initial={{ scale: 0.85, rotateX: 20, opacity: 0 }} animate={{ scale: 1, rotateX: 0, opacity: 1 }} exit={{ scale: 0.92, opacity: 0 }}
              transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }} style={{ transformPerspective: 900 }}
              onClick={(e) => e.stopPropagation()}
              className="relative z-10 flex w-full max-w-md flex-col items-center gap-6 rounded-3xl border border-border bg-surface p-10 shadow-[var(--shadow-panel)]">
              <button onClick={() => setSelected(null)} aria-label="Close" className="absolute right-4 top-4 rounded-full p-1.5 hover:bg-muted"><X className="h-4 w-4" /></button>
              <img src={selected.url} alt={selected.name} className="max-h-28 max-w-[240px] object-contain" />
              <p className="text-center text-lg font-bold">{selected.name}</p>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
};

// ── BERITA ────────────────────────────────────────────────────────
const Berita = () => {
  const navigate = useNavigate();
  const items = newsItems.slice(0, 3);
  if (items.length === 0) return null;
  return (
    <section className="container py-24 md:py-28">
      <KepalaSeksi label="Latest updates" judul="News & announcements"
        aksi={<button onClick={() => navigate("/news")} className="btn-line">All news <ArrowRight className="h-4 w-4" /></button>} />
      <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {items.map((item, i) => (
          <Paralaks key={item.slug} kecepatan={[30, 65, 40][i % 3]} skala className="h-full">
          <SectionReveal delay={i * 0.1} className="h-full">
            <KartuMiring sudut={5} className="h-full">
              <button type="button" onClick={() => navigate(`/news/${item.slug}`)}
                className="glow-card group flex h-full w-full flex-col text-left">
                <div className="h-44 overflow-hidden bg-gradient-to-br from-primary/15 to-primary/5">
                  {item.coverImage && <img src={item.coverImage} alt="" className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-110" />}
                </div>
                <div className="flex flex-1 flex-col p-5">
                  <div className="flex items-center gap-2 text-xs">
                    <span className="badge-pill">{item.category}</span>
                    <span className="text-muted-foreground">{item.date}</span>
                  </div>
                  <h3 className="mt-3 line-clamp-3 text-lg leading-snug transition-colors group-hover:text-primary">{item.title}</h3>
                  <span className="mt-auto inline-flex items-center gap-1.5 pt-4 text-sm font-semibold text-primary">
                    Read more <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                  </span>
                </div>
              </button>
            </KartuMiring>
          </SectionReveal>
          </Paralaks>
        ))}
      </div>
    </section>
  );
};

// ── AJAKAN PENUTUP ────────────────────────────────────────────────
const Ajakan = () => {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const putar = useTransform(scrollYProgress, [0, 1], [-45, 90]);
  return (
    <section ref={ref} className="container pb-10 pt-6">
      <SectionReveal>
        <Paralaks kecepatan={20}>
        <div className="relative overflow-hidden rounded-[32px] bg-gradient-to-br from-[#23288A] via-[#1F4FC0] to-[#1F5FD0] px-6 py-16 text-white shadow-[0_30px_60px_-30px_rgba(35,40,138,0.7)] md:px-16 md:py-20">
          <Partikel className="absolute inset-0" warna="255,255,255" rapat={0.5} />
          <motion.svg style={{ rotate: putar }} viewBox="0 0 40 40" aria-hidden
            className="absolute -right-10 -top-10 h-60 w-60 text-[#F9B90B] opacity-90 md:h-80 md:w-80">
            <path d="M20 0 Q21.5 18.5 40 20 Q21.5 21.5 20 40 Q18.5 21.5 0 20 Q18.5 18.5 20 0Z" fill="currentColor" />
          </motion.svg>
          <Paralaks kecepatan={-30} className="relative max-w-2xl">
            <span className="inline-flex rounded-full bg-white/15 px-3 py-1 text-xs font-semibold">Ready when you are</span>
            <TeksMuncul teks="Your prototype deserves an audience." className="mt-5 text-3xl leading-tight md:text-5xl" />
            <p className="mt-4 max-w-xl text-white/80">Register your team in a few minutes. Our committee will guide you from submission to the awarding night.</p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link to="/register" className="btn-kuning">Register now <ArrowUpRight className="h-4 w-4" /></Link>
              <Link to="/faq" className="inline-flex items-center gap-2 rounded-full border border-white/40 px-6 py-3 text-sm font-semibold transition-colors hover:bg-white/10">
                Read the FAQ
              </Link>
            </div>
          </Paralaks>
        </div>
        </Paralaks>
      </SectionReveal>
    </section>
  );
};

// ── POPUP EVENT ───────────────────────────────────────────────────
const EventPopup = ({ event, onClose }: { event: EventMeta; onClose: () => void }) => {
  const navigate = useNavigate();
  return (
    <motion.div initial={{ opacity: 0, y: 30, scale: 0.95 }} animate={{ opacity: 1, y: 0, scale: 1 }} exit={{ opacity: 0, y: 16 }}
      transition={{ type: "spring", stiffness: 260, damping: 24 }} className="fixed bottom-24 right-4 z-50 w-72 sm:right-6">
      <div className="cursor-pointer rounded-2xl border border-border bg-surface p-4 shadow-[var(--shadow-panel)]"
        onClick={() => { navigate(`/events/${event.slug}`); onClose(); }}>
        <div className="mb-2 flex items-center justify-between">
          <span className="badge-pill">{event.status === "ongoing" ? "Now ongoing" : "New fair"}</span>
          <button onClick={(e) => { e.stopPropagation(); onClose(); }} aria-label="Close" className="rounded-full p-1 text-muted-foreground hover:bg-muted hover:text-foreground"><X className="h-3.5 w-3.5" /></button>
        </div>
        <p className="font-bold leading-snug">{event.title}</p>
        <p className="mt-1 text-xs text-muted-foreground">{event.location}</p>
        <div className="mt-3 flex items-center justify-between border-t border-border pt-3 text-xs">
          <span className="font-semibold text-primary">{statusEvent(event)}</span>
          <span className="inline-flex items-center gap-1">View <ArrowRight className="h-3 w-3" /></span>
        </div>
      </div>
    </motion.div>
  );
};

// ── HALAMAN ───────────────────────────────────────────────────────
const Index = () => {
  const [showPopup, setShowPopup] = useState(false);
  const { lang } = useLang();
  const popupSound = useRef<HTMLAudioElement | null>(null);

  const allVisible = getVisibleEvents();
  const upcomingEvents = allVisible.filter((e) => e.status === "ongoing" || e.status === "upcoming");
  const popupEvent = allVisible.find((e) => e.status === "ongoing") ?? allVisible.find((e) => e.status === "upcoming");

  // Popup baru muncul setelah pengunjung melewati hero — di hero sudah
  // ada kartu "Next fair", jadi keduanya tidak tampil bersamaan.
  useEffect(() => {
    if (!popupEvent) return;
    popupSound.current = new Audio("https://assets.mixkit.co/active_storage/sfx/2869/2869-preview.mp3");
    popupSound.current.volume = 0.4;
    let hide: ReturnType<typeof setTimeout> | undefined;
    const cek = () => {
      if (window.scrollY < window.innerHeight * 0.9) return;
      window.removeEventListener("scroll", cek);
      setShowPopup(true);
      popupSound.current?.play().catch(() => {});
      hide = setTimeout(() => setShowPopup(false), 7000);
    };
    window.addEventListener("scroll", cek, { passive: true });
    return () => { window.removeEventListener("scroll", cek); if (hide) clearTimeout(hide); };
  }, [popupEvent]);

  return (
    <SiteShell>
      <Hero next={popupEvent} />
      <PitaBidang />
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
