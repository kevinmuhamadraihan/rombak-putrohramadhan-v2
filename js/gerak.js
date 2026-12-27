/* ==================================================================
   MOTION GRAPHICS

   1. Anyaman antarbagian: belah ketupat dari motif menutup bagian lama
   2. Benang emas yang mengekor kursor
   3. Huruf judul terangkat saat kursor mendekat
   ================================================================== */

// 1. ANYAMAN ANTARBAGIAN ----------------------------------------------
// Warna bagian berikutnya tumbuh sebagai belah ketupat sampai rapat
if (!TANPA_ANIMASI) {
  const WARNA = { terang: "#ffffff", gelap: "#000000" };

  document.querySelectorAll(".design, .tiga, .koleksi, .klien, .kontak").forEach((bagian) => {
    const canvas = document.createElement("canvas");
    canvas.className = "anyaman";
    canvas.setAttribute("aria-hidden", "true");
    bagian.prepend(canvas);
    const ctx = canvas.getContext("2d");
    const warna = bagian.classList.contains("terang") ? WARNA.terang : WARNA.gelap;
    let L = 0, T = 0, sisi = 0, r = 1, terakhir = -1;

    const ukur = () => {
      L = canvas.clientWidth;
      T = canvas.clientHeight;
      r = Math.min(devicePixelRatio || 1, 1.5);
      canvas.width = L * r;
      canvas.height = T * r;
      sisi = L / Math.max(9, Math.round(L / Math.max(40, L / 26))); // selalu pas selebar layar
      terakhir = -1;
    };
    saatUkur.push(ukur);
    ukur();

    const ketupat = (x, y, s) => {
      ctx.moveTo(x, y - s); ctx.lineTo(x + s, y); ctx.lineTo(x, y + s); ctx.lineTo(x - s, y); ctx.closePath();
    };

    setiap(() => {
      const jarak = letak(bagian).atas - gulir.y; // dari atas layar ke awal bagian
      if (jarak > gulir.tinggi + T || jarak < -10) return;
      // 0 saat anyamannya baru muncul, 1 saat bagiannya hampir memenuhi layar
      const p = jepit((gulir.tinggi + T * 0.8 - jarak) / (gulir.tinggi * 0.92 + T * 0.8));
      if (Math.abs(p - terakhir) < 0.0008) return;
      terakhir = p;

      const besar = [];
      const baris = Math.ceil(T / (sisi / 2));
      for (let b = 0; b <= baris; b++) {
        const y = T - b * sisi / 2, naik = b / baris;
        for (let x = b % 2 ? sisi / 2 : 0, k = 0; x <= L + 1; x += sisi, k++) {
          const tengah = Math.abs(x / L - 0.5) * 2;
          const acak = Math.abs(Math.sin(k * 12.9 + b * 78.2) * 43.7) % 1;
          const m = jepit((p * 2.03 - naik * 0.95 - tengah * 0.22 - acak * 0.16) / 0.7);
          if (m > 0) besar.push([x, y, m]);
        }
      }
      ctx.setTransform(r, 0, 0, r, 0, 0);
      ctx.clearRect(0, 0, L, T);
      // Tepi emas hanya terlihat selama belah ketupatnya masih tumbuh
      ctx.fillStyle = "#d9b25f";
      ctx.beginPath();
      for (const [x, y, m] of besar) if (m < 1) ketupat(x, y, sisi / 2 * Math.min(1, m * 1.25 + 0.06));
      ctx.fill();
      ctx.fillStyle = warna;
      ctx.beginPath();
      for (const [x, y, m] of besar) ketupat(x, y, sisi / 2 * m * m * (3 - 2 * m) + (m === 1 ? 0.8 : 0));
      ctx.fill();
    });
  });
}

