// ================================================================
// WinnersDetail.tsx — /winners/:slug
//
// Satu edisi: Press Release (sampul + pembaca PDF di halaman + unduh),
// dokumen pemenang (tab List of Winners dasbor), dan berita/liputan
// (Publikasi › mediaLinks, website resmi, YouTube, Instagram, newsletter).
// Seksi tanpa isi menampilkan keterangan "belum diterbitkan".
// ================================================================
import { useEffect, useMemo, useState } from "react";
import { Link, useParams } from "react-router-dom";
import {
  ArrowLeft, ArrowUpRight, CalendarDays, Download, FileText, MapPin, Megaphone, Newspaper, Trophy, X,
} from "lucide-react";
import SiteShell from "@/components/iesf/SiteShell";
import SectionReveal from "@/components/iesf/SectionReveal";
import Paralaks from "@/components/iesf/gerak/Paralaks";
import { rentangInggris } from "@/lib/dashboardIcgi";
import { domain, idDrive, muatPemenang, type DataPemenang, type DokumenPemenang, type TautanPublikasi } from "@/lib/pemenang";
import { cn } from "@/lib/utils";
import NotFound from "./NotFound";

const LABEL_MODA: Record<string, string> = { online: "Online Competition", offline: "Offline Competition" };

/** Tautan pratinjau di halaman (Drive /preview atau PDF langsung). */
function pratinjau(url: string, preview?: string | null): string | null {
  if (preview) return preview;
  const id = idDrive(url);
  if (id) return `https://drive.google.com/file/d/${id}/preview`;
  return /\.pdf($|\?)/i.test(url) ? url : null;
}
function unduhan(url: string): string {
  const id = idDrive(url);
  return id ? `https://drive.google.com/uc?export=download&id=${id}` : url;
}

const Kosong = ({ teks }: { teks: string }) => (
  <div className="tech-shell px-6 py-10 text-center text-sm text-muted-foreground">{teks}</div>
);

const KepalaSeksi = ({ id, ikon: Ikon, judul, sub }: { id: string; ikon: typeof Trophy; judul: string; sub: string }) => (
  <Paralaks kecepatan={18}>
    <SectionReveal className="mb-6">
      <h2 id={id} className="flex scroll-mt-28 items-center gap-3 text-2xl font-bold text-foreground md:text-3xl">
        <span className="grid h-10 w-10 place-items-center rounded-xl bg-primary/10 text-primary"><Ikon className="h-5 w-5" /></span>
        {judul}
      </h2>
      <p className="mt-2 text-sm text-muted-foreground">{sub}</p>
    </SectionReveal>
  </Paralaks>
);

const PressRelease = ({ item, terbuka, onBuka }: { item: TautanPublikasi; terbuka: boolean; onBuka: () => void }) => {
  const link = item.link ?? "";
  const lihat = link ? pratinjau(link) : null;
  return (
    <SectionReveal>
      <article className="tech-shell overflow-hidden">
        <div className="grid gap-0 md:grid-cols-[minmax(0,320px)_1fr]">
          <button type="button" onClick={lihat ? onBuka : undefined} disabled={!lihat}
            className="group relative block aspect-[3/4] overflow-hidden bg-muted md:aspect-auto md:h-full md:min-h-[360px]">
            {item.gambar ? (
              <img src={item.gambar} alt={item.judul ?? "Press release"} loading="lazy"
                className="absolute inset-0 h-full w-full object-cover object-top transition-transform duration-700 group-hover:scale-[1.03]" />
            ) : (
              <span className="absolute inset-0 grid place-items-center"><FileText className="h-12 w-12 text-primary/40" /></span>
            )}
            <span className="absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-black/40 to-transparent" aria-hidden />
          </button>
          <div className="flex flex-col justify-center gap-4 p-6 md:p-8">
            <span className="badge-pill w-fit"><Megaphone className="h-3.5 w-3.5" /> Press Release</span>
            <h3 className="text-xl font-bold leading-snug text-foreground md:text-2xl">{item.judul || "Press Release"}</h3>
            <p className="text-sm leading-7 text-muted-foreground">
              The official statement from the organising committee on the results of the fair — participants, countries, and the main award winners.
            </p>
            {link && (
              <div className="flex flex-wrap gap-3 pt-1">
                {lihat && (
                  <button type="button" onClick={onBuka} className="btn-star">
                    {terbuka ? <><X className="h-4 w-4" /> Close reader</> : <><FileText className="h-4 w-4" /> Read press release</>}
                  </button>
                )}
                <a href={unduhan(link)} target="_blank" rel="noopener noreferrer" className="btn-line">
                  <Download className="h-4 w-4" /> Download
                </a>
              </div>
            )}
          </div>
        </div>
        {terbuka && lihat && (
          <div className="border-t border-border/70 bg-muted/40 p-3 md:p-4">
            <iframe src={lihat} title={item.judul ?? "Press release"} allow="autoplay"
              className="h-[80vh] w-full rounded-xl border border-border/70 bg-white" />
          </div>
        )}
      </article>
    </SectionReveal>
  );
};

