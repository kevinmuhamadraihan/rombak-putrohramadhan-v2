/* ==================================================================
   KAIN DI HERO

   Tiap foto diiris menjadi kolom-kolom tipis. Setiap irisan digeser
   mengikuti gelombang angin, dan kolom yang bertetangga saling menarik
   seperti benang. Bagian yang miring menjauhi cahaya digelapkan,
   sehingga lipatannya terlihat.

   Ukuran dan letak kain dibaca dari .hero-foto li di css/style.css.
   ================================================================== */
if (!TANPA_ANIMASI) {
  const hero = document.querySelector(".hero"), panggung = hero.querySelector(".panggung");
  const canvas = hero.querySelector(".hero-kain");
  const nama = hero.querySelector(".hero-nama");
  const ctx = canvas.getContext("2d");
  const RUAS = 7; // jumlah potongan dari atas ke bawah
  // Foto dimuat sendiri tanpa srcset, supaya ukuran aslinya pasti saat dipotong
  const simpanan = new Map();
  const ambilFoto = (li, lebar) => {
    const kecil = li.querySelector("img").getAttribute("src"), besar = li.querySelector("a").href;
    const url = lebar > 640 ? besar : kecil;
    if (!simpanan.has(url)) {
      const g = new Image();
      g.src = url;
      simpanan.set(url, g);
    }
    return simpanan.get(url);
  };

  let kain = [], rapat = 1, L = 0, T = 0, gantung = 0, mulai = 0;
  const kursor = { x: -999, y: 0, dx: 0, vx: 0 }; // dx: geseran sejak gambar terakhir

  const susun = () => {
    const r = panggung.getBoundingClientRect();
    rapat = gulir.hemat ? 1 : Math.min(devicePixelRatio || 1, 1.5);
    L = r.width; T = r.height;
    canvas.width = L * rapat;
    canvas.height = T * rapat;
    kain = [...hero.querySelectorAll("li")].filter((li) => li.offsetParent).map((li, i) => {
      const k = li.getBoundingClientRect();
      const n = Math.round(k.width / (gulir.hemat ? 10 : L > 800 ? 7.5 : 5)); // lebar tiap irisan
      const kecil = document.createElement("canvas");
      kecil.width = n + 1;
      kecil.height = RUAS + 1;
      return {
        kecil, cahaya: new ImageData(n + 1, RUAS + 1),
        img: ambilFoto(li, k.width * rapat), x: k.left - r.left, y: k.top - r.top, w: k.width, h: k.height, n,
        u: new Float32Array(n + 1), v: new Float32Array(n + 1), // simpangan dan kecepatan tiap kolom
        px: new Float32Array((n + 1) * (RUAS + 1)), py: new Float32Array((n + 1) * (RUAS + 1)),
        fase: i * 2.1 + 0.4, sejak: kain[i]?.sejak || 0,
      };
    });
    gantung = kain[0]?.y || 0;
  };

  // Kain dilepas dari gulungannya setelah intro
  document.addEventListener("intro-selesai", () => { mulai = performance.now(); });
  if (document.documentElement.classList.contains("intro-selesai")) mulai = performance.now();

  // Berlaku juga untuk usapan jari di HP
  hero.addEventListener("pointerdown", () => { kursor.x = -999; });
  ["pointerleave", "pointercancel"].forEach((n) => hero.addEventListener(n, () => { kursor.x = -999; }));
  hero.addEventListener("pointermove", (e) => {
    const x = e.clientX;
    if (kursor.x > -900) kursor.dx += x - kursor.x;
    kursor.x = x;
    kursor.y = e.clientY; // panggungnya menempel di atas layar
  }, { passive: true });

  const gerakkan = (k, langkah) => {
    const { u, v, n } = k;
    const cx = kursor.x - k.x, dalam = kursor.y > k.y && kursor.y < k.y + k.h * 1.1;
    const f = jepit((kursor.y - k.y) / k.h);
    for (let i = 0; i <= n; i++) {
      const kiri = u[Math.max(0, i - 1)], kanan = u[Math.min(n, i + 1)];
      v[i] += (-0.011 * u[i] + 0.2 * (kiri + kanan - 2 * u[i])) * langkah;
      if (dalam) {
        const d = (cx - (i / n) * k.w) / (k.w * 0.3); // lebar, supaya badan modelnya tidak tergencet
        v[i] += Math.max(-24, Math.min(24, kursor.vx)) * 0.04 * Math.exp(-d * d) * (0.35 + f) * langkah;
      }
      v[i] *= 0.968 ** langkah;
    }
    for (let i = 0; i <= n; i++) u[i] += v[i] * langkah;
  };

  const gambarKain = (k, t, buka) => {
    const { img, n, u, px, py } = k;
    if (buka <= 0.005 || !img.complete || !img.naturalWidth) return;
    const cw = k.w / n, tinggi = k.h * buka;
    const angin = 1 + Math.min(2.2, Math.abs(gulir.laju) * 0.035);
    const A = Math.min(k.w * 0.036, 13) * angin;
    // Dorongan mouse melunak menjelang batasnya, jadi irisan tidak pernah terlipat
    const batas = k.w * 0.075, dorong = (i) => batas * Math.tanh(u[i] * 1.5 / batas);

    // a. Letak semua titik temu irisan
    for (let i = 0; i <= n; i++) {
      const a = (i / n) * 6.2832, geser = dorong(i);
      for (let j = 0; j <= RUAS; j++) {
        const f = j / RUAS, kuat = f ** 1.25;
        const g = i * (RUAS + 1) + j;
        const besar = Math.sin(a * 0.9 + f * 2.4 - t * 1.05 + k.fase);
        const kecil = Math.sin(a * 2.7 - f * 2.8 + t * 1.55 + k.fase * 2);
        const lipat = Math.sin(a * 4.1 + f * 1.1 + k.fase * 3);
        px[g] = k.x + i * cw + kuat * (A * besar + A * 0.4 * kecil + geser) + (0.35 + f) * lipat * 1.6;
        py[g] = k.y + tinggi * f + kuat * (A * 0.42 * Math.cos(a * 0.9 + f * 2 - t * 1.05 + k.fase) + lipat * 2 - Math.abs(geser) * 0.11);
      }
    }

    // b. Potongan foto yang terlihat: bagian bawahnya turun lebih dulu
    const iw = img.naturalWidth, ih = img.naturalHeight, rasio = k.w / k.h;
    const cwAsli = Math.min(iw, ih * rasio), chAsli = Math.min(ih, iw / rasio);
    const sx0 = (iw - cwAsli) / 2, bagian = Math.min(1, buka);
    const sy0 = (ih - chAsli) * 0.3 + chAsli * (1 - bagian), sh = chAsli * bagian / RUAS, sw = cwAsli / n;

    for (let i = 0; i < n; i++) {
      for (let j = 0; j < RUAS; j++) {
        const g = i * (RUAS + 1) + j, h = g + RUAS + 1;
        const x = px[g], y = py[g];
        const lx = px[h] - x, ly = py[h] - y;           // arah ke kanan
        const bx = px[g + 1] - x, by = py[g + 1] - y;   // arah ke bawah
        ctx.setTransform(lx * rapat, ly * rapat, bx * rapat, by * rapat, x * rapat, y * rapat);
        ctx.globalAlpha = 1;
        // Tiap irisan dilebihkan sebesar celah ke tetangganya, termasuk saat
        // kemiringannya berbeda. Fotonya ikut dilebihkan supaya tetap sambung.
        const celahX = px[h + 1] - px[h] - bx, celahY = py[h + 1] - py[g + 1] - ly;
        const p = 1 + (0.9 + Math.max(0, celahX)) / Math.max(1, lx), q = 1 + (0.9 + Math.max(0, celahY)) / Math.max(1, by);
        ctx.drawImage(img, sx0 + i * sw, sy0 + j * sh, sw * p, sh * q, 0, 0, p, q);
      }
    }

    // c. Cahaya: tiap titik diberi gelap-terang menurut kemiringannya di
    // gambar sekecil n x RUAS piksel, lalu dibesarkan supaya menyatu halus
    const data = k.cahaya.data;
    for (let j = 0; j <= RUAS; j++) {
      for (let i = 0; i <= n; i++) {
        const kiri = Math.max(0, i - 1) * (RUAS + 1) + j, kanan = Math.min(n, i + 1) * (RUAS + 1) + j;
        const jarak = (Math.min(n, i + 1) - Math.max(0, i - 1)) * cw;
        const miring = (px[kanan] - px[kiri]) / jarak - 1 + (py[kanan] - py[kiri]) / jarak * 0.5;
        const o = (j * (n + 1) + i) * 4, terang = miring > 0 ? 255 : 0;
        data[o] = data[o + 1] = data[o + 2] = terang;
        data[o + 3] = 255 * (terang ? Math.min(0.2, miring * 0.5) : Math.min(0.6, -miring * 1.5));
      }
    }
    k.kecil.getContext("2d").putImageData(k.cahaya, 0, 0);
    ctx.setTransform(rapat, 0, 0, rapat, 0, 0);
    ctx.globalAlpha = 1;
    ctx.save();
    ctx.beginPath();
    for (let i = 0; i <= n; i++) ctx.lineTo(px[i * (RUAS + 1)], py[i * (RUAS + 1)]);
    for (let j = 1; j <= RUAS; j++) ctx.lineTo(px[n * (RUAS + 1) + j], py[n * (RUAS + 1) + j]);
    for (let i = n; i >= 0; i--) ctx.lineTo(px[i * (RUAS + 1) + RUAS], py[i * (RUAS + 1) + RUAS]);
    for (let j = RUAS; j >= 0; j--) ctx.lineTo(px[j], py[j]);
    ctx.clip();
    ctx.drawImage(k.kecil, k.x - 14, k.y - tinggi / RUAS / 2, k.w + 28, tinggi * (RUAS + 1) / RUAS + 14);
    ctx.restore();

    // d. Rumbai emas di ujung bawah
    ctx.globalAlpha = 0.95;
    ctx.strokeStyle = "#c99a48";
    ctx.lineWidth = 1.3;
    ctx.beginPath();
    for (let i = 0; i <= n; i++) {
      const g = i * (RUAS + 1) + RUAS;
      ctx.moveTo(px[g], py[g] - 1);
      ctx.lineTo(px[g] + (px[g] - px[g - 1]) * 0.35, py[g] + 15);
    }
    ctx.stroke();
  };

  // Benang emas tempat semua kain digantung, sedikit melengkung di antaranya
  const gambarBenang = (t, maju, naik) => {
    ctx.setTransform(rapat, 0, 0, rapat, 0, -naik * (gantung + 20) * rapat);
    ctx.globalAlpha = 1 - naik;
    const jalur = () => {
      ctx.beginPath();
      ctx.moveTo(-10, gantung - 6);
      let x = -10;
      for (const k of kain) {
        const lentur = 5 + Math.sin(t * 1.2 + k.fase) * 2;
        ctx.quadraticCurveTo((x + k.x) / 2, gantung + lentur, k.x, gantung);
        ctx.quadraticCurveTo(k.x + k.w / 2, gantung + 1.5, k.x + k.w, gantung);
        x = k.x + k.w;
      }
      ctx.quadraticCurveTo((x + L) / 2, gantung + 5, L + 10, gantung - 6);
    };
    ctx.save();
    ctx.beginPath();
    ctx.rect(0, 0, L * maju, T * 2);
    ctx.clip();
    jalur(); ctx.strokeStyle = "#ab7c2d"; ctx.lineWidth = 4; ctx.stroke();
    jalur(); ctx.strokeStyle = "#ffe3a3"; ctx.lineWidth = 1.4; ctx.stroke();
    // Jepitan berbentuk belah ketupat, seperti kotak pada motif
    ctx.fillStyle = "#ffe3a3";
    ctx.beginPath();
    for (const k of kain) for (const p of [0.06, 0.94]) {
      const x = k.x + k.w * p, y = gantung, s = 6;
      ctx.moveTo(x, y - s); ctx.lineTo(x + s, y); ctx.lineTo(x, y + s); ctx.lineTo(x - s, y); ctx.closePath();
    }
    ctx.fill();
    ctx.restore();
  };

  // Nama besar mengecil dan mendarat tepat di nama kecil di kepala halaman
  const kepala = document.querySelector(".kepala");
  const namaKecil = kepala.querySelector(".logo img:last-child");
  const bunga = hero.querySelector(".about-bunga"), daftarFoto = hero.querySelector(".hero-foto");
  let asal = null, akhir = null, jalan = 1; // jalan: panjang guliran selama hero menempel
  const ukurNama = () => {
    jalan = hero.offsetHeight - T;
    asal = { x: nama.offsetLeft - nama.offsetWidth / 2, y: nama.offsetTop, w: nama.offsetWidth, h: nama.offsetHeight };
    if (namaKecil.offsetWidth) {
      let x = 0, y = 0;
      for (let e = namaKecil; e; e = e.offsetParent) { x += e.offsetLeft; y += e.offsetTop; }
      akhir = { x, y, w: namaKecil.offsetWidth, mendarat: true };
    } else { // di HP kecil tidak ada nama di kepala, jadi memudar di atas
      const w = asal.w * 0.5;
      akhir = { x: (L - w) / 2, y: T * 0.16, w, mendarat: false };
    }
  };
  const aturNama = (y) => {
    const m = jepit((y - jalan * 0.34) / (jalan * 0.62));
    // Mulai bergerak setelah kain di atasnya hampir habis tergulung
    const e = m * m * (3 - 2 * m), s = (akhir.w / asal.w) ** e;
    // Skala dan geseran memakai laju yang sama, jadi jalurnya lurus
    const p = akhir.w === asal.w ? e : (1 - s) / (1 - akhir.w / asal.w);
    nama.style.transform = `translate3d(${((akhir.x - asal.x) * p).toFixed(2)}px, ${((akhir.y - asal.y) * p).toFixed(2)}px, 0) scale(${s.toFixed(5)})`;
    const sampai = akhir.mendarat && m >= 1;
    nama.style.transition = m > 0 ? "none" : ""; // transisi intro jangan memperlambat guliran
    nama.style.visibility = sampai ? "hidden" : "";
    nama.style.opacity = akhir.mendarat ? "" : (1 - jepit((m - 0.6) / 0.4)).toFixed(3);
    kepala.classList.toggle("menunggu", !sampai && akhir.mendarat);
  };

  const ukur = () => { susun(); ukurNama(); };
  saatUkur.push(ukur);
  ukur();
  aturNama(scrollY);

  let bersih = false;
  setiap((kini, dt) => {
    aturNama(gulir.y);
    if (gulir.y > jalan + 40) return; // sudah tertutup About
    if (!mulai || document.documentElement.classList.contains("sedang-intro")) { if (!bersih) { ctx.clearRect(0, 0, canvas.width, canvas.height); bersih = true; } return; }
    bersih = false;
    const t = kini / 1000, umur = (kini - mulai) / 1000, langkah = Math.min(dt / 16.67, 3);
    const pergi = jepit(gulir.y / (jalan * 0.66)); // saat digulir, kain tergulung naik lagi
    panggung.style.setProperty("--pergi", pergi.toFixed(3));
    daftarFoto.style.pointerEvents = pergi > 0.45 ? "none" : "";
    // Bunga About sudah mulai mekar di belakang kain
    bunga.style.opacity = halus(jepit((gulir.y / jalan - 0.3) / 0.7)).toFixed(3);

    if (langkah > 0) kursor.vx += (kursor.dx / langkah - kursor.vx) * 0.5;
    kursor.dx = 0;
    ctx.setTransform(1, 0, 0, 1, 0, 0);
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    kain.forEach((k, i) => {
      gerakkan(k, langkah);
      // Kain baru turun setelah fotonya selesai dimuat
      if (!k.sejak && k.img.complete && k.img.naturalWidth) k.sejak = kini;
      const s = k.sejak ? Math.min(umur - 0.35 - i * 0.16, (kini - k.sejak) / 1000) : 0;
      const turun = s > 0 ? 1 - Math.exp(-4.4 * s) * Math.cos(4.6 * s) : 0;
      gambarKain(k, t, turun * (1 - halus(jepit(pergi * 1.55 - i * 0.12))));
    });
    gambarBenang(t, 1 - (1 - jepit(umur / 0.9)) ** 3, halus(jepit((pergi - 0.8) / 0.2)));
    kursor.vx *= 0.86 ** langkah;
  });
}
