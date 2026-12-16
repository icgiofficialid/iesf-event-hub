// ================================================================
// BorneoIESFDetail.tsx — HALAMAN CUSTOM PENUH untuk Borneo-IESF
// Path: src/pages/events/BorneoIESFDetail.tsx
//
// ── Design brief v3 — "Borneo Field Dossier / Editorial Atlas" ───
// Konsep   : Publikasi editorial & ekspedisi ilmiah Kalimantan —
//            garis rambut arsitektural (hairline grid), tanda crop
//            cetak, tipografi tegas + monospace koordinat, dan
//            animasi mekanis yang berbeda di tiap seksi.
// Palet    : Dipertahankan penuh (Obsidian, Canopy, Forest, Moss,
//            River Teal, Borneo Gold, Ivory).
// Kartu    :
//   - Hero     : Masked line-clip reveal + Specimen Plate bertanda
//                crop + ruled milestone ledger & integrated data bar
//   - About    : Unified Field Dossier Sheet + interactive ruled list
//   - Tracks   : Swiss 1px grid dgn bottom-up emerald curtain sweep
//                (hover desktop & tap mobile)
//   - Criteria : Weighted elevation bar matrix dgn focus-dimming
//   - Awards   : Carved foil plates dgn diagonal sheen & score band
//   - Schedule : Expedition route strip + underline tab switcher +
//                split-rail date cards
//   - Register : 3×2 hairline process grid + integrated Action Tile
// ================================================================

import { useRef, useState, type ReactNode } from "react";
import { useNavigate } from "react-router-dom";
import { AnimatePresence, motion, useInView, useReducedMotion } from "framer-motion";
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  Award,
  BookOpen,
  Clock,
  Cpu,
  FlaskConical,
  Globe,
  HeartPulse,
  Leaf,
  Mail,
  MapPin,
  Users,
  Video,
} from "lucide-react";
import SiteShell from "@/components/iesf/SiteShell";
import { getEventMeta } from "@/config/eventRegistry";
import borneoiesf from "@/config/events/borneoiesf";

const iconMap: Record<string, React.ElementType> = {
  Cpu,
  Leaf,
  HeartPulse,
  FlaskConical,
  Users,
};

// ── Palet Borneo Emerald (dipertahankan) ─────────────────────────
const C = {
  obsidian: "#061B13",
  canopy: "#0B2B1E",
  forest: "#13422F",
  moss: "#1F6E4E",
  river: "#14768C",
  gold: "#D99B38",
  goldSoft: "#F3CE7E",
  ivory: "#F7F5EF",
  surface: "#FFFFFF",
  muted: "#4A6156",
  line: "#0B2B1E18",
};

const EASE = [0.22, 1, 0.36, 1] as const;

// ── Masked Line-Clip Reveal (tipografi editorial) ────────────────
const ClipLine = ({
  children,
  delay = 0,
  className = "",
}: {
  children: ReactNode;
  delay?: number;
  className?: string;
}) => {
  const reduced = useReducedMotion();
  return (
    <span className={`block overflow-hidden ${className}`}>
      <motion.span
        className="block"
        initial={reduced ? undefined : { y: "105%" }}
        animate={{ y: "0%" }}
        transition={{ duration: 0.72, delay, ease: EASE }}
      >
        {children}
      </motion.span>
    </span>
  );
};

// ── Scroll Reveal Halus ──────────────────────────────────────────
const Reveal = ({
  children,
  delay = 0,
  className = "",
}: {
  children: ReactNode;
  delay?: number;
  className?: string;
}) => {
  const reduced = useReducedMotion();
  return (
    <motion.div
      initial={reduced ? { opacity: 1 } : { opacity: 0, y: 18 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.12 }}
      transition={{ duration: 0.55, delay, ease: EASE }}
      className={className}
    >
      {children}
    </motion.div>
  );
};

// ── Header Seksi Editorial (Nomor + Judul + Hairline) ────────────
const SectionHeading = ({
  index,
  kicker,
  title,
  dark = false,
}: {
  index: string;
  kicker: string;
  title: string;
  dark?: boolean;
}) => (
  <Reveal>
    <div className="flex items-center gap-3">
      <span
        className="borneo-mono text-[11px] font-medium tracking-[0.2em]"
        style={{ color: dark ? C.goldSoft : C.moss }}
      >
        {index}
      </span>
      <span
        className="h-px w-8"
        style={{ background: dark ? "rgba(243, 206, 126, 0.45)" : `${C.canopy}33` }}
      />
      <span
        className="borneo-mono text-[11px] uppercase tracking-[0.22em]"
        style={{ color: dark ? "rgba(255,255,255,0.6)" : C.muted }}
      >
        {kicker}
      </span>
    </div>
    <h2
      className="borneo-display mt-3 text-3xl font-extrabold leading-[1.08] tracking-tight sm:text-4xl"
      style={{ color: dark ? "#FFFFFF" : C.canopy }}
    >
      {title}
    </h2>
  </Reveal>
);