// 2. BENANG YANG MENGEKOR KURSOR ---------------------------------------
if (!TANPA_ANIMASI && BISA_HOVER) {
  const canvas = document.createElement("canvas");
  canvas.className = "ekor";
  canvas.setAttribute("aria-hidden", "true");
  document.body.append(canvas);
  const ctx = canvas.getContext("2d");
  const N = 20;
  const titik = Array.from({ length: N }, () => ({ x: 0, y: 0 }));
  let r = 1, x = 0, y = 0, ada = false, kotor = null, tersisa = false;

  const ukur = () => {
    r = Math.min(devicePixelRatio || 1, 1.5);
    canvas.width = innerWidth * r;
    canvas.height = innerHeight * r;
  };
  saatUkur.push(ukur);
  addEventListener("resize", ukur);
  ukur();

  addEventListener("pointermove", (e) => {
    x = e.clientX; y = e.clientY;
    if (!ada) { ada = true; titik.forEach((t) => { t.x = x; t.y = y; }); }
  }, { passive: true });
  document.documentElement.addEventListener("pointerleave", () => { ada = false; });

  setiap((kini, dt) => {
    if (kotor) { // hanya daerah yang tadi digambar yang dihapus
      ctx.setTransform(1, 0, 0, 1, 0, 0);
      ctx.clearRect(...kotor);
      kotor = null;
      tersisa = true;
    } else if (tersisa) { // berhenti bergerak: bersihkan seluruhnya
      ctx.setTransform(1, 0, 0, 1, 0, 0);
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      tersisa = false;
    }
    if (!ada || gulir.hemat) return;
    let depan = { x, y }, panjang = 0;
    titik.forEach((t, i) => {
      const a = susul(i ? 0.42 : 0.55, dt);
      t.x += (depan.x - t.x) * a;
      t.y += (depan.y - t.y) * a;
      panjang += Math.hypot(depan.x - t.x, depan.y - t.y);
      depan = t;
    });
    if (panjang < 6) return;

    let x0 = Infinity, y0 = Infinity, x1 = -Infinity, y1 = -Infinity;
    for (const t of titik) {
      x0 = Math.min(x0, t.x); y0 = Math.min(y0, t.y);
      x1 = Math.max(x1, t.x); y1 = Math.max(y1, t.y);
    }
    const kiri = Math.floor((x0 - 10) * r), atas = Math.floor((y0 - 10) * r);
    kotor = [kiri, atas, Math.ceil((x1 + 10) * r) - kiri, Math.ceil((y1 + 10) * r) - atas];
    ctx.setTransform(r, 0, 0, r, 0, 0);

    ctx.lineCap = "round";
    ctx.globalAlpha = Math.min(1, (panjang - 6) / 50);
    // Dua warna yang dipilin: emas tua di luar, emas muda di tengah
    for (const [warna, tebal] of [["#ab7c2d", 4.2], ["#ffe3a3", 1.7]]) {
      ctx.strokeStyle = warna;
      for (let i = 1; i < N - 1; i++) {
        const a = titik[i - 1], b = titik[i], c = titik[i + 1];
        ctx.lineWidth = Math.max(0.3, tebal * (1 - i / N));
        ctx.beginPath();
        ctx.moveTo((a.x + b.x) / 2, (a.y + b.y) / 2);
        ctx.quadraticCurveTo(b.x, b.y, (b.x + c.x) / 2, (b.y + c.y) / 2);
        ctx.stroke();
      }
    }
    ctx.globalAlpha = 1;
  });
}

// 3. HURUF JUDUL -------------------------------------------------------
if (!TANPA_ANIMASI && BISA_HOVER) {
  let x = -9999, y = 0;
  addEventListener("pointermove", (e) => { x = e.clientX; y = e.clientY; }, { passive: true });

  const judul = [...document.querySelectorAll("h2")].map((h) => ({
    h, induk: h.closest("section, footer"),
    huruf: [...h.querySelectorAll(".huruf")].map((el) => ({ el, x: 0, m: 0 })),
  }));
  const ukur = () => judul.forEach(({ h, huruf }) => {
    const kiri = h.getBoundingClientRect().left;
    for (const g of huruf) {
      const k = g.el.getBoundingClientRect();
      g.x = k.left + k.width / 2 - kiri;
    }
  });
  saatUkur.push(ukur);
  ukur();

  setiap((kini, dt) => {
    for (const { h, induk, huruf } of judul) {
      if (!kelihatan(induk, 0)) continue;
      const k = h.getBoundingClientRect();
      const jauhY = (y - k.top - k.height / 2) / k.height;
      for (const g of huruf) {
        const jauhX = (x - k.left - g.x) / (k.height * 0.95);
        const mau = Math.exp(-(jauhX * jauhX + jauhY * jauhY) * 2.2);
        const baru = g.m + (mau - g.m) * susul(0.13, dt);
        if (Math.abs(baru - g.m) < 0.0008) continue;
        g.m = baru;
        g.el.style.setProperty("--dekat", baru.toFixed(3));
      }
    }
  });
}
