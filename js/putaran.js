/* ==================================================================
   PUTARAN 3D NEW COLLECTION

   Seret ke samping untuk memutar, klik foto depan untuk memperbesar,
   klik foto lain untuk membawanya ke depan. Tombol panah dan keyboard
   (Tab) juga bisa dipakai.
   ================================================================== */
if (!TANPA_ANIMASI) {
  const area = document.querySelector(".putaran");
  const cincin = area.querySelector(".cincin");
  const foto = [...cincin.children];
  const JARAK = 360 / foto.length; // derajat antarfoto

  let sudut = 0;        // putaran sekarang
  let laju = 0;         // derajat per 1/60 detik, melambat sendiri
  let tujuan = null;    // sudut yang dituju setelah klik atau tombol
  let seret = null;     // data saat sedang diseret
  let jauhSeret = 0;
  let diamSampai = 0;   // putaran otomatis berhenti sebentar setelah disentuh
  let terlihat = false, jalan = false;
  let lalu = 0;

  area.addEventListener("dragstart", (e) => e.preventDefault());

  // Pantulan di lantai
  for (const li of foto) {
    const pantul = li.querySelector("img").cloneNode();
    pantul.className = "pantul";
    pantul.alt = "";
    pantul.setAttribute("aria-hidden", "true");
    li.append(pantul);
  }

  // Tiap foto dihitung sendiri tanpa preserve-3d. Hasilnya sama, tapi
  // browser tidak perlu mengurutkan 12 bidang 3D di tiap gambar.
  const koleksi = document.querySelector(".koleksi");
  let jari = 0, pandang = 0, mekar = 0.05;
  const ukur = () => {
    const gaya = getComputedStyle(area), lebar = foto[0].offsetWidth;
    jari = lebar * gaya.getPropertyValue("--jari");       // jarak foto dari pusat putaran
    pandang = lebar * gaya.getPropertyValue("--pandang"); // jarak kamera
  };
  saatUkur.push(ukur);
  ukur();

  const bayang = foto.map(() => -1);
  const pasangSudut = () => {
    // Kamera turun dari atas lalu mendekat selama bagiannya masuk layar
    const lewat = lewatLayar(koleksi);
    const masuk = 1 - (1 - jepit(lewat * 2)) ** 2, keluar = jepit(lewat * 2 - 1);
    const miring = -5 - (1 - masuk) * 34 + keluar * 16;
    const mundur = -jari * (1 + (1 - masuk) * 2.2 + keluar * 0.8);
    const awal = `perspective(${pandang.toFixed(1)}px) translateZ(${mundur.toFixed(1)}px) rotateX(${miring.toFixed(2)}deg) rotateY(`;
    const putar = sudut + (1 - masuk) * 110;
    foto.forEach((li, i) => {
      const a = putar + i * JARAK;
      // 1 = tepat di depan, -1 = tepat di belakang
      const hadap = Math.cos(a * Math.PI / 180);
      li.style.transform = `${awal}${a.toFixed(3)}deg) translateZ(${(jari * mekar).toFixed(1)}px)`;
      li.style.zIndex = Math.round(hadap * 100) + 100;
      // Dibulatkan supaya fotonya tidak perlu dicat ulang terus-menerus
      const gelap = Math.round((0.72 * (1 - hadap) / 2 + (hadap < 0 ? 0.12 : 0)) * 32) / 32;
      if (gelap !== bayang[i]) { bayang[i] = gelap; li.style.setProperty("--gelap", gelap); }
    });
  };

  const palingDepan = () => {
    const i = Math.round(-sudut / JARAK) % foto.length;
    return (i + foto.length) % foto.length;
  };

  // Putar ke foto ke-i lewat arah yang terdekat
  const putarKe = (i) => {
    let beda = (-i * JARAK - sudut) % 360;
    if (beda > 180) beda -= 360;
    if (beda < -180) beda += 360;
    tujuan = sudut + beda;
    laju = 0;
    diamSampai = performance.now() + 4000;
  };

  const langkah = (kini) => {
    if (!terlihat) { jalan = false; return; }
    const dt = Math.min(kini - lalu, 100);
    lalu = kini;
    if (!seret) {
      if (tujuan !== null) {
        sudut += (tujuan - sudut) * susul(0.09, dt);
        if (Math.abs(tujuan - sudut) < 0.05) { sudut = tujuan; tujuan = null; }
      } else {
        const otomatis = kini > diamSampai ? -0.07 : 0;
        laju += (otomatis - laju) * susul(0.045, dt);
        laju -= gulir.laju * 0.0022 * dt / 16.67; // guliran ikut mendorong
        sudut += laju * dt / 16.67;
      }
    }
    if (area.classList.contains("tampak")) mekar += (1 - mekar) * susul(0.045, dt);
    pasangSudut();
    requestAnimationFrame(langkah);
  };

  new IntersectionObserver(([d]) => {
    terlihat = d.isIntersecting;
    if (d.intersectionRatio > 0.3) area.classList.add("tampak");
    if (terlihat && !jalan) { jalan = true; lalu = performance.now(); requestAnimationFrame(langkah); }
  }, { threshold: [0, 0.35] }).observe(area);


  // Seret
  area.addEventListener("pointerdown", (e) => {
    if (e.button) return;
    seret = { x: e.clientX, awal: sudut, waktu: performance.now() };
    jauhSeret = 0;
    tujuan = null;
    laju = 0;
  });
  addEventListener("pointermove", (e) => {
    if (!seret) return;
    const beda = e.clientX - seret.x;
    jauhSeret = Math.max(jauhSeret, Math.abs(beda));
    if (jauhSeret < 6) return;
    area.classList.add("diseret");
    const baru = seret.awal + beda * 150 / area.clientWidth * (innerWidth < 800 ? 0.8 : 1);
    laju = laju * 0.6 + (baru - sudut) * 0.4;
    sudut = baru;
    seret.waktu = performance.now();
  });
  const lepas = () => {
    if (!seret) return;
    if (performance.now() - seret.waktu > 80) laju = 0; // sudah berhenti sebelum dilepas
    seret = null;
    area.classList.remove("diseret");
    diamSampai = performance.now() + 2500;
  };
  addEventListener("pointerup", lepas);
  addEventListener("pointercancel", lepas);

  // Klik: hanya foto paling depan yang dibuka besar oleh js/main.js
  area.addEventListener("click", (e) => {
    const li = e.target.closest("li");
    if (!li) return;
    const i = foto.indexOf(li);
    if (jauhSeret >= 6) { e.preventDefault(); return; }
    if (i !== palingDepan()) { e.preventDefault(); putarKe(i); }
  });

  // Keyboard: foto yang difokuskan dibawa ke depan
  cincin.addEventListener("focusin", (e) => {
    if (e.target.matches(":focus-visible")) putarKe(foto.indexOf(e.target.closest("li")));
  });

  document.querySelectorAll("[data-putar]").forEach((t) => {
    t.addEventListener("click", () => {
      const dari = tujuan === null ? palingDepan() : Math.round(-tujuan / JARAK);
      putarKe(((dari + Number(t.dataset.putar)) % foto.length + foto.length) % foto.length);
    });
  });

  pasangSudut();
}
