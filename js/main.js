/* ==================================================================
   KURSOR, HURUF, DAN FOTO BESAR

   1. Alat bersama        5. Sorot motif emas
   2. Huruf dan kata      6. Cincin kursor dan tombol magnet
   3. Isi yang muncul     7. Foto miring
                          8. Foto besar      9. Video

   setiap(), letak(), gulir, dan BISA_HOVER berasal dari js/gulir.js.
   ================================================================== */

// 1. ALAT BERSAMA -----------------------------------------------------
const semua = (pilih, induk = document) => [...induk.querySelectorAll(pilih)];

// 2. HURUF DAN KATA ---------------------------------------------------
// Memotong teks menjadi <span>, tapi pembaca layar tetap membaca utuh
function potong(elemen, kelas, pemisah) {
  const jalan = document.createTreeWalker(elemen, NodeFilter.SHOW_TEXT);
  const teks = [];
  while (jalan.nextNode()) teks.push(jalan.currentNode);
  let ke = 0;
  for (const t of teks) {
    const potongan = t.textContent.split(pemisah).map((isi) => {
      if (!isi.trim()) return document.createTextNode(isi);
      const s = document.createElement("span");
      s.className = kelas;
      s.style.setProperty("--ke", ke++);
      s.textContent = isi;
      return s;
    });
    t.replaceWith(...potongan);
  }
}

if (!TANPA_ANIMASI) {
  semua("h2").forEach((h) => {
    h.setAttribute("aria-label", h.textContent);
    potong(h, "huruf", /(?=.)/u);
  });
  semua(".about p").forEach((p) => potong(p, "kata", /(\s+)/));
}

// 3. ISI YANG MUNCUL SAAT TERLIHAT ------------------------------------
if (!TANPA_ANIMASI) {
  const pengamat = new IntersectionObserver((daftar) => {
    daftar.filter((d) => d.isIntersecting).forEach((d, i) => {
      d.target.style.setProperty("--urut", i); // yang bersamaan muncul bergiliran
      d.target.classList.add("tampak");
      pengamat.unobserve(d.target);
    });
  }, { threshold: 0.2 });
  semua("h2:not(.about h2), .design-foto li, .video, .kontak address > *").forEach((el) => pengamat.observe(el));

  // Setelah anyamannya utuh, topengnya dilepas
  document.addEventListener("transitionend", (e) => {
    if (e.propertyName === "--buka") e.target.closest("li").classList.add("utuh");
  });
}

// 5. SOROT MOTIF EMAS --------------------------------------------------
if (!TANPA_ANIMASI) {
  const bagian = semua(`.hero .panggung, .about, .design, .koleksi, .klien, .kontak${BISA_HOVER ? ", .video" : ""}`).map((el) => {
    const s = document.createElement("div");
    s.className = "sorot";
    s.setAttribute("aria-hidden", "true");
    el.prepend(s);
    return { el, s, geser: 0 };
  });
  let lebarMotif = 0, sisi = 0;
  const ukurSorot = () => {
    lebarMotif = Math.max(innerWidth * 1.12, 960);
    sisi = Math.round(BISA_HOVER ? innerWidth * 0.36 : innerWidth * 1.1);
    for (const b of bagian) {
      b.geser = b.el.classList.contains("gelap") ? parseFloat(getComputedStyle(b.el).backgroundPositionY) || 0 : 0;
      b.s.style.setProperty("--sisi", `${sisi}px`);
    }
  };
  saatUkur.push(ukurSorot);
  ukurSorot();

  // Sorot mengejar kursor dengan halus. Di HP mengikuti tengah layar.
  let x = innerWidth / 2, y = -1, sx = x, sy = 0;
  if (BISA_HOVER) addEventListener("pointermove", (e) => {
    if (y < 0) { sx = e.clientX; sy = e.clientY; }
    x = e.clientX; y = e.clientY;
  }, { passive: true });

  setiap((kini, dt) => {
    if (BISA_HOVER) {
      if (y < 0) return;
      sx += (x - sx) * susul(0.13, dt);
      sy += (y - sy) * susul(0.13, dt);
    } else {
      sx = innerWidth * (0.5 + 0.3 * Math.sin(gulir.y / 260));
      sy = gulir.tinggi * 0.5;
    }
    for (const { el, s, geser } of bagian) {
      const u = letak(el);
      // Panggung hero menempel di layar, jadi letaknya tidak ikut bergeser
      const dy = el.classList.contains("panggung") ? (gulir.y < letak(el.parentElement).tinggi - u.tinggi ? sy : -1) : sy + gulir.y - u.atas;
      const kena = dy > 0 && dy < u.tinggi;
      if (s.kena !== kena) { s.kena = kena; s.classList.toggle("nyala", kena); }
      if (!kena) continue;
      const kiri = sx - sisi / 2, atas = dy - sisi / 2;
      s.style.transform = `translate3d(${kiri}px, ${atas}px, 0)`;
      s.style.backgroundPosition = `${(u.lebar - lebarMotif) / 2 - kiri}px ${geser - atas}px`;
    }
  });
}

