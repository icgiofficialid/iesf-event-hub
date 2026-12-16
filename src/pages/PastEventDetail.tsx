

// ================================================================
// PastEventDetail.tsx — /past-events/:slug
//
// Satu edisi yang sudah lewat: identitas dari dashboard ICGI, galeri foto
// dari folder Google Drive panitia (lihat + unduh), dan hasil kurasi
// edisi itu (Proses Kurasi Puspresnas + dokumen kurasi).
// Slug mengikuti dashboard: "<akronim>-<tahun>", mis. biesf-2026.
// ================================================================
import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import { ArrowLeft, CalendarDays, MapPin } from "lucide-react";
import SiteShell from "@/components/iesf/SiteShell";
import SectionReveal from "@/components/iesf/SectionReveal";
import GaleriDrive from "@/components/galeri/GaleriDrive";
import ProsesKurasi from "@/components/kurasi/ProsesKurasi";
import DokumenKurasi from "@/components/kurasi/DokumenKurasi";
import { DASHBOARD_API, rentangInggris } from "@/lib/dashboardIcgi";
import NotFound from "./NotFound";

interface Identitas {
  nama: string; akronim: string; tahun: string;
  logo: string | null; banner: string | null;
  mulai: string; selesai: string;
  lokasi?: { luring?: string; daring?: string };
}

const PastEventDetail = () => {
  const { slug = "" } = useParams();
  const m = /^([a-z0-9-]+?)-(\d{4})$/i.exec(slug);
  const akronim = m ? m[1].toUpperCase() : "";
  const tahun = m ? m[2] : "";
  const [id, setId] = useState<Identitas | null>(null);
  const [tidakAda, setTidakAda] = useState(false);

  useEffect(() => {
    if (!m) return;
    let batal = false;
    setId(null); setTidakAda(false);
    fetch(`${DASHBOARD_API}/api/public/v1/${encodeURIComponent(akronim)}?tahun=${tahun}&sections=identitas`, { cache: "no-store" })
      .then((r) => (r.ok ? r.json() : Promise.reject(new Error(String(r.status)))))
      .then((j) => {
        const isi = j?.data?.sections?.find((s: { key: string }) => s.key === "identitas")?.isi as Identitas | undefined;
        if (batal) return;
        if (!isi || String(isi.tahun) !== tahun) setTidakAda(true); else setId(isi);
      })
      .catch(() => { if (!batal) setTidakAda(true); });
    return () => { batal = true; };
    // eslint-disable-next-line react-hooks/exhaustive-deps -- akronim/tahun turunan slug
  }, [slug]);

  useEffect(() => {
    if (id) document.title = `${id.akronim} ${id.tahun} — Past Event`;
  }, [id]);

  if (!m || tidakAda) return <NotFound />;

  const lokasi = id ? [id.lokasi?.luring, id.lokasi?.daring].filter(Boolean).join(" · ") : "";

  return (
    <SiteShell>
      <section className="relative overflow-hidden bg-slate-950 text-white">
        {id?.banner && (
          <img src={id.banner} alt="" aria-hidden className="absolute inset-0 h-full w-full object-cover opacity-25 blur-sm" />
        )}
        <div className="absolute inset-0 bg-gradient-to-b from-slate-950/40 to-slate-950" aria-hidden />
        <div className="container relative pt-16 pb-12 md:pt-24 md:pb-16">
          <Link to="/past-events" className="inline-flex items-center gap-1.5 text-sm text-white/70 hover:text-white">
            <ArrowLeft className="h-4 w-4" /> Past Events
          </Link>
          <div className="mt-6 flex flex-col gap-6 md:flex-row md:items-center">
            {id?.logo && (
              <img src={id.logo} alt={`${akronim} logo`} className="h-20 w-20 shrink-0 rounded-2xl bg-white object-contain p-2 md:h-24 md:w-24" />
            )}
            <div>
              <p className="text-sm font-semibold uppercase tracking-widest text-white/60">{akronim} {tahun}</p>
              <h1 className="mt-1 text-3xl font-bold md:text-5xl">{id ? id.nama.trim() : `${akronim} ${tahun}`}</h1>
              {id && (
                <div className="mt-4 flex flex-wrap gap-x-6 gap-y-2 text-sm text-white/80">
                  <span className="inline-flex items-center gap-1.5"><CalendarDays className="h-4 w-4" />{rentangInggris(id.mulai, id.selesai)}</span>
                  {lokasi && <span className="inline-flex items-center gap-1.5"><MapPin className="h-4 w-4" />{lokasi}</span>}
                </div>
              )}
            </div>
          </div>
          <nav className="mt-8 flex flex-wrap gap-2 text-sm font-semibold">
            <a href="#gallery" className="rounded-full bg-white px-4 py-2 text-slate-950 hover:bg-white/90">Gallery</a>
            <a href="#curation" className="rounded-full border border-white/30 px-4 py-2 hover:bg-white/10">Curation</a>
            <Link to={`/winners/${slug}`} className="rounded-full border border-white/30 px-4 py-2 hover:bg-white/10">Winners & Press Release</Link>
          </nav>
        </div>
      </section>

      <section id="gallery" className="container scroll-mt-24 py-14">
        <SectionReveal>
          <h2 className="text-2xl font-bold text-foreground md:text-3xl">Gallery</h2>
          <p className="mt-1 text-sm text-muted-foreground">Event documentation — tap a photo to view it full size or download it.</p>
        </SectionReveal>
        <div className="mt-6"><GaleriDrive akronim={akronim} tahun={tahun} /></div>
      </section>

      <section id="curation" className="container scroll-mt-24 space-y-8 pb-20">
        <SectionReveal>
          <h2 className="text-2xl font-bold text-foreground md:text-3xl">Curation</h2>
          <p className="mt-1 text-sm text-muted-foreground">Curation progress at Puspresnas and the published curation documents of {akronim} {tahun}.</p>
        </SectionReveal>
        <ProsesKurasi akronim={akronim} tahun={tahun} />
        <div>
          <h3 className="mb-4 text-lg font-bold text-foreground">Curation Documents</h3>
          <DokumenKurasi akronim={akronim} tahun={tahun} bahasa="en" />
        </div>
      </section>
    </SiteShell>
  );
};

export default PastEventDetail;
