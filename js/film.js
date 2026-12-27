/* ==================================================================
   FILM PEMBUKA: CERITANYA

   Satu gerakan kamera tanpa potongan:
   pabrik > kontainer emas > pelabuhan > kapal > pelabuhan > truk > toko

   Dunianya berjajar ke kanan (sumbu x). Kamera selalu mengikuti FOKUS:
   kotak kain, lalu kontainer emas, lalu pintu toko.

   Mau mengubah tempo?   Ubah angka detik di WAKTU, atau KECEPATAN_FILM.
   Mau mengubah kamera?  Ubah angka di KAMERA.

   js/film/mesin.js   kamera, cahaya, dan efek gambar
   js/film/benda.js   pabrik, kotak, kontainer, truk, derek, kapal, laut
   js/film/tempat.js  pelabuhan, kota malam, toko

   Semuanya dimuat oleh js/tenun.js hanya kalau intro diputar, bersama
   js/pustaka/three.min.js (mesin 3D three.js, lisensi MIT).
   ================================================================== */

// Detik mulai dan selesai tiap kejadian
const WAKTU = {
  lipat: [0.2, 1.75],     // kain dilipat sambil turun ke kotak
  tutup: [1.7, 2.5],      // tutup kotak
  ikat: [2.35, 3.1],      // pita emas melilit kotak
  masuk: [2.95, 4.35],    // kotak berjalan masuk kontainer
  pintu: [4.15, 4.95],    // pintu kontainer ditutup
  truk1: [4.9, 7.1],      // truk ke pelabuhan
  derek1: [7.1, 9.3],     // kontainer naik ke kapal
  layar: [9.3, 12.5],     // kapal berlayar
  derek2: [12.5, 14.6],   // kontainer turun ke truk
  truk2: [14.6, 17.2],    // truk ke toko
  toko: [17.0, 18.4],     // kamera berbelok ke pintu toko
  buka: [17.8, 18.7],     // pintu toko terbuka
  akhir: 20.8,
};
const KECEPATAN_FILM = 1.08; // 1 = tempo asli, lebih besar = lebih cepat

// Titik penting di sepanjang dunia
const X = { trukA: 14, derekA: 48, derekB: 152, trukAkhir: 211, toko: 222 };
const Y_BAK = 1.14;

/* Kamera: [detik, posisi x y z, arah pandang x y z, lebar pandang, bukaan lensa]
   Posisi dihitung dari FOKUS. Bukaan lensa besar = latar makin kabur. */
const KAMERA = [
  [0.0, 1.9, 1.75, 2.7, 0, 0.72, 0, 36, 0.6],
  [1.1, 0.85, 2.3, 2.35, 0, 0.4, 0, 36, 0.58],
  [2.1, -0.45, 2.15, 2.5, 0, 0.1, 0, 35, 0.55],
  [3.0, -1.6, 1.05, 2.6, 0, 0.1, 0, 35, 0.6],
  [4.1, -5.2, 1.75, 4.6, 0.7, 0.25, 0, 38, 0.6],
  [5.0, -6.6, 1.9, 9.6, 0.5, 0.2, 0, 38, 0.5],
  [6.1, 5.0, 0.4, 10.6, 1.9, 0.5, 0, 38, 0.5],
  [7.3, 6.0, 1.6, 18, 0, 3.4, -3, 42, 0.3],
  [8.4, 2.4, -3.0, 20, -0.3, 0.9, -2, 44, 0.25],
  [9.5, 1.5, -1.4, 23, 0, 1.2, -2, 42, 0.2],
  [11.0, 17, -1.6, 25, -2.0, 2.6, 0, 40, 0.2],
  [12.5, -3.4, 2.6, 28, 0, 1.6, 0, 42, 0.2],
  [13.6, -2.2, -3.4, 21, 0, 1.0, 0, 44, 0.25],
  [14.7, 0.5, 0.2, 13.5, 1.8, 0.7, 0, 40, 0.35],
  [15.8, 10.2, -0.7, 7.6, 1.6, 0.7, 0, 38, 0.3],
  [17.0, 5.6, 0.7, 13, 3.2, 1.3, -1, 42, 0.35],
  [18.1, 0, 0.5, 17.0, 0, 2.2, 0, 41, 0.3],
  [19.0, 0, 0.0, 7.2, 0, 0.9, -4, 42, 0.2],
  [19.9, 0, 0.1, -2.6, 0, 0.75, -12, 46, 0.16],
  [20.8, 0, 0.75, -8.6, 0, 1.0, -17, 44, 0.16],
];

