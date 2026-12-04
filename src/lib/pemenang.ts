// ================================================================
// pemenang.ts — data halaman Winners dari API publik dasbor ICGI.
//
// Satu permintaan per edisi: identitas, publikasi (press release +
// liputan berita), dan list_of_winners (dokumen pemenang semua edisi
// seri; disaring ke tahun edisi ini). Panitia mengisinya di dasbor:
//   • Press Release & berita → Divisi Publikasi › Dokumentasi edisi
//   • Dokumen pemenang       → Detail edisi › tab List of Winners
// ================================================================
import { DASHBOARD_API, slugKeSeri } from "@/lib/dashboardIcgi";
import { EVENTS_REGISTRY, type EventMeta } from "@/config/eventRegistry";

export interface Identitas {
  nama: string; akronim: string; tahun: string;
  logo: string | null; banner: string | null;
  mulai: string; selesai: string;
  lokasi?: { luring?: string; daring?: string };
}
export interface TautanPublikasi { id?: string; judul?: string; link?: string; gambar?: string | null; nama?: string }
export interface DokumenPemenang {
  id: string; type: string; title: string; mode: string | null; level: string | null; category: string | null;
  form: "link" | "file"; url: string; link_kind: string; preview_url: string | null; file_name: string | null;
  sk_number: string | null; date: string | null;
}
export interface BeritaEdisi { kanal: string; judul: string; link: string; gambar?: string | null; sumber?: string }
export interface DataPemenang {
  identitas: Identitas;
  pressRelease: TautanPublikasi[];
  dokumen: DokumenPemenang[];
  berita: BeritaEdisi[];
}

/** Urutan + nama kanal berita (press release punya seksi sendiri). */
const KANAL_BERITA: Array<[string, string]> = [
  ["webOfficial", "Official Website"],
  ["mediaLinks", "News"],
  ["newsletter", "Newsletter"],
  ["youtube", "YouTube"],
  ["instagram", "Instagram"],
];

export function pecahSlug(slug: string): { akronim: string; tahun: string } | null {
  const m = /^([a-z0-9-]+?)-(\d{4})$/i.exec(slug);
  if (!m) return null;
  return { akronim: (slugKeSeri[slug.toLowerCase()] ?? m[1]).toUpperCase(), tahun: m[2] };
}

export function domain(url: string): string {
  try { return new URL(url).hostname.replace(/^www\./, ""); } catch { return ""; }
}

/** ID berkas Google Drive dari tautan /file/d/<id>/… atau ?id=<id>. */
export function idDrive(url: string): string | null {
  const m = /drive\.google\.com\/(?:file\/d\/|open\?id=|uc\?(?:.*&)?id=)([\w-]{20,})/.exec(url || "");
  return m ? m[1] : null;
}

export async function muatPemenang(slug: string, signal?: AbortSignal): Promise<DataPemenang | null> {
  const p = pecahSlug(slug);
  if (!p) return null;
  const r = await fetch(
    `${DASHBOARD_API}/api/public/v1/${encodeURIComponent(p.akronim)}?tahun=${p.tahun}&sections=identitas,publikasi,list_of_winners`,
    { signal, cache: "no-store" },
  );
  if (!r.ok) return null;
  const j = await r.json();
  // eslint-disable-next-line @typescript-eslint/no-explicit-any -- bentuk isi berbeda per seksi
  const seksi = (k: string): any => j?.data?.sections?.find((s: { key: string }) => s.key === k)?.isi;
  const identitas = seksi("identitas") as Identitas | undefined;
  if (!identitas || String(identitas.tahun) !== p.tahun) return null;

  const publikasi = (seksi("publikasi") ?? []) as Array<{ jenis: string; isi: TautanPublikasi[] }>;
  const kanal = (jenis: string) => (publikasi.find((x) => x.jenis === jenis)?.isi ?? []).filter((t) => t.link || t.gambar);

  const berita: BeritaEdisi[] = [];
  for (const [jenis, nama] of KANAL_BERITA) {
    for (const t of kanal(jenis)) {
      if (!t.link) continue;
      berita.push({ kanal: nama, judul: t.judul || `${nama} ${p.akronim} ${p.tahun}`, link: t.link, gambar: t.gambar, sumber: t.nama || domain(t.link) });
    }
  }

  const lw = (seksi("list_of_winners") ?? []) as Array<{ year: string; documents: DokumenPemenang[] }>;
  const dokumen = lw.filter((x) => String(x.year) === p.tahun).flatMap((x) => x.documents ?? []);

  return { identitas, pressRelease: kanal("pressRelease"), dokumen, berita };
}

/** Identitas edisi saja (kartu halaman /winners). null = tidak ada / draf / belum bertanggal. */
export async function muatIdentitas(slug: string, signal?: AbortSignal): Promise<Identitas | null> {
  const p = pecahSlug(slug);
  if (!p) return null;
  const r = await fetch(`${DASHBOARD_API}/api/public/v1/${encodeURIComponent(p.akronim)}?tahun=${p.tahun}&sections=identitas`, { signal, cache: "no-store" });
  if (!r.ok) return null;
  const j = await r.json();
  const isi = j?.data?.sections?.find((s: { key: string }) => s.key === "identitas")?.isi as Identitas | undefined;
  return isi && String(isi.tahun) === p.tahun && isi.mulai ? isi : null;
}

/** Edisi portal ini yang sudah/sedang berlangsung — kandidat halaman Winners. */
export function edisiPemenang(): EventMeta[] {
  return EVENTS_REGISTRY
    .filter((e) => !e.shutdown && e.status !== "upcoming" && (slugKeSeri[e.slug] || e.dashboardAcronym) && pecahSlug(e.slug))
    .sort((a, b) => b.slug.slice(-4).localeCompare(a.slug.slice(-4)) || a.slug.localeCompare(b.slug));
}