const DaftarDokumen = ({ dokumen }: { dokumen: DokumenPemenang[] }) => {
  const kelompok = useMemo(() => {
    const peta = new Map<string, DokumenPemenang[]>();
    for (const d of dokumen) {
      const k = LABEL_MODA[d.mode ?? ""] ?? "Winner Documents";
      peta.set(k, [...(peta.get(k) ?? []), d]);
    }
    return [...peta.entries()];
  }, [dokumen]);

  return (
    <div className="space-y-8">
      {kelompok.map(([judul, isi]) => (
        <div key={judul}>
          {kelompok.length > 1 && <h3 className="mb-3 text-sm font-semibold uppercase tracking-wider text-muted-foreground">{judul}</h3>}
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {isi.map((d, i) => (
              <SectionReveal key={d.id} delay={i * 0.05}>
                <a href={d.preview_url || d.url} target="_blank" rel="noopener noreferrer"
                  className="glow-card group flex h-full items-start gap-4 p-5">
                  <span className="grid h-11 w-11 shrink-0 place-items-center rounded-xl bg-[#F9B90B]/15 text-[#B98500]">
                    <Trophy className="h-5 w-5" />
                  </span>
                  <span className="min-w-0 flex-1">
                    <span className="block font-semibold leading-snug text-foreground">{d.title}</span>
                    <span className="mt-1 block text-xs text-muted-foreground">
                      {[d.level, d.category, d.sk_number].filter(Boolean).join(" · ") || (d.form === "file" ? d.file_name : domain(d.url))}
                    </span>
                  </span>
                  <ArrowUpRight className="h-4 w-4 shrink-0 text-muted-foreground transition-all group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-primary" />
                </a>
              </SectionReveal>
            ))}
          </div>
        </div>
      ))}
    </div>
  );
};

