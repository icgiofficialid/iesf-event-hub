// ================================================================
// GaleriDrive.tsx — galeri foto/video satu edisi dari folder Google
// Drive panitia (API dasbor `_galeri-drive`).
//
// Panitia cukup mengunggah ke folder Drive yang tercatat di dasbor
// (Dokumentasi edisi); foto baru muncul sendiri ±5 menit kemudian.
// Pengunjung bisa membuka foto besar, menggeser antarfoto, dan mengunduh
// berkas aslinya. "Open folder" membuka folder Drive untuk unduh semua.
// ================================================================
import { useCallback, useEffect, useMemo, useState } from "react";
import { ChevronLeft, ChevronRight, Download, ExternalLink, FolderOpen, Play, X } from "lucide-react";
import { cn } from "@/lib/utils";
import { DASHBOARD_API } from "@/lib/dashboardIcgi";

interface BerkasDrive { id: string; nama: string; jenis: "gambar" | "video"; kecil: string; besar: string; lihat: string; unduh: string }
interface AlbumDrive { judul: string; folder_url: string; berkas: BerkasDrive[] }
interface DataGaleri { folder: string[]; album: AlbumDrive[] }

/** "FOTO / FOTO OPENING" → "Opening"; jalur dirapikan untuk judul tab. */
function judulAlbum(judul: string): string {
  const akhir = judul.split(" / ").pop() ?? judul;
  const tanpaFoto = akhir.replace(/^(foto|photos?|dokumentasi)\s+/i, "").trim() || akhir;
  return tanpaFoto.toLowerCase().replace(/\b\p{L}/gu, (h) => h.toUpperCase());
}