window.putarFilm = async (canvas, ringan) => {
  const T = THREE;
  const antara = (t, [a, b]) => jepit((t - a) / (b - a));
  const lembut = (n) => n * n * n * (n * (n * 6 - 15) + 10); // mulai dan berhenti tanpa sentakan
  const campur = (a, b, n) => a + (b - a) * n;

  const m = await FILM.buatMesin(canvas, ringan);
  const { mesin, dunia, kamera, lensa, cermin } = m;
  const b = FILM.buatBenda(m), { toko, daun, gorden } = FILM.buatTempat(m, b, X);
  const { kontainer, penjepit, BAN, TG } = b;

  const kotak = b.buatKotak(true), antrean = [0, 1, 2].map(() => b.buatKotak(true));
  const kain = b.buatKain(b.bahanKain[0]);
  const isiAntrean = antrean.map((_, i) => { const k = b.buatKain(b.bahanKain[[3, 1, 5][i]]); k.lipat(1, 0); return k; });
  const truk1 = b.buatTruk(), truk2 = b.buatTruk();
  const derek1 = b.buatDerek(X.derekA), derek2 = b.buatDerek(X.derekB);
  const kapal = b.buatKapal(), Y_SLOT = kapal.slot.y, Z_SLOT = kapal.position.z + kapal.slot.z;

  // Cahaya utama, dan beberapa lampu yang berpindah ke tempat terdekat
  const utama = new T.DirectionalLight(0xffffff, 3);
  utama.castShadow = true;
  utama.shadow.mapSize.setScalar(ringan ? 1024 : 2048);
  utama.shadow.bias = -0.0004; utama.shadow.normalBias = 0.025; utama.shadow.radius = 2.2;
  dunia.add(utama, utama.target);
  const lampuDekat = [0, 1, 2].map(() => { const l = new T.PointLight(0xffa552, 0, 20, 2); dunia.add(l); return l; });
  const lampuTruk = new T.SpotLight(0xdfe8ff, 0, 34, 0.42, 0.7, 1.7);
  dunia.add(lampuTruk, lampuTruk.target);

  // Kamera memakai lengkung mulus yang melewati semua titik KAMERA
  const nilaiKamera = (t, k) => {
    let i = 0;
    while (i < KAMERA.length - 2 && KAMERA[i + 1][0] < t) i++;
    const a = KAMERA[i], c = KAMERA[i + 1], z = KAMERA[i - 1] || a, e = KAMERA[i + 2] || c;
    const d = c[0] - a[0], n = jepit((t - a[0]) / d);
    const ma = z === a ? 0 : (c[k] - z[k]) / (c[0] - z[0]) * d, mb = e === c ? 0 : (e[k] - a[k]) / (e[0] - a[0]) * d;
    const n2 = n * n, n3 = n2 * n;
    return (2 * n3 - 3 * n2 + 1) * a[k] + (n3 - 2 * n2 + n) * ma + (-2 * n3 + 3 * n2) * c[k] + (n3 - n2) * mb;
  };
  const fokus = new T.Vector3(), tuju = new T.Vector3(), tajam = new T.Vector3(), arah = new T.Vector3(), arah2 = new T.Vector3();
  const w1 = new T.Color(), w2 = new T.Color();

  // Derek: turun mengambil, naik, menyeberang, lalu turun menaruh
  const angkat = (n, dari, ke) => {
    const naik = lembut(jepit((n - 0.16) / 0.3)), geser = lembut(jepit((n - 0.34) / 0.38)), turun = lembut(jepit((n - 0.62) / 0.3));
    return [campur(campur(dari[0], 9.0, naik), ke[0], turun), campur(dari[1], ke[1], geser)];
  };
  const palang = (t, rentang, d, y0, z0, y1, z1) => {
    const n = antara(t, rentang), awal = jepit((t - rentang[0] + 0.7) / 0.9), akhir = jepit((t - rentang[1]) / 0.8);
    if (n > 0.11 && n < 0.95) d.atur(kontainer.position.y + TG, kontainer.position.z);
    else if (n <= 0.11) d.atur(campur(11, y0 + TG, lembut(awal)), z0);
    else d.atur(campur(y1 + TG, 11, lembut(akhir)), z1);
  };

  const susun = (t) => {
    // Kain dan kotak di ban berjalan
    const lipat = antara(t, WAKTU.lipat), masuk = lembut(antara(t, WAKTU.masuk));
    const kx = campur(1.5, X.trukA + 0.4, masuk);
    kotak.position.set(kx, BAN + masuk * 0.045, 0);
    kotak.aturTutup(antara(t, WAKTU.tutup));
    kotak.aturPita(antara(t, WAKTU.ikat));
    kain.lipat(jepit(lipat / 0.66), t);
    const jatuh = lembut(jepit((lipat - 0.5) / 0.5));
    kain.position.set(kx, BAN + campur(1.42 + Math.sin(t * 2.1) * 0.012, 0.09, jatuh), 0);
    kain.rotation.y = (1 - lembut(jepit(lipat / 0.6))) * 0.3;
    const lepas = lembut(jepit((lipat - 0.6) / 0.4));
    penjepit.position.set(1.5, BAN + 1.52 + lepas * 2.8 + (1 - lepas) * Math.sin(t * 2.1) * 0.012, -0.12);
    antrean.forEach((a, i) => {
      const x = 1.5 - (i + 1) * 2.55 + masuk * 2.55;
      a.position.set(x, BAN, 0); isiAntrean[i].position.set(x, BAN + 0.09, 0);
    });

    // Truk, kapal, dan kontainer emas yang berpindah tangan
    const x1 = campur(X.trukA, X.derekA, lembut(antara(t, WAKTU.truk1)));
    truk1.position.x = x1 + lembut(jepit((t - WAKTU.derek1[1]) / 3)) * 10;
    truk1.putarRoda(truk1.position.x);
    const berlayar = antara(t, WAKTU.layar), xk = campur(X.derekA, X.derekB, lembut(berlayar));
    const naikTurun = Math.sin(t * 1.5) * 0.09 * (0.3 + 0.7 * Math.sin(berlayar * Math.PI));
    kapal.position.x = xk; kapal.position.y = naikTurun;
    kapal.rotation.set(Math.sin(t * 1.1) * 0.006, 0, Math.sin(t * 0.9) * 0.004);
    const jalan2 = lembut(antara(t, WAKTU.truk2));
    truk2.position.x = campur(X.derekB, X.trukAkhir, jalan2);
    truk2.putarRoda(truk2.position.x);
    // Bodi truk sedikit mengangguk saat menarik dan mengerem
    const angguk = (n) => (n > 0 && n < 1 ? Math.sin(n * Math.PI * 2) * -0.006 : 0);
    truk1.rotation.z = angguk(antara(t, WAKTU.truk1)); truk2.rotation.z = angguk(antara(t, WAKTU.truk2));

    const kp = kontainer.position, n1 = antara(t, WAKTU.derek1), n2 = antara(t, WAKTU.derek2);
    kontainer.rotation.set(0, 0, 0);
    const ayun = (n) => Math.sin(t * 2.6) * 0.022 * Math.sin(jepit((n - 0.16) / 0.76) * Math.PI);
    if (t < WAKTU.derek1[0]) { kp.set(x1, Y_BAK, 0); kontainer.rotation.z = truk1.rotation.z; }
    else if (t < WAKTU.derek1[1]) { const [y, z] = angkat(n1, [Y_BAK, 0], [Y_SLOT + naikTurun, Z_SLOT]); kp.set(X.derekA, y, z); kontainer.rotation.x = ayun(n1); }
    else if (t < WAKTU.derek2[0]) kp.set(xk, Y_SLOT + naikTurun, Z_SLOT);
    else if (t < WAKTU.derek2[1]) { const [y, z] = angkat(n2, [Y_SLOT + naikTurun, Z_SLOT], [Y_BAK, 0]); kp.set(X.derekB, y, z); kontainer.rotation.x = -ayun(n2); }
    else { kp.set(truk2.position.x, Y_BAK, 0); kontainer.rotation.z = truk2.rotation.z; }
    const tutup = lembut(antara(t, WAKTU.pintu));
    // Daunnya berayun lewat luar, tidak pernah masuk ke badan kontainer
    kontainer.pintu.forEach(({ e, s }) => { e.rotation.y = s * (1 - tutup) * 2.35; });
    palang(t, WAKTU.derek1, derek1, Y_BAK, 0, Y_SLOT, Z_SLOT);
    palang(t, WAKTU.derek2, derek2, Y_SLOT, Z_SLOT, Y_BAK, 0);

    // Toko
    const buka = lembut(antara(t, WAKTU.buka));
    daun.forEach(({ e, s }) => { e.rotation.y = s * buka * 1.72; });
    if (t > WAKTU.truk2[1] - 0.8) for (const o of gorden) {
      const p = o.geometry.attributes.position, a = o.asal;
      for (let i = 0; i < p.count; i++) {
        const x = a[i * 3], y = a[i * 3 + 1], q = (2.15 - y) / 4.3;
        p.array[i * 3] = x * (0.9 + q * 0.14);
        p.array[i * 3 + 2] = Math.sin(x * 21 + Math.sin(y * 1.1 + o.position.z) * 0.6) * (0.05 + 0.03 * q) + Math.sin(x * 9 + y * 0.7) * 0.03 + Math.sin(t * 1.9 + y * 1.3 + o.position.z) * 0.07 * q * q;
      }
      p.needsUpdate = true;
      o.geometry.computeVertexNormals();
    }

    // Fokus: kotak, lalu kontainer, lalu pintu toko
    const f1 = lembut(jepit((t - 3.8) / 1.1)), f2 = lembut(antara(t, WAKTU.toko));
    fokus.set(campur(kx, kp.x, f1), campur(1.55, kp.y + 1.2, f1), campur(0, kp.z, f1));
    fokus.x = campur(fokus.x, X.toko, f2); fokus.y = campur(fokus.y, 1.85, f2); fokus.z = campur(fokus.z, -5.6, f2);
    const lebar = nilaiKamera(t, 7), tegak = kamera.aspect < 1.25, rad = Math.PI / 180;
    kamera.position.set(fokus.x + nilaiKamera(t, 1), fokus.y + nilaiKamera(t, 2), fokus.z + nilaiKamera(t, 3));
    // Getaran halus seperti kamera yang dipegang kru
    kamera.position.x += (Math.sin(t * 1.3) + Math.sin(t * 2.9 + 1) * 0.4) * 0.018;
    kamera.position.y = Math.max(0.55, kamera.position.y + (Math.sin(t * 1.7 + 1) + Math.sin(t * 3.7) * 0.4) * 0.014);
    tuju.set(fokus.x + nilaiKamera(t, 4), fokus.y + nilaiKamera(t, 5), fokus.z + nilaiKamera(t, 6));
    if (tegak) tuju.y += kamera.position.distanceTo(tuju) * 0.1 * (1 - f2) * f1;
    kamera.fov = tegak ? Math.min(80, 2 * Math.atan(Math.tan(lebar * rad / 2) * 1.12 / kamera.aspect) / rad) : lebar;
    kamera.updateProjectionMatrix();
    kamera.lookAt(tuju);
    // Lensa menajamkan kotak, kontainer, atau lambang di ujung toko
    tajam.copy(fokus);
    if (f1 < 1) tajam.y = campur(kotak.position.y + 0.45, tajam.y, f1);
    kamera.getWorldDirection(arah);
    let jarakTajam = Math.max(1, arah2.copy(tajam).sub(kamera.position).dot(arah) - (1 - f1) * 0.35 - f1 * (1 - f2) * 1.6);
    const f3 = lembut(jepit((t - 18.6) / 1.2));
    jarakTajam = campur(jarakTajam, Math.max(3, kamera.position.z + 24.4), f3);
    lensa.fokus = jarakTajam; lensa.bukaan = nilaiKamera(t, 8);
    lensa.waktu = t % 7;

    // Suasana: gudang, senja di laut, malam di kota, hangat di toko
    const keluar = lembut(jepit((t - 4.2) / 1.5)), malam = lembut(jepit((t - 12.9) / 2.6)), dalam = lembut(jepit((t - 18.3) / 1.1));
    if (dalam > 0) m.aturSuasana("malam", "toko", dalam); else if (malam > 0) m.aturSuasana("senja", "malam", malam); else m.aturSuasana("gudang", "senja", keluar);
    const akhir = lembut(jepit((t - 19.7) / 1.0));
    dunia.environmentIntensity = campur(campur(campur(0.62, 0.92, keluar), 0.34, malam), 0.36, dalam) * (1 - akhir * 0.97);
    w1.setRGB(0.09, 0.075, 0.06).lerp(w2.setRGB(0.36, 0.18, 0.11), keluar).lerp(w2.setRGB(0.020, 0.024, 0.042), malam).lerp(w2.setRGB(0.012, 0.009, 0.006), dalam);
    dunia.fog.color.copy(w1);
    dunia.fog.density = campur(campur(campur(0.012, 0.0042, keluar), 0.007, malam), 0.004, dalam);
    b.cakrawala.kabut.value.setRGB(0.50, 0.22, 0.11);
    b.cakrawala.malam.value = malam;
    b.cakrawala.surya.value.set(-0.80, 0.060, -0.62).normalize();
    b.cakrawala.putar.value = -Math.atan2(-0.80, 0.62) / (Math.PI * 2);
    b.langit.position.copy(kamera.position); b.langit.position.y = 0;
    b.laut.position.x = kamera.position.x; b.laut.position.z = -70;
    b.laut.visible = t > 4.6 && t < 17.6;
    b.uLaut.waktu.value = t * 1.25; b.uLaut.kapal.value = xk; b.uLaut.laju.value = Math.sin(berlayar * Math.PI) ** 0.6;

    // Cahaya utama: lampu gudang dari atas, matahari senja, lalu cahaya bulan
    const luas = campur(campur(3.4, 24, f1), 12, f2), s = utama.shadow.camera;
    if (Math.abs(s.right - luas) > 0.01) { s.left = s.bottom = -luas; s.right = s.top = luas; s.near = 1; s.far = 110; s.updateProjectionMatrix(); }
    arah2.set(2.4, 8, 3.2).normalize().lerp(arah.set(-0.72, 0.40, 0.56), keluar).lerp(arah.set(-0.35, 0.8, 0.5), malam).normalize();
    utama.target.position.copy(fokus);
    utama.position.copy(fokus).addScaledVector(arah2, 50);
    w1.setRGB(1, 0.80, 0.56).lerp(w2.setRGB(1, 0.56, 0.28), keluar).lerp(w2.setRGB(0.42, 0.55, 0.95), malam);
    utama.color.copy(w1);
    utama.intensity = campur(campur(campur(3.4, 5.2, keluar), 0.34, malam), 0.0, dalam);
    mesin.shadowMap.autoUpdate = utama.intensity > 0.01; // di dalam toko cahaya ini sudah padam
    lensa.terang = campur(campur(campur(1.05, 0.54, keluar), 1.0, malam), 1.0, dalam) * (1 - akhir * 0.25);
    lensa.jenuh = campur(campur(1.12, 1.30, keluar), 1.16, malam);
    lensa.pendar = campur(campur(0.05, 0.07, keluar), 0.10, malam);

    // Lampu sungguhan terdekat: gudang, lampu jalan, lalu plafon toko
    lampuDekat.forEach((l, i) => {
      if (dalam > 0.02) {
        const z = -2 - i * 5.6;
        l.position.set(X.toko + (i - 1) * 0.0, 3.5, -5.6 + z); l.color.setRGB(1, 0.66, 0.36); l.distance = 0;
        l.intensity = 30 * dalam * (1 - akhir);
      } else if (malam > 0.02) {
        const pilih = b.jalanLampu.map((p) => [Math.abs(p[0] - fokus.x), p]).filter(([, p]) => p[0] > 135).sort((p, q) => p[0] - q[0])[i];
        l.position.set(...pilih[1]); l.color.setRGB(1, 0.58, 0.24); l.distance = 0;
        l.intensity = 150 * malam * (1 - jepit((pilih[0] - 9) / 9)) * (1 - dalam * 50 > 0 ? 1 : 0);
      } else {
        l.position.set(1.5 + (i - 1) * 4.4, 4.9, -0.5); l.color.setRGB(1, 0.66, 0.34); l.distance = 0;
        l.intensity = 34 * (1 - keluar);
      }
    });
    const trukAktif = t < 9 ? truk1 : truk2;
    lampuTruk.position.set(trukAktif.position.x + 6.9, 1.1, 0); lampuTruk.target.position.set(trukAktif.position.x + 22, 0, 0.4);
    lampuTruk.intensity = campur(10, 200, malam) * keluar * (1 - f2 * 0.85);
    cermin.kuatCermin.value = (berlayar > 0.12 && berlayar < 0.86) ? 0 : 1;
    cermin.basah.value = campur(campur(0.15, 0.62, keluar), 1, malam);
    toko.ujung[1].material.color.setRGB(1.35, 0.95, 0.55).multiplyScalar(0.25 + akhir * 1.4);
  };

  // Semua bahan disiapkan dulu supaya filmnya tidak tersendat di tengah.
  // Waktu terakhir adalah adegan terberat, dipakai mengukur perangkatnya.
  await m.siapkan(susun, [0.5, 5.4, 8, 11, 18.3, 19.4, 16]);
  susun(0);

  return {
    panjang: WAKTU.akhir / KECEPATAN_FILM * 1000, // milidetik
    gambar: (ms) => { susun(Math.min(ms / 1000 * KECEPATAN_FILM, WAKTU.akhir)); m.lukis(); },
    awasi: m.awasi,
    buang: m.buang,
    mutu: m.mutu,
  };
};
