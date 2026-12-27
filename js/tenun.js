/* ==================================================================
   PEMBUKA DAN MOTIF YANG DITENUN

   Di laptop dan tablet, pembukanya adalah film 3D di js/film.js.
   Di HP, atau kalau filmnya gagal dimuat, dipakai animasi logo di sini.

   Gambar motif brand dipotong menjadi kotak-kotak kecil. Tiap kotak
   punya giliran muncul, dari bunga di tengah menjalar ke luar. Kotak
   yang baru muncul menyala emas, lalu kembali ke warna aslinya.
   ================================================================== */

const INTRO_SEKALI_SAJA = false; // true: intro hanya diputar sekali per kunjungan
const PAKAI_FILM = true; // false: selalu pakai intro tenun yang singkat
const FOLDER_JS = new URL(".", document.currentScript.src).href;
const MOTIF_URL = "https://putrohramadhan.com/_assets/media/f6b702b96c1eefe3f1fb71a620ed29f0.png";
const TANPA_ANIMASI = matchMedia("(prefers-reduced-motion: reduce)").matches;

const jepit = (n) => Math.min(1, Math.max(0, n));
const halus = (n) => n * n * (3 - 2 * n);

// Bagian jarak yang ditempuh dalam dt milidetik, supaya gerak menyusul
// sama cepatnya di layar 60 Hz maupun 144 Hz
const susul = (bagian, dt) => 1 - (1 - bagian) ** (Math.min(dt, 100) / 16.67);

// Satu gambar motif dipakai bersama oleh intro dan outro
const gambarMotif = new Promise((selesai) => {
  const g = new Image();
  g.onload = () => selesai(g);
  g.onerror = () => selesai(null); // tanpa gambar, latarnya hitam saja
  g.src = MOTIF_URL;
});

class Tenunan {
  constructor(canvas, gambar) {
    this.canvas = canvas;
    this.ctx = canvas.getContext("2d");
    this.gambar = gambar;
    this.ukur();
  }

  ukur() {
    const l = this.canvas.clientWidth, t = this.canvas.clientHeight;
    const rapat = Math.min(devicePixelRatio || 1, 1.5);
    this.l = this.canvas.width = Math.round(l * rapat);
    this.t = this.canvas.height = Math.round(t * rapat);

    // Dua versi motif seukuran layar: warna asli dan warna emas
    this.asli = this.lukis(false);
    this.emas = this.lukis(true);

    // Susun kotak beserta gilirannya (0 = pertama, 1 = terakhir)
    const s = this.kotak = Math.max(14, Math.round(Math.min(this.l, this.t) / 34));
    const kolom = Math.ceil(this.l / s), baris = Math.ceil(this.t / s);
    const cx = kolom / 2, cy = baris / 2, jauh = Math.hypot(cx, cy);
    this.sel = [];
    for (let y = 0; y < baris; y++) for (let x = 0; x < kolom; x++) {
      const dx = Math.abs(x + 0.5 - cx), dy = Math.abs(y + 0.5 - cy);
      const jarak = (Math.max(dx, dy) * 0.55 + Math.hypot(dx, dy) * 0.45) / jauh;
      const acak = (Math.sin(x * 127.1 + y * 311.7) * 43758.5453) % 1;
      this.sel.push({ x: x * s, y: y * s, giliran: jepit(jarak * 0.86 + Math.abs(acak) * 0.14) });
    }
  }

  lukis(emas) {
    const c = document.createElement("canvas");
    c.width = this.l; c.height = this.t;
    const x = c.getContext("2d");
    x.fillStyle = "#000";
    x.fillRect(0, 0, c.width, c.height);
    if (!this.gambar) return c;
    // Motif menutupi layar, bunga besarnya tepat di tengah
    const sisi = Math.max(this.l, this.t) * 1.06;
    const taruh = () => x.drawImage(this.gambar, (this.l - sisi) / 2, (this.t - sisi) / 2, sisi, sisi);
    taruh();
    if (emas) {
      // Abu-abu gelap ditumpuk sampai terang, lalu dikalikan warna emas
      x.globalCompositeOperation = "lighter";
      for (let i = 0; i < 4; i++) taruh();
      x.globalCompositeOperation = "multiply";
      const g = x.createRadialGradient(this.l / 2, this.t / 2, 0, this.l / 2, this.t / 2, sisi * 0.6);
      g.addColorStop(0, "#ffe2a0");
      g.addColorStop(0.45, "#e6b85c");
      g.addColorStop(1, "#9a6a24");
      x.fillStyle = g;
      x.fillRect(0, 0, c.width, c.height);
    }
    return c;
  }

