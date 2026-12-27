/* ==================================================================
   ADEGAN

   1. About: kata menyala, bunga motif berputar
   2. Our Design: guliran ke bawah menjadi gerak ke samping
   3. Tiga panel yang terbuka bergantian
   4. Video dengan kedalaman berbeda
   5. Our Clients: dua baris yang mengalir tanpa putus
   ================================================================== */
if (!TANPA_ANIMASI) {
  const cari = (pilih) => document.querySelector(pilih);
  const laptop = matchMedia("(min-width: 800px)");

  // 1. ABOUT ----------------------------------------------------------
  {
    const about = cari(".about");
    const bunga = document.querySelectorAll(".about-bunga"); // satu di hero, satu di About
    const judul = about.querySelector("h2"), teks = about.querySelectorAll("p");
    const kata = [...about.querySelectorAll(".kata")];
    const terang = kata.map(() => -1);
    setiap((kini) => {
      about.classList.toggle("mulai", gulir.y >= letak(about).atas - 1);
      if (!kelihatan(about)) return;
      const m = majuBagian(about), lewat = lewatLayar(about);
      const sampai = jepit((m - 0.02) / 0.62) * (kata.length + 8);
      // Isinya masuk setelah hero kosong, lalu memudar sebelum anyaman menutup
      const mulai = about.classList.contains("mulai");
      judul.classList.toggle("tampak", mulai);
      const pudar = jepit((m - 0.84) / 0.16);
      teks.forEach((p) => {
        p.style.opacity = (jepit(m / 0.08) * (1 - pudar)).toFixed(3);
        p.style.transform = `translate3d(0, ${((1 - jepit(m / 0.08)) ** 2 * 40 - pudar * 60).toFixed(1)}px, 0)`;
      });
      judul.style.opacity = (1 - pudar).toFixed(3);
      judul.style.transform = `translate3d(0, ${(-pudar * 90).toFixed(1)}px, 0)`;
      kata.forEach((k, i) => {
        const v = Math.round(jepit((sampai - i) / 8) * 50) / 50;
        if (v !== terang[i]) { terang[i] = v; k.style.opacity = 0.14 + v * 0.86; }
      });
      const putar = `rotate(${(lewat * 110 + kini * 0.0025).toFixed(2)}deg) scale(${(0.55 + lewat * 0.75).toFixed(4)})`;
      bunga.forEach((b) => { b.style.transform = putar; });
    });
  }

  // 2. GALERI MENYAMPING ----------------------------------------------
  {
    const design = cari(".design"), rel = cari(".rel"), daftar = cari(".design-foto");
    const foto = [...daftar.children].map((li) => ({ li, img: li.querySelector("img"), tengah: 0 }));
    const NS = "http://www.w3.org/2000/svg";
    const tali = document.createElementNS(NS, "svg");
    tali.setAttribute("class", "tali");
    tali.setAttribute("aria-hidden", "true");
    const svgDaftar = document.createElement("li"); // <ul> hanya boleh berisi <li>
    svgDaftar.setAttribute("role", "presentation");
    svgDaftar.className = "tali-bungkus";
    svgDaftar.append(tali);

    let jarak = 0;
    const ukur = () => {
      jarak = Math.max(0, rel.scrollWidth - innerWidth);
      design.style.height = `${jarak + cari(".design .panggung").offsetHeight}px`;
      const awal = daftar.offsetLeft;
      for (const f of foto) f.tengah = awal + f.li.offsetLeft + f.li.offsetWidth / 2;

      // Benang melewati bagian atas tiap foto di baris atas
      const atas = foto.filter((f) => f.li.offsetTop < 10);
      let x = -innerWidth * 0.5, d = `M${x},-60`, jepitan = "";
      for (const { li } of atas) {
        const a = li.offsetLeft, b = a + li.offsetWidth;
        d += `Q${(x + a) / 2},26 ${a},-3Q${(a + b) / 2},1 ${b},-3`;
        for (const p of [a + 14, b - 14]) jepitan += `M${p},-10l7,7l-7,7l-7,-7Z`;
        x = b;
      }
      d += `Q${x + 150},30 ${x + innerWidth * 0.4},-60`;
      tali.innerHTML = `<path d="${d}"/><path class="jepitan" d="${jepitan}"/>`;
    };
    daftar.append(svgDaftar);
    saatUkur.push(ukur);
    ukur();

    let miring = 0;
    setiap((kini, dt) => {
      if (!kelihatan(design)) return;
      const x = -majuBagian(design) * jarak;
      miring += (Math.max(-3.2, Math.min(3.2, gulir.laju * -0.07)) - miring) * susul(0.12, dt);
      rel.style.transform = `translate3d(${x.toFixed(2)}px, 0, 0) skewX(${miring.toFixed(3)}deg)`;
      for (const f of foto) {
        const c = (f.tengah + x) / innerWidth - 0.5; // -0.5 di kiri layar, 0.5 di kanan
        if (c > -0.9 && c < 0.9) f.img.style.transform = `translate3d(${(c * -8.5).toFixed(3)}%, 0, 0)`;
      }
    });
  }

  // 3. TIGA PANEL -----------------------------------------------------
  {
    const tiga = cari(".tiga"), lambang = tiga.querySelector(".lambang");
    const panel = [...tiga.querySelectorAll("li")].map((li) => ({ a: li.querySelector("a"), img: li.querySelector("img") }));
    setiap(() => {
      if (!kelihatan(tiga)) return;
      const u = letak(tiga);
      // Mulai terbuka saat bagiannya baru setengah masuk layar
      const m = (gulir.y + gulir.tinggi * 0.55 - u.atas) / (u.tinggi - gulir.tinggi * 0.75);
      panel.forEach(({ a, img }, i) => {
        const r = 1 - (1 - jepit((m - i * 0.17) / 0.46)) ** 3;
        const tutup = ((1 - r) * 100).toFixed(2), dariAtas = i % 2 === 0;
        const geser = (1 - r) * (dariAtas ? -24 : 24);
        if (laptop.matches) a.style.clipPath = dariAtas ? `inset(0 0 ${tutup}% 0)` : `inset(${tutup}% 0 0 0)`;
        else a.style.clipPath = dariAtas ? `inset(0 ${tutup}% 0 0)` : `inset(0 0 0 ${tutup}%)`;
        img.style.transform = laptop.matches
          ? `translate3d(0, ${geser.toFixed(2)}%, 0) scale(${(1 + (1 - r) * 0.3).toFixed(4)})`
          : `translate3d(${geser.toFixed(2)}%, 0, 0) scale(${(1 + (1 - r) * 0.3).toFixed(4)})`;
      });
      const l = halus(jepit((m - 0.72) / 0.2));
      lambang.style.opacity = l;
      lambang.style.transform = `rotate(${(1 - l) * -180}deg) scale(${0.4 + l * 0.6})`;
    });
  }

  // 4. VIDEO ----------------------------------------------------------
  {
    const bagian = cari(".video"), film = [...bagian.querySelectorAll("video")];
    const LAJU = [0.55, -0.35, 1]; // makin besar, makin jauh bergeser
    setiap(() => {
      if (!kelihatan(bagian) || !laptop.matches) return;
      const c = lewatLayar(bagian) - 0.5;
      film.forEach((v, i) => { v.style.transform = `translate3d(0, ${(c * LAJU[i] * -26).toFixed(2)}vw, 0)`; });
    });
  }

  // 5. OUR CLIENTS ----------------------------------------------------
  {
    const klien = cari(".klien");
    const baris = [...klien.querySelectorAll(".arus")].map((el) => {
      const asli = el.querySelector("ul");
      for (let i = 0; i < 3; i++) { // salinan supaya barisnya tidak pernah habis
        const s = asli.cloneNode(true);
        s.setAttribute("aria-hidden", "true");
        s.querySelectorAll("a").forEach((a) => { a.tabIndex = -1; });
        el.append(s);
      }
      const b = { el, asli, arah: Number(el.dataset.arah), x: 0, lebar: 1, pelan: 1, diatas: false };
      el.addEventListener("pointerenter", () => { b.diatas = true; });
      el.addEventListener("pointerleave", () => { b.diatas = false; });
      return b;
    });
    const ukur = () => baris.forEach((b) => { b.lebar = b.asli.offsetWidth; });
    saatUkur.push(ukur);
    ukur();

    setiap((kini, dt) => {
      if (!kelihatan(klien)) return;
      for (const b of baris) {
        b.pelan += ((b.diatas && BISA_HOVER ? 0.12 : 1) - b.pelan) * susul(0.08, dt);
        b.x += b.arah * (0.9 * b.pelan + gulir.laju * 0.32) * dt / 16.67;
        b.x = ((b.x % b.lebar) + b.lebar) % b.lebar;
        b.el.style.transform = `translate3d(${(b.x - b.lebar).toFixed(2)}px, 0, 0) skewX(${Math.max(-5, Math.min(5, gulir.laju * -0.09 * b.arah)).toFixed(2)}deg)`;
      }
    });
  }
}