// 6. CINCIN KURSOR DAN TOMBOL MAGNET -----------------------------------
if (BISA_HOVER && !TANPA_ANIMASI) {
  const cincin = document.createElement("div");
  cincin.className = "kursor";
  cincin.hidden = true;
  document.body.append(cincin);
  let x = 0, y = 0, cx = 0, cy = 0, jalan = false, lalu = 0;

  const ikut = (kini) => {
    const a = susul(0.2, kini - lalu);
    lalu = kini;
    cx += (x - cx) * a;
    cy += (y - cy) * a;
    cincin.style.transform = `translate(${cx}px, ${cy}px)`;
    jalan = Math.abs(x - cx) + Math.abs(y - cy) > 0.2; // berhenti kalau sudah sampai
    if (jalan) requestAnimationFrame(ikut);
  };

  addEventListener("pointermove", (e) => {
    x = e.clientX; y = e.clientY;
    if (cincin.hidden) { cincin.hidden = false; cx = x; cy = y; }
    const foto = e.target.closest?.(".foto a");
    cincin.classList.toggle("foto", !!foto);
    cincin.classList.toggle("tautan", !foto && !!e.target.closest?.("a, button"));
    if (!jalan) { jalan = true; lalu = performance.now(); requestAnimationFrame(ikut); }
  }, { passive: true });
  document.documentElement.addEventListener("pointerleave", () => { cincin.hidden = true; });

  semua(".menu-kontak, .outro-tombol > *").forEach((t) => {
    t.addEventListener("pointermove", (e) => {
      const r = t.getBoundingClientRect();
      t.style.setProperty("--tx", `${(e.clientX - r.left - r.width / 2) * 0.18}px`);
      t.style.setProperty("--ty", `${(e.clientY - r.top - r.height / 2) * 0.3}px`);
    });
    t.addEventListener("pointerleave", () => {
      t.style.setProperty("--tx", "0px");
      t.style.setProperty("--ty", "0px");
    });
  });
}

// 7. FOTO MIRING -------------------------------------------------------
if (BISA_HOVER && !TANPA_ANIMASI) {
  semua(".design-foto li").forEach((li) => {
    li.addEventListener("pointermove", (e) => {
      const r = li.getBoundingClientRect();
      li.style.setProperty("--ry", `${(((e.clientX - r.left) / r.width) - 0.5) * 9}deg`);
      li.style.setProperty("--rx", `${(0.5 - ((e.clientY - r.top) / r.height)) * 7}deg`);
    });
    li.addEventListener("pointerleave", () => {
      li.style.setProperty("--ry", "0deg");
      li.style.setProperty("--rx", "0deg");
    });
  });
}

// 8. FOTO BESAR --------------------------------------------------------
{
  const jendela = document.querySelector(".lihat");
  const besar = jendela.querySelector("img");
  let daftar = [], urutan = 0;

  const isi = (i) => {
    urutan = (i + daftar.length) % daftar.length;
    besar.src = daftar[urutan].href;
    besar.alt = daftar[urutan].querySelector("img").alt;
  };

  // Foto asal dan foto besar diberi nama sama, jadi browser meleburkannya
  const lebur = (dari, ke, ubah) => {
    if (!document.startViewTransition || TANPA_ANIMASI) return ubah();
    dari.style.viewTransitionName = "foto";
    const t = document.startViewTransition(async () => {
      dari.style.viewTransitionName = "";
      ubah();
      ke.style.viewTransitionName = "foto";
      await besar.decode?.().catch(() => {});
    });
    t.finished.finally(() => { ke.style.viewTransitionName = ""; });
  };

  const buka = (a) => {
    daftar = semua("a", a.closest(".foto"));
    const kecil = a.querySelector("img");
    // Foto di hero digambar di canvas, jadi tidak bisa dileburkan
    if (a.closest(".hero")) { isi(daftar.indexOf(a)); jendela.showModal(); return; }
    lebur(kecil, besar, () => { isi(daftar.indexOf(a)); jendela.showModal(); });
  };

  const tutup = () => {
    const kecil = daftar[urutan].querySelector("img");
    const r = kecil.getBoundingClientRect();
    const kelihatan = r.bottom > 0 && r.top < innerHeight && !kecil.closest(".cincin, .hero, .arus");
    if (kelihatan) lebur(besar, kecil, () => jendela.close());
    else jendela.close();
  };

  document.addEventListener("click", (e) => {
    const a = e.target.closest(".foto a");
    if (!a || e.defaultPrevented || e.ctrlKey || e.metaKey) return;
    e.preventDefault();
    buka(a);
  });

  jendela.addEventListener("click", (e) => {
    const arah = Number(e.target.dataset.arah);
    if (arah) isi(urutan + arah);
    else if (e.target !== besar) tutup();
  });
  jendela.addEventListener("cancel", (e) => { e.preventDefault(); tutup(); });
  jendela.addEventListener("keydown", (e) => {
    if (e.key === "ArrowLeft") isi(urutan - 1);
    if (e.key === "ArrowRight") isi(urutan + 1);
  });
}

// 9. VIDEO -------------------------------------------------------------
// Berputar tanpa suara saat terlihat. Tombolnya muncul saat disentuh.
{
  const hemat = navigator.connection?.saveData || TANPA_ANIMASI;
  const pengamat = new IntersectionObserver((daftar) => {
    daftar.forEach(({ target, isIntersecting }) => {
      if (isIntersecting) target.play().catch(() => {}); // browser boleh menolak
      else target.pause();
    });
  }, { threshold: 0.35 });

  semua("video").forEach((v) => {
    if (hemat) { v.controls = true; return; }
    pengamat.observe(v);
    v.addEventListener("pointerenter", () => { v.controls = true; });
    v.addEventListener("pointerleave", () => { v.controls = false; });
  });
}
