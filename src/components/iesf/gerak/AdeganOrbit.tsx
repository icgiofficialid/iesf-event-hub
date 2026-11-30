// ================================================================
// AdeganOrbit.tsx — objek 3D hero beranda (three.js).
//
// Menerjemahkan logo IESF ke ruang 3D: inti rangka (ikosahedron) =
// "rekayasa", lintasan elips miring = swoosh logo, dan bintang kuning
// empat sudut yang mengorbit = bintang logo. Ikut kursor (paralaks) dan
// berputar/menjauh saat halaman digulir.
//
// Hemat: render berhenti saat di luar layar atau tab disembunyikan,
// DPR dibatasi 1,75, dan "kurangi gerakan" = satu bingkai diam.
// ================================================================
import { useEffect, useRef } from "react";
import * as THREE from "three";

interface Props {
  gelap: boolean;
  /** 0..1 — kemajuan gulir hero, untuk memutar & menjauhkan objek. */
  gulir?: { get: () => number };
  className?: string;
}

function bentukBintang(r: number): THREE.Shape {
  // Bintang empat sudut berlekuk ke dalam, seperti bintang di logo.
  const s = new THREE.Shape();
  const dalam = r * 0.2;
  for (let i = 0; i < 8; i++) {
    const sudut = (i * Math.PI) / 4 + Math.PI / 2;
    const rr = i % 2 === 0 ? r : dalam;
    const x = Math.cos(sudut) * rr, y = Math.sin(sudut) * rr;
    if (i === 0) s.moveTo(x, y); else s.lineTo(x, y);
  }
  s.closePath();
  return s;
}