  /* maju : 0 sampai 1, sejauh mana tenunan sudah jadi
     ekor : lebar gelombang emas di belakang kotak terbaru
     sisa : terang motif setelah gelombang lewat (1 = warna asli)
     kilau: posisi cincin emas kedua yang menyapu motif, 0 sampai 1 */
  gambarTenunan(maju, { ekor = 0.35, sisa = 1, kilau = -1 } = {}) {
    const { ctx, kotak: s } = this;
    ctx.globalAlpha = 1;
    ctx.fillStyle = "#000";
    ctx.fillRect(0, 0, this.l, this.t);
    const depan = maju * (1 + ekor);

    // Sudah jadi semua: cukup satu gambar utuh, ditambah cincin kilaunya
    const jadi = maju >= 1;
    if (jadi) {
      ctx.globalAlpha = sisa;
      ctx.drawImage(this.asli, 0, 0);
    }
    for (const k of this.sel) {
      const umur = (depan - k.giliran) / ekor;
      if (umur <= 0 || (jadi && Math.abs(k.giliran - kilau) > 0.16)) continue;
      const besar = Math.min(1, umur * 5); // kotak tumbuh dari titik
      const isi = s * besar, geser = (s - isi) / 2;
      const cincin = kilau < 0 ? 0 : 0.9 * jepit(1 - Math.abs(k.giliran - kilau) / 0.16);
      const nyala = Math.max(1 - jepit(umur), cincin);
      if (!jadi && sisa > 0) {
        ctx.globalAlpha = sisa;
        ctx.drawImage(this.asli, k.x, k.y, s, s, k.x + geser, k.y + geser, isi, isi);
      }
      if (nyala > 0.01) {
        ctx.globalAlpha = nyala;
        ctx.drawImage(this.emas, k.x, k.y, s, s, k.x + geser, k.y + geser, isi, isi);
      }
    }
    ctx.globalAlpha = 1;
  }

  // Layar terbelah menjadi helai benang yang ditarik ke atas dan ke bawah
  gambarBelah(maju) {
    const { ctx } = this, n = this.l > this.t ? 16 : 9, w = this.l / n;
    ctx.clearRect(0, 0, this.l, this.t);
    for (let i = 0; i < n; i++) {
      const dariTengah = Math.abs(i + 0.5 - n / 2) / (n / 2);
      const m = jepit((maju * 1.45 - (1 - dariTengah) * 0.45));
      const e = m * m * m;
      const y = (i % 2 ? 1 : -1) * e * this.t * 1.05;
      ctx.drawImage(this.asli, i * w, 0, w, this.t, i * w, y, w + 1, this.t);
      ctx.fillStyle = `rgba(230,184,92,${0.9 * Math.min(1, maju * 6) * (1 - m)})`;
      ctx.fillRect(i * w, y, Math.max(1, this.l / 900), this.t);
    }
  }
}