// ── Kartu Kategori: Bottom-Up Emerald Curtain Sweep ──────────────
const CategoryCurtainCard = ({
  cat,
  index,
  active,
  onToggle,
}: {
  cat: { letter: string; title: string; description: string; icon: string };
  index: number;
  active: boolean;
  onToggle: () => void;
}) => {
  const [hovered, setHovered] = useState(false);
  const reduced = useReducedMotion();
  const Icon = iconMap[cat.icon] ?? Cpu;
  const open = hovered || active;
  const code = String(index + 1).padStart(2, "0");

  return (
    <motion.button
      type="button"
      onClick={onToggle}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      initial={reduced ? undefined : { opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.1 }}
      transition={{ duration: 0.45, delay: (index % 4) * 0.05, ease: EASE }}
      className="group relative flex min-h-[260px] w-full flex-col justify-between overflow-hidden p-6 text-left focus:outline-none sm:min-h-[280px] sm:p-7"
      style={{ background: C.surface }}
    >
      {/* Tirai emerald yang naik dari dasar kartu */}
      <motion.div
        aria-hidden
        className="pointer-events-none absolute inset-0"
        style={{ background: C.canopy, originY: 1 }}
        initial={false}
        animate={{ y: open ? "0%" : "100%" }}
        transition={{ duration: reduced ? 0.12 : 0.4, ease: EASE }}
      />

      {/* Aksen garis tipis emas di tepi atas saat aktif */}
      <motion.div
        aria-hidden
        className="pointer-events-none absolute inset-x-0 top-0 h-[3px]"
        style={{ background: C.gold, originX: 0 }}
        initial={false}
        animate={{ scaleX: open ? 1 : 0 }}
        transition={{ duration: reduced ? 0.1 : 0.35, ease: EASE }}
      />

      {/* Baris atas: nomor kode & ikon */}
      <div className="relative z-10 flex items-start justify-between gap-3">
        <div>
          <span
            className="borneo-mono block text-[11px] font-medium tracking-[0.2em] transition-colors duration-300"
            style={{ color: open ? C.goldSoft : C.moss }}
          >
            CAT.{code}
          </span>
          <span
            className="borneo-mono mt-0.5 block text-[10px] uppercase tracking-[0.16em] transition-colors duration-300"
            style={{ color: open ? "rgba(255,255,255,0.45)" : `${C.canopy}55` }}
          >
            Track {cat.letter}
          </span>
        </div>

        <motion.div
          animate={reduced ? undefined : { y: open ? -2 : 0, rotate: open ? -6 : 0 }}
          transition={{ duration: 0.3, ease: EASE }}
          className="flex h-10 w-10 items-center justify-center border transition-colors duration-300"
          style={{
            borderColor: open ? "rgba(243, 206, 126, 0.45)" : `${C.canopy}1F`,
            background: open ? "rgba(243, 206, 126, 0.12)" : C.ivory,
          }}
        >
          <Icon
            className="h-4 w-4 transition-colors duration-300"
            style={{ color: open ? C.goldSoft : C.moss }}
          />
        </motion.div>
      </div>

      {/* Konten judul & deskripsi */}
      <div className="relative z-10 mt-8">
        <h3
          className="borneo-display text-lg font-bold leading-snug transition-colors duration-300"
          style={{ color: open ? "#FFFFFF" : C.canopy }}
        >
          {cat.title}
        </h3>
        <p
          className="mt-2.5 text-xs leading-relaxed transition-colors duration-300 sm:text-[13px]"
          style={{ color: open ? "rgba(255,255,255,0.74)" : C.muted }}
        >
          {cat.description}
        </p>
      </div>
    </motion.button>
  );
};

// ── Bar Kriteria Penilaian: Elevation Bar dgn Focus-Dimming ──────
const CriteriaElevationRow = ({
  aspect,
  weight,
  index,
  isFocused,
  isDimmed,
  onHover,
}: {
  aspect: string;
  weight: string;
  index: number;
  isFocused: boolean;
  isDimmed: boolean;
  onHover: (idx: number | null) => void;
}) => {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, amount: 0.35 });
  const reduced = useReducedMotion();
  const pct = Math.min(100, Math.max(0, parseFloat(weight) || 0));

  return (
    <motion.div
      ref={ref}
      onMouseEnter={() => onHover(index)}
      onMouseLeave={() => onHover(null)}
      animate={{ opacity: isDimmed ? 0.42 : 1 }}
      transition={{ duration: 0.25 }}
      className="group relative border-b py-5 first:border-t sm:py-6"
      style={{ borderColor: `${C.canopy}1E` }}
    >
      <div className="flex flex-col gap-3 sm:flex-row sm:items-baseline sm:justify-between">
        <div className="flex items-baseline gap-3 sm:gap-4">
          <span
            className="borneo-mono text-xs font-medium tracking-widest transition-colors duration-200"
            style={{ color: isFocused ? C.gold : C.muted }}
          >
            0{index + 1}
          </span>
          <h3
            className="borneo-display text-base font-bold transition-transform duration-200 sm:text-lg"
            style={{
              color: C.canopy,
              transform: !reduced && isFocused ? "translateX(6px)" : "translateX(0px)",
            }}
          >
            {aspect}
          </h3>
        </div>

        <span
          className="borneo-mono text-2xl font-bold tracking-tight transition-colors duration-200 sm:text-3xl"
          style={{ color: isFocused ? C.gold : C.canopy }}
        >
          {weight}
        </span>
      </div>

      {/* Track skala 0..100 dengan garis tick */}
      <div className="relative mt-4 h-2.5 w-full overflow-hidden" style={{ background: `${C.canopy}10` }}>
        {[25, 50, 75].map((tick) => (
          <span
            key={tick}
            aria-hidden
            className="pointer-events-none absolute top-0 bottom-0 z-10 w-px"
            style={{ left: `${tick}%`, background: `${C.ivory}` }}
          />
        ))}
        <motion.div
          className="h-full origin-left transition-colors duration-300"
          style={{ background: isFocused ? C.gold : C.moss }}
          initial={{ scaleX: reduced ? pct / 100 : 0 }}
          animate={{ scaleX: inView || reduced ? pct / 100 : 0 }}
          transition={{ duration: 0.9, delay: 0.08 * index, ease: EASE }}
        />
      </div>
    </motion.div>
  );
};

// ── Plakat Penghargaan: Carved Foil Plate dgn Score Band ─────────
const AWARD_META = [
  {
    accent: C.gold,
    tier: "GOLD MEDAL",
    bandStart: 86,
    bandEnd: 100,
  },
  {
    accent: "#CBD5E1",
    tier: "SILVER MEDAL",
    bandStart: 71,
    bandEnd: 85,
  },
  {
    accent: "#C98259",
    tier: "BRONZE MEDAL",
    bandStart: 0,
    bandEnd: 70,
  },
];