const GaleriDrive = ({ akronim, tahun }: { akronim: string; tahun: string }) => {
  const [data, setData] = useState<DataGaleri | null>(null);
  const [galat, setGalat] = useState(false);
  const [pilih, setPilih] = useState<number | "semua">("semua");
  const [buka, setBuka] = useState<number | null>(null);

  useEffect(() => {
    let batal = false;
    setData(null); setGalat(false);
    fetch(`${DASHBOARD_API}/api/public/v1/_galeri-drive?akronim=${encodeURIComponent(akronim)}&tahun=${encodeURIComponent(tahun)}`)
      .then((r) => (r.ok ? r.json() : Promise.reject(new Error(String(r.status)))))
      .then((j) => { if (!batal) setData(j.data as DataGaleri); })
      .catch(() => { if (!batal) setGalat(true); });
    return () => { batal = true; };
  }, [akronim, tahun]);

  const album = data?.album ?? [];
  const tampil = useMemo(
    () => (pilih === "semua" ? album.flatMap((a) => a.berkas) : album[pilih]?.berkas ?? []),
    [album, pilih],
  );
  const folderUtama = pilih === "semua" ? data?.folder[0] : album[pilih]?.folder_url;

  const geser = useCallback((arah: number) => {
    setBuka((i) => (i === null || tampil.length === 0 ? i : (i + arah + tampil.length) % tampil.length));
  }, [tampil.length]);

  useEffect(() => {
    if (buka === null) return;
    const f = (e: KeyboardEvent) => {
      if (e.key === "Escape") setBuka(null);
      else if (e.key === "ArrowRight") geser(1);
      else if (e.key === "ArrowLeft") geser(-1);
    };
    document.addEventListener("keydown", f);
    const lama = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => { document.removeEventListener("keydown", f); document.body.style.overflow = lama; };
  }, [buka, geser]);

  if (galat) return <p className="text-sm text-muted-foreground">The gallery could not be loaded. Please try again shortly.</p>;
  if (!data) {
    return (
      <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-4">
        {Array.from({ length: 8 }).map((_, i) => <div key={i} className="aspect-[4/3] animate-pulse rounded-xl bg-muted" />)}
      </div>
    );
  }
  if (album.length === 0) {
    return (
      <div className="rounded-2xl border border-dashed border-border p-8 text-center">
        <p className="font-semibold text-foreground">Photos are being uploaded</p>
        <p className="mt-1 text-sm text-muted-foreground">The event documentation will appear here soon.</p>
        {data.folder[0] && (
          <a href={data.folder[0]} target="_blank" rel="noopener noreferrer"
            className="mt-4 inline-flex items-center gap-2 text-sm font-semibold text-primary hover:underline">
            <FolderOpen className="h-4 w-4" /> Open the Google Drive folder
          </a>
        )}
      </div>
    );
  }

  const aktif = buka !== null ? tampil[buka] : null;
  const total = album.reduce((n, a) => n + a.berkas.length, 0);

  return (
    <div className="space-y-5">
      <div className="flex flex-wrap items-center justify-between gap-3">
        {album.length > 1 ? (
          <div role="tablist" aria-label="Albums" className="flex gap-2 overflow-x-auto pb-1 [scrollbar-width:none]">
            {([["semua", `All · ${total}`], ...album.map((a, i) => [i, `${judulAlbum(a.judul)} · ${a.berkas.length}`])] as Array<[number | "semua", string]>).map(([k, label]) => (
              <button key={String(k)} type="button" role="tab" aria-selected={pilih === k} onClick={() => setPilih(k)}
                className={cn("shrink-0 rounded-full border px-4 py-1.5 text-sm font-semibold transition-colors",
                  pilih === k ? "border-primary bg-primary text-primary-foreground" : "border-border/70 text-foreground hover:border-primary/50")}>
                {label}
              </button>
            ))}
          </div>
        ) : <p className="text-sm text-muted-foreground">{total} {total === 1 ? "file" : "files"}</p>}
        {folderUtama && (
          <a href={folderUtama} target="_blank" rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-full border border-border/70 px-4 py-1.5 text-sm font-semibold text-foreground hover:border-primary/50">
            <FolderOpen className="h-4 w-4" /> Open folder / download all
          </a>
        )}
      </div>

      <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-4">
        {tampil.map((b, i) => (
          <div key={b.id} className="group relative overflow-hidden rounded-xl bg-muted">
            <button type="button" onClick={() => setBuka(i)} aria-label={`Open ${b.nama}`} className="block w-full">
              <img src={b.kecil} alt={b.nama} loading="lazy" referrerPolicy="no-referrer"
                className="aspect-[4/3] w-full object-cover transition-transform duration-300 group-hover:scale-105" />
              {b.jenis === "video" && (
                <span className="absolute inset-0 flex items-center justify-center">
                  <span className="rounded-full bg-black/60 p-3 text-white"><Play className="h-5 w-5" /></span>
                </span>
              )}
            </button>
            <a href={b.unduh} aria-label={`Download ${b.nama}`} title="Download"
              className="absolute right-2 top-2 rounded-full bg-black/60 p-2 text-white opacity-100 transition-opacity hover:bg-black/80 sm:opacity-0 sm:group-hover:opacity-100">
              <Download className="h-4 w-4" />
            </a>
          </div>
        ))}
      </div>

      {aktif && (
        <div role="dialog" aria-modal="true" aria-label={aktif.nama}
          className="fixed inset-0 z-[60] flex flex-col bg-black/90" onClick={() => setBuka(null)}>
          <div className="flex items-center justify-between gap-3 px-4 py-3 text-white" onClick={(e) => e.stopPropagation()}>
            <p className="truncate text-sm">{aktif.nama} <span className="text-white/60">· {buka! + 1}/{tampil.length}</span></p>
            <div className="flex shrink-0 items-center gap-2">
              <a href={aktif.unduh} className="inline-flex items-center gap-1.5 rounded-full bg-white px-3 py-1.5 text-sm font-semibold text-black hover:bg-white/90">
                <Download className="h-4 w-4" /> Download
              </a>
              <a href={aktif.lihat} target="_blank" rel="noopener noreferrer" aria-label="Open in Google Drive" className="rounded-full p-2 hover:bg-white/10">
                <ExternalLink className="h-4 w-4" />
              </a>
              <button type="button" aria-label="Close" onClick={() => setBuka(null)} className="rounded-full p-2 hover:bg-white/10">
                <X className="h-5 w-5" />
              </button>
            </div>
          </div>
          <div className="relative flex min-h-0 flex-1 items-center justify-center px-2 pb-4 sm:px-16">
            {aktif.jenis === "video" ? (
              <iframe src={aktif.lihat.replace(/\/view$/, "/preview")} title={aktif.nama} allow="autoplay; fullscreen"
                className="aspect-video w-full max-w-5xl rounded-lg bg-black" onClick={(e) => e.stopPropagation()} />
            ) : (
              <img src={aktif.besar} alt={aktif.nama} referrerPolicy="no-referrer"
                className="max-h-full max-w-full rounded-lg object-contain" onClick={(e) => e.stopPropagation()} />
            )}
            {tampil.length > 1 && (
              <>
                <button type="button" aria-label="Previous" onClick={(e) => { e.stopPropagation(); geser(-1); }}
                  className="absolute left-2 top-1/2 -translate-y-1/2 rounded-full bg-white/10 p-2 text-white hover:bg-white/20 sm:left-4">
                  <ChevronLeft className="h-6 w-6" />
                </button>
                <button type="button" aria-label="Next" onClick={(e) => { e.stopPropagation(); geser(1); }}
                  className="absolute right-2 top-1/2 -translate-y-1/2 rounded-full bg-white/10 p-2 text-white hover:bg-white/20 sm:right-4">
                  <ChevronRight className="h-6 w-6" />
                </button>
              </>
            )}
          </div>
        </div>
      )}
    </div>
  );
};

export default GaleriDrive;
