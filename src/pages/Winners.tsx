// ================================================================
// Winners.tsx — /winners
//
// Daftar edisi yang sudah/sedang berlangsung; tiap kartu membuka
// /winners/<slug>: press release, dokumen pemenang, dan berita edisi itu
// (semua dari dasbor ICGI — lihat lib/pemenang.ts). Kartu membaca
// identitas edisi dari dasbor (banner, tanggal, tempat); edisi yang di
// dasbor masih draf atau belum bertanggal tidak ditampilkan.
// ================================================================
import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { ArrowRight, CalendarDays, MapPin, Trophy } from "lucide-react";
import SiteShell from "@/components/iesf/SiteShell";
import PageHero from "@/components/iesf/PageHero";
import SectionReveal from "@/components/iesf/SectionReveal";
import KartuMiring from "@/components/iesf/gerak/KartuMiring";
import { rentangInggris } from "@/lib/dashboardIcgi";
import { edisiPemenang, muatIdentitas, type Identitas } from "@/lib/pemenang";
import type { EventMeta } from "@/config/eventRegistry";

type Kartu = { meta: EventMeta; id: Identitas };

const Winners = () => {
  const [kartu, setKartu] = useState<Kartu[] | null>(null);

  useEffect(() => {
    const ctrl = new AbortController();
    Promise.all(edisiPemenang().map(async (meta) => {
      const id = await muatIdentitas(meta.slug, ctrl.signal).catch(() => null);
      return id ? { meta, id } : null;
    })).then((h) => { if (!ctrl.signal.aborted) setKartu(h.filter((x): x is Kartu => x !== null)); });
    return () => ctrl.abort();
  }, []);

  return (
    <SiteShell>
      <PageHero
        eyebrow="Winners"
        title="Winners, press releases & news from every fair."
        description="Official winner lists, press releases, and media coverage of each IESF fair — published by the organising committee."
        icon={Trophy}
      />

      <section className="container pb-20">
        {kartu === null ? (
          <div className="py-16 text-center">
            <div className="mx-auto h-8 w-8 animate-spin rounded-full border-2 border-primary/30 border-t-primary" />
          </div>
        ) : kartu.length === 0 ? (
          <SectionReveal className="tech-shell py-20 text-center">
            <Trophy className="mx-auto h-10 w-10 text-primary/60" />
            <p className="mt-4 text-lg font-semibold text-foreground">No winners announced yet</p>
            <p className="mt-1 text-sm text-muted-foreground">Results appear here after each fair concludes.</p>
          </SectionReveal>
        ) : (
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {kartu.map(({ meta, id }, i) => {
              const sampul = id.banner || meta.coverImageLandscape || meta.coverImage;
              const lokasi = id.lokasi?.luring || id.lokasi?.daring || meta.location;
              return (
                <SectionReveal key={meta.slug} delay={i * 0.06}>
                  <KartuMiring className="h-full">
                    <Link to={`/winners/${meta.slug}`} className="glow-card group flex h-full flex-col overflow-hidden">
                      <div className="relative aspect-[16/9] overflow-hidden bg-gradient-to-br from-primary to-[#0E1336]">
                        {sampul ? (
                          <img src={sampul} alt="" loading="lazy"
                            className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105" />
                        ) : id.logo ? (
                          <img src={id.logo} alt="" loading="lazy" className="absolute inset-0 m-auto h-24 w-24 rounded-2xl bg-white object-contain p-2" />
                        ) : null}
                        <span className="absolute left-4 top-4 inline-flex items-center gap-1.5 rounded-full bg-white/90 px-3 py-1 text-xs font-semibold text-primary shadow-sm">
                          <Trophy className="h-3.5 w-3.5" /> {id.akronim} {id.tahun}
                        </span>
                      </div>
                      <div className="flex flex-1 flex-col gap-3 p-5">
                        <h2 className="text-lg font-bold leading-snug text-foreground">{id.nama.trim()}</h2>
                        <div className="space-y-1.5 text-sm text-muted-foreground">
                          <p className="flex items-center gap-2"><CalendarDays className="h-4 w-4 shrink-0" />{rentangInggris(id.mulai, id.selesai)}</p>
                          {lokasi && <p className="flex items-center gap-2"><MapPin className="h-4 w-4 shrink-0" />{lokasi}</p>}
                        </div>
                        <span className="mt-auto inline-flex items-center gap-1.5 pt-2 text-sm font-semibold text-primary">
                          Winners & press release
                          <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                        </span>
                      </div>
                    </Link>
                  </KartuMiring>
                </SectionReveal>
              );
            })}
          </div>
        )}
      </section>
    </SiteShell>
  );
};

export default Winners;