const AwardFoilPlate = ({
  award,
  index,
}: {
  award: { place: string; medal: string; extra: string };
  index: number;
}) => {
  const [hovered, setHovered] = useState(false);
  const reduced = useReducedMotion();
  const cfg = AWARD_META[index] ?? AWARD_META[2];
  const rankNum = `0${index + 1}`;

  return (
    <motion.div
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      initial={reduced ? undefined : { opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.18 }}
      transition={{ duration: 0.55, delay: index * 0.08, ease: EASE }}
      className="relative flex flex-col justify-between overflow-hidden border p-6 sm:p-8"
      style={{
        background: index === 0 ? "#0D3223" : "#092419",
        borderColor: hovered ? `${cfg.accent}88` : "rgba(255,255,255,0.12)",
        transition: "border-color 280ms ease",
      }}
    >
      {/* Bar foil metalik tipis di sisi atas */}
      <div className="absolute inset-x-0 top-0 h-[3px]" style={{ background: cfg.accent }} />

      {/* Kilau foil diagonal tipis saat hover */}
      {!reduced && (
        <motion.div
          aria-hidden
          className="pointer-events-none absolute inset-y-0 w-24 -skew-x-12"
          style={{
            background: `linear-gradient(90deg, transparent, ${cfg.accent}22, transparent)`,
          }}
          initial={{ left: "-35%" }}
          animate={{ left: hovered ? "125%" : "-35%" }}
          transition={{ duration: hovered ? 0.75 : 0.01, ease: EASE }}
        />
      )}

      {/* Angka peringkat arsitektural di sudut kanan bawah */}
      <motion.span
        aria-hidden
        animate={reduced ? undefined : { y: hovered ? -8 : 0 }}
        transition={{ duration: 0.35, ease: EASE }}
        className="borneo-display pointer-events-none absolute -right-2 -bottom-5 select-none text-[110px] font-extrabold leading-none"
        style={{ color: "rgba(255,255,255,0.045)" }}
      >
        {rankNum}
      </motion.span>

      <div className="relative z-10">
        <div className="flex items-center justify-between gap-2">
          <span
            className="borneo-mono text-[10px] font-semibold uppercase tracking-[0.24em]"
            style={{ color: cfg.accent }}
          >
            {cfg.tier}
          </span>
          <span className="borneo-mono text-[11px] text-white/35">RANK {rankNum}</span>
        </div>

        <h3 className="borneo-display mt-5 text-3xl font-extrabold tracking-tight text-white">
          {award.place}
        </h3>
        <p className="mt-1.5 text-sm text-white/70">{award.medal}</p>
      </div>

      {/* Skala visual rentang skor 0–100 */}
      <div className="relative z-10 mt-8 border-t border-white/10 pt-5">
        <div className="flex items-center justify-between text-[11px]">
          <span className="borneo-mono uppercase tracking-[0.16em] text-white/45">Score Band</span>
          <span className="borneo-mono font-semibold" style={{ color: cfg.accent }}>
            {award.extra}
          </span>
        </div>
        <div className="relative mt-2.5 h-1.5 w-full bg-white/10">
          <div
            className="absolute top-0 bottom-0"
            style={{
              left: `${cfg.bandStart}%`,
              width: `${cfg.bandEnd - cfg.bandStart}%`,
              background: cfg.accent,
            }}
          />
        </div>
        <div className="borneo-mono mt-1.5 flex justify-between text-[9px] text-white/30">
          <span>0</span>
          <span>50</span>
          <span>100</span>
        </div>
      </div>
    </motion.div>
  );
};

// ── Helper pecah tanggal untuk rel kiri jadwal ("March 25, 2027") ─
function parseDayRail(dateStr: string): { month: string; day: string; year: string } {
  const m = /^([A-Za-z]+)\s+(\d{1,2}),?\s*(\d{4})?/.exec(dateStr.trim());
  if (m) {
    return { month: m[1].slice(0, 3).toUpperCase(), day: m[2].padStart(2, "0"), year: m[3] ?? "2027" };
  }
  return { month: "MAR", day: "—", year: "2027" };
}

const STEP_TITLES = [
  "Select Format",
  "Terms & Rules",
  "Registration Form",
  "Payment & Proof",
  "Paper & LoA",
];

