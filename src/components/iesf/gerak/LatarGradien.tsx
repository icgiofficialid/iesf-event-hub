// ================================================================
// LatarGradien.tsx — latar seluruh situs: gumpalan warna logo IESF
// (biru swoosh, tinta, kuning bintang) yang kabur dan melayang pelan.
// Gaya & warna per tema di index.css (.latar-gradien, --lg-*).
// "Kurangi gerakan" → gumpalan diam (aturan global prefers-reduced-motion).
// ================================================================
const LatarGradien = () => (
  <div className="latar-gradien" aria-hidden>
    <span className="lg-1" />
    <span className="lg-2" />
    <span className="lg-3" />
    <span className="lg-4" />
  </div>
);

export default LatarGradien;