// INTRO --------------------------------------------------------------
{
  const intro = document.querySelector(".intro");
  const akar = document.documentElement;
  let batalkan = null;

  const tandaiSelesai = () => {
    intro.hidden = true;
    intro.classList.remove("merek", "buka");
    akar.classList.remove("sedang-intro");
  };

  // Hero mulai bergerak saat layar mulai terbelah
  const bukaHalaman = () => {
    akar.classList.add("intro-selesai");
    document.dispatchEvent(new Event("intro-selesai"));
  };

  // Mesin 3D baru diunduh di sini, jadi halaman tanpa intro tetap ringan
  const muat = (berkas) => new Promise((ya, gagal) => {
    const s = document.createElement("script");
    s.src = FOLDER_JS + berkas;
    s.onload = ya;
    s.onerror = gagal;
    document.head.append(s);
  });
  let bahanFilm = null;
  const siapkanFilm = async () => {
    // HP cukup animasi logo, jadi tidak perlu mengunduh filmnya
    const hp = innerWidth < 600 || (matchMedia("(pointer: coarse)").matches && Math.min(innerWidth, innerHeight) < 600);
    if (!PAKAI_FILM || hp || navigator.connection?.saveData) return null;
    const uji = document.createElement("canvas").getContext("webgl2", { failIfMajorPerformanceCaveat: true });
    if (!uji) return null;
    uji.getExtension("WEBGL_lose_context")?.loseContext();
    bahanFilm ||= ["pustaka/three.min.js", "film/mesin.js", "film/benda.js", "film/tempat.js", "film.js"].reduce((antre, f) => antre.then(() => muat(f)), Promise.resolve());
    try {
      const siap = await Promise.race([bahanFilm.then(() => true), new Promise((r) => setTimeout(r, 7000, false))]);
      return siap ? window.putarFilm : null;
    } catch { bahanFilm = null; return null; }
  };

  async function putarIntro() {
    akar.classList.remove("intro-selesai");
    akar.classList.add("sedang-intro");
    intro.hidden = false;
    intro.classList.add("menyiapkan");
    window.scrollTo({ top: 0, behavior: "instant" });

    let lewati = false;
    batalkan = () => { lewati = true; };
    const buatFilm = await siapkanFilm();
    if (lewati) return pudarkan();
    if (buatFilm) {
      const layar = document.createElement("canvas");
      layar.className = "intro-film";
      let film = null;
      try {
        await new Promise((r) => requestAnimationFrame(() => setTimeout(r, 30))); // biarkan lambang tampil dulu
        intro.prepend(layar);
        // Tablet dan komputer lama memakai tekstur dan efek yang lebih ringan
        const ringan = matchMedia("(pointer: coarse)").matches || (navigator.hardwareConcurrency || 8) <= 4 || (navigator.deviceMemory || 8) < 4;
        const janji = buatFilm(layar, ringan);
        film = await Promise.race([janji, new Promise((r) => setTimeout(r, 15000, null))]);
        if (!film) janji.then((f) => f.buang(), () => {}); // terlalu lama: pakai animasi logo saja
      } catch (e) { console.warn("Film pembuka dilewati:", e); }
      if (!film) layar.remove();
      if (lewati) { pudarkan(() => { film?.buang(); layar.remove(); }); return; }
      if (film) return mainkanFilm(film, layar);
    }
    putarTenun();
  }

  // Layar pembuka memudar, dan kain di hero mulai turun di baliknya
  const pudarkan = (sesudah) => {
    intro.classList.remove("menyiapkan");
    intro.classList.add("pudar");
    bukaHalaman();
    setTimeout(() => { intro.classList.remove("pudar"); tandaiSelesai(); sesudah?.(); }, 900);
  };

  const mainkanFilm = (film, layar) => {
    let t = 0, lalu = 0, nyata = 0, tutup = false, berhenti = false;
    batalkan = () => { tutup = true; };
    const langkah = (kini) => {
      if (berhenti) return;
      const dt = lalu ? kini - lalu : 0;
      lalu = kini;
      if (t > 400) film.awasi(dt);
      t += Math.min(dt, 120); // saat tersendat, filmnya menunggu dan tidak melompat
      nyata += Math.min(dt, 1000);
      if (nyata > 30000) tutup = true; // jangan pernah menahan halaman utama terlalu lama
      film.gambar(t);
      if (t > 80) intro.classList.remove("menyiapkan");
      if ((tutup || t >= film.panjang) && !intro.classList.contains("pudar")) {
        pudarkan(() => { berhenti = true; film.buang(); layar.remove(); });
      }
      requestAnimationFrame(langkah);
    };
    requestAnimationFrame(langkah);
  };

  // Animasi logo: motif ditenun, lambang dan nama muncul, lalu layar terbelah
  async function putarTenun() {
    intro.classList.remove("menyiapkan");

    let berhenti = false, terbuka = false;
    batalkan = () => { berhenti = true; };

    // Tunggu gambar motif paling lama 2,5 detik
    const gambar = await Promise.race([gambarMotif, new Promise((r) => setTimeout(r, 2500, null))]);
    const kain = new Tenunan(intro.querySelector("canvas"), gambar);

    const TENUN = 2100, MEREK = 1250, TAHAN = 2900, BELAH = 950;
    let awal = performance.now(), awalBelah = 0;

    const langkah = (kini) => {
      const t = kini - awal;
      if (!awalBelah && (berhenti || t > TAHAN)) {
        awalBelah = kini;
        intro.classList.add("buka");
      }
      if (awalBelah) {
        const m = (kini - awalBelah) / BELAH;
        if (m > 0.25 && !terbuka) { terbuka = true; bukaHalaman(); }
        if (m >= 1) { tandaiSelesai(); return; }
        kain.gambarBelah(m);
      } else {
        const kilau = t > MEREK + 250 ? (t - MEREK - 250) / 1100 * 1.3 - 0.1 : -1;
        kain.gambarTenunan(halus(jepit(t / TENUN)), { kilau });
        if (t > MEREK) intro.classList.add("merek");
      }
      requestAnimationFrame(langkah);
    };
    requestAnimationFrame(langkah);
  }

  intro.querySelector(".intro-lewati").addEventListener("click", () => batalkan?.());
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && !intro.hidden) batalkan?.();
  });

  document.addEventListener("click", (e) => {
    if (e.target.closest("[data-putar-intro]")) putarIntro();
  });

  const sudah = INTRO_SEKALI_SAJA && sessionStorage.getItem("intro");
  // Tautan langsung ke bagian tertentu (#contact) juga melewati intro
  if (TANPA_ANIMASI || sudah || location.hash) {
    intro.hidden = true;
    akar.classList.add("intro-selesai");
  } else {
    try { sessionStorage.setItem("intro", "1"); } catch {}
    putarIntro();
  }
}