// ── Halaman Utama ────────────────────────────────────────────────
const BorneoIESFDetail = () => {
  const navigate = useNavigate();
  const reduced = useReducedMotion();
  const meta = getEventMeta("borneo-iesf-2027");
  const data = borneoiesf;
  const registrationOpen = !!meta?.registrationOpen;

  const [activeCategory, setActiveCategory] = useState<number | null>(null);
  const [focusedCriteria, setFocusedCriteria] = useState<number | null>(null);
  const [scheduleTab, setScheduleTab] = useState<"offline" | "online">("offline");

  const goRegister = () => {
    sessionStorage.setItem("eventSlug", "borneo-iesf-2027");
    navigate("/register");
  };

  const scrollToSection = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  const rankedAwards = data.awards.slice(0, 4);
  const specialAwards = data.awards.slice(4);
  const activeSchedule =
    scheduleTab === "offline" ? data.scheduleOffline ?? [] : data.scheduleOnline ?? [];

  const ledgerMetrics = [
    { value: data.stats[0]?.value ?? "8", label: data.stats[0]?.label ?? "Categories" },
    { value: data.stats[1]?.value ?? "3", label: data.stats[1]?.label ?? "Days" },
    { value: String(data.divisions.length), label: "Education Divisions" },
    { value: "Hybrid", label: "Offline & Zoom" },
  ];

  const milestones = [
    { code: "01", label: "Registration Deadline", date: meta?.registrationDeadline ?? "February 16, 2027" },
    { code: "02", label: "Payment & Submission", date: "February 21, 2027" },
    { code: "03", label: "Competition Days", date: meta?.dateRange ?? "March 25–27, 2027" },
  ];

  const quickLinks = [
    { label: "Overview", id: "borneo-about" },
    { label: "Tracks", id: "borneo-categories" },
    { label: "Criteria", id: "borneo-criteria" },
    { label: "Itinerary", id: "borneo-schedule" },
    { label: "Register", id: "borneo-register-section" },
  ];

  return (
    <SiteShell>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Bricolage+Grotesque:wght@500;600;700;800&family=JetBrains+Mono:wght@400;500;600&family=Plus+Jakarta+Sans:wght@400;500;600;700&display=swap');
        .borneo-page    { font-family: 'Plus Jakarta Sans', ui-sans-serif, system-ui, sans-serif; }
        .borneo-display { font-family: 'Bricolage Grotesque', ui-sans-serif, system-ui, sans-serif; }
        .borneo-mono    { font-family: 'JetBrains Mono', ui-monospace, monospace; }
        .borneo-survey-grid {
          background-image:
            linear-gradient(rgba(243, 206, 126, 0.055) 1px, transparent 1px),
            linear-gradient(90deg, rgba(243, 206, 126, 0.055) 1px, transparent 1px);
          background-size: 56px 56px;
        }
        @keyframes borneo-marquee { from { transform: translateX(0); } to { transform: translateX(-50%); } }
        .borneo-marquee-track { animation: borneo-marquee 30s linear infinite; }
        .borneo-marquee-track:hover { animation-play-state: paused; }
        @media (prefers-reduced-motion: reduce) {
          .borneo-marquee-track { animation: none; }
        }
      `}</style>

      <div
        className="borneo-page w-full min-h-screen overflow-x-clip"
        style={{ background: C.ivory, color: C.canopy }}
      >
        {/* ── Masthead Sub-Bar (Sticky, Hairline) ────────────────── */}
        <div
          className="sticky top-0 z-30 border-b backdrop-blur-md"
          style={{ background: "rgba(247, 245, 239, 0.92)", borderColor: `${C.canopy}1C` }}
        >
          <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-4 py-3 sm:px-6">
            <button
              type="button"
              onClick={() => navigate("/events")}
              className="group inline-flex items-center gap-2 text-xs font-semibold transition-opacity hover:opacity-70 sm:text-sm"
              style={{ color: C.canopy }}
            >
              <ArrowLeft className="h-4 w-4 transition-transform duration-200 group-hover:-translate-x-1" />
              <span>Upcoming Events</span>
            </button>

            <nav className="hidden items-center gap-6 lg:flex" aria-label="Section shortcuts">
              {quickLinks.map((item) => (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => scrollToSection(item.id)}
                  className="borneo-mono text-[11px] uppercase tracking-[0.16em] transition-colors hover:text-[#0B2B1E]"
                  style={{ color: C.muted }}
                >
                  {item.label}
                </button>
              ))}
            </nav>

            <span
              className="borneo-mono text-[10px] font-medium uppercase tracking-[0.2em]"
              style={{ color: C.moss }}
            >
              02°12′S · BORNEO 2027
            </span>
          </div>
        </div>

        {/* ── HERO — Editorial Magazine Cover & Print Plate ──────── */}
        <section
          className="borneo-survey-grid relative border-b"
          style={{
            backgroundColor: C.canopy,
            backgroundImage: `linear-gradient(180deg, ${C.canopy} 0%, ${C.obsidian} 100%)`,
            borderColor: "rgba(255,255,255,0.1)",
          }}
        >
          {/* Garis koordinat tipis sebagai overlay di atas latar gelap */}
          <div
            aria-hidden
            className="borneo-survey-grid pointer-events-none absolute inset-0"
          />

          <div className="relative z-10 mx-auto max-w-6xl px-4 pt-12 pb-14 sm:px-6 md:pt-20 md:pb-20">
            <div className="grid grid-cols-1 items-end gap-10 lg:grid-cols-12 lg:gap-12">
              {/* Kolom Kiri — Tipografi Editorial */}
              <div className="lg:col-span-7">
                <motion.div
                  initial={reduced ? undefined : { opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ duration: 0.5 }}
                  className="mb-7 flex flex-wrap items-center gap-3"
                >
                  <span className="h-px w-10" style={{ background: C.gold }} />
                  <span
                    className="borneo-mono text-[11px] uppercase tracking-[0.24em]"
                    style={{ color: C.goldSoft }}
                  >
                    {data.labels.heroBadge}
                  </span>
                </motion.div>

                <h1 className="borneo-display text-4xl font-extrabold leading-[0.98] tracking-tight text-white sm:text-6xl lg:text-[64px]">
                  <ClipLine delay={0.04}>Borneo</ClipLine>
                  <ClipLine delay={0.12}>
                    <span style={{ color: C.gold }}>International</span>
                  </ClipLine>
                  <ClipLine delay={0.2}>Engineering</ClipLine>
                  <ClipLine delay={0.28}>Science Fair</ClipLine>
                </h1>

                <motion.div
                  initial={reduced ? undefined : { opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: 0.36, ease: EASE }}
                  className="mt-7 border-l-2 pl-4"
                  style={{ borderColor: C.gold }}
                >
                  <p className="borneo-mono text-xs uppercase tracking-[0.18em] text-white/90 sm:text-sm">
                    {meta?.dateRange ?? "March 25–27, 2027"}
                  </p>
                  <p className="mt-1 text-sm text-white/65">
                    {data.venue} · Palangka Raya, Kalimantan Tengah
                  </p>
                </motion.div>

                {/* Tombol tajam bergaya cetak editorial */}
                <motion.div
                  initial={reduced ? undefined : { opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: 0.44, ease: EASE }}
                  className="mt-9 flex flex-wrap items-center gap-3"
                >
                  {registrationOpen ? (
                    <button
                      type="button"
                      onClick={() => scrollToSection("borneo-register-section")}
                      className="group relative inline-flex h-12 items-center gap-2.5 overflow-hidden px-6 text-sm font-bold transition-transform active:scale-[0.99]"
                      style={{ background: C.gold, color: C.obsidian }}
                    >
                      <span className="relative z-10">Register Team</span>
                      <ArrowRight className="relative z-10 h-4 w-4 transition-transform duration-200 group-hover:translate-x-1" />
                    </button>
                  ) : (
                    <span
                      className="borneo-mono inline-flex h-12 items-center border px-5 text-xs uppercase tracking-[0.16em] text-white/65"
                      style={{ borderColor: "rgba(255,255,255,0.22)" }}
                    >
                      Registration Closed
                    </span>
                  )}

                  {data.guidebookUrl && (
                    <button
                      type="button"
                      onClick={() => window.open(data.guidebookUrl, "_blank")}
                      className="group inline-flex h-12 items-center gap-2 border px-5 text-sm font-semibold text-white transition-colors hover:bg-white hover:text-[#061B13]"
                      style={{ borderColor: "rgba(255,255,255,0.28)" }}
                    >
                      <BookOpen className="h-4 w-4" />
                      <span>Guidebook</span>
                      <ArrowUpRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                    </button>
                  )}

                  <button
                    type="button"
                    onClick={() => scrollToSection("borneo-schedule")}
                    className="borneo-mono inline-flex h-12 items-center gap-1.5 px-3 text-xs uppercase tracking-[0.16em] text-white/65 transition-colors hover:text-[#F3CE7E]"
                  >
                    <span>Itinerary</span>
                    <ArrowRight className="h-3.5 w-3.5" />
                  </button>
                </motion.div>
              </div>

              {/* Kolom Kanan — Print Specimen Plate & Milestone Ledger */}
              <motion.div
                initial={reduced ? undefined : { opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.7, delay: 0.24, ease: EASE }}
                className="lg:col-span-5"
              >
                <div
                  className="relative border p-4 sm:p-5"
                  style={{
                    borderColor: "rgba(255,255,255,0.16)",
                    background: "rgba(6, 27, 19, 0.72)",
                  }}
                >
                  {/* Tanda crop cetak di 4 sudut */}
                  <span aria-hidden className="pointer-events-none absolute -top-1.5 -left-1.5 h-3 w-3 border-t-2 border-l-2" style={{ borderColor: C.gold }} />
                  <span aria-hidden className="pointer-events-none absolute -top-1.5 -right-1.5 h-3 w-3 border-t-2 border-r-2" style={{ borderColor: C.gold }} />
                  <span aria-hidden className="pointer-events-none absolute -bottom-1.5 -left-1.5 h-3 w-3 border-b-2 border-l-2" style={{ borderColor: C.gold }} />
                  <span aria-hidden className="pointer-events-none absolute -bottom-1.5 -right-1.5 h-3 w-3 border-b-2 border-r-2" style={{ borderColor: C.gold }} />

                  {/* Header plate */}
                  <div className="mb-3 flex items-center justify-between text-[10px]">
                    <span className="borneo-mono uppercase tracking-[0.2em] text-white/55">
                      FIG. 01 — OFFICIAL EDITION
                    </span>
                    <span className="borneo-mono uppercase tracking-[0.18em]" style={{ color: C.goldSoft }}>
                      2027 / IDN
                    </span>
                  </div>

                  {/* Visual poster dengan frame tajam */}
                  <div className="group relative overflow-hidden border border-white/10 bg-[#082218]">
                    {meta?.coverImageLandscape || meta?.coverImage ? (
                      <motion.img
                        initial={reduced ? undefined : { scale: 1.06 }}
                        animate={{ scale: 1 }}
                        transition={{ duration: 1.1, ease: EASE }}
                        src={meta.coverImageLandscape ?? meta.coverImage}
                        alt="Borneo-IESF 2027 Visual"
                        className="aspect-[16/10] w-full object-cover transition-transform duration-700 group-hover:scale-[1.03]"
                      />
                    ) : (
                      <div className="aspect-[16/10] w-full" style={{ background: C.forest }} />
                    )}
                  </div>

                  {/* Ruled Milestone Ledger (tanpa nested box) */}
                  <div className="mt-4 divide-y divide-white/12 border-t border-white/12">
                    {milestones.map((m) => (
                      <div
                        key={m.code}
                        className="flex items-baseline justify-between gap-4 py-2.5 text-xs"
                      >
                        <div className="flex items-baseline gap-2.5 min-w-0">
                          <span className="borneo-mono text-[10px]" style={{ color: C.goldSoft }}>
                            {m.code}
                          </span>
                          <span className="truncate text-white/75">{m.label}</span>
                        </div>
                        <span className="borneo-mono shrink-0 text-[11px] font-medium text-white">
                          {m.date}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>
              </motion.div>
            </div>
          </div>

          {/* Integrated Ruled Data Bar — bagian menyatu dari arsitektur hero */}
          <div className="relative z-10 border-t border-white/12 bg-[#061B13]/80">
            <div className="mx-auto grid max-w-6xl grid-cols-2 divide-x divide-y divide-white/12 sm:divide-y-0 lg:grid-cols-4">
              {ledgerMetrics.map((m, idx) => (
                <div key={m.label} className="px-4 py-5 sm:px-6 sm:py-6">
                  <div className="flex items-baseline justify-between gap-2">
                    <span className="borneo-display text-2xl font-extrabold text-white sm:text-3xl">
                      {m.value}
                    </span>
                    <span className="borneo-mono text-[10px] text-white/35">0{idx + 1}</span>
                  </div>
                  <p className="borneo-mono mt-1 text-[10px] uppercase tracking-[0.18em] text-white/55">
                    {m.label}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ── Organizers Band ────────────────────────────────────── */}
        {data.organizers && data.organizers.length > 0 && (
          <section className="border-b bg-white" style={{ borderColor: `${C.canopy}18` }}>
            <div className="mx-auto flex max-w-6xl flex-col items-stretch sm:flex-row sm:items-center">
              <div
                className="shrink-0 border-b px-4 py-3 sm:border-r sm:border-b-0 sm:px-6 sm:py-6"
                style={{ borderColor: `${C.canopy}18` }}
              >
                <p
                  className="borneo-mono text-[10px] font-semibold uppercase tracking-[0.24em]"
                  style={{ color: C.muted }}
                >
                  Organized &amp;
                  <br className="hidden sm:block" /> Supported By
                </p>
              </div>
              <div
                className="relative flex-1 overflow-hidden py-4"
                style={{
                  maskImage:
                    "linear-gradient(90deg, transparent 0%, black 8%, black 92%, transparent 100%)",
                  WebkitMaskImage:
                    "linear-gradient(90deg, transparent 0%, black 8%, black 92%, transparent 100%)",
                }}
              >
                <div className="borneo-marquee-track flex w-max items-center gap-12 px-6 sm:gap-16">
                  {Array.from({ length: 4 }).map((_, dup) => (
                    <div key={dup} className="flex items-center gap-12 sm:gap-16">
                      {data.organizers!.map((org) => (
                        <img
                          key={`${dup}-${org.name}`}
                          src={org.logo}
                          alt={org.name}
                          className="h-12 w-auto max-w-[150px] shrink-0 object-contain opacity-85 transition-opacity hover:opacity-100 sm:h-14 md:h-16"
                        />
                      ))}
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </section>
        )}

        {/* ── 01 · About & Field Dossier Sheet ───────────────────── */}
        <section id="borneo-about" className="scroll-mt-16 py-16 sm:py-24">
          <div className="mx-auto max-w-6xl px-4 sm:px-6">
            <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-12">
              {/* Narasi & Objectives */}
              <div className="lg:col-span-7">
                <SectionHeading
                  index="01"
                  kicker="Overview"
                  title="Where the rainforest meets young innovation."
                />

                <Reveal delay={0.08}>
                  <p
                    className="mt-7 text-[15px] leading-8 sm:text-base"
                    style={{ color: C.canopy }}
                  >
                    {data.about.welcome}
                  </p>
                  <p className="mt-4 text-sm leading-7 sm:text-[15px]" style={{ color: C.muted }}>
                    {data.about.background}
                  </p>
                </Reveal>

                {/* Objectives — Ruled interactive rows (tanpa kotak) */}
                <div className="mt-9 border-t" style={{ borderColor: `${C.canopy}22` }}>
                  {data.about.objectives.map((obj, i) => (
                    <Reveal key={i} delay={0.08 + i * 0.06}>
                      <div
                        className="group relative flex items-start gap-4 border-b py-4 pl-3 transition-colors hover:bg-white/70"
                        style={{ borderColor: `${C.canopy}18` }}
                      >
                        <span
                          aria-hidden
                          className="absolute top-0 bottom-0 left-0 w-[3px] origin-top scale-y-0 transition-transform duration-300 group-hover:scale-y-100"
                          style={{ background: C.moss }}
                        />
                        <span
                          className="borneo-mono mt-1 shrink-0 text-[11px] font-semibold"
                          style={{ color: C.moss }}
                        >
                          0{i + 1}
                        </span>
                        <p
                          className="text-sm leading-6 transition-transform duration-200 group-hover:translate-x-1"
                          style={{ color: C.canopy }}
                        >
                          {obj}
                        </p>
                      </div>
                    </Reveal>
                  ))}
                </div>
              </div>

              {/* Unified Field Dossier Sheet */}
              <div className="lg:col-span-5">
                <Reveal delay={0.12}>
                  <div
                    className="border bg-white"
                    style={{ borderColor: `${C.canopy}22` }}
                  >
                    <div
                      className="flex items-center justify-between border-b px-5 py-3.5"
                      style={{ borderColor: `${C.canopy}18`, background: C.ivory }}
                    >
                      <span
                        className="borneo-mono text-[10px] font-semibold uppercase tracking-[0.22em]"
                        style={{ color: C.canopy }}
                      >
                        EVENT DOSSIER
                      </span>
                      <span className="borneo-mono text-[10px]" style={{ color: C.muted }}>
                        PALANGKA RAYA
                      </span>
                    </div>

                    <div className="divide-y" style={{ borderColor: `${C.canopy}16` }}>
                      {[
                        { icon: MapPin, label: "Venue", value: data.venue, href: undefined },
                        { icon: Mail, label: "Contact", value: data.email, href: `mailto:${data.email}` },
                        {
                          icon: Globe,
                          label: "Website",
                          value: data.website,
                          href: data.website.startsWith("http") ? data.website : `https://${data.website}`,
                        },
                      ].map(({ icon: Icon, label, value, href }) => {
                        const Row = (
                          <div className="group flex items-start gap-4 px-5 py-4 transition-colors hover:bg-[#F7F5EF]">
                            <Icon className="mt-0.5 h-4 w-4 shrink-0" style={{ color: C.moss }} />
                            <div className="min-w-0 flex-1">
                              <p
                                className="borneo-mono text-[10px] uppercase tracking-[0.18em]"
                                style={{ color: C.muted }}
                              >
                                {label}
                              </p>
                              <p
                                className="mt-1 break-words text-sm font-semibold leading-snug"
                                style={{ color: C.canopy }}
                              >
                                {value}
                              </p>
                            </div>
                            {href && (
                              <ArrowUpRight
                                className="mt-0.5 h-4 w-4 shrink-0 opacity-40 transition-all group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:opacity-100"
                                style={{ color: C.moss }}
                              />
                            )}
                          </div>
                        );
                        return href ? (
                          <a key={label} href={href} target="_blank" rel="noreferrer" className="block">
                            {Row}
                          </a>
                        ) : (
                          <div key={label}>{Row}</div>
                        );
                      })}
                    </div>

                    {/* Bagian Bawah Sheet: Participant Divisions */}
                    <div className="p-5 sm:p-6" style={{ background: C.canopy }}>
                      <p
                        className="borneo-mono text-[10px] font-semibold uppercase tracking-[0.24em]"
                        style={{ color: C.goldSoft }}
                      >
                        Eligible Divisions
                      </p>
                      <div className="mt-3 divide-y divide-white/12 border-t border-white/12">
                        {data.divisions.map((d, i) => (
                          <div
                            key={d.level}
                            className="flex items-center justify-between py-3 text-sm"
                          >
                            <div className="flex items-center gap-3">
                              <span
                                className="borneo-mono text-[11px]"
                                style={{ color: C.goldSoft }}
                              >
                                0{i + 1}
                              </span>
                              <span className="font-semibold text-white">{d.level}</span>
                            </div>
                            <span className="borneo-mono text-[11px] text-white/55">{d.age}</span>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>
                </Reveal>
              </div>
            </div>
          </div>
        </section>

        {/* ── 02 · Competition Categories — Swiss 1px Curtain Grid ─ */}
        <section
          id="borneo-categories"
          className="scroll-mt-16 border-y bg-white py-16 sm:py-24"
          style={{ borderColor: `${C.canopy}1A` }}
        >
          <div className="mx-auto max-w-6xl px-4 sm:px-6">
            <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
              <SectionHeading
                index="02"
                kicker="Competition Tracks"
                title="Eight Categories of Discovery"
              />
              <Reveal delay={0.08}>
                <p className="max-w-sm text-sm leading-relaxed" style={{ color: C.muted }}>
                  {data.labels.categoriesDesc}
                </p>
              </Reveal>
            </div>

            {/* Swiss 1px Hairline Grid: gap-px di atas warna garis */}
            <div
              className="mt-10 grid grid-cols-1 gap-px border sm:grid-cols-2 lg:grid-cols-4"
              style={{ background: `${C.canopy}1F`, borderColor: `${C.canopy}1F` }}
            >
              {data.categories.map((cat, idx) => (
                <CategoryCurtainCard
                  key={cat.letter}
                  cat={cat}
                  index={idx}
                  active={activeCategory === idx}
                  onToggle={() => setActiveCategory((prev) => (prev === idx ? null : idx))}
                />
              ))}
            </div>
          </div>
        </section>

        {/* ── 03 · Judging Criteria — Weighted Elevation Matrix ──── */}
        <section id="borneo-criteria" className="scroll-mt-16 py-16 sm:py-24">
          <div className="mx-auto max-w-6xl px-4 sm:px-6">
            <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-12">
              <div className="lg:col-span-4 lg:sticky lg:top-24 lg:self-start">
                <SectionHeading
                  index="03"
                  kicker="Evaluation"
                  title="Judging Criteria"
                />
                <Reveal delay={0.08}>
                  <p className="mt-4 text-sm leading-relaxed" style={{ color: C.muted }}>
                    Each submission is assessed across five weighted dimensions by international jury panels.
                  </p>
                  <div
                    className="mt-7 inline-flex items-baseline gap-3 border-t pt-4"
                    style={{ borderColor: `${C.canopy}22` }}
                  >
                    <span
                      className="borneo-display text-4xl font-extrabold"
                      style={{ color: C.canopy }}
                    >
                      100%
                    </span>
                    <span
                      className="borneo-mono text-[10px] uppercase tracking-[0.2em]"
                      style={{ color: C.muted }}
                    >
                      Total Weight · 5 Aspects
                    </span>
                  </div>
                </Reveal>
              </div>

              <div className="lg:col-span-8">
                {data.judgingCriteria.map((c, idx) => (
                  <CriteriaElevationRow
                    key={c.aspect}
                    aspect={c.aspect}
                    weight={c.weight}
                    index={idx}
                    isFocused={focusedCriteria === idx}
                    isDimmed={focusedCriteria !== null && focusedCriteria !== idx}
                    onHover={setFocusedCriteria}
                  />
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* ── 04 · Awards — Carved Foil Plates (Dark Canopy) ─────── */}
        <section
          className="relative border-y py-16 sm:py-24"
          style={{
            background: C.obsidian,
            borderColor: "rgba(255,255,255,0.1)",
          }}
        >
          <div className="mx-auto max-w-6xl px-4 sm:px-6">
            <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
              <SectionHeading
                index="04"
                kicker="Honors & Placement"
                title="Awards Recognition"
                dark
              />
              <Reveal delay={0.08}>
                <p className="max-w-sm text-sm leading-relaxed text-white/60">
                  Placements are determined by final score brackets across Elementary, Secondary, and University divisions.
                </p>
              </Reveal>
            </div>

            <div className="mt-10 grid grid-cols-1 gap-5 md:grid-cols-3">
              {rankedAwards.map((award, idx) => (
                <AwardFoilPlate key={award.place} award={award} index={idx} />
              ))}
            </div>

            {specialAwards.length > 0 && (
              <div className="mt-14 border-t border-white/12 pt-10">
                <p
                  className="borneo-mono mb-5 text-[11px] uppercase tracking-[0.24em]"
                  style={{ color: C.goldSoft }}
                >
                  Special Recognition — Offline Only
                </p>
                <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
                  {specialAwards.map((a) => (
                    <div
                      key={a.place}
                      className="flex items-start gap-3 border border-white/12 bg-white/[0.03] p-4"
                    >
                      <Award className="mt-0.5 h-4 w-4 shrink-0" style={{ color: C.goldSoft }} />
                      <div>
                        <p className="text-sm font-bold text-white">{a.place}</p>
                        <p className="mt-0.5 text-xs text-white/60">{a.medal}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        </section>

        {/* ── 05 · Schedule — Expedition Route & Split-Rail Cards ── */}
        <section id="borneo-schedule" className="scroll-mt-16 py-16 sm:py-24">
          <div className="mx-auto max-w-6xl px-4 sm:px-6">
            <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
              <SectionHeading
                index="05"
                kicker="Itinerary · 2027"
                title="Timeline & Schedule"
              />

              {/* Architectural Underline Tab Bar */}
              <div
                className="flex w-full border-b sm:w-auto"
                style={{ borderColor: `${C.canopy}22` }}
              >
                {(
                  [
                    { key: "offline", label: "Offline · Palangka Raya", icon: MapPin },
                    { key: "online", label: "Online · Zoom", icon: Video },
                  ] as const
                ).map(({ key, label, icon: Icon }) => {
                  const active = scheduleTab === key;
                  return (
                    <button
                      key={key}
                      type="button"
                      onClick={() => setScheduleTab(key)}
                      className="relative flex flex-1 items-center justify-center gap-2 px-4 py-3 text-xs font-bold uppercase tracking-[0.14em] transition-colors sm:flex-initial sm:px-6"
                      style={{ color: active ? C.canopy : C.muted }}
                    >
                      <Icon className="h-3.5 w-3.5" style={{ color: active ? C.moss : C.muted }} />
                      <span className="borneo-mono whitespace-nowrap text-[11px]">{label}</span>
                      {active && (
                        <motion.span
                          layoutId="borneo-tab-underline"
                          transition={{ type: "spring", stiffness: 380, damping: 32 }}
                          className="absolute right-0 -bottom-px left-0 h-[3px]"
                          style={{ background: C.gold }}
                        />
                      )}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Expedition Pre-Event Route Strip */}
            <Reveal delay={0.08} className="mt-9">
              <div
                className="grid grid-cols-1 gap-px border md:grid-cols-3"
                style={{ background: `${C.canopy}1C`, borderColor: `${C.canopy}1C` }}
              >
                {milestones.map((m, idx) => (
                  <div
                    key={m.code}
                    className="flex items-start justify-between gap-4 bg-white p-4 sm:p-5"
                  >
                    <div>
                      <span
                        className="borneo-mono text-[10px] font-semibold uppercase tracking-[0.2em]"
                        style={{ color: idx === 2 ? C.gold : C.moss }}
                      >
                        STAGE {m.code} · {m.label}
                      </span>
                      <p
                        className="borneo-display mt-1 text-lg font-extrabold"
                        style={{ color: C.canopy }}
                      >
                        {m.date}
                      </p>
                    </div>
                    <span
                      className="mt-1 h-2.5 w-2.5 shrink-0"
                      style={{ background: idx === 2 ? C.gold : C.moss }}
                    />
                  </div>
                ))}
              </div>
            </Reveal>

            {/* Split-Rail Day Cards */}
            <div className="mt-8">
              <AnimatePresence mode="wait">
                <motion.div
                  key={scheduleTab}
                  initial={reduced ? undefined : { opacity: 0, x: 14 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={reduced ? undefined : { opacity: 0, x: -14 }}
                  transition={{ duration: 0.28, ease: EASE }}
                  className="space-y-4"
                >
                  {activeSchedule.map((day, idx) => {
                    const rail = parseDayRail(day.date);
                    return (
                      <motion.div
                        key={`${scheduleTab}-${day.day}`}
                        initial={reduced ? undefined : { opacity: 0, y: 14 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.36, delay: idx * 0.06, ease: EASE }}
                        className="group grid grid-cols-1 border bg-white transition-colors duration-200 hover:border-[#0B2B1E55] md:grid-cols-[170px_1fr]"
                        style={{ borderColor: `${C.canopy}1E` }}
                      >
                        {/* Rel Tanggal Kiri */}
                        <div
                          className="relative flex flex-row items-center justify-between border-b p-5 md:flex-col md:items-start md:justify-between md:border-r md:border-b-0 md:p-6"
                          style={{ background: C.ivory, borderColor: `${C.canopy}1A` }}
                        >
                          <span
                            aria-hidden
                            className="absolute top-0 bottom-0 left-0 w-[3px] transition-colors duration-300 group-hover:bg-[#D99B38]"
                            style={{ background: idx % 2 === 0 ? C.moss : C.river }}
                          />
                          <span
                            className="borneo-mono text-[10px] font-semibold uppercase tracking-[0.22em]"
                            style={{ color: idx % 2 === 0 ? C.moss : C.river }}
                          >
                            DAY 0{day.day}
                          </span>
                          <div className="flex items-baseline gap-2 md:mt-4 md:block">
                            <span
                              className="borneo-display text-3xl font-extrabold leading-none sm:text-4xl"
                              style={{ color: C.canopy }}
                            >
                              {rail.day}
                            </span>
                            <span
                              className="borneo-mono text-xs font-semibold uppercase tracking-[0.18em] md:mt-1 md:block"
                              style={{ color: C.muted }}
                            >
                              {rail.month} {rail.year}
                            </span>
                          </div>
                        </div>

                        {/* Daftar Sesi Kanan */}
                        <div className="p-5 sm:p-6">
                          <h3
                            className="borneo-display text-lg font-extrabold sm:text-xl"
                            style={{ color: C.canopy }}
                          >
                            {day.title}
                          </h3>

                          <div
                            className="mt-4 divide-y border-t"
                            style={{ borderColor: `${C.canopy}16` }}
                          >
                            {day.items.map((item, i) => (
                              <div
                                key={i}
                                className="flex flex-col gap-1.5 py-3.5 sm:flex-row sm:items-center sm:gap-5"
                              >
                                <span
                                  className="borneo-mono inline-flex shrink-0 items-center gap-1.5 text-xs font-medium sm:w-44"
                                  style={{ color: C.river }}
                                >
                                  <Clock className="h-3.5 w-3.5" />
                                  {item.time}
                                </span>
                                <span
                                  className="flex-1 text-sm font-semibold"
                                  style={{ color: C.canopy }}
                                >
                                  {item.description}
                                </span>
                                <span
                                  className="inline-flex items-center gap-1 text-xs sm:shrink-0"
                                  style={{ color: C.muted }}
                                >
                                  {scheduleTab === "online" ? (
                                    <Video className="h-3.5 w-3.5 opacity-70" />
                                  ) : (
                                    <MapPin className="h-3.5 w-3.5 opacity-70" />
                                  )}
                                  {item.location}
                                </span>
                              </div>
                            ))}
                          </div>
                        </div>
                      </motion.div>
                    );
                  })}
                </motion.div>
              </AnimatePresence>
            </div>
          </div>
        </section>

        {/* ── 06 · Registration — 3×2 Architectural Grid + Action ── */}
        <section
          id="borneo-register-section"
          className="scroll-mt-16 border-t bg-white py-16 sm:py-24"
          style={{ borderColor: `${C.canopy}1A` }}
        >
          <div className="mx-auto max-w-6xl px-4 sm:px-6">
            <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
              <SectionHeading
                index="06"
                kicker="Participation"
                title="How to Register"
              />
              <Reveal delay={0.08}>
                <p className="borneo-mono text-xs uppercase tracking-[0.16em]" style={{ color: C.muted }}>
                  Deadline · {meta?.registrationDeadline ?? "February 16, 2027"}
                </p>
              </Reveal>
            </div>

            {/* 3×2 Hairline Process Grid: 5 Step Cells + 1 Dark Action Cell */}
            <div
              className="mt-10 grid grid-cols-1 gap-px border md:grid-cols-2 lg:grid-cols-3"
              style={{ background: `${C.canopy}1F`, borderColor: `${C.canopy}1F` }}
            >
              {data.regSteps.map((step, i) => (
                <Reveal key={i} delay={i * 0.05} className="h-full">
                  <div
                    className="group relative flex h-full flex-col justify-between p-6 transition-colors duration-300 hover:bg-white sm:p-7"
                    style={{ background: C.ivory }}
                  >
                    {/* Garis progress tipis di sisi atas saat hover */}
                    <span
                      aria-hidden
                      className="pointer-events-none absolute inset-x-0 top-0 h-[3px] origin-left scale-x-0 transition-transform duration-300 group-hover:scale-x-100"
                      style={{ background: C.moss }}
                    />

                    <div>
                      <div className="flex items-baseline justify-between gap-2">
                        <span
                          className="borneo-mono text-xs font-semibold uppercase tracking-[0.2em]"
                          style={{ color: C.moss }}
                        >
                          STEP 0{i + 1}
                        </span>
                        <span
                          className="borneo-mono text-[10px] uppercase tracking-[0.16em]"
                          style={{ color: C.muted }}
                        >
                          {STEP_TITLES[i] ?? `Phase ${i + 1}`}
                        </span>
                      </div>

                      <p
                        className="mt-5 text-sm leading-7"
                        style={{ color: C.canopy }}
                      >
                        {step}
                      </p>
                    </div>

                    <div
                      className="borneo-mono mt-6 border-t pt-3 text-[10px] uppercase tracking-[0.18em]"
                      style={{ borderColor: `${C.canopy}14`, color: `${C.canopy}66` }}
                    >
                      0{i + 1} / 0{data.regSteps.length}
                    </div>
                  </div>
                </Reveal>
              ))}

              {/* Cell ke-6: Integrated Deep Canopy Action Tile */}
              <Reveal delay={0.28} className="h-full">
                <div
                  className="flex h-full flex-col justify-between p-6 text-white sm:p-7"
                  style={{ background: C.canopy }}
                >
                  <div>
                    <span
                      className="borneo-mono text-[10px] font-semibold uppercase tracking-[0.24em]"
                      style={{ color: C.goldSoft }}
                    >
                      BORNEO-IESF 2027
                    </span>
                    <h3 className="borneo-display mt-3 text-2xl font-extrabold leading-tight text-white">
                      {registrationOpen ? "Submit Your Team" : "Prepare Your Project"}
                    </h3>
                    <p className="mt-3 text-xs leading-6 text-white/70 sm:text-sm">
                      {registrationOpen
                        ? `Registration is open until ${meta?.registrationDeadline ?? "February 16, 2027"}.`
                        : "Registration is currently closed. Review the official guidebook to prepare your team and paper."}
                    </p>
                  </div>

                  <div className="mt-8 flex flex-col gap-2.5">
                    {registrationOpen ? (
                      <button
                        type="button"
                        onClick={goRegister}
                        className="group inline-flex h-11 w-full items-center justify-between px-4 text-xs font-bold uppercase tracking-[0.14em]"
                        style={{ background: C.gold, color: C.obsidian }}
                      >
                        <span className="borneo-mono">Register Now</span>
                        <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1" />
                      </button>
                    ) : (
                      <div
                        className="borneo-mono flex h-11 w-full items-center justify-center border text-[11px] uppercase tracking-[0.16em] text-white/55"
                        style={{ borderColor: "rgba(255,255,255,0.2)" }}
                      >
                        Registration Closed
                      </div>
                    )}

                    {data.guidebookUrl && (
                      <button
                        type="button"
                        onClick={() => window.open(data.guidebookUrl, "_blank")}
                        className="group inline-flex h-11 w-full items-center justify-between border px-4 text-xs font-semibold text-white transition-colors hover:bg-white hover:text-[#061B13]"
                        style={{ borderColor: "rgba(255,255,255,0.26)" }}
                      >
                        <span className="borneo-mono uppercase tracking-[0.14em]">Official Guidebook</span>
                        <ArrowUpRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                      </button>
                    )}
                  </div>
                </div>
              </Reveal>
            </div>
          </div>
        </section>
      </div>
    </SiteShell>
  );
};

export default BorneoIESFDetail;