const WinnersDetail = () => {
  const { slug = "" } = useParams();
  const [data, setData] = useState<DataPemenang | null>(null);
  const [tidakAda, setTidakAda] = useState(false);
  const [bukaPr, setBukaPr] = useState<number | null>(null);
  const [saring, setSaring] = useState("Semua");

  useEffect(() => {
    const ctrl = new AbortController();
    setData(null); setTidakAda(false); setBukaPr(null); setSaring("Semua");
    muatPemenang(slug, ctrl.signal)
      .then((d) => { if (d) setData(d); else setTidakAda(true); })
      .catch((e) => { if (e?.name !== "AbortError") setTidakAda(true); });
    return () => ctrl.abort();
  }, [slug]);

  useEffect(() => {
    if (data) document.title = `${data.identitas.akronim} ${data.identitas.tahun} — Winners`;
  }, [data]);

  if (tidakAda) return <NotFound />;

  const id = data?.identitas;
  const lokasi = id ? [id.lokasi?.luring, id.lokasi?.daring].filter(Boolean).join(" · ") : "";
  const kanal = data ? ["Semua", ...new Set(data.berita.map((b) => b.kanal))] : [];
  const berita = data ? data.berita.filter((b) => saring === "Semua" || b.kanal === saring) : [];

  return (
    <SiteShell>
      <section className="relative overflow-hidden bg-[#0E1336] text-white">
        {id?.banner && (
          <img src={id.banner} alt="" aria-hidden className="absolute inset-0 h-full w-full object-cover opacity-20 blur-sm" />
        )}
        <div className="absolute inset-0 bg-gradient-to-b from-[#0E1336]/30 to-[#0E1336]" aria-hidden />
        <div aria-hidden className="pointer-events-none absolute -right-24 -top-24 h-80 w-80 rounded-full bg-[#F9B90B]/20 blur-3xl" />
        <div className="container relative pb-12 pt-16 md:pb-16 md:pt-24">
          <Link to="/winners" className="inline-flex items-center gap-1.5 text-sm text-white/70 hover:text-white">
            <ArrowLeft className="h-4 w-4" /> All winners
          </Link>
          <div className="mt-6 flex flex-col gap-6 md:flex-row md:items-center">
            {id?.logo && (
              <img src={id.logo} alt="" className="h-20 w-20 shrink-0 rounded-2xl bg-white object-contain p-2 md:h-24 md:w-24" />
            )}
            <div>
              <p className="inline-flex items-center gap-1.5 text-sm font-semibold uppercase tracking-widest text-[#F9B90B]">
                <Trophy className="h-4 w-4" /> Winners · {id ? `${id.akronim} ${id.tahun}` : "…"}
              </p>
              <h1 className="mt-2 text-3xl font-bold md:text-5xl">{id ? id.nama.trim() : "Loading…"}</h1>
              {id && (
                <div className="mt-4 flex flex-wrap gap-x-6 gap-y-2 text-sm text-white/80">
                  <span className="inline-flex items-center gap-1.5"><CalendarDays className="h-4 w-4" />{rentangInggris(id.mulai, id.selesai)}</span>
                  {lokasi && <span className="inline-flex items-center gap-1.5"><MapPin className="h-4 w-4" />{lokasi}</span>}
                </div>
              )}
            </div>
          </div>
          <nav className="mt-8 flex flex-wrap gap-2 text-sm font-semibold">
            <a href="#press-release" className="rounded-full bg-white px-4 py-2 text-[#0E1336] hover:bg-white/90">Press Release</a>
            <a href="#winner-list" className="rounded-full border border-white/30 px-4 py-2 hover:bg-white/10">Winner List</a>
            <a href="#news" className="rounded-full border border-white/30 px-4 py-2 hover:bg-white/10">News</a>
            {id && (
              <Link to={`/past-events/${slug}`} className="rounded-full border border-white/30 px-4 py-2 hover:bg-white/10">Gallery & Curation</Link>
            )}
          </nav>
        </div>
      </section>

      {!data ? (
        <div className="container py-24 text-center">
          <div className="mx-auto h-8 w-8 animate-spin rounded-full border-2 border-primary/30 border-t-primary" />
        </div>
      ) : (
        <div className="container space-y-20 py-16">
          <section>
            <KepalaSeksi id="press-release" ikon={Megaphone} judul="Press Release" sub="Official press release from the organising committee." />
            {data.pressRelease.length === 0 ? (
              <Kosong teks="The press release has not been published yet." />
            ) : (
              <div className="space-y-6">
                {data.pressRelease.map((p, i) => (
                  <PressRelease key={p.id ?? i} item={p} terbuka={bukaPr === i} onBuka={() => setBukaPr((v) => (v === i ? null : i))} />
                ))}
              </div>
            )}
          </section>

          <section>
            <KepalaSeksi id="winner-list" ikon={Trophy} judul="Winner List" sub="Official winner lists and award decrees for this fair." />
            {data.dokumen.length === 0 ? (
              <Kosong teks="The full winner list will be published here soon. Highlights are available in the press release above." />
            ) : (
              <DaftarDokumen dokumen={data.dokumen} />
            )}
          </section>

          <section>
            <KepalaSeksi id="news" ikon={Newspaper} judul="News & Media Coverage" sub="Stories about this fair from the media and our official channels." />
            {data.berita.length === 0 ? (
              <Kosong teks="No news coverage has been published yet." />
            ) : (
              <>
                {kanal.length > 2 && (
                  <div className="mb-6 flex flex-wrap gap-2">
                    {kanal.map((k) => (
                      <button key={k} type="button" onClick={() => setSaring(k)}
                        className={cn("rounded-full border px-4 py-1.5 text-sm font-medium transition-colors",
                          saring === k ? "border-primary bg-primary text-primary-foreground" : "border-border bg-card text-muted-foreground hover:border-primary/50 hover:text-primary")}>
                        {k === "Semua" ? "All" : k}
                      </button>
                    ))}
                  </div>
                )}
                <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
                  {berita.map((b, i) => (
                    <SectionReveal key={`${b.link}-${i}`} delay={(i % 3) * 0.06}>
                      <a href={b.link} target="_blank" rel="noopener noreferrer" className="glow-card group flex h-full flex-col overflow-hidden">
                        <div className="relative aspect-[16/10] overflow-hidden bg-muted">
                          {b.gambar ? (
                            <img src={b.gambar} alt="" loading="lazy" className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105" />
                          ) : (
                            <span className="grid h-full place-items-center"><Newspaper className="h-10 w-10 text-primary/30" /></span>
                          )}
                          <span className="absolute left-3 top-3 rounded-full bg-white/90 px-2.5 py-1 text-xs font-semibold text-primary shadow-sm">{b.kanal}</span>
                        </div>
                        <div className="flex flex-1 flex-col gap-3 p-5">
                          <h3 className="line-clamp-3 font-semibold leading-snug text-foreground">{b.judul}</h3>
                          <span className="mt-auto inline-flex items-center gap-1 text-xs font-medium text-muted-foreground group-hover:text-primary">
                            {b.sumber} <ArrowUpRight className="h-3.5 w-3.5" />
                          </span>
                        </div>
                      </a>
                    </SectionReveal>
                  ))}
                </div>
              </>
            )}
          </section>
        </div>
      )}
    </SiteShell>
  );
};

export default WinnersDetail;
