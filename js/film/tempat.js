/* ==================================================================
   TEMPAT-TEMPAT DI FILM PEMBUKA: pelabuhan, kota malam, dan toko
   ================================================================== */
FILM.buatTempat = (m, b, X) => {
  const T = THREE, { dunia, gambar, tekstur, bahan, ringan } = m;
  const { B, Rakit, logo, LAMBANG, NAMA, bahanKain, tumpukan, lampu, pendar, jalanLampu, bahanBerkas, nyala, acak, campur, pagar, kanvas, PJ, TG } = b;

  // 1. TANAH ----------------------------------------------------------
  {
    const p = new Rakit();
    const lahan = (x0, x1, z0, z1, bh) => p.kotak(bh, x1 - x0, 3, z1 - z0, (x0 + x1) / 2, -1.5, (z0 + z1) / 2);
    lahan(-70, 24, -60, 60, B.beton); lahan(24, 66, -6.6, 60, B.dermaga);
    lahan(136, 178, -6.6, 60, B.dermaga); lahan(178, 320, -60, 60, B.beton);
    for (const [x0, x1] of [[10, 66], [136, 300]]) {
      const n = Math.ceil((x1 - x0) / 12); // dipotong-potong supaya hanya bagian yang terlihat yang dihitung
      for (let i = 0; i < n; i++) p.kotak(B.aspal, (x1 - x0) / n, 0.04, 8.4, x0 + (i + 0.5) * (x1 - x0) / n, 0.03, 1.2);
      for (let x = x0 + 1.5; x < x1; x += 6) p.kotak(B.trotoar, 2.6, 0.006, 0.13, x, 0.052, 3.1);
      p.kotak(B.trotoar, x1 - x0, 0.006, 0.12, (x0 + x1) / 2, 0.052, -2.6).kotak(B.trotoar, x1 - x0, 0.006, 0.12, (x0 + x1) / 2, 0.052, 5.1);
    }
    // Dermaga: bibir beton, bolder, bantalan ban, rel derek, garis kuning
    for (const x of [45, 157]) {
      p.halus(B.trotoar, 42, 0.34, 0.7, x, 0.12, -6.3, 0.05).kotak(B.kuning, 42, 0.012, 0.22, x, 0.294, -6.3);
      for (const z of [5.4, -5.4]) p.kotak(B.bajaTerang, 42, 0.07, 0.1, x, 0.05, z).kotak(B.bajaGelap, 42, 0.02, 0.42, x, 0.045, z);
      for (let i = -18; i <= 18; i += 6) {
        p.tambah(B.bajaGelap, new T.LatheGeometry([[0.36, 0], [0.32, 0.06], [0.2, 0.12], [0.17, 0.42], [0.28, 0.52], [0.31, 0.6], [0.24, 0.68], [0, 0.7]].map(([a, c]) => new T.Vector2(a, c)), 22), x + i, 0.28, -6.25);
        for (const k of [-1, 1]) p.tambah(B.karet, new T.TorusGeometry(0.52, 0.24, 14, 26), x + i + 3 + k * 0.62, -0.75, -6.9);
      }
      for (let i = -16; i <= 16; i += 4) for (const z of [-3.6]) p.kotak(B.kuning, 1.9, 0.006, 0.1, x + i, 0.053, z, 0, 0.7, 0);
    }
    p.jadi(dunia, false);
  }

  // Tumpukan di lapangan
  {
    const d = [];
    for (const [x0, n] of [[17.5, 4], [165.5, 3]]) for (let i = 0; i < n; i++) for (let k = 0; k < 4; k++) if (acak(x0 + i * 3.3 + k * 1.9) > k * 0.27 - 0.1) d.push([x0 + i * 6.3, k * 2.6 + 0.02, -4.95 + (x0 > 100 ? -0.1 : 0)]);
    tumpukan(d.filter(([x]) => Math.abs(x - X.derekA) > 9 && Math.abs(x - X.derekB) > 9), dunia);
  }
  // Tiang lampu lapangan dan siluet pelabuhan di kejauhan
  {
    const p = new Rakit();
    for (const [x, z] of [[33, -5.9], [60.5, -5.9], [141, -5.9], [171, -5.9]]) {
      p.tabung(B.bajaGelap, 0.2, 17, x, 8.5, z, 0, 0, 0, 0.1).halus(B.bajaGelap, 2.6, 0.12, 0.5, x, 17, z, 0.03);
      for (const a of [-0.9, 0, 0.9]) p.kotak(B.lampuPutih, 0.5, 0.05, 0.36, x + a, 16.9, z + 0.05, 0.35);
      lampu(x, 16.9, z, 3.4, 0xffdfae);
    }
    p.jadi();
    const j = new Rakit(), s = new T.MeshBasicMaterial({ color: 0x0d1117 });
    for (let i = 0; i < 9; i++) {
      const x = -30 + i * 41 + acak(i) * 14, z = -175 - acak(i + 5) * 25, t = 24 + acak(i + 9) * 8;
      for (const a of [-7, 7]) j.kotak(s, 1.2, t, 1.2, x + a, t / 2, z);
      j.kotak(s, 15, 1.4, 1.4, x, t, z).kotak(s, 1.2, t * 0.55, 1.2, x - 4, t * 1.25, z, 0, 0, 0.2).kotak(s, 46, 1.3, 1.2, x + (i % 2 ? 14 : -10), t + 0.5, z).batang(s, 0.3, [x - 2.5, t * 1.5, z], [x + (i % 2 ? 34 : -30), t + 1, z]);
      lampu(x, t * 1.52, z, 2.6, 0xff4020);
    }
    for (let i = 0; i < 60; i++) { const h = 3 + acak(i * 3) * 9; j.kotak(s, 5 + acak(i) * 9, h, 6, -60 + i * 6.6, h / 2 - 1, -190 - acak(i + 3) * 14); if (acak(i + 17) > 0.4) lampu(-60 + i * 6.6, h * 0.7, -183, 1.3, 0xffb870); }
    j.jadi(dunia, false);
  }

  // 2. KOTA MALAM -----------------------------------------------------
  {
    const p = new Rakit();
    const muka = ["A", "B"].map((n) => {
      const o = bahan(null, n === "A" ? 0xb8a898 : 0x9ba3ad, { kasar: 0.85 });
      o.map = tekstur(gambar[`gedung${n}`], { ulang: 1 / 22, ulangY: 1 / 29, warna: true });
      o.emissiveMap = tekstur(gambar[`gedung${n}E`], { ulang: 1 / 22, ulangY: 1 / 29, warna: true });
      o.emissive.set(0xffffff); o.emissiveIntensity = 1.9;
      return o;
    });
    // Etalase tetangga: lapisan cahaya, rak, dan barang samar di balik kaca
    const etalase = [0, 1, 2].map((n) => {
      const [c, k] = kanvas(512, 256), g = k.createLinearGradient(0, 0, 0, 256), w = [["#ffd9a0", "#a8642a"], ["#fff0d6", "#9a7b52"], ["#ffc98c", "#7a3f1f"]][n];
      g.addColorStop(0, w[0]); g.addColorStop(0.5, w[1]); g.addColorStop(1, "#1a0f08");
      k.fillStyle = g; k.fillRect(0, 0, 512, 256);
      for (let i = 0; i < 9; i++) { const x = i * 58 + 6; k.fillStyle = "#ffe9c4"; k.beginPath(); k.arc(x + 25, 14, 7, 0, 7); k.fill(); }
      for (let y = 0; y < 3; y++) { k.fillStyle = "rgba(20,10,5,.75)"; k.fillRect(0, 92 + y * 52, 512, 5); for (let i = 0; i < 26; i++) { const h = 12 + acak(i + y * 40 + n * 7) * 26; k.fillStyle = `hsla(${20 + acak(i * 3 + n) * 40},45%,${14 + acak(i + y) * 34}%,.9)`; k.fillRect(i * 20 + 3, 92 + y * 52 - h, 14, h); } }
      const o = new T.MeshBasicMaterial({ map: tekstur(c, { warna: true }) });
      o.color.setScalar(1.7);
      return o;
    });
    const deret = [];
    for (let i = 0, x = 184; x < 268; i++) { const w = 7.5 + acak(i * 1.7) * 5; if (x + w > X.toko - 8.4 && x < X.toko + 8.4) { x = X.toko + 8.4; } deret.push([x + w / 2, w, 11 + acak(i + 20) * 15, i]); x += w; }
    for (const [x, w, h, i] of deret) {
      if (x + w / 2 > X.toko - 8.3 && x < X.toko) { deret.lebih = 1; }
      p.kotak(muka[i % 2], w - 0.05, h, 9, x, h / 2 + 4.2, -10.6);
      p.kotak(B.batu, w, 4.3, 9, x, 2.15, -10.7).halus(B.trotoar, w + 0.2, 0.35, 9.5, x, 4.35, -10.5, 0.06).halus(B.trotoar, w + 0.2, 0.5, 9.6, x, h + 4.3, -10.6, 0.08);
      // Muka lantai dasar
      const bh = etalase[i % 3], pl = new T.Mesh(new T.PlaneGeometry(w - 1.5, 2.7), bh);
      pl.position.set(x, 1.95, -6.18); dunia.add(pl);
      p.halus(B.bajaGelap, w - 1.3, 0.12, 0.16, x, 3.36, -6.14, 0.02).halus(B.bajaGelap, w - 1.3, 0.5, 0.2, x, 0.35, -6.14, 0.03);
      for (let k = 0; k <= 3; k++) p.halus(B.bajaGelap, 0.1, 2.9, 0.16, x - (w - 1.4) / 2 + k * (w - 1.4) / 3, 1.95, -6.13, 0.02);
      // Tenda lipat
      if (i % 2) p.profil(bahanKain[(i * 2 + 1) % 6], [[0, 0], [1.4, -0.62], [1.4, -0.82], [0, -0.05]], w - 1.4, x, 3.75, -6.1, { r: 0.006, ry: -Math.PI / 2 });
      // Alat di atap
      p.halus(B.bajaTerang, 1.6, 1.1, 1.2, x - 1, h + 5.1, -9, 0.06).tabung(B.bajaGelap, 0.05, 3.2, x + 1.4, h + 6, -9);
    }
    // Trotoar dan bibir jalan
    p.halus(B.trotoar, 120, 0.2, 3.3, 232, 0.08, -4.5, 0.05).halus(B.beton, 120, 0.22, 0.24, 232, 0.075, -2.88, 0.05);
    for (let x = 174; x < 290; x += 1.6) p.kotak(B.hitamDoff, 0.012, 0.004, 3.2, x, 0.183, -4.5);
    // Lampu jalan
    const berkas = bahanBerkas(0xffb868, 0.12);
    for (const x of [27, 39.5, 146, 158.5, 176, 187.5, 199, 210.5, 233.8, 246, 258]) {
      const z = x > 172 ? -3.3 : 6.6, a = x > 172 ? 1 : -1;
      p.tabung(B.bajaGelap, 0.11, 0.7, x, 0.4, z, 0, 0, 0, 0.085).tabung(B.bajaGelap, 0.062, 6.2, x, 3.4, z, 0, 0, 0, 0.045).batang(B.bajaGelap, 0.035, [x, 6.4, z], [x, 6.75, z + a * 1.5], 8).halus(B.bajaGelap, 0.3, 0.1, 0.72, x, 6.76, z + a * 1.7, 0.04).kotak(B.lampuHangat, 0.2, 0.02, 0.5, x, 6.7, z + a * 1.7);
      jalanLampu.push([x, 6.55, z + a * 1.7]);
      lampu(x, 6.66, z + a * 1.7, 1.5);
      if (x > 172) { const o = new T.Mesh(new T.CylinderGeometry(0.12, 2.6, 6.5, 26, 1, true), berkas); o.position.set(x, 3.4, z + a * 1.7); dunia.add(o); }
    }
    // Mobil parkir
    const mobil = (x, z, cat, arah = 1) => {
      const r = new Rakit(), g = r;
      g.profil(cat, [[-2.15, 0.36], [2.1, 0.34], [2.2, 0.5], [2.16, 0.74], [1.5, 0.9], [0.95, 0.95], [0.35, 1.36], [-0.95, 1.4], [-1.65, 1.02], [-2.14, 0.94], [-2.2, 0.6]], 1.76, 0, 0, 0, { r: 0.12 });
      g.profil(B.kaca, [[0.9, 0.98], [0.33, 1.34], [-0.93, 1.38], [-1.52, 1.03]], 1.72, 0, 0.01, 0, { r: 0.05 });
      for (const a of [-1.36, 1.36]) for (const s of [-0.8, 0.8]) g.tabung(B.karet, 0.33, 0.22, a, 0.36, s, Math.PI / 2, 0, 0, 0.33, 26).tabung(B.krom, 0.22, 0.235, a, 0.36, s, Math.PI / 2, 0, 0, 0.22, 10);
      for (const s of [-0.62, 0.62]) g.halus(nyala(0xff2010, 0.7), 0.05, 0.12, 0.36, -2.2, 0.78, s, 0.02).halus(B.krom, 0.05, 0.12, 0.34, 2.16, 0.66, s, 0.02);
      const o = r.jadi(); o.position.set(x, 0.05, z); o.rotation.y = arah > 0 ? 0 : Math.PI;
    };
    mobil(192, -1.6, bahan(null, 0x1c2836, { kasar: 0.2, logam: 0.5 })); mobil(236.5, -1.6, bahan(null, 0x7a1a14, { kasar: 0.2, logam: 0.35 }), -1); mobil(243.5, -1.6, bahan(null, 0x8b8f93, { kasar: 0.22, logam: 0.7 }), -1);
    p.jadi();
  }

  // 3. TOKO -----------------------------------------------------------
  const toko = new T.Group(), daun = [], gorden = [];
  {
    const p = new Rakit(), DP = 19, L2 = 8.2, H = 9.2;
    // Muka toko: batu hitam berurat, bingkai kuningan
    p.kotak(B.batu, 5.4, 5.0, 0.5, -L2 + 2.7, 6.7, 0).kotak(B.batu, 5.4, 5.0, 0.5, L2 - 2.7, 6.7, 0).kotak(B.batu, 5.7, 5.0, 0.5, 0, 6.7, 0);
    for (const x of [-L2, -2.0, 2.0, L2]) p.halus(B.batu, 0.62, H, 0.8, x, H / 2, 0, 0.03).halus(B.kuningan, 0.06, H - 0.2, 0.05, x, H / 2, 0.42, 0.015);
    p.halus(B.batu, L2 * 2 + 1, 0.55, 1.05, 0, H + 0.1, 0, 0.05).halus(B.kuningan, L2 * 2 + 1.06, 0.07, 1.1, 0, H - 0.18, 0, 0.02).halus(B.kuningan, L2 * 2, 0.1, 0.62, 0, 4.12, 0.04, 0.02).kotak(B.strip, L2 * 2 - 0.6, 0.025, 0.05, 0, 4.045, 0.3);
    for (const s of [-1, 1]) {
      const cx = s * 5.1;
      p.halus(B.batu, 5.6, 0.62, 0.62, cx, 0.31, 0, 0.03).halus(B.kuningan, 5.6, 0.05, 0.66, cx, 0.64, 0, 0.015).kotak(B.kacaBening, 5.6, 3.4, 0.03, cx, 2.35, 0.16);
      for (const k of [-0.93, 0.93]) p.halus(B.kuningan, 0.05, 3.4, 0.09, cx + k * 1.0, 2.35, 0.16, 0.012);
      // Lampu dinding luar
      p.halus(B.kuningan, 0.1, 0.62, 0.1, s * 2.0, 2.9, 0.5, 0.02).tabung(B.lampuHangat, 0.075, 0.42, s * 2.0, 2.9, 0.6);
      lampu(X.toko + s * 2.0, 2.9, -5.0, 1.3);
    }
    // Ruang dalam
    p.kotak(B.lantaiToko, L2 * 2, 0.12, DP, 0, 0.0, -DP / 2 - 0.1).kotak(B.gips, 0.2, 6, DP, -L2 + 0.1, 3, -DP / 2).kotak(B.gips, 0.2, 6, DP, L2 - 0.1, 3, -DP / 2).kotak(B.gips, L2 * 2, 0.2, DP, 0, 5.6, -DP / 2).kotak(B.batu, L2 * 2, 6, 0.2, 0, 3, -DP);
    for (const s of [-1, 1]) {
      // Garis cahaya di plafon dan kaki dinding
      p.kotak(B.strip, 0.05, 0.03, DP - 1, s * 2.1, 5.48, -DP / 2).halus(B.kuningan, 0.12, 0.05, DP - 1, s * 2.1, 5.5, -DP / 2, 0.01).kotak(nyala(0xffb060, 1.6), 0.03, 0.03, DP - 1, s * (L2 - 0.24), 0.16, -DP / 2);
      // Panel dinding dan rak pakaian kuningan
      for (let i = 0; i < 6; i++) {
        const z = -2.2 - i * 2.75;
        p.halus(B.kuningan, 0.05, 4.7, 0.05, s * (L2 - 0.28), 2.7, z, 0.01).kotak(nyala(0xffc890, 1.1), 0.02, 0.03, 2.3, s * (L2 - 0.26), 3.55, z - 1.37);
        p.tabung(B.lampuPutih, 0.05, 0.03, s * 4.9, 5.48, z).tabung(B.kuningan, 0.08, 0.1, s * 4.9, 5.46, z);
      }
      for (const z of [-4.6, -9.6]) {
        const x = s * 4.7;
        p.batang(B.kuningan, 0.025, [x, 1.95, z - 1.7], [x, 1.95, z + 1.7], 12);
        for (const k of [-1.7, 1.7]) p.batang(B.kuningan, 0.025, [x, 0.06, z + k], [x, 1.95, z + k], 12).batang(B.kuningan, 0.02, [x - 0.4, 0.08, z + k], [x + 0.4, 0.08, z + k], 10);
        for (let i = 0; i < 15; i++) { // pakaian tergantung
          const zz = z - 1.5 + i * 0.215, k = Math.floor(acak(i * 1.7 + z + s) * 6), h = 0.95 + acak(i + z) * 0.35;
          p.profil(bahanKain[k], [[-0.23, 0], [-0.2, -0.12], [-0.27, -h], [0.27, -h], [0.2, -0.12], [0.23, 0], [0.06, 0.07], [-0.06, 0.07]], 0.085, x, 1.8, zz, { r: 0.03 }).batang(B.krom, 0.006, [x, 1.86, zz], [x, 1.98, zz], 5);
        }
      }
      // Boneka peraga di etalase, di atas podium
      [3.6, 5.1, 6.6].forEach((x, i) => {
        const z = -1.35 - (i % 2) * 0.35, k = bahanKain[(i * 2 + (s > 0 ? 1 : 0)) % 6];
        p.halus(B.batu, 0.95, 0.32, 0.95, s * x, 0.22, z, 0.03).halus(B.kuningan, 0.97, 0.03, 0.97, s * x, 0.385, z, 0.01).tabung(B.kuningan, 0.022, 0.7, s * x, 0.72, z);
        // Rok berlipit
        const rok = new T.CylinderGeometry(0.17, 0.44, 0.98, 72, 14, true), P = rok.attributes.position;
        for (let q = 0; q < P.count; q++) { const a = Math.atan2(P.getZ(q), P.getX(q)), y = Math.max(0, (0.49 - P.getY(q)) / 0.98), r = 1 + Math.sin(a * 13 + x) * 0.075 * y ** 0.8 + Math.sin(a * 5 + s) * 0.05 * y; P.setX(q, P.getX(q) * r); P.setZ(q, P.getZ(q) * r * 0.86); }
        rok.computeVertexNormals();
        p.tambah(k, rok, s * x, 1.42, z).tambah(k, new T.LatheGeometry([[0.165, 0], [0.155, 0.06], [0.175, 0.16], [0.225, 0.32], [0.235, 0.42], [0.2, 0.53], [0.09, 0.6], [0.06, 0.62]].map(([a, c]) => new T.Vector2(a, c)), 40), s * x, 1.9, z);
        p.tambah(B.kertas, new T.LatheGeometry([[0.062, 0], [0.056, 0.05], [0.06, 0.1], [0, 0.115]].map(([a, c]) => new T.Vector2(a, c)), 24), s * x, 2.5, z);
        for (const q of [-1, 1]) p.tambah(k, new T.CapsuleGeometry(0.062, 0.42, 6, 16), s * x + q * 0.255, 2.15, z + 0.02, 0.12, 0, q * 0.2);
        p.tambah(B.emas, new T.TorusGeometry(0.17, 0.012, 8, 40), s * x, 1.92, z, Math.PI / 2);
      });
      // Meja pajangan di dalam
      p.halus(B.batu, 1.0, 0.82, 2.4, s * 2.9, 0.45, -13.2, 0.03).halus(B.kuningan, 1.04, 0.03, 2.44, s * 2.9, 0.87, -13.2, 0.01);
      for (let i = 0; i < 5; i++) p.halus(bahanKain[(i + (s > 0 ? 3 : 0)) % 6], 0.62, 0.09, 0.4, s * 2.9, 0.93 + (i % 2) * 0.09, -14.0 + Math.floor(i / 2) * 0.75, 0.03);
    }
    p.jadi(toko);
    // Kain panjang di kiri dan kanan jalan masuk
    const rel = new Rakit();
    for (const s of [-1, 1]) for (let i = 0; i < 4; i++) {
      const z = -2.6 - i * 3.1, NX = ringan ? 30 : 56, NY = ringan ? 14 : 26, geo = new T.PlaneGeometry(1.5, 4.3, NX, NY), uv = geo.attributes.uv;
      for (let k = 0; k < uv.count; k++) uv.setXY(k, uv.getX(k) * 1.5, uv.getY(k) * 3.6);
      const o = new T.Mesh(geo, bahanKain[(i * 2 + (s > 0 ? 1 : 0) + 4) % 6]);
      o.position.set(s * 2.75, 3.05, z); o.rotation.y = -s * 0.95; o.castShadow = o.receiveShadow = true;
      o.asal = geo.attributes.position.array.slice();
      toko.add(o); gorden.push(o);
      rel.batang(B.kuningan, 0.028, [s * 2.75 - Math.cos(0.95) * 0.85, 5.22, z - s * Math.sin(0.95) * 0.85 * s], [s * 2.75 + Math.cos(0.95) * 0.85, 5.22, z + s * Math.sin(0.95) * 0.85 * s], 10);
    }
    rel.jadi(toko);
    // Papan nama: huruf kuningan timbul dengan cahaya di belakangnya
    const halo = nyala(0xffb050, 3.4);
    const huruf = B.emas.clone(); huruf.emissive.set(0xffa640); huruf.emissiveIntensity = 0.32;
    const papan = logo(NAMA, huruf, 11.4, 0.1), cap = logo(LAMBANG, huruf, 1.95, 0.09), sinar = logo(NAMA, halo, 11.4), sinar2 = logo(LAMBANG, halo, 1.95);
    papan.position.set(0, 5.45, 0.36); cap.position.set(0, 7.45, 0.36);
    sinar.position.set(0, 5.45, 0.262); sinar2.position.set(0, 7.45, 0.262);
    sinar.scale.set(11.46, 11.9, 1); sinar2.scale.setScalar(2.01);
    // Pendar lembut di dinding di belakang huruf
    const pendarDinding = new T.Mesh(new T.PlaneGeometry(13.5, 3.2), new T.ShaderMaterial({
      transparent: true, depthWrite: false, blending: T.AdditiveBlending,
      vertexShader: "varying vec2 u; void main(){ u = uv * 2. - 1.; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.); }",
      fragmentShader: "varying vec2 u; void main(){ float y = exp(-u.y * u.y * 9.) * smoothstep(1., .72, abs(u.x)); gl_FragColor = vec4(vec3(1., .56, .2) * y * .30, 1.); }",
    }));
    pendarDinding.position.set(0, 5.45, 0.256);
    // Tujuan akhir kamera: lambang emas dengan lingkar cahaya
    const ujung = logo(LAMBANG, B.emas, 2.5, 0.08), ujungSinar = logo(LAMBANG, nyala(0xffd9a0, 1.35), 2.5);
    ujung.position.set(0, 2.75, -DP + 0.2); ujungSinar.position.set(0, 2.75, -DP + 0.3);
    toko.add(papan, cap, sinar, sinar2, pendarDinding, ujung, ujungSinar);
    toko.ujung = [ujung, ujungSinar];
    for (const s of [-1, 1]) {
      const e = new T.Group(), r = new Rakit();
      e.position.set(s * 1.66, 0.06, 0.05);
      r.kotak(B.kacaBening, 1.5, 3.8, 0.025, -s * 0.82, 1.98, 0).halus(B.kuningan, 0.09, 3.96, 0.09, -s * 0.05, 1.98, 0, 0.015).halus(B.kuningan, 0.07, 3.96, 0.07, -s * 1.6, 1.98, 0, 0.015).halus(B.kuningan, 1.6, 0.1, 0.07, -s * 0.82, 0.05, 0, 0.015).halus(B.kuningan, 1.6, 0.09, 0.07, -s * 0.82, 3.92, 0, 0.015);
      for (const z of [0.09, -0.09]) r.batang(B.kuningan, 0.02, [-s * 1.4, 1.35, z], [-s * 1.4, 2.7, z], 14).batang(B.kuningan, 0.013, [-s * 1.4, 1.5, 0], [-s * 1.4, 1.5, z], 8).batang(B.kuningan, 0.013, [-s * 1.4, 2.55, 0], [-s * 1.4, 2.55, z], 8);
      const c = logo(LAMBANG, B.kuningan, 0.5); c.position.set(-s * 0.82, 2.2, 0.016);
      e.add(c); r.jadi(e);
      toko.add(e); daun.push({ e, s });
    }
    toko.position.set(X.toko, 0.12, -5.6);
    dunia.add(toko);
  }

  // Pendar semua lampu jauh dalam satu gambar
  {
    const [c, k] = kanvas(64, 64), r = k.createRadialGradient(32, 32, 0, 32, 32, 32);
    r.addColorStop(0, "rgba(255,255,255,1)"); r.addColorStop(0.12, "rgba(255,255,255,.5)"); r.addColorStop(0.4, "rgba(255,255,255,.09)"); r.addColorStop(1, "rgba(255,255,255,0)");
    k.fillStyle = r; k.fillRect(0, 0, 64, 64);
    const g = new T.BufferGeometry(), w = new T.Color();
    g.setAttribute("position", new T.Float32BufferAttribute(pendar.flatMap(([x, y, z]) => [x, y, z]), 3));
    g.setAttribute("color", new T.Float32BufferAttribute(pendar.flatMap(([, , , s, a]) => w.set(a).multiplyScalar(s).toArray()), 3));
    const o = new T.Points(g, new T.PointsMaterial({ size: 3.2, map: tekstur(c, { warna: true }), vertexColors: true, transparent: true, opacity: 0.55, depthWrite: false, blending: T.AdditiveBlending, fog: false }));
    o.frustumCulled = false;
    dunia.add(o);
  }
  return { toko, daun, gorden };
};
