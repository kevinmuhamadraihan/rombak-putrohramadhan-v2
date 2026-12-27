/* ==================================================================
   GULIRAN HALUS

   Roda mouse tidak langsung melompat, tapi mengejar tujuannya dengan
   halus. Keyboard, bilah gulir, dan layar sentuh tetap bawaan browser.

   Yang dipakai file lain:
   gulir.y     posisi guliran sekarang
   gulir.laju  kecepatan guliran yang sudah dihaluskan (piksel per 1/60 detik)
   setiap(f)   memanggil f(waktu, dt) tiap gambar
   letak(el)   posisi elemen di halaman; diukur ulang hanya saat ukuran berubah
   gulir.hemat true di perangkat lambat: gambarnya disederhanakan supaya tetap lancar
   ================================================================== */
const BISA_HOVER = matchMedia("(hover: hover) and (pointer: fine)").matches;
if (!TANPA_ANIMASI) document.documentElement.classList.add("siap");

const gulir = { y: scrollY, laju: 0, tinggi: innerHeight, hemat: false };
const tugas = [];
const setiap = (f) => tugas.push(f);

// Posisi elemen disimpan, jadi browser tidak perlu menghitungnya tiap gambar
const ukuran = new Map();
const letak = (el) => {
  let u = ukuran.get(el);
  if (!u) {
    const r = el.getBoundingClientRect();
    u = { atas: r.top + scrollY, tinggi: r.height, lebar: r.width };
    ukuran.set(el, u);
  }
  return u;
};
const saatUkur = [];
function ukurUlang() {
  gulir.tinggi = innerHeight;
  saatUkur.forEach((f) => f());
  ukuran.clear();
}

// Sejauh mana bagian yang menempel sudah digulir, 0 sampai 1
const majuBagian = (el) => {
  const u = letak(el);
  return jepit((gulir.y - u.atas) / (u.tinggi - letak(el.querySelector(".panggung")).tinggi));
};
// 0 saat elemen baru masuk dari bawah, 1 saat keluar di atas
const lewatLayar = (el) => {
  const u = letak(el);
  return (gulir.y + gulir.tinggi - u.atas) / (gulir.tinggi + u.tinggi);
};
const kelihatan = (el, longgar = 200) => {
  const u = letak(el);
  return gulir.y + gulir.tinggi > u.atas - longgar && gulir.y < u.atas + u.tinggi + longgar;
};

{
  let tujuan = scrollY, pos = scrollY, mengejar = false; // pos: posisi dengan pecahan piksel
  let lompat = null; // guliran menuju tautan (#contact dan lainnya)
  let lalu = performance.now(), yLalu = scrollY;
  const batas = () => document.documentElement.scrollHeight - innerHeight;
  const terkunci = () => document.documentElement.matches(".sedang-intro, .menu-buka") || document.querySelector("dialog[open]");

  if (!TANPA_ANIMASI && BISA_HOVER) {
    addEventListener("wheel", (e) => {
      if (e.ctrlKey || terkunci() || Math.abs(e.deltaX) > Math.abs(e.deltaY)) return;
      e.preventDefault();
      const satuan = e.deltaMode === 1 ? 36 : e.deltaMode === 2 ? innerHeight : 1;
      if (!mengejar) tujuan = pos = scrollY;
      lompat = null;
      tujuan = Math.max(0, Math.min(batas(), tujuan + e.deltaY * satuan));
      mengejar = true;
    }, { passive: false });
  }

  // Guliran dari keyboard atau bilah gulir mengambil alih
  addEventListener("keydown", () => { mengejar = false; });
  addEventListener("pointerdown", () => { mengejar = false; lompat = null; });

  const lembut = (t) => (t < 0.5 ? 8 * t ** 4 : 1 - (-2 * t + 2) ** 4 / 2);
  document.addEventListener("click", (e) => {
    const a = e.target.closest('a[href^="#"]');
    if (!a || TANPA_ANIMASI) return;
    const el = document.querySelector(a.hash);
    if (!el) return;
    e.preventDefault();
    // data-masuk: bagian yang isinya muncul bertahap dituju sampai isinya terlihat
    const masuk = (parseFloat(el.dataset.masuk) || 0) * Math.max(0, el.offsetHeight - innerHeight);
    const ke = Math.min(batas(), el.getBoundingClientRect().top + scrollY + masuk);
    lompat = { dari: scrollY, ke, awal: performance.now(), lama: 1100 + Math.min(1100, Math.abs(ke - scrollY) / 9) };
    mengejar = false;
    history.replaceState(null, "", a.hash === "#top" ? " " : a.hash);
    el.setAttribute("tabindex", "-1");
    el.focus({ preventScroll: true });
  });

  const kepala = document.querySelector(".kepala");
  let arah = 0;

  // Kalau 1,5 detik berturut-turut di bawah 40 gambar per detik, mode hemat menyala
  let lambat = 0;
  const awasi = (dt) => {
    if (gulir.hemat || terkunci()) return;
    lambat = dt > 25 && dt < 100 ? lambat + dt : Math.max(0, lambat - dt * 1.5);
    if (lambat < 1500) return;
    gulir.hemat = true;
    document.documentElement.classList.add("hemat");
    ukurUlang();
  };

  const putar = (kini) => {
    const dt = Math.min(kini - lalu, 100) || 16.67;
    lalu = kini;

    if (lompat) {
      const t = jepit((kini - lompat.awal) / lompat.lama);
      scrollTo({ top: lompat.dari + (lompat.ke - lompat.dari) * lembut(t), behavior: "instant" });
      if (t >= 1) { lompat = null; yLalu = scrollY; }
    } else if (mengejar) {
      pos += (tujuan - pos) * susul(0.105, dt);
      if (Math.abs(tujuan - pos) < 0.4) { pos = tujuan; mengejar = false; }
      scrollTo({ top: pos, behavior: "instant" });
    }

    gulir.y = scrollY;
    const beda = (gulir.y - yLalu) * 16.67 / dt;
    yLalu = gulir.y;
    gulir.laju += (beda - gulir.laju) * susul(0.16, dt);
    if (Math.abs(gulir.laju) < 0.01) gulir.laju = 0;

    // Kepala halaman bersembunyi saat turun dan kembali saat naik
    arah = lompat ? -1 : beda > 0.5 ? 1 : beda < -0.5 ? -1 : arah; // setelah menu diklik, menunya tetap tampil
    kepala.classList.toggle("sembunyi", arah > 0 && gulir.y > gulir.tinggi);

    awasi(dt);
    for (const f of tugas) f(kini, dt);
    requestAnimationFrame(putar);
  };

  addEventListener("load", ukurUlang);
  let antre = 0;
  new ResizeObserver(() => {
    clearTimeout(antre);
    antre = setTimeout(ukurUlang, 120);
  }).observe(document.body);
  if (!TANPA_ANIMASI) requestAnimationFrame(putar);
}
