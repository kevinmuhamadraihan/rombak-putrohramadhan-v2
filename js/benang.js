/* ==================================================================
   BENANG EMAS

   Benang dari hero dan benang menuju outro. Jalurnya dibuat dari
   titik-titik di tiap bagian, lalu panjang yang terlihat mengikuti
   guliran. Di Our Design, benangnya menjadi tali tempat foto digantung
   (lihat js/adegan.js).
   ================================================================== */
if (!TANPA_ANIMASI) {
  // Titik [x, y] dalam pecahan lebar dan tinggi bagian. Ubah angkanya untuk mengubah jalur.
  const HELAI = [
    [
      [".hero",  [[1, 0.062], [0.985, 0.21], [0.95, 0.42]]],
      // Di About menyusuri tepi supaya tidak menimpa tulisan
      [".about", [[0.98, 0.12], [0.97, 0.35], [0.985, 0.6], [0.965, 0.79], [0.5, 0.9], [0.05, 0.96], [0.3, 1]]],
    ],
    [
      [".koleksi", [[1.02, 0.08], [0.93, 0.3], [0.97, 0.55], [0.5, 0.97]]],
      [".video",   [[0.342, 0.2], [0.345, 0.5], [0.66, 0.68], [0.5, 0.96]]],
    ],
    [
      [".klien",   [[1.02, 0.04], [0.8, 0.12], [0.93, 0.2], [0.5, 0.5], [0.06, 0.93]]],
    ],
    [
      [".kontak",  innerWidth < 800
        ? [[1.02, 0.03], [0.93, 0.2], [0.96, 0.5], [0.94, 0.74], [0.52, 0.93], [0.5, 1]]
        : [[1.02, 0.03], [0.9, 0.2], [0.9, 0.42], [0.76, 0.66], [0.52, 0.9], [0.5, 1]]],
    ],
  ];

  const NS = "http://www.w3.org/2000/svg";

  // Lengkung halus yang melewati semua titik (Catmull-Rom menjadi Bezier)
  const lengkung = (t) => {
    let d = `M${t[0]}`;
    for (let i = 0; i < t.length - 1; i++) {
      const a = t[i - 1] || t[i], b = t[i], c = t[i + 1], e = t[i + 2] || c;
      d += `C${b[0] + (c[0] - a[0]) / 6},${b[1] + (c[1] - a[1]) / 6} ${c[0] - (e[0] - b[0]) / 6},${c[1] - (e[1] - b[1]) / 6} ${c}`;
    }
    return d;
  };

  const buatHelai = (jalur) => {
    const svg = document.createElementNS(NS, "svg");
    svg.setAttribute("class", "benang");
    svg.setAttribute("aria-hidden", "true");
    svg.innerHTML = '<path/><path/><rect x="-6" y="-6" width="12" height="12"/>';
    document.body.append(svg);
    const garis = [...svg.querySelectorAll("path")], ujung = svg.querySelector("rect");
    let panjang = 0, sekarang = 0, tabel = [], awal = 0, tinggi = 0, terakhir = -1;

    const susun = () => {
      const titik = [];
      awal = document.querySelector(jalur[0][0]).getBoundingClientRect().top + scrollY;
      for (const [pilih, daftar] of jalur) {
        const r = document.querySelector(pilih).getBoundingClientRect();
        for (const [x, y] of daftar) titik.push([x * r.width, r.top + scrollY - awal + y * r.height]);
      }
      tinggi = titik.at(-1)[1];
      svg.style.top = `${awal}px`;
      svg.style.height = `${tinggi}px`;
      const d = lengkung(titik), lama = panjang;
      garis.forEach((g) => g.setAttribute("d", d));
      panjang = garis[0].getTotalLength();
      if (lama) sekarang *= panjang / lama;
      garis.forEach((g) => { g.style.strokeDasharray = panjang; });
      // Tabel: sampai ketinggian y, benangnya sudah sepanjang apa
      tabel = [];
      let y = 0;
      for (let i = 0; i <= 400; i++) {
        y = Math.max(y, garis[0].getPointAtLength(panjang * i / 400).y);
        tabel.push(y);
      }
      terakhir = -1;
    };

    const tujuan = () => {
      const y = gulir.y + gulir.tinggi * 0.7 - awal;
      if (y <= 0 || !document.documentElement.classList.contains("intro-selesai")) return 0;
      let a = 0, b = tabel.length - 1;
      while (a < b) { const m = (a + b) >> 1; if (tabel[m] < y) a = m + 1; else b = m; }
      // Pecahan di antara dua baris tabel, supaya tumbuhnya tidak bertahap
      const bawah = tabel[Math.max(0, a - 1)], sela = tabel[a] - bawah;
      return panjang * Math.max(0, a - 1 + (sela > 0 ? jepit((y - bawah) / sela) : 1)) / (tabel.length - 1);
    };

    setiap((kini, dt) => {
      if (gulir.y + gulir.tinggi < awal - 200 || gulir.y > awal + tinggi + 200) return;
      sekarang += (tujuan() - sekarang) * susul(0.075, dt);
      if (Math.abs(sekarang - terakhir) < 0.05) return;
      terakhir = sekarang;
      garis.forEach((g) => { g.style.strokeDashoffset = panjang - sekarang; });
      const p = garis[0].getPointAtLength(sekarang);
      ujung.setAttribute("transform", `translate(${p.x} ${p.y}) rotate(${45 + sekarang * 0.2})`);
      ujung.style.opacity = sekarang > 4 ? 1 : 0;
    });
    document.addEventListener("intro-selesai", () => { sekarang = 0; });
    return susun;
  };

  const semuaSusun = HELAI.map(buatHelai);
  // Setelah js/adegan.js selesai mengatur tinggi tiap bagian
  saatUkur.push(() => semuaSusun.forEach((f) => f()));
  semuaSusun.forEach((f) => f());
}