// OUTRO --------------------------------------------------------------
// Semua geraknya mengikuti guliran, jadi bisa maju dan mundur
{
  const outro = document.querySelector(".outro");
  const panggung = outro.querySelector(".outro-panggung");
  let kain = null, q = 0, terlihat = false, jalan = false, sejak = 0, lalu = 0;

  const posisi = () => {
    const r = outro.getBoundingClientRect();
    return jepit((innerHeight - r.top) / r.height); // 0 saat mulai masuk layar, 1 di ujung
  };
  const bagian = (dari, lama) => halus(jepit((q - dari) / lama));

  // Lambang dan nama dipotong menjadi kepingan yang terbang masuk
  const layar = document.createElement("canvas");
  layar.className = "outro-keping";
  layar.setAttribute("aria-hidden", "true");
  let keping = [], rapat = 1;
  const potongMerek = () => {
    const p = panggung.getBoundingClientRect();
    rapat = Math.min(devicePixelRatio || 1, 1.5);
    layar.width = p.width * rapat;
    layar.height = p.height * rapat;
    keping = [];
    const jauh = Math.hypot(p.width, p.height) * 0.5;
    for (const [img, kolom, baris, tunda] of [
      [outro.querySelector(".outro-lambang"), 20, 20, 0],
      [outro.querySelector(".outro-nama img"), 56, 6, 0.07],
    ]) {
      const w = img.offsetWidth / kolom, h = img.offsetHeight / baris;
      // offset tidak terpengaruh transform, jadi letaknya pasti
      let x0 = 0, y0 = 0;
      for (let e = img; e && e !== panggung; e = e.offsetParent) { x0 += e.offsetLeft; y0 += e.offsetTop; }
      for (let i = 0; i < kolom; i++) for (let j = 0; j < baris; j++) {
        const x = x0 + (i + 0.5) * w - p.width / 2, y = y0 + (j + 0.5) * h - p.height / 2;
        const acak = Math.abs(Math.sin(i * 12.9 + j * 78.2) * 43758.5) % 1;
        keping.push({
          img, sx: i / kolom, sy: j / baris, sw: 1 / kolom, sh: 1 / baris, w, h,
          sudut: Math.atan2(y, x), jari: Math.hypot(x, y), jauh: jauh * (0.5 + acak * 0.8),
          tunda: tunda + acak * 0.1, putar: (acak - 0.5) * 9,
        });
      }
    }
  };
  const lukisKeping = () => {
    const c = layar.getContext("2d"), jadi = q > 0.7;
    c.setTransform(1, 0, 0, 1, 0, 0);
    c.clearRect(0, 0, layar.width, layar.height);
    panggung.style.setProperty("--jadi", jadi ? 1 : 0);
    if (jadi || q < 0.3) return;
    const X = layar.width / 2, Y = layar.height / 2;
    for (const k of keping) {
      const m = jepit((q - 0.32 - k.tunda) / 0.2), sisa = (1 - m) ** 3;
      if (m <= 0 || !k.img.naturalWidth) continue;
      const a = k.sudut + sisa * 2.6, jr = k.jari + sisa * k.jauh, s = rapat * (1 + sisa * 0.8);
      const cos = Math.cos(sisa * k.putar) * s, sin = Math.sin(sisa * k.putar) * s;
      c.setTransform(cos, sin, -sin, cos, X + Math.cos(a) * jr * rapat, Y + Math.sin(a) * jr * rapat);
      c.globalAlpha = Math.min(1, m * 3);
      const W = k.img.naturalWidth, H = k.img.naturalHeight;
      c.drawImage(k.img, k.sx * W, k.sy * H, k.sw * W, k.sh * H, -k.w / 2, -k.h / 2, k.w + 0.4, k.h + 0.4);
    }
  };

  const lukis = (kini) => {
    lukisKeping();
    const selesai = q > 0.72;
    if (selesai && !sejak) sejak = kini;
    if (!selesai) sejak = 0;
    // Setelah lambang jadi, cincin emas menyapu motif setiap 4 detik
    const kilau = sejak ? ((kini - sejak) % 4000) / 4000 * 1.9 - 0.15 : -1;
    kain.gambarTenunan(jepit((q - 0.12) / 0.5), { ekor: 0.8, sisa: 1 - 0.45 * bagian(0.62, 0.2), kilau });
    panggung.style.setProperty("--benang", bagian(0.05, 0.35).toFixed(3));
    panggung.style.setProperty("--lambang", bagian(0.42, 0.2).toFixed(3));
    panggung.style.setProperty("--tombol", bagian(0.74, 0.12).toFixed(3));
    panggung.querySelector(".outro-tombol").inert = q < 0.76;
  };

  const langkah = (kini) => {
    if (!terlihat) { jalan = false; return; }
    q += (posisi() - q) * susul(0.14, kini - lalu); // menyusul guliran dengan halus
    lalu = kini;
    lukis(kini);
    requestAnimationFrame(langkah);
  };

  gambarMotif.then((gambar) => {
    kain = new Tenunan(outro.querySelector("canvas"), gambar);
    if (TANPA_ANIMASI) { kain.gambarTenunan(1, { sisa: 0.55 }); return; }

    outro.querySelector(".outro-merek").before(layar);
    outro.querySelectorAll("img").forEach((i) => { i.loading = "eager"; });
    potongMerek();
    addEventListener("load", potongMerek);

    let lebar = innerWidth;
    addEventListener("resize", () => {
      // Di HP, tinggi layar berubah saat bilah alamat bersembunyi; itu diabaikan
      if (innerWidth === lebar) return;
      lebar = innerWidth;
      kain.ukur();
      potongMerek();
    });

    new IntersectionObserver(([d]) => {
      terlihat = d.isIntersecting;
      if (terlihat && !jalan) { jalan = true; lalu = performance.now(); requestAnimationFrame(langkah); }
    }).observe(outro);
  });
}