const AdeganOrbit = ({ gelap, gulir, className }: Props) => {
  const wadah = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = wadah.current;
    if (!el) return;
    const kurang = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    const tinta = new THREE.Color(gelap ? "#8FB0FF" : "#23288A");
    const swoosh = new THREE.Color(gelap ? "#5B8DEF" : "#1F5FD0");
    const bintangWarna = new THREE.Color("#F9B90B");

    const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true, powerPreference: "low-power" });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 1.75));
    renderer.setClearColor(0x000000, 0);
    el.appendChild(renderer.domElement);
    renderer.domElement.style.width = "100%";
    renderer.domElement.style.height = "100%";

    const scene = new THREE.Scene();
    const kamera = new THREE.PerspectiveCamera(38, 1, 0.1, 100);
    kamera.position.set(0, 0, 9);

    const akar = new THREE.Group();
    scene.add(akar);

    // ── Inti rangka ────────────────────────────────────────────────
    const geoInti = new THREE.IcosahedronGeometry(1.55, 1);
    const inti = new THREE.LineSegments(
      new THREE.EdgesGeometry(geoInti),
      new THREE.LineBasicMaterial({ color: tinta, transparent: true, opacity: 0.9 }),
    );
    const isi = new THREE.Mesh(geoInti, new THREE.MeshBasicMaterial({ color: tinta, transparent: true, opacity: gelap ? 0.08 : 0.05 }));
    const simpul = new THREE.Points(
      geoInti,
      new THREE.PointsMaterial({ color: bintangWarna, size: 0.07, sizeAttenuation: true }),
    );
    const intiGrup = new THREE.Group();
    intiGrup.add(inti, isi, simpul);
    akar.add(intiGrup);

    // Cangkang luar tipis (dodekahedron) yang berputar berlawanan.
    const cangkang = new THREE.LineSegments(
      new THREE.EdgesGeometry(new THREE.DodecahedronGeometry(2.15, 0)),
      new THREE.LineBasicMaterial({ color: swoosh, transparent: true, opacity: 0.28 }),
    );
    akar.add(cangkang);

    // ── Lintasan orbit (elips miring = swoosh logo) ────────────────
    const kurva = new THREE.EllipseCurve(0, 0, 3.1, 1.2, 0, Math.PI * 2, false, 0);
    const titikOrbit = kurva.getPoints(220).map((p) => new THREE.Vector3(p.x, p.y, 0));
    const orbitGeo = new THREE.BufferGeometry().setFromPoints(titikOrbit);
    const orbit = new THREE.Line(orbitGeo, new THREE.LineBasicMaterial({ color: swoosh, transparent: true, opacity: 0.85 }));
    const orbitGrup = new THREE.Group();
    orbitGrup.rotation.set(-1.08, 0.18, -0.32);
    orbitGrup.add(orbit);
    akar.add(orbitGrup);

    const orbit2 = new THREE.Line(
      new THREE.BufferGeometry().setFromPoints(new THREE.EllipseCurve(0, 0, 2.9, 2.9, 0, Math.PI * 2, false, 0).getPoints(160).map((p) => new THREE.Vector3(p.x, p.y, 0))),
      new THREE.LineDashedMaterial({ color: tinta, dashSize: 0.08, gapSize: 0.12, transparent: true, opacity: 0.35 }),
    );
    orbit2.computeLineDistances();
    orbit2.rotation.set(0.35, 1.1, 0);
    akar.add(orbit2);

    // ── Bintang kuning yang mengorbit ──────────────────────────────
    const geoBintang = new THREE.ExtrudeGeometry(bentukBintang(0.5), { depth: 0.12, bevelEnabled: true, bevelThickness: 0.03, bevelSize: 0.02, bevelSegments: 2 });
    geoBintang.center();
    const bintang = new THREE.Mesh(geoBintang, new THREE.MeshStandardMaterial({ color: bintangWarna, emissive: bintangWarna, emissiveIntensity: 0.35, roughness: 0.35, metalness: 0.2 }));
    orbitGrup.add(bintang);
    scene.add(new THREE.AmbientLight(0xffffff, 1.1));
    const lampu = new THREE.DirectionalLight(0xffffff, 1.6);
    lampu.position.set(3, 4, 6);
    scene.add(lampu);

    // Jejak bintang: titik-titik yang memudar di belakangnya.
    const JEJAK = 26;
    const posJejak = new Float32Array(JEJAK * 3);
    const geoJejak = new THREE.BufferGeometry();
    geoJejak.setAttribute("position", new THREE.BufferAttribute(posJejak, 3));
    const jejak = new THREE.Points(geoJejak, new THREE.PointsMaterial({ color: bintangWarna, size: 0.06, transparent: true, opacity: 0.55 }));
    orbitGrup.add(jejak);

    // ── Debu partikel ──────────────────────────────────────────────
    const N = 420;
    const posDebu = new Float32Array(N * 3);
    for (let i = 0; i < N; i++) {
      const r = 3 + Math.random() * 5.5;
      const t = Math.random() * Math.PI * 2;
      const f = Math.acos(2 * Math.random() - 1);
      posDebu[i * 3] = r * Math.sin(f) * Math.cos(t);
      posDebu[i * 3 + 1] = r * Math.sin(f) * Math.sin(t) * 0.6;
      posDebu[i * 3 + 2] = r * Math.cos(f) - 2;
    }
    const geoDebu = new THREE.BufferGeometry();
    geoDebu.setAttribute("position", new THREE.BufferAttribute(posDebu, 3));
    const debu = new THREE.Points(geoDebu, new THREE.PointsMaterial({ color: tinta, size: 0.025, transparent: true, opacity: gelap ? 0.55 : 0.4 }));
    scene.add(debu);

    // ── Ukuran, kursor, visibilitas ────────────────────────────────
    const ukur = () => {
      const { width, height } = el.getBoundingClientRect();
      if (!width || !height) return;
      renderer.setSize(width, height, false);
      kamera.aspect = width / height;
      // Layar sempit: mundurkan kamera supaya orbit tidak terpotong.
      kamera.position.z = width < 520 ? 11.5 : 10;
      kamera.updateProjectionMatrix();
    };
    ukur();
    const ro = new ResizeObserver(ukur);
    ro.observe(el);

    const kursor = { x: 0, y: 0, tx: 0, ty: 0 };
    const onGerak = (e: PointerEvent) => {
      kursor.tx = (e.clientX / window.innerWidth) * 2 - 1;
      kursor.ty = (e.clientY / window.innerHeight) * 2 - 1;
    };
    window.addEventListener("pointermove", onGerak, { passive: true });

    let terlihat = true;
    const io = new IntersectionObserver(([e]) => { terlihat = e.isIntersecting; }, { threshold: 0 });
    io.observe(el);

    const jam = new THREE.Clock();
    let raf = 0;
    const gambar = () => {
      const t = jam.getElapsedTime();
      const g = gulir?.get() ?? 0;
      kursor.x += (kursor.tx - kursor.x) * 0.05;
      kursor.y += (kursor.ty - kursor.y) * 0.05;

      intiGrup.rotation.y = t * 0.28 + g * 2.2;
      intiGrup.rotation.x = t * 0.12;
      cangkang.rotation.y = -t * 0.12;
      cangkang.rotation.z = t * 0.05;
      orbit2.rotation.z = t * 0.1;
      debu.rotation.y = t * 0.02;

      // Bintang menyusuri elips; sedikit membesar saat di depan.
      const u = (t * 0.075) % 1;
      const p = kurva.getPoint(u);
      bintang.position.set(p.x, p.y, 0);
      bintang.rotation.z = -t * 1.6;
      bintang.rotation.x = 1.08;
      bintang.rotation.y = Math.sin(t * 1.3) * 0.6;
      for (let i = 0; i < JEJAK; i++) {
        const q = kurva.getPoint((u - i * 0.0045 + 1) % 1);
        posJejak[i * 3] = q.x; posJejak[i * 3 + 1] = q.y; posJejak[i * 3 + 2] = 0;
      }
      geoJejak.attributes.position.needsUpdate = true;

      akar.rotation.y = kursor.x * 0.35;
      akar.rotation.x = kursor.y * 0.22 + g * 0.6;
      akar.position.y = g * 1.6;
      const skala = 1 - g * 0.25;
      akar.scale.setScalar(skala);

      renderer.render(scene, kamera);
    };

    if (kurang) {
      gambar();
    } else {
      const putar = () => {
        if (terlihat && !document.hidden) gambar();
        raf = requestAnimationFrame(putar);
      };
      raf = requestAnimationFrame(putar);
    }

    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("pointermove", onGerak);
      ro.disconnect();
      io.disconnect();
      scene.traverse((o) => {
        const m = o as THREE.Mesh;
        m.geometry?.dispose();
        const mat = m.material as THREE.Material | THREE.Material[] | undefined;
        if (Array.isArray(mat)) mat.forEach((x) => x.dispose()); else mat?.dispose();
      });
      renderer.dispose();
      renderer.domElement.remove();
    };
  }, [gelap, gulir]);

  return <div ref={wadah} className={className} aria-hidden />;
};

export default AdeganOrbit;
