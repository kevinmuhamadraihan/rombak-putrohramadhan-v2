/* ==================================================================
   BENDA-BENDA DI FILM PEMBUKA

   Semua dibuat dari kode, dalam ukuran meter sungguhan: pabrik, kotak,
   kontainer, truk, derek, kapal, laut, kota, dan toko.
   ================================================================== */
// Lambang dan nama brand, dijejak dari gambar logo aslinya
FILM.LOGO = {
  lambang: { l: 500, t: 500, d: "231,52 195,59 175,66 160,73 131,91 117,102 101,119 88,136 74,159 66,177 59,198 74,199 76,218 82,227 90,231 103,232 109,197 121,162 138,132 146,121 160,106 179,90 203,78 226,71 248,69 273,71 296,78 317,89 337,104 360,130 370,146 378,162 390,197 396,232 409,231 419,225 424,214 425,199 439,199 438,192 429,166 415,142 398,119 380,101 361,86 345,76 311,61 292,56 274,53 252,51|240,185 217,208 241,232 248,225 241,217 248,208 241,200 248,192|258,184 250,192 258,200 250,208 258,217 250,225 258,233 282,208|208,217 184,241 192,248 200,241 208,248 217,241 225,248 232,240|290,217 266,241 274,249 282,241 291,249 299,241 307,249 315,241|40,221 39,232 28,232 27,244 17,244 16,245 17,255 28,256 28,267 39,267 40,278 50,278 51,267 62,266 64,261 70,256 103,255 103,244 70,243 64,238 62,233 51,232 50,221|449,221 448,232 437,233 435,238 429,243 396,244 396,255 429,256 435,261 437,266 448,267 449,278 459,278 460,267 471,267 471,256 482,255 483,245 482,244 472,244 471,232 460,232 460,221|192,250 184,258 208,282 233,258 225,250 217,258 208,250 200,258|274,251 267,259 290,282 315,258 307,251 299,258 291,251 282,258|93,267 84,271 78,277 75,285 74,300 59,301 66,322 74,340 93,370 107,387 121,400 138,413 154,423 188,438 207,443 225,446 264,447 292,443 324,433 345,423 361,413 387,392 398,380 411,363 429,333 440,301 425,300 423,281 415,271 406,267 396,267 390,302 378,337 364,364 344,388 323,406 296,421 273,428 258,430 239,430 214,425 192,416 172,403 152,385 132,358 118,330 108,297 103,267|241,266 217,291 241,315 249,307 241,299 249,291 241,282 249,274|258,267 251,274 258,282 251,291 258,299 251,307 258,315 282,291" },
  nama: { l: 1400, t: 200, d: "50,65 50,66 53,71 53,133 55,135 62,135 63,133 64,102 83,101 89,99 96,92 98,86 97,80 93,72 85,66 73,64|128,64 127,66 131,71 130,114 134,125 143,132 152,135 166,134 177,129 183,122 186,116 186,65 185,64 184,66 184,108 182,119 175,127 167,131 160,131 149,129 142,122 141,112 141,66 139,64|220,64 219,68 220,71 226,67 246,67 248,68 248,133 250,135 257,135 258,133 259,68 261,67 281,67 287,70 288,65|322,65 326,71 326,134 334,135 335,134 335,104 336,102 338,101 346,102 350,104 356,112 364,130 369,134 377,134 371,123 364,108 359,101 366,95 370,88 370,79 366,72 358,67 351,65|436,65 424,70 414,80 410,89 414,96 416,96 418,95 420,86 427,75 433,70 443,68 450,68 459,73 466,83 470,95 471,96 474,95 477,90 477,88 472,79 466,72 457,67 451,65|522,64 521,66 525,71 525,134 535,134 535,101 536,99 571,99 572,101 573,134 582,135 583,65 573,65 572,96 537,96 535,95 535,65|631,64 631,66 634,71 634,134 644,134 644,104 645,102 647,102 654,102 660,105 665,113 671,128 674,132 679,134 686,134 680,124 674,109 667,101 674,96 678,90 678,81 675,73 670,68 660,65|741,65 740,67 744,72 719,134 721,135 722,133 731,111 733,109 755,109 758,110 768,134 778,135 779,134 777,130 750,65|810,65 813,71 814,134 815,134 816,133 816,77 817,74 843,133 845,135 854,114 867,93 873,79 874,79 875,134 885,134 884,64 875,65 869,84 849,119 847,118 823,65|940,64 940,67 944,73 919,134 921,135 923,133 931,111 933,109 956,109 958,110 968,134 979,134 950,65|1010,64 1010,66 1013,71 1013,134 1047,134 1058,131 1063,127 1071,117 1074,102 1072,88 1069,81 1065,75 1055,68 1044,65|1106,65 1106,66 1109,71 1109,134 1119,134 1120,100 1154,99 1156,99 1157,101 1157,134 1165,135 1167,134 1167,65 1157,65 1157,95 1156,96 1121,96 1119,95 1119,65|1222,65 1222,67 1225,70 1226,73 1201,134 1205,134 1215,109 1238,109 1241,111 1251,134 1261,134 1261,131 1232,65|1293,64 1293,66 1296,71 1296,132 1297,133 1298,131 1299,73 1310,92 1330,118 1339,132 1347,133 1350,132 1350,65 1348,65 1347,66 1347,121 1346,124 1340,114 1317,86 1312,77 1307,65|1025,67 1035,67 1048,70 1055,76 1060,85 1062,97 1062,112 1056,124 1051,129 1047,131 1037,132 1024,132 1023,69|64,68 77,68 81,70 85,75 87,83 86,90 84,94 80,97 72,99 65,99 63,98|336,68 350,68 355,72 357,75 359,83 358,88 356,94 352,98 346,99 336,99|645,68 658,68 665,73 667,79 667,88 665,94 661,98 655,99 645,99|745,79 756,106 733,106 743,80|945,79 946,80 956,105 956,106 934,106|1227,79 1228,80 1238,102 1239,105 1238,106 1216,106|441,89 438,92 441,96 446,96 449,93 447,89 445,89 443,90 444,93 443,95 443,90|407,95 403,100 407,104 408,104 411,101 417,100 416,98 411,98|435,95 433,97 434,100 433,102 436,105 440,102 440,97 437,94|450,94 448,97 447,102 450,105 452,105 454,102 454,97 452,95|480,94 475,98 471,98 471,101 476,101 480,105 485,100|437,99 438,100 437,100|450,100 452,100|415,103 411,109 410,111 416,121 427,131 438,134 451,134 461,130 470,123 477,111 474,104 471,103 470,104 466,116 459,126 450,131 441,131 433,129 427,124 420,113 418,104|441,103 438,107 441,110 443,109 443,104 444,110 447,110 449,108 449,106 446,104" },
};

FILM.buatBenda = (m) => {
  const T = THREE, { dunia, gambar, tekstur, bahan, pantulkan, ringan } = m;
  const acak = (n) => { const s = Math.sin(n * 127.1 + 311.7) * 43758.5453; return s - Math.floor(s); };
  const campur = (a, b, n) => a + (b - a) * n;
  const LOGO = FILM.LOGO;

  // 1. BAHAN ----------------------------------------------------------
  const nyala = (warna, kuat = 1) => { const b = new T.MeshBasicMaterial(); b.color.set(warna).multiplyScalar(kuat); return b; };
  // Cat kontainer emas lebih terawat: goresan dan karatnya jauh lebih tipis
  {
    const c = document.createElement("canvas"), s = gambar.baja.width;
    c.width = c.height = s;
    const k = c.getContext("2d");
    k.fillStyle = "#fff"; k.fillRect(0, 0, s, s);
    k.globalAlpha = 0.34; k.drawImage(gambar.baja, 0, 0);
    gambar.bersih = c; gambar.bersihN = gambar.bajaN;
  }
  const B = {
    beton: pantulkan(bahan("beton", 0x9a938a, { kasar: 1.25, lebar: 7, relief: 0.8 }), 0.05),
    dermaga: pantulkan(bahan("beton", 0x7d7a76, { kasar: 1.2, lebar: 9, relief: 1 }), 0.05),
    aspal: pantulkan(bahan("aspal", 0x8d8d92, { kasar: 2.2, lebar: 3.2, relief: 1.1 }), 0.1),
    lantaiPabrik: pantulkan(bahan("beton", 0x8f867a, { kasar: 0.95, lebar: 6, relief: 0.35 }), 0.42),
    lantaiToko: pantulkan(bahan("batu", 0xffffff, { kasar: 0.14, lebar: 5 }), 1),
    dinding: bahan("beton", 0x6d6860, { kasar: 1.3, lebar: 5 }),
    trotoar: bahan("beton", 0x85807a, { kasar: 1.3, lebar: 3 }),
    batu: bahan("batu", 0xffffff, { kasar: 0.2, lebar: 4, envMapIntensity: 0.3 }),
    bajaGelap: bahan("baja", 0x2c2e31, { kasar: 0.6, logam: 0.55, lebar: 3 }),
    bajaTerang: bahan("baja", 0x9aa0a6, { kasar: 0.5, logam: 0.85, lebar: 3 }),
    derek: bahan("baja", 0x2d6480, { kasar: 0.62, logam: 0.12, lebar: 6 }),
    derekPutih: bahan("baja", 0xc9cdcf, { kasar: 0.6, logam: 0.1, lebar: 6 }),
    kuning: bahan("baja", 0xd59a1c, { kasar: 0.55, logam: 0.15, lebar: 3 }),
    merah: bahan("baja", 0x8e2418, { kasar: 0.7, logam: 0.05, lebar: 8 }),
    jingga: bahan("baja", 0xd9541a, { kasar: 0.5, lebar: 4 }),
    lambung: bahan("baja", 0x1b2129, { kasar: 0.55, logam: 0.1, lebar: 14, relief: 1.6 }),
    putihKapal: bahan("baja", 0xd8dadb, { kasar: 0.6, lebar: 9 }),
    geladak: bahan("baja", 0x5a3a30, { kasar: 0.9, lebar: 5 }),
    cat: bahan(null, 0xe9e4da, { kasar: 0.22, logam: 0.12 }),       // cat mobil bersih
    emasCat: bahan("bersih", 0xd0901c, { kasar: 0.5, logam: 0.38, lebar: 4 }),
    emas: bahan(null, 0xd9a548, { kasar: 0.24, logam: 1 }),
    kuningan: bahan(null, 0xb98a45, { kasar: 0.32, logam: 1 }),
    krom: bahan(null, 0xdfe3e6, { kasar: 0.12, logam: 1 }),
    plastik: bahan(null, 0x111214, { kasar: 0.55 }),
    karet: bahan("aspal", 0x3c3c3e, { kasar: 2.4, lebar: 1.1, relief: 0.6 }),
    sabuk: bahan("tenun", 0x2a2a2c, { kasar: 0.8, lebar: 0.35, relief: 0.6 }),
    kaca: bahan(null, 0x0a0f14, { kasar: 0.04, logam: 0.1 }),
    kacaBening: bahan(null, 0xaebcc4, { kasar: 0.03, logam: 0, transparent: true, opacity: 0.16, depthWrite: false }),
    kertas: bahan("kertas", 0xf1e8d9, { kasar: 0.85, lebar: 1.1, relief: 0.8 }),
    kardus: bahan("kertas", 0xa67c4e, { kasar: 0.95, lebar: 1.3, relief: 1 }),
    hitamDoff: bahan(null, 0x0b0b0c, { kasar: 0.75 }),
    tinta: bahan("baja", 0x101010, { kasar: 0.6, lebar: 5 }),
    pita: bahan(null, 0xe2ad4e, { kasar: 0.36, logam: 0.5, emissive: 0x5a3608, emissiveIntensity: 0.35 }),
    foil: bahan(null, 0xe0ab4c, { kasar: 0.28, logam: 0.85, emissive: 0x6a3f08, emissiveIntensity: 0.4 }),
    gips: bahan(null, 0x0b0a08, { kasar: 0.9 }),
    lampuHangat: nyala(0xffb566, 9), lampuPutih: nyala(0xffe6c4, 7), lampuRedup: nyala(0xffa850, 2.2), lampuDingin: nyala(0xdce9ff, 6),
    lampuMerah: nyala(0xff2a12, 5), jendelaKapal: nyala(0xffc680, 3), strip: nyala(0xffc67e, 5),
  };

  // 2. ALAT RAKIT -----------------------------------------------------
  // Potongan yang berbahan sama digabung menjadi satu gambar. Letak
  // tekstur dihitung dari posisi, jadi goresannya tidak pernah meregang.
  const bantu = new T.Object3D(), v = new T.Vector3(), nn = new T.Vector3();
  const petaMeter = (geo) => {
    const g = geo.index ? geo.toNonIndexed() : geo;
    const p = g.attributes.position, n = g.attributes.normal, uv = new Float32Array(p.count * 2);
    for (let i = 0; i < p.count; i += 3) {
      // Satu segitiga memakai satu arah supaya tidak robek
      nn.set(0, 0, 0);
      for (let k = 0; k < 3; k++) nn.add(v.fromBufferAttribute(n, i + k));
      const x = Math.abs(nn.x), y = Math.abs(nn.y), z = Math.abs(nn.z);
      for (let k = i; k < i + 3; k++) {
        const a = p.getX(k), b = p.getY(k), c = p.getZ(k);
        uv[k * 2] = y >= x && y >= z ? a : x > z ? c : a;
        uv[k * 2 + 1] = y >= x && y >= z ? c : b;
      }
    }
    g.setAttribute("uv", new T.BufferAttribute(uv, 2));
    return g;
  };
  class Rakit {
    constructor() { this.isi = new Map(); }
    tambah(b, geo, x = 0, y = 0, z = 0, rx = 0, ry = 0, rz = 0, uvAsli = false) {
      bantu.position.set(x, y, z); bantu.rotation.set(rx, ry, rz); bantu.scale.set(1, 1, 1); bantu.updateMatrix();
      const g = geo.index ? geo.toNonIndexed() : geo.clone();
      g.applyMatrix4(bantu.matrix);
      for (const nama of Object.keys(g.attributes)) if (!["position", "normal", "uv"].includes(nama)) g.deleteAttribute(nama);
      if (!uvAsli) petaMeter(g);
      if (!this.isi.has(b)) this.isi.set(b, []);
      this.isi.get(b).push(g);
      return this;
    }
    kotak(b, w, h, d, x, y, z, rx, ry, rz) { return this.tambah(b, new T.BoxGeometry(w, h, d), x, y, z, rx, ry, rz); }
    halus(b, w, h, d, x, y, z, r = 0.03, rx, ry, rz) { return this.tambah(b, new T.RoundedBoxGeometry(w, h, d, 2, Math.min(r, w / 2.01, h / 2.01, d / 2.01)), x, y, z, rx, ry, rz); }
    tabung(b, r, p, x, y, z, rx, ry, rz, r2 = r, n = 20) { return this.tambah(b, new T.CylinderGeometry(r2, r, p, n), x, y, z, rx, ry, rz); }
    // Batang lurus dari titik a ke titik b
    batang(b, r, a, c, n = 8) {
      const p = new T.Vector3(...a), q = new T.Vector3(...c), pj = p.distanceTo(q), g = new T.CylinderGeometry(r, r, pj, n).rotateX(Math.PI / 2);
      bantu.position.copy(p).add(q).multiplyScalar(0.5); bantu.scale.set(1, 1, 1); bantu.up.set(0, 1, 0);
      if (Math.abs(q.x - p.x) + Math.abs(q.z - p.z) < 1e-4) bantu.rotation.set(Math.PI / 2, 0, 0); else bantu.lookAt(q);
      bantu.updateMatrix();
      const h = g.toNonIndexed().applyMatrix4(bantu.matrix);
      petaMeter(h);
      if (!this.isi.has(b)) this.isi.set(b, []);
      this.isi.get(b).push(h);
      return this;
    }
    // Bentuk datar (titik x,y) yang diberi ketebalan dan tepi membulat
    profil(b, titik, tebal, x, y, z, { r = 0.04, ry = 0, rx = 0, rz = 0 } = {}) {
      const s = new T.Shape(titik.map(([a, c]) => new T.Vector2(a, c)));
      const g = new T.ExtrudeGeometry(s, { depth: tebal - r * 2, bevelEnabled: r > 0, bevelSize: r, bevelThickness: r, bevelOffset: -r, bevelSegments: 3 }).translate(0, 0, -(tebal - r * 2) / 2);
      return this.tambah(b, g, x, y, z, rx, ry, rz);
    }
    jadi(induk = dunia, bayang = true) {
      const g = new T.Group();
      for (const [b, daftar] of this.isi) {
        const o = new T.Mesh(T.mergeGeometries(daftar), b), cahaya = b.isMeshBasicMaterial || b.transparent;
        o.castShadow = bayang && !cahaya;
        o.receiveShadow = !cahaya;
        g.add(o);
      }
      induk.add(g);
      return g;
    }
  }

  // Logo: garis di dalam garis lain menjadi lubang
  const bentukLogo = ({ l, t, d }) => {
    const garis = d.split("|").map((s) => s.split(" ").map((p) => p.split(",").map(Number)))
      .filter((g) => g.length > 3).map((g) => g.map(([x, y]) => new T.Vector2((x - l / 2) / l, (t / 2 - y) / l)));
    const didalam = (p, g) => {
      let ya = false;
      for (let i = 0, j = g.length - 1; i < g.length; j = i++)
        if (g[i].y > p.y !== g[j].y > p.y && p.x < (g[j].x - g[i].x) * (p.y - g[i].y) / (g[j].y - g[i].y) + g[i].x) ya = !ya;
      return ya;
    };
    const induk = garis.map((g, i) => garis.findIndex((h, j) => j !== i && didalam(g[0], h)));
    const bentuk = garis.map((g, i) => (induk[i] < 0 ? new T.Shape(g) : null));
    garis.forEach((g, i) => { if (induk[i] >= 0) { if (bentuk[induk[i]]) bentuk[induk[i]].holes.push(new T.Path(g)); else bentuk[i] = new T.Shape(g); } });
    return bentuk.filter(Boolean);
  };
  const LAMBANG = bentukLogo(LOGO.lambang), NAMA = bentukLogo(LOGO.nama);
  const logo = (bentuk, b, lebar, tebal = 0) => {
    const geo = tebal
      ? new T.ExtrudeGeometry(bentuk, { depth: tebal / lebar, bevelEnabled: true, bevelSize: 0.0012, bevelThickness: 0.0016, bevelSegments: 1, curveSegments: 1 })
      : new T.ShapeGeometry(bentuk, 1);
    const o = new T.Mesh(geo, b);
    o.scale.setScalar(lebar);
    o.castShadow = !!tebal;
    return o;
  };
  // Logo di atas gambar, untuk dicat ke permukaan yang bergelombang
  const catLogo = (k, { l, t, d }, cx, cy, s) => {
    k.beginPath();
    for (const g of d.split("|")) g.split(" ").forEach((p, i) => { const [x, y] = p.split(",").map(Number); k[i ? "lineTo" : "moveTo"](cx + (x - l / 2) * s, cy + (y - t / 2) * s); });
    k.fill("evenodd");
  };
  const kanvas = (w, h) => { const c = document.createElement("canvas"); c.width = w; c.height = h; return [c, c.getContext("2d")]; };

  // 3. KAIN -----------------------------------------------------------
  const motifKain = (dasar, motif, corak) => {
    const [c, k] = kanvas(ringan ? 512 : 1024, ringan ? 512 : 1024), z = c.width / 256;
    k.scale(z, z);
    k.fillStyle = dasar; k.fillRect(0, 0, 256, 256);
    k.fillStyle = k.strokeStyle = motif;
    const bunga = LOGO.lambang.d.split("|").filter((_, i) => [1, 2, 3, 4, 7, 8, 10, 11].includes(i));
    const cap = (cx, cy, s) => bunga.forEach((b) => {
      k.beginPath();
      b.split(" ").forEach((p) => { const [x, y] = p.split(",").map(Number); k.lineTo(cx + (x - 249.5) * s, cy + (y - 249.5) * s); });
      k.fill();
    });
    const ketupat = (x, y, s) => { k.beginPath(); k.moveTo(x, y - s); k.lineTo(x + s, y); k.lineTo(x, y + s); k.lineTo(x - s, y); k.fill(); };
    if (corak === 0) {
      cap(64, 64, 0.55); cap(192, 192, 0.55);
      for (const [x, y] of [[192, 64], [64, 192]]) for (const [a, b] of [[0, 0], [22, 0], [-22, 0], [0, 22], [0, -22]]) ketupat(x + a, y + b, 8);
      k.lineWidth = 1.4;
      for (let i = -256; i < 512; i += 128) { k.beginPath(); k.moveTo(i, 0); k.lineTo(i + 256, 256); k.moveTo(i + 256, 0); k.lineTo(i, 256); k.stroke(); }
    } else if (corak === 1) {
      for (let y = 0; y < 256; y += 32) for (let x = 0; x < 256; x += 32) { ketupat(x + 16 + (y / 32 % 2) * 16, y + 16, 6.5); k.fillRect(x + (y / 32 % 2) * 16 - 1, y + 15, 2.4, 2.4); }
      for (const y of [0, 128]) { k.fillRect(0, y + 1, 256, 3); k.fillRect(0, y + 7, 256, 1.2); }
    } else {
      for (let x = 0; x < 256; x += 64) { k.fillRect(x, 0, 2, 256); k.fillRect(x + 5, 0, 0.8, 256); for (let y = 16; y < 256; y += 64) { cap(x + 35, y + 16, 0.2); ketupat(x + 35, y + 48, 5); } }
    }
    const t = tekstur(c, { ulang: 1, warna: true });
    return t;
  };
  const bahanKain = [["#1b2c55", "#d9c79a", 0], ["#5b5722", "#e4d6a6", 1], ["#8f9a35", "#39421a", 2], ["#e5dac2", "#33446b", 1], ["#5c4576", "#dcc6e0", 2], ["#7c3b25", "#e9caa0", 0]].map(([a, b, c]) => {
    const o = bahan(null, 0xffffff, { kasar: 0.88 });
    o.map = motifKain(a, b, c);
    o.normalMap = tekstur(gambar.tenunN, { ulang: 3 });
    o.normalScale.set(0.55, 0.55);
    o.side = T.DoubleSide;
    return o;
  });

  // Pendar di sekitar lampu yang jauh
  const pendar = [];
  const lampu = (x, y, z, besar = 1, w = 0xffb060) => pendar.push([x, y, z, besar, w]);
  const jalanLampu = []; // letak lampu jalan, dipakai untuk cahaya sungguhan

  // Berkas cahaya di udara yang berdebu
  const bahanBerkas = (warna, kuat, tepi = 1.6) => new T.ShaderMaterial({
    transparent: true, depthWrite: false, blending: T.AdditiveBlending, side: T.DoubleSide, uniforms: { w: { value: new T.Color(warna).multiplyScalar(kuat) } },
    vertexShader: "varying float j, s; void main(){ j = uv.y; vec4 p = modelViewMatrix * vec4(position, 1.); vec3 n = normalize(normalMatrix * normal); s = abs(dot(n, normalize(-p.xyz))); gl_Position = projectionMatrix * p; }",
    fragmentShader: `varying float j, s; uniform vec3 w; void main(){ gl_FragColor = vec4(w * pow(clamp(j, 0., 1.), ${tepi.toFixed(1)}) * smoothstep(0., .9, s), 1.); }`,
  });

  // 4. PABRIK ---------------------------------------------------------
  const BAN = 1.27; // tinggi permukaan ban berjalan
  {
    const p = new Rakit();
    p.kotak(B.lantaiPabrik, 34, 0.1, 17, -7.2, 0, -0.5);
    // Garis batas aman di lantai
    for (const z of [1.7, -1.7]) p.kotak(B.kuning, 24, 0.006, 0.1, -2, 0.053, z);
    // Dinding: kolom baja H, bata beton, jendela tinggi
    for (let i = 0; i < 8; i++) {
      const x = -23 + i * 4.6;
      p.kotak(B.bajaGelap, 0.34, 9.4, 0.05, x, 4.7, -6.35).kotak(B.bajaGelap, 0.34, 9.4, 0.05, x, 4.7, -6.65).kotak(B.bajaGelap, 0.05, 9.4, 0.3, x, 4.7, -6.5);
      if (i < 7) {
        p.kotak(B.dinding, 4.6, 2.3, 0.3, x + 2.3, 1.15, -6.9).kotak(B.dinding, 4.6, 1.8, 0.3, x + 2.3, 8.7, -6.9);
        const jendela = new T.MeshBasicMaterial({ color: new T.Color(0x9fb2c9).multiplyScalar(0.62) });
        p.kotak(i === 3 || i === 4 ? nyala(0xffb27a, 0.95) : jendela, 4.2, 5.4, 0.02, x + 2.3, 5.05, -7.0);
        for (let a = 0; a <= 5; a++) p.kotak(B.bajaGelap, 0.06, 5.5, 0.1, x + 0.2 + a * 0.84, 5.05, -6.9);
        for (let b = 0; b <= 6; b++) p.kotak(B.bajaGelap, 4.2, 0.06, 0.1, x + 2.3, 2.35 + b * 0.9, -6.9);
      }
    }
    // Rangka atap dan rel derek gantung
    for (let i = 0; i < 8; i++) {
      const x = -23 + i * 4.6;
      p.kotak(B.bajaGelap, 0.24, 0.14, 14, x, 9.3, -0.5).kotak(B.bajaGelap, 0.18, 0.12, 14, x, 8.1, -0.5);
      for (let k = 0; k < 10; k++) p.batang(B.bajaGelap, 0.035, [x, 8.1, -6.6 + k * 1.3], [x, 9.3, -6.6 + (k + (k % 2 ? 0 : 1)) * 1.3], 6);
    }
    for (const z of [0.55, -0.55]) p.kotak(B.kuning, 32, 0.34, 0.1, -7.2, 6.1, z).kotak(B.kuning, 32, 0.05, 0.3, -7.2, 5.95, z).kotak(B.kuning, 32, 0.05, 0.3, -7.2, 6.27, z);
    // Pipa dan saluran kabel di dinding
    for (const [y, r] of [[7.1, 0.12], [7.45, 0.07], [6.85, 0.05]]) p.batang(B.bajaTerang, r, [-23, y, -6.05], [9, y, -6.05], 12);
    // Rak gulungan kain
    const rol = bahanKain.map((b) => { const o = b.clone(); o.map = b.map.clone(); o.map.repeat.set(1.2, 1.2); o.map.needsUpdate = true; return o; });
    const [ck, kk] = kanvas(256, 256);
    kk.fillStyle = "#d8ccb4"; kk.fillRect(0, 0, 256, 256);
    for (let r = 124; r > 22; r -= 3.1) { kk.strokeStyle = `rgba(60,45,30,${0.25 + acak(r) * 0.4})`; kk.lineWidth = 1.1; kk.beginPath(); kk.arc(128, 128, r, 0, 7); kk.stroke(); }
    kk.fillStyle = "#8a6a45"; kk.beginPath(); kk.arc(128, 128, 22, 0, 7); kk.fill(); kk.fillStyle = "#120d08"; kk.beginPath(); kk.arc(128, 128, 15, 0, 7); kk.fill();
    const ujungRol = bahanKain.map((b, i) => { const o = bahan(null, [0x6a7bb0, 0xa9a45e, 0xc3cd72, 0xffffff, 0xab93c6, 0xc58a70][i], { kasar: 0.95 }); o.map = tekstur(ck, { warna: true }); return o; });
    for (let r = 0; r < 4; r++) {
      const x = -15.5 + r * 5.7;
      for (const s of [-2.62, 2.62]) for (const z of [-3.7, -4.9]) p.kotak(B.bajaGelap, 0.08, 4.9, 0.08, x + s, 2.45, z);
      for (let b = 0; b < 3; b++) {
        const y = 0.55 + b * 1.5;
        p.kotak(B.jingga, 5.3, 0.11, 0.05, x, y, -3.68).kotak(B.jingga, 5.3, 0.11, 0.05, x, y, -4.92).kotak(B.bajaTerang, 5.2, 0.02, 1.2, x, y + 0.06, -4.3);
        for (let k = 0; k < 7; k++) {
          const w = Math.floor(acak(r * 31 + b * 7 + k * 1.7) * 6), a = 0.25 + acak(r + b * 9 + k) * 0.09, zx = -4.2 + acak(k + b * 3 + r) * 0.2;
          p.tambah(rol[w], new T.CylinderGeometry(a, a, 1.35, 28, 1, true), x - 2.2 + k * 0.73, y + 0.08 + a, zx, Math.PI / 2, 0, 0, true);
          p.tambah(ujungRol[w], new T.CircleGeometry(a, 28), x - 2.2 + k * 0.73, y + 0.08 + a, zx + 0.676, 0, 0, 0, true);
        }
      }
    }
    // Ban berjalan: rangka, rol, sabuk karet
    p.halus(B.bajaTerang, 25, 0.24, 0.07, -2.1, BAN - 0.1, 0.92, 0.02).halus(B.bajaTerang, 25, 0.24, 0.07, -2.1, BAN - 0.1, -0.92, 0.02);
    p.kotak(B.kuning, 25, 0.05, 0.012, -2.1, BAN - 0.1, 0.96);
    p.kotak(B.sabuk, 24.9, 0.03, 1.66, -2.1, BAN - 0.02, 0).kotak(B.sabuk, 24.9, 0.02, 1.6, -2.1, BAN - 0.34, 0);
    for (let x = -14.4; x <= 10.3; x += 0.42) p.tabung(B.krom, 0.028, 0.04, x, BAN - 0.05, 0.975, Math.PI / 2, 0, 0, 0.028, 10);
    for (let x = -13.5; x <= 10; x += 2.35) {
      for (const z of [0.86, -0.86]) p.kotak(B.bajaGelap, 0.09, 1.1, 0.09, x, 0.55, z).kotak(B.bajaGelap, 0.22, 0.02, 0.2, x, 0.06, z);
      p.batang(B.bajaGelap, 0.025, [x, 0.3, 0.86], [x, 0.9, -0.86]).kotak(B.bajaGelap, 0.06, 0.06, 1.7, x, 0.42, 0);
      p.tabung(B.bajaTerang, 0.07, 1.62, x + 0.6, BAN - 0.13, 0, Math.PI / 2);
    }
    // Kotak kontrol dan palet berisi kardus
    p.halus(B.bajaTerang, 0.5, 0.75, 0.28, 4.6, 0.95, 1.18, 0.03).halus(B.plastik, 0.34, 0.2, 0.02, 4.6, 1.12, 1.325, 0.01).tabung(B.lampuMerah, 0.028, 0.03, 4.48, 0.86, 1.33, Math.PI / 2).tabung(nyala(0x4dff7a, 3), 0.022, 0.03, 4.6, 0.86, 1.33, Math.PI / 2);
    for (const [x, z, n] of [[-9, -2.7, 3], [3.6, -4.2, 3], [6.8, -4.0, 2]]) {
      for (let k = 0; k < 5; k++) p.kotak(B.kardus, 1.2, 0.03, 0.12, x, 0.2, z - 0.44 + k * 0.22);
      for (const a of [-0.5, 0, 0.5]) p.kotak(B.kardus, 0.1, 0.12, 1, x + a, 0.12, z);
      for (let y = 0; y < n; y++) for (let a = 0; a < 2; a++) for (let b = 0; b < 2; b++)
        p.halus(B.kardus, 0.57, 0.44, 0.47, x - 0.3 + a * 0.6 + acak(y * 4 + a) * 0.02, 0.45 + y * 0.45, z - 0.25 + b * 0.5, 0.012, 0, (acak(x + y * 3 + a * 2 + b) - 0.5) * 0.06).kotak(B.kertas, 0.58, 0.445, 0.05, x - 0.3 + a * 0.6, 0.45 + y * 0.45, z - 0.25 + b * 0.5);
    }
    // Gerbang muat
    p.kotak(B.dinding, 0.4, 9.6, 4.2, 9.75, 4.8, -4.8).kotak(B.dinding, 0.4, 4.0, 6, 9.75, 7.6, 0.2);
    p.kotak(B.kuning, 0.16, 5.6, 0.16, 9.58, 2.8, -2.7).kotak(B.kuning, 0.16, 0.16, 5.6, 9.58, 5.6, 0.1).halus(B.karet, 0.3, 4.6, 0.36, 10.0, 2.5, -1.75, 0.1).halus(B.karet, 0.3, 0.4, 3.9, 10.0, 4.75, 0, 0.1);
    // Lampu industri
    const berkas = bahanBerkas(0xffc98a, 0.085);
    for (let x = -18; x <= 8; x += 4.4) for (const z of [-0.5]) {
      p.tabung(B.plastik, 0.012, 2.4, x, 6.9, z, 0, 0, 0, 0.012, 6);
      p.tambah(B.bajaGelap, new T.LatheGeometry([[0.06, 0.42], [0.1, 0.3], [0.2, 0.22], [0.42, 0.04], [0.45, 0], [0.42, 0.02], [0.19, 0.18]].map(([a, b]) => new T.Vector2(a, b)), 28), x, 5.3, z);
      p.tabung(B.lampuHangat, 0.15, 0.06, x, 5.42, z);
      const b = new T.Mesh(new T.CylinderGeometry(0.4, 1.9, 4.0, 32, 1, true), berkas);
      b.position.set(x, 3.3, z);
      dunia.add(b);
    }
    p.jadi();
  }

  // Kotak kemasan dengan tutup, lambang foil, dan pita
  const S = 1.16, TK = 0.74, TB = 0.018;
  const pitaDari = (titik, lebar, arahLebar) => { // pita lentur mengikuti deretan titik
    const pos = [], n = titik.length;
    for (let i = 0; i < n - 1; i++) {
      const a = titik[i], b = titik[i + 1], w = arahLebar;
      const p = (t, k) => [t[0] + w[0] * lebar / 2 * k, t[1] + w[1] * lebar / 2 * k, t[2] + w[2] * lebar / 2 * k];
      pos.push(...p(a, -1), ...p(b, -1), ...p(b, 1), ...p(a, -1), ...p(b, 1), ...p(a, 1));
    }
    const g = new T.BufferGeometry();
    g.setAttribute("position", new T.Float32BufferAttribute(pos, 3));
    g.computeVertexNormals();
    return petaMeter(g);
  };
  const pitaBolak = B.pita.clone(); pitaBolak.side = T.DoubleSide;
  const buatKotak = (terbuka) => {
    const g = new T.Group();
    const r = new Rakit().halus(B.kertas, S, TB, S, 0, TB / 2, 0, 0.006);
    for (const z of [1, -1]) r.halus(B.kertas, S, TK, TB, 0, TK / 2, z * (S / 2 - TB / 2), 0.007);
    for (const x of [1, -1]) r.halus(B.kertas, TB, TK, S - TB, x * (S / 2 - TB / 2), TK / 2, 0, 0.007);
    r.jadi(g);
    const cap = logo(LAMBANG, B.foil, 0.46, 0.0015);
    cap.position.set(0.1, TK * 0.5, S / 2 + 0.0005);
    g.add(cap);
    g.tutup = [[0, S / 2, 0], [0, -S / 2, 0], [S / 2, 0, 1], [-S / 2, 0, 1]].map(([x, z, sisi]) => {
      const e = new T.Group(), w = sisi ? S / 2 - 0.05 : S - 0.004, d = sisi ? S - 0.04 : S / 2 - 0.002;
      e.position.set(x, TK + (sisi ? 0.001 : TB), z);
      const o = new T.Mesh(petaMeter(new T.RoundedBoxGeometry(w, TB * 0.8, d, 2, 0.006)), B.kertas);
      o.position.set(-Math.sign(x) * w / 2, 0, -Math.sign(z) * d / 2);
      o.castShadow = o.receiveShadow = true;
      e.add(o); g.add(e);
      return { e, sumbu: sisi ? "z" : "x", arah: sisi ? -Math.sign(x) : Math.sign(z) };
    });
    g.pita = [0, 1].map((k) => {
      const q = new T.Group();
      const helai = [[TK / 2 + 0.008, S / 2 + 0.004, TK + 0.016, 0], [TK + TB * 1.9, 0, 0, S + 0.012], [TK / 2 + 0.008, -S / 2 - 0.004, TK + 0.016, 0]].map(([y, z, t, d]) => {
        const o = new T.Mesh(petaMeter(new T.RoundedBoxGeometry(0.072, t || 0.006, d || 0.006, 1, 0.002)), B.pita);
        o.position.set(0, y, z); o.castShadow = o.receiveShadow = true;
        q.add(o);
        return o;
      });
      q.rotation.y = k * Math.PI / 2;
      if (k) q.position.z = -0.26; else q.position.x = -0.36;
      q.helai = helai; g.add(q);
      return q;
    });
    // Simpul pita: dua putaran, dua ujung, satu ikatan
    g.simpul = new T.Group();
    for (const s of [-1, 1]) {
      const t = [];
      for (let i = 0; i <= 26; i++) { const a = i / 26 * Math.PI * 2, r = Math.sin(a / 2); t.push([s * r * r * 0.2, 0.012 + Math.sin(a) * -0.062 * r + r * 0.035, 0]); }
      const o = new T.Mesh(pitaDari(t, 0.07, [0, 0, 1]), pitaBolak); o.rotation.y = 0.5 * s + 0.35;
      const e = [];
      for (let i = 0; i <= 14; i++) { const n = i / 14; e.push([s * n * 0.27, 0.014 + Math.sin(n * 5.5) * 0.012 * (1 - n * 0.4), 0]); }
      const u = new T.Mesh(pitaDari(e, 0.07, [0, 0, 1]), pitaBolak); u.rotation.y = -0.55 * s + 0.35;
      o.castShadow = u.castShadow = true;
      g.simpul.add(o, u);
    }
    const ikat = new T.Mesh(petaMeter(new T.CapsuleGeometry(0.024, 0.045, 6, 14)), B.pita);
    ikat.rotation.set(Math.PI / 2, 0, 0.35); ikat.position.y = 0.026; ikat.castShadow = true;
    g.simpul.add(ikat);
    g.simpul.position.set(-0.36, TK + TB * 2 + 0.004, -0.26);
    g.add(g.simpul);
    const lembut = (n) => n * n * n * (n * (n * 6 - 15) + 10);
    g.aturTutup = (n) => g.tutup.forEach(({ e, sumbu, arah }, i) => {
      const a = lembut(jepit((n - (i < 2 ? 0.36 + (i ? 0.06 : 0) : 0)) / 0.58));
      e.rotation[sumbu] = arah * ((1 - a) * 2.2 - Math.sin(jepit((a - 0.86) / 0.14) * Math.PI) * 0.03);
    });
    g.aturPita = (n) => {
      g.pita.forEach((q, k) => q.helai.forEach((o, i) => {
        const a = jepit((n - k * 0.22) / 0.55 * 3 - i);
        o.visible = a > 0;
        if (i === 1) { o.scale.z = Math.max(a, 0.01); o.position.z = (1 - a) * (S / 2); }
        else { o.scale.y = Math.max(a, 0.01); o.position.y = i ? TK - a * TK / 2 : a * TK / 2; }
      }));
      const b = jepit((n - 0.72) / 0.28);
      g.simpul.visible = b > 0;
      g.simpul.scale.setScalar(Math.max(0.001, 1 - (1 - b) ** 3 + Math.sin(b * Math.PI) * 0.18));
    };
    g.aturTutup(terbuka ? 0 : 1); g.aturPita(terbuka ? 0 : 1);
    dunia.add(g);
    return g;
  };

  // Kain lentur: dihitung per titik, kedua sisinya melipat ke tengah
  const buatKain = (b) => {
    const NX = ringan ? 48 : 84, NZ = ringan ? 14 : 24, LP = 0.92, L = 0.92, geo = new T.PlaneGeometry(1, 1, NX, NZ), P = geo.attributes.position, uv = geo.attributes.uv;
    for (let i = 0; i < uv.count; i++) uv.setXY(i, uv.getX(i) * 3.3, uv.getY(i) * 1.1);
    const o = new T.Mesh(geo, b);
    o.castShadow = o.receiveShadow = true;
    o.frustumCulled = false;
    const tepi = LP / 2, R0 = 0.022;
    o.lipat = (n, t) => {
      const kiri = jepit(n / 0.62), kanan = jepit((n - 0.3) / 0.62), h = (x) => x * x * (3 - 2 * x);
      let k = 0;
      for (let j = 0; j <= NZ; j++) for (let i = 0; i <= NX; i++, k++) {
        const s = (i / NX - 0.5) * LP * 3, z = (j / NZ - 0.5) * L;
        const a = Math.abs(s), sisi = s < 0 ? h(kiri) : h(kanan), lebih = a - tepi;
        let x = a, y = 0;
        if (lebih > 0) {
          // Menggulung mengikuti lingkaran kecil, lalu lurus lagi
          const r = campur(0.5, R0 + (s > 0 ? 0.012 : 0), sisi), sudut = sisi * Math.PI, busur = r * sudut;
          if (busur < 1e-4) x = a;
          else if (lebih < busur) { const q = lebih / r; x = tepi + Math.sin(q) * r; y = (1 - Math.cos(q)) * r; }
          else { const q = lebih - busur; x = tepi + Math.sin(sudut) * r + Math.cos(sudut) * q; y = (1 - Math.cos(sudut)) * r + Math.sin(sudut) * q; }
          y -= (1 - sisi) * lebih * lebih * 0.42;
        }
        const lemas = 1 - sisi * 0.86;
        y += (Math.sin(s * 5.2 + z * 3.1 + t * 2.1) * 0.022 + Math.sin(z * 7.3 - t * 1.7 + s * 2) * 0.016) * lemas + Math.sin(s * 23 + z * 9) * 0.0022 + Math.sin(z * 31 + s * 5) * 0.0016;
        P.setXYZ(k, Math.sign(s) * x, y, z);
      }
      P.needsUpdate = true;
      geo.computeVertexNormals();
    };
    dunia.add(o);
    return o;
  };
  // Lengan penjepit yang menurunkan kain
  const penjepitRakit = new Rakit();
  penjepitRakit.halus(B.bajaTerang, 1.5, 0.09, 0.14, 0, 0.1, 0, 0.02).halus(B.kuning, 0.34, 0.2, 0.26, 0, 0.24, 0, 0.03).tabung(B.krom, 0.032, 5, 0, 2.8, 0).tabung(B.bajaGelap, 0.055, 4, 0, 3.5, 0);
  for (const x of [-0.62, 0.62]) penjepitRakit.halus(B.plastik, 0.1, 0.15, 0.18, x, 0.02, 0, 0.02).tabung(B.karet, 0.045, 0.05, x, -0.06, 0.05).tabung(B.karet, 0.045, 0.05, x, -0.06, -0.05).batang(B.jingga, 0.012, [x, 0.12, 0.07], [0, 0.34, 0.09]);
  const penjepit = penjepitRakit.jadi();

  // 5. KONTAINER ------------------------------------------------------
  const PJ = 6.06, TG = 2.59, LB = 2.44;
  const gelombang = (pj, t, dalam = 0.036, periode = 0.276) => { // dinding baja bergelombang menghadap +z
    const n = Math.round(pj / periode), w = pj / n, pos = [], uv = [], x0 = -pj / 2;
    const pola = [[0, 0], [0.25, 0], [0.5, -1], [0.75, -1], [1, 0]];
    for (let i = 0; i < n; i++) for (let k = 0; k < 4; k++) {
      const [a, za] = pola[k], [b, zb] = pola[k + 1], x1 = x0 + (i + a) * w, x2 = x0 + (i + b) * w, z1 = za * dalam, z2 = zb * dalam;
      pos.push(x1, 0, z1, x2, 0, z2, x2, t, z2, x1, 0, z1, x2, t, z2, x1, t, z1);
      const u = (x) => (x - x0) / pj;
      uv.push(u(x1), 0, u(x2), 0, u(x2), 1, u(x1), 0, u(x2), 1, u(x1), 1);
    }
    const g = new T.BufferGeometry();
    g.setAttribute("position", new T.Float32BufferAttribute(pos, 3));
    g.setAttribute("uv", new T.Float32BufferAttribute(uv, 2));
    g.computeVertexNormals();
    return g;
  };
  const rangkaKontainer = (r, b, ujung) => {
    for (const a of [-1, 1]) for (const c of [-1, 1]) {
      r.kotak(b, 0.15, TG, 0.13, a * (PJ / 2 - 0.075), TG / 2, c * (LB / 2 - 0.065));
      r.kotak(b, PJ, a > 0 ? 0.08 : 0.15, 0.07, 0, a > 0 ? TG - 0.04 : 0.075, c * (LB / 2 - 0.035));
      r.kotak(b, 0.1, 0.12, LB, a * (PJ / 2 - 0.05), c > 0 ? TG - 0.06 : 0.08, 0);
      for (const y of [0.06, TG - 0.06]) r.halus(ujung, 0.19, 0.125, 0.17, a * (PJ / 2 - 0.09), y, c * (LB / 2 - 0.08), 0.015).halus(B.hitamDoff, 0.09, 0.055, 0.176, a * (PJ / 2 - 0.09), y, c * (LB / 2 - 0.08), 0.02);
    }
  };
  const kontainer = new T.Group();
  {
    // Sisi samping: logo dicat langsung di atas dinding yang bergelombang
    const [c, k] = kanvas(ringan ? 1024 : 2048, ringan ? 440 : 880), z = c.width / 2048;
    k.drawImage(gambar.bersih, 0, 0, c.width * 0.62, c.width * 0.62);
    k.drawImage(gambar.bersih, c.width * 0.62, 0, c.width * 0.62, c.width * 0.62);
    k.globalCompositeOperation = "multiply";
    k.fillStyle = "#d29325"; k.fillRect(0, 0, c.width, c.height);
    k.globalCompositeOperation = "source-over";
    k.fillStyle = "#0c0a08"; k.globalAlpha = 0.95;
    catLogo(k, LOGO.lambang, 365 * z, 440 * z, 0.98 * z);
    catLogo(k, LOGO.nama, 1310 * z, 440 * z, 0.96 * z);
    k.globalAlpha = 0.16; k.globalCompositeOperation = "multiply";
    k.drawImage(gambar.baja, -200 * z, -300 * z, c.width, c.width);
    const sisi = bahan(null, 0xffffff, { kasar: 0.46, logam: 0.3 });
    sisi.map = tekstur(c, { warna: true });
    sisi.normalMap = tekstur(gambar.bajaN, { ulang: 2, ulangY: 1 }); sisi.normalScale.set(0.7, 0.7);
    for (const s of [1, -1]) {
      const o = new T.Mesh(gelombang(PJ - 0.26, TG - 0.2), sisi);
      o.position.set(0, 0.13, s * (LB / 2 - 0.02)); o.rotation.y = s < 0 ? Math.PI : 0;
      o.castShadow = o.receiveShadow = true;
      kontainer.add(o);
    }
    const r = new Rakit();
    rangkaKontainer(r, B.emasCat, B.bajaGelap);
    r.tambah(B.emasCat, gelombang(PJ - 0.1, LB - 0.1), 0, TG - 0.02, LB / 2 - 0.05, -Math.PI / 2).tambah(B.emasCat, gelombang(LB - 0.2, TG - 0.2), PJ / 2 - 0.03, 0.12, 0, 0, Math.PI / 2);
    // Bagian dalam
    r.kotak(B.kardus, PJ - 0.1, 0.05, LB - 0.1, 0, 0.15, 0).kotak(B.emasCat, PJ - 0.2, TG - 0.25, 0.01, 0, TG / 2, LB / 2 - 0.075).kotak(B.emasCat, PJ - 0.2, TG - 0.25, 0.01, 0, TG / 2, -LB / 2 + 0.075).kotak(B.emasCat, PJ - 0.2, 0.01, LB - 0.2, 0, TG - 0.08, 0).kotak(B.emasCat, 0.01, TG - 0.25, LB - 0.2, PJ / 2 - 0.09, TG / 2, 0);
    r.jadi(kontainer);
    kontainer.pintu = [1, -1].map((s) => {
      const e = new T.Group(), w = LB / 2 - 0.1, p = new Rakit();
      e.position.set(-PJ / 2 + 0.01, 0, s * (LB / 2 - 0.1));
      p.halus(B.emasCat, 0.05, TG - 0.28, w, 0, TG / 2, -s * w / 2, 0.012);
      for (let i = 0; i < 4; i++) p.halus(B.emasCat, 0.035, 0.34, w - 0.16, -0.03, 0.55 + i * 0.52, -s * w / 2, 0.012);
      for (const a of [0.28, 0.72]) {
        p.batang(B.bajaTerang, 0.018, [-0.075, 0.14, -s * w * a], [-0.075, TG - 0.14, -s * w * a], 10);
        for (const y of [0.2, 0.9, 1.7, TG - 0.2]) p.halus(B.bajaTerang, 0.05, 0.05, 0.1, -0.06, y, -s * w * a, 0.01);
        p.halus(B.bajaTerang, 0.02, 0.035, 0.36, -0.1, 1.12, -s * (w * a - 0.12), 0.01);
      }
      for (let i = 0; i < 4; i++) p.halus(B.bajaGelap, 0.06, 0.12, 0.08, -0.01, 0.35 + i * 0.62, -s * 0.01, 0.01);
      p.kotak(B.karet, 0.03, TG - 0.28, 0.03, -0.02, TG / 2, -s * (w - 0.01));
      p.jadi(e);
      kontainer.add(e);
      return { e, s };
    });
    dunia.add(kontainer);
  }
  // Tumpukan kontainer lain: satu bentuk dipakai berulang dengan warna berbeda
  const geoTumpuk = (() => {
    const r = new Rakit(), x = B.bajaGelap;
    for (const s of [1, -1]) r.tambah(x, gelombang(PJ - 0.26, TG - 0.2), 0, 0.13, s * (LB / 2 - 0.02), 0, s < 0 ? Math.PI : 0).tambah(x, gelombang(LB - 0.2, TG - 0.2), s * (PJ / 2 - 0.03), 0.12, 0, 0, s * Math.PI / 2);
    r.kotak(x, PJ - 0.1, 0.03, LB - 0.1, 0, TG - 0.03, 0);
    for (const a of [-1, 1]) for (const c of [-1, 1]) r.kotak(x, 0.15, TG, 0.13, a * (PJ / 2 - 0.075), TG / 2, c * (LB / 2 - 0.065)).kotak(x, PJ, 0.12, 0.07, 0, a > 0 ? TG - 0.06 : 0.075, c * (LB / 2 - 0.035)).kotak(x, 0.1, 0.12, LB, a * (PJ / 2 - 0.05), c > 0 ? TG - 0.06 : 0.08, 0);
    return T.mergeGeometries([...r.isi.values()][0]);
  })();
  const WARNA_BAJA = [0x274a63, 0x7a2b1f, 0x8a8c8b, 0x2f5a4a, 0x3a3f46, 0x9b5a2a, 0x1f2f4d, 0xb9b4a6, 0x5d1f24];
  const tumpukan = (daftar, induk) => {
    const o = new T.InstancedMesh(geoTumpuk, bahan("baja", 0xffffff, { kasar: 0.72, logam: 0.12, lebar: 4.3 }), daftar.length), w = new T.Color();
    const m4 = new T.Matrix4();
    daftar.forEach(([x, y, z], i) => {
      o.setMatrixAt(i, m4.makeTranslation(x + (acak(i * 3.1) - 0.5) * 0.05, y, z + (acak(i * 5.7) - 0.5) * 0.04));
      o.setColorAt(i, w.set(WARNA_BAJA[Math.floor(acak(i * 7.3 + x * 0.37) * WARNA_BAJA.length)]).multiplyScalar(0.75 + acak(i * 2.9) * 0.4));
    });
    o.castShadow = o.receiveShadow = true;
    o.frustumCulled = false;
    induk.add(o);
  };

  // 6. TRUK -----------------------------------------------------------
  const geoBan = new T.LatheGeometry([[0.3, -0.15], [0.44, -0.165], [0.49, -0.15], [0.515, -0.11], [0.515, 0.11], [0.49, 0.15], [0.44, 0.165], [0.3, 0.15]].map(([a, b]) => new T.Vector2(a, b)), 40).rotateX(Math.PI / 2);
  const velgRakit = (() => { // piringan velg menghadap keluar, dengan mur dan tutup as
    const r = new Rakit(), k = B.krom, putar = (titik) => new T.LatheGeometry(titik.map(([a, b]) => new T.Vector2(a, b)), 36);
    r.tambah(k, putar([[0.31, 0.02], [0.312, 0.13], [0.305, 0.16], [0.288, 0.155], [0.272, 0.1], [0.255, 0.045], [0.235, 0.035], [0.15, 0.075], [0.105, 0.08], [0.095, 0.125], [0.07, 0.14], [0.0001, 0.14]]), 0, 0, 0, Math.PI / 2);
    for (let i = 0; i < 10; i++) { const a = i / 10 * Math.PI * 2; r.tabung(k, 0.015, 0.05, Math.cos(a) * 0.175, Math.sin(a) * 0.175, 0.08, Math.PI / 2, 0, 0, 0.013, 6); }
    for (let i = 0; i < 10; i++) { const a = (i + 0.5) / 10 * Math.PI * 2; r.tambah(k, new T.CircleGeometry(0.021, 12), Math.cos(a) * 0.232, Math.sin(a) * 0.232, 0.044); }
    return T.mergeGeometries([...r.isi.values()][0]);
  })();
  // Kulit kabin: penampang mendatar yang sudutnya membulat, ditumpuk dari
  // bawah ke atas. Kaca, kisi, lampu, dan garis pintu ditempel di kulit yang
  // sama, jadi semuanya ikut melengkung.
  // lapis: [tinggi, ujung depan, setengah lebar, jari-jari sudut]
  // q: letak di sekeliling. 0 belakang kiri, 1-2 sudut, 3 tengah muka, 6 belakang kanan
  const kulit = (lapis, belakang, cembung = 0.09) => {
    const di = (y, k) => {
      let i = 0;
      while (i < lapis.length - 2 && lapis[i + 1][0] < y) i++;
      const a = lapis[i], b = lapis[i + 1], z = lapis[i - 1] || a, e = lapis[i + 2] || b, d = b[0] - a[0], n = jepit((y - a[0]) / d);
      const m1 = z === a ? (b[k] - a[k]) : (b[k] - z[k]) / (b[0] - z[0]) * d, m2 = e === b ? (b[k] - a[k]) : (e[k] - a[k]) / (e[0] - a[0]) * d;
      return (2 * n ** 3 - 3 * n * n + 1) * a[k] + (n ** 3 - 2 * n * n + n) * m1 + (3 * n * n - 2 * n ** 3) * b[k] + (n ** 3 - n * n) * m2;
    };
    const titik = (q, y) => {
      const s = q > 3 ? 6 - q : q, F = di(y, 1), W = di(y, 2), R = di(y, 3), xc = F - cembung - R;
      let x, z;
      if (s <= 1) { x = campur(belakang, xc, s); z = W; }
      else if (s <= 2) { const a = (s - 1) * Math.PI / 2; x = xc + R * Math.sin(a); z = W - R + R * Math.cos(a); }
      else { z = (W - R) * (3 - s); x = xc + R + cembung * (1 - (3 - s) ** 2); }
      return new T.Vector3(x, y, q > 3 ? -z : z);
    };
    const luar = (q, y, d) => {
      const h = 0.004, p = titik(q, y);
      const n = titik(Math.min(6, q + h), y).sub(titik(Math.max(0, q - h), y)).cross(titik(q, y + h).sub(titik(q, y - h))).normalize();
      return p.addScaledVector(n, d);
    };
    // Sepotong kulit. d: jarak dari bodi, t: tebal tepinya
    const potong = (q0, q1, y0, y1, d = 0, t = 0) => {
      const nq = Math.max(2, Math.ceil((q1 - q0) * 9)), bawah = typeof y0 === "function" ? y0 : () => y0, atas = typeof y1 === "function" ? y1 : () => y1;
      const ny = Math.max(1, Math.ceil((atas((q0 + q1) / 2) - bawah((q0 + q1) / 2)) / 0.11)), pos = [], idx = [];
      const P = (i, j, e) => { const q = campur(q0, q1, i / nq); return luar(q, campur(bawah(q), atas(q), j / ny), e); };
      for (let j = 0; j <= ny; j++) for (let i = 0; i <= nq; i++) pos.push(...P(i, j, d));
      for (let j = 0; j < ny; j++) for (let i = 0; i < nq; i++) { const a = j * (nq + 1) + i, b = a + nq + 1; idx.push(a, a + 1, b, a + 1, b + 1, b); }
      if (t) {
        const tepi = [];
        for (let i = 0; i < nq; i++) tepi.push([i, 0]);
        for (let j = 0; j < ny; j++) tepi.push([nq, j]);
        for (let i = nq; i > 0; i--) tepi.push([i, ny]);
        for (let j = ny; j > 0; j--) tepi.push([0, j]);
        tepi.forEach(([i, j], k) => {
          const [u, w] = tepi[(k + 1) % tepi.length], o = pos.length / 3;
          pos.push(...P(i, j, d), ...P(u, w, d), ...P(i, j, d - t), ...P(u, w, d - t));
          idx.push(o, o + 2, o + 1, o + 1, o + 2, o + 3);
        });
      }
      const g = new T.BufferGeometry();
      g.setAttribute("position", new T.Float32BufferAttribute(pos, 3));
      g.setAttribute("uv", new T.Float32BufferAttribute(new Float32Array(pos.length / 3 * 2), 2));
      g.setIndex(idx);
      g.computeVertexNormals();
      return g;
    };
    // Badan tertutup: kulit penuh, dinding belakang, atap, dan alas
    const badan = () => {
      const y0 = lapis[0][0], y1 = lapis.at(-1)[0], ny = 34, pos = [];
      for (let j = 0; j < ny; j++) {
        const a = campur(y0, y1, j / ny), b = campur(y0, y1, (j + 1) / ny), p = titik(0, a), q = titik(6, a), r = titik(0, b), u = titik(6, b);
        pos.push(...q, ...p, ...u, ...p, ...r, ...u);
      }
      for (const [y, arah] of [[y0, -1], [y1, 1]]) for (let i = 0; i < 54; i++) {
        const c = new T.Vector3(belakang, y, 0), p = titik(i / 9, y), q = titik((i + 1) / 9, y);
        pos.push(...c, ...(arah > 0 ? p : q), ...(arah > 0 ? q : p));
      }
      const g = new T.BufferGeometry();
      g.setAttribute("position", new T.Float32BufferAttribute(pos, 3));
      g.setAttribute("uv", new T.Float32BufferAttribute(new Float32Array(pos.length / 3 * 2), 2));
      g.computeVertexNormals();
      return T.mergeGeometries([potong(0, 6, y0, y1).toNonIndexed(), g]);
    };
    return { potong, badan, titik };
  };

  /* Kepala truk tipe kabin di atas mesin, dengan ukuran seperti aslinya:
     gandar depan di bawah pintu, gandar penarik di bawah hidung kontainer,
     dan tangki bahan bakar di ruang kosong di antara keduanya. */
  const RODA = { depan: 5.24, tarik: 1.5, gandeng: [-1.5, -2.6] };
  const rakitTruk = () => {
    const p = new Rakit(), JR = 0.515;
    // Gandengan: rangka baja, kaki penopang, pelindung samping
    for (const z of [0.42, -0.42]) p.kotak(B.bajaGelap, 6.3, 0.2, 0.09, -0.05, 0.95, z).kotak(B.bajaGelap, 6.3, 0.025, 0.2, -0.05, 1.045, z).kotak(B.bajaGelap, 4.1, 0.16, 0.09, -1.15, 0.79, z).kotak(B.bajaGelap, 4.1, 0.025, 0.2, -1.15, 0.71, z);
    for (let x = -3; x < 3.1; x += 1.0) p.kotak(B.bajaGelap, 0.09, 0.08, 2.34, x, 1.09, 0);
    for (const z of [1.17, -1.17]) {
      p.kotak(B.bajaGelap, 6.3, 0.09, 0.05, 0, 1.09, z);
      for (const y of [0.52, 0.72, 0.9]) p.halus(B.bajaTerang, 1.5, 0.1, 0.03, -0.08, y, z, 0.012);
      for (const x of [-0.65, 0.5]) p.kotak(B.bajaGelap, 0.05, 0.6, 0.05, x, 0.8, z * 0.975);
    }
    for (const z of [0.72, -0.72]) p.kotak(B.bajaGelap, 0.12, 0.62, 0.12, 0.42, 0.74, z).kotak(B.bajaTerang, 0.08, 0.3, 0.08, 0.42, 0.42, z).kotak(B.bajaGelap, 0.24, 0.03, 0.24, 0.42, 0.27, z);
    p.halus(B.bajaGelap, 0.1, 0.16, 2.4, -3.18, 0.62, 0, 0.02).halus(B.plastik, 0.06, 0.2, 2.36, -3.17, 0.92, 0, 0.02);
    for (const z of [0.92, -0.92]) p.kotak(B.lampuMerah, 0.02, 0.08, 0.2, -3.205, 0.93, z + 0.1).kotak(nyala(0xff8a1a, 2), 0.02, 0.08, 0.1, -3.205, 0.93, z - 0.12);

    // Rangka kepala truk, piringan gandengan, dan gandar
    for (const z of [0.4, -0.4]) p.kotak(B.hitamDoff, 5.5, 0.2, 0.07, 3.4, 0.76, z);
    p.halus(B.bajaGelap, 0.95, 0.06, 0.86, 1.72, 0.96, 0, 0.02).kotak(B.hitamDoff, 0.5, 0.1, 0.8, 1.72, 0.89, 0);
    for (const x of [RODA.tarik, ...RODA.gandeng, RODA.depan]) p.tabung(B.hitamDoff, 0.075, 1.8, x, JR, 0, Math.PI / 2);
    p.tabung(B.bajaGelap, 0.2, 0.34, RODA.tarik, JR, 0, 0, 0, Math.PI / 2, 0.14, 18);
    p.kotak(B.hitamDoff, 2.2, 0.62, 1.2, 5.2, 0.83, 0); // mesin di bawah kabin

    // Kabin dan bemper
    const K = kulit([[1.13, 6.62, 1.225, 0.30], [1.35, 6.64, 1.235, 0.30], [1.88, 6.63, 1.235, 0.30], [2.05, 6.60, 1.23, 0.30], [3.02, 6.41, 1.195, 0.32], [3.2, 6.36, 1.185, 0.33], [3.44, 6.15, 1.15, 0.35], [3.61, 5.88, 1.09, 0.37], [3.72, 5.5, 1.0, 0.39], [3.77, 5.1, 0.88, 0.4]], 4.18);
    const M = kulit([[0.36, 6.60, 1.19, 0.33], [0.46, 6.67, 1.225, 0.33], [0.95, 6.70, 1.24, 0.33], [1.12, 6.665, 1.235, 0.32]], 5.9);
    const t = (b, k, ...a) => p.tambah(b, k.potong(...a));
    p.tambah(B.cat, K.badan()).tambah(B.cat, M.badan());
    const kiriKanan = (f) => { f((q0, q1) => [q0, q1], 1); f((q0, q1) => [6 - q1, 6 - q0], -1); };
    // Kaca depan dengan bingkai hitam, wiper, dan pelindung matahari
    const lengkung = (y) => (q) => y + 0.05 * ((q - 3) / 1.5) ** 2;
    t(B.hitamDoff, K, 1.3, 4.7, lengkung(1.93), 3.09, 0.004);
    t(B.kaca, K, 1.42, 4.58, lengkung(1.99), 3.04, 0.011, 0.01);
    t(B.plastik, K, 1.75, 4.25, 3.03, 3.17, 0.17, 0.025);
    for (const q of [1.9, 3, 4.1]) { const a = K.titik(q, 3.12); p.kotak(B.plastik, 0.2, 0.03, 0.03, a.x + 0.07, 3.12, a.z); }
    for (const [q0, q1] of [[2.15, 2.75], [3.05, 3.7]]) { const a = K.titik(q0, 2.0), b = K.titik(q1, 2.13); p.batang(B.hitamDoff, 0.012, [a.x + 0.035, 1.97, a.z], [b.x + 0.035, 2.13, b.z], 6); }
    // Muka: kisi bersirip, bilah krom, dan garis panel
    t(B.hitamDoff, K, 2.02, 3.98, 1.17, 1.61, 0.005);
    for (let i = 0; i < 4; i++) t(i === 3 ? B.krom : B.cat, K, 2.06, 3.94, 1.195 + i * 0.118, 1.195 + i * 0.118 + (i === 3 ? 0.032 : 0.066), 0.035, 0.03);
    t(B.hitamDoff, K, 1.0, 5.0, 1.868, 1.88, 0.003);
    kiriKanan((sisi) => t(B.hitamDoff, K, ...sisi(1.98, 1.992), 1.14, 1.87, 0.003));
    // Bemper: lubang udara, lampu utama yang membungkus sudut, bibir bawah
    t(B.hitamDoff, M, 2.2, 3.8, 0.52, 0.84, 0.004);
    for (const y of [0.6, 0.72]) t(B.plastik, M, 2.24, 3.76, y, y + 0.035, 0.02, 0.018);
    t(B.plastik, M, 0.02, 5.98, 0.36, 0.45, 0.012, 0.012);
    t(B.hitamDoff, K, 0.985, 5.015, 1.13, 1.142, 0.004);
    kiriKanan((sisi, s) => {
      t(B.kaca, M, ...sisi(1.18, 2.12), (q) => 0.70 + 0.05 * Math.abs(2 - (q > 3 ? 6 - q : q)), 1.0, 0.012, 0.012);
      for (const [a, b] of [[1.58, 1.72], [1.8, 1.94]]) t(B.krom, M, ...sisi(a - 0.02, b + 0.02), 0.765, 0.9, 0.016, 0.004).tambah(B.lampuDingin, M.potong(...sisi(a, b), 0.785, 0.88, 0.02));
      t(B.strip, M, ...sisi(1.24, 2.06), 0.955, 0.972, 0.018);
      t(nyala(0xff8a1a, 1.4), M, ...sisi(1.24, 1.36), 0.8, 0.9, 0.018);
      t(B.kaca, M, ...sisi(2.0, 2.15), 0.54, 0.62, 0.01, 0.01).tambah(B.lampuRedup, M.potong(...sisi(2.04, 2.11), 0.56, 0.6, 0.014));
      // Dua anak tangga di depan roda
      for (const y of [0.5, 0.79]) t(B.hitamDoff, M, ...sisi(0.06, 0.96), y, y + 0.19, 0.004).tambah(B.bajaTerang, M.potong(...sisi(0.1, 0.92), y, y + 0.03, 0.02, 0.02));
      // Pintu: kaca, celah, gagang, engsel, garis emas
      const bawahKaca = (q) => { const u = q > 3 ? 6 - q : q; return 2.13 - 0.13 * jepit((u - 0.62) / 0.28); };
      t(B.hitamDoff, K, ...sisi(0.4, 0.955), (q) => bawahKaca(q) - 0.035, 3.0, 0.003).tambah(B.kaca, K.potong(...sisi(0.425, 0.935), bawahKaca, 2.965, 0.008, 0.006));
      for (const [q0, q1, a, b] of [[0.372, 0.379, 1.2, 3.07], [0.972, 0.979, 1.2, 3.07], [0.372, 0.979, 1.2, 1.212], [0.372, 0.979, 3.06, 3.072]]) t(B.hitamDoff, K, ...sisi(q0, q1), a, b, 0.003);
      t(B.hitamDoff, K, ...sisi(0.41, 0.5), 1.74, 1.86, 0.003).tambah(B.plastik, K.potong(...sisi(0.415, 0.495), 1.79, 1.83, 0.03, 0.02));
      t(B.emas, K, ...sisi(0.0, 0.985), 1.52, 1.56, 0.003).tambah(B.emas, K.potong(...sisi(0.0, 0.985), 1.47, 1.482, 0.003));
      // Spion besar di lengan dua batang
      p.halus(B.plastik, 0.13, 0.56, 0.24, 6.34, 2.56, s * 1.5, 0.055).halus(B.plastik, 0.13, 0.25, 0.24, 6.34, 2.12, s * 1.5, 0.05).kotak(B.krom, 0.006, 0.46, 0.18, 6.272, 2.56, s * 1.5).kotak(B.krom, 0.006, 0.18, 0.18, 6.272, 2.12, s * 1.5);
      p.batang(B.plastik, 0.022, [6.18, 2.96, s * 1.17], [6.34, 2.8, s * 1.45]).batang(B.plastik, 0.022, [6.26, 2.03, s * 1.2], [6.34, 2.1, s * 1.42]);
      // Sayap angin di belakang kabin
      p.profil(B.cat, [[0, 0], [0.5, 0], [0.5, 2.42], [0.42, 2.5], [0.06, 2.42], [0, 2.3]], 0.05, 3.7, 1.16, s * 1.19, { r: 0.018 });
      // Kotak alat di belakang roda depan, lalu sepatbor yang membungkus roda
      p.halus(B.plastik, 0.36, 0.5, 0.42, 4.36, 0.84, s * 1.0, 0.04);
      const busur = (a0, a1, r0, r1) => { const u = [], n = 14; for (let i = 0; i <= n; i++) { const a = campur(a0, a1, i / n); u.push([Math.cos(a) * r1, Math.sin(a) * r1]); } for (let i = n; i >= 0; i--) { const a = campur(a0, a1, i / n); u.push([Math.cos(a) * r0, Math.sin(a) * r0]); } return u; };
      p.profil(B.plastik, busur(0.05, Math.PI - 0.05, 0.585, 0.635), 0.46, RODA.depan, JR, s * 1.0, { r: 0.008 });
      for (const x of [RODA.tarik, ...RODA.gandeng]) {
        if (x !== RODA.gandeng[1]) p.profil(B.plastik, busur(0.12, 0.8, 0.565, 0.59), 0.56, x, JR, s * 0.88, { r: 0.006 });
        if (x !== RODA.gandeng[0]) p.profil(B.plastik, busur(Math.PI - 0.8, Math.PI - 0.12, 0.565, 0.59), 0.56, x, JR, s * 0.88, { r: 0.006 });
      }
      // Tangki aluminium dengan sabuk baja, di antara dua gandar
      p.halus(B.krom, 1.42, 0.6, 0.5, 3.16, 0.7, s * 0.95, 0.15).tabung(B.plastik, 0.055, 0.05, 3.6, 1.015, s * 1.0);
      for (const x of [2.72, 3.52]) p.halus(B.bajaGelap, 0.06, 0.63, 0.53, x, 0.7, s * 0.95, 0.03);
      for (const x of [2.72, 3.52]) p.kotak(B.hitamDoff, 0.07, 0.1, 0.5, x, 0.82, s * 0.62);
    });
    for (let i = 0; i < 5; i++) { const q = 2.0 + i * 0.5; t(B.lampuPutih, K, q - 0.05, q + 0.05, 3.27, 3.3, 0.014, 0.012); }
    // Pipa udara di belakang kabin dan slang rem ke gandengan
    p.halus(B.plastik, 0.2, 2.3, 0.34, 4.05, 2.3, 0.62, 0.05).halus(B.plastik, 0.24, 0.42, 0.42, 4.03, 3.3, 0.62, 0.05);
    for (const z of [-0.2, 0, 0.2]) p.tambah(z ? B.merah : B.plastik, new T.TubeGeometry(new T.CatmullRomCurve3([[4.16, 1.9, z], [3.85, 1.45, z * 1.3], [3.45, 1.4, z * 1.4], [3.05, 1.6, z]].map((a) => new T.Vector3(...a))), 24, 0.016, 7), 0, 0, 0);
    return p;
  };
  const buatTruk = () => {
    const g = new T.Group();
    rakitTruk().jadi(g);
    for (const s of [1, -1]) {
      const c = logo(LAMBANG, B.emas, 0.36);
      c.position.set(4.57, 1.95, s * 1.243);
      if (s < 0) c.rotation.y = Math.PI;
      g.add(c);
    }
    const muka = logo(LAMBANG, B.emas, 0.21); // lambang di tengah muka
    muka.position.set(6.648, 1.74, 0); muka.rotation.y = Math.PI / 2;
    g.add(muka);
    // [gandar, jarak roda dari tengah]. Selain gandar depan, rodanya ganda.
    const as = [[RODA.depan, 1.04], ...[RODA.tarik, ...RODA.gandeng].flatMap((x) => [[x, 1.03], [x, 0.69]])], N = as.length * 2;
    const roda = new T.InstancedMesh(geoBan, B.karet, N), velg = new T.InstancedMesh(velgRakit, B.krom, N);
    roda.castShadow = roda.receiveShadow = velg.receiveShadow = true;
    roda.frustumCulled = velg.frustumCulled = false;
    g.add(roda, velg);
    g.putarRoda = (jarak) => {
      let i = 0;
      for (const [x, z] of as) for (const s of [-1, 1]) {
        bantu.position.set(x, 0.515, s * z); bantu.rotation.set(0, s < 0 ? Math.PI : 0, (s < 0 ? 1 : -1) * jarak / 0.515); bantu.scale.set(1, 1, 1); bantu.updateMatrix();
        roda.setMatrixAt(i, bantu.matrix); velg.setMatrixAt(i++, bantu.matrix);
      }
      roda.instanceMatrix.needsUpdate = velg.instanceMatrix.needsUpdate = true;
    };
    g.sorot = [];
    for (const z of [1.0, -1.0]) {
      const s = new T.Mesh(new T.CylinderGeometry(0.1, 1.9, 11, 28, 1, true).translate(0, -5.5, 0), bahanBerkas(0xdfe8ff, 0.006, 3.4));
      s.rotation.z = Math.PI / 2 + 0.055; s.position.set(6.66, 0.84, z);
      g.add(s); g.sorot.push(s);
    }
    dunia.add(g);
    return g;
  };

  // 7. DEREK PELABUHAN ------------------------------------------------
  const pagar = (r, b, titik, t = 1.05) => { // pagar pengaman
    for (let i = 0; i < titik.length - 1; i++) {
      const a = titik[i], c = titik[i + 1], n = Math.max(1, Math.round(Math.hypot(c[0] - a[0], c[1] - a[1], c[2] - a[2]) / 1.5));
      for (const h of [t, t * 0.55]) r.batang(b, 0.022, [a[0], a[1] + h, a[2]], [c[0], c[1] + h, c[2]], 5);
      for (let k = 0; k <= n; k++) { const f = k / n; r.kotak(b, 0.045, t, 0.045, campur(a[0], c[0], f), campur(a[1], c[1], f) + t / 2, campur(a[2], c[2], f)); }
    }
  };
  const buatDerek = (x, utuh = true) => {
    const g = new T.Group(), p = new Rakit(), D = B.derek;
    for (const a of [-5.2, 5.2]) {
      for (const z of [5.4, -5.4]) {
        p.halus(D, 0.95, 13.2, 1.05, a, 7.6, z, 0.06);
        // Bogi roda di atas rel
        p.halus(D, 4.2, 0.55, 0.7, a, 1.25, z, 0.06);
        for (const k of [-1.45, -0.5, 0.5, 1.45]) p.tabung(B.bajaGelap, 0.34, 0.24, a + k, 0.36, z, Math.PI / 2, 0, 0, 0.34, 22).halus(B.kuning, 0.75, 0.4, 0.5, a + k, 0.78, z, 0.04);
        p.kotak(B.kuning, 0.98, 0.3, 1.08, a, 2.2, z).kotak(B.hitamDoff, 0.985, 0.16, 1.085, a, 2.5, z).kotak(B.kuning, 0.98, 0.16, 1.08, a, 2.75, z);
      }
      p.halus(D, 0.8, 1.0, 10.8, a, 6.4, 0, 0.05).halus(D, 0.95, 1.1, 12.2, a, 13.9, 0, 0.05);
      p.batang(D, 0.2, [a, 6.9, 4.9], [a, 13.4, -4.9], 14);
      p.halus(D, 0.55, 9.6, 0.6, a * 0.62, 18.8, -5.2, 0.05, 0, 0, a > 0 ? 0.24 : -0.24);
    }
    for (const z of [5.4, -5.4]) p.halus(D, 11.2, 1.15, 0.95, 0, 13.9, z, 0.06);
    p.halus(D, 4.4, 0.6, 0.6, 0, 23.3, -5.2, 0.05);
    // Lengan ganda dengan rangka segitiga
    for (const a of [-1.7, 1.7]) {
      p.halus(D, 0.5, 1.1, 40, a, 15.2, -9.5, 0.04).kotak(B.bajaGelap, 0.16, 0.08, 40, a * 0.8, 14.62, -9.5);
      for (let z = 9; z > -28; z -= 3) p.batang(D, 0.05, [a, 15.7, z], [a, 16.9, z - 1.5], 6).batang(D, 0.05, [a, 16.9, z - 1.5], [a, 15.7, z - 3], 6);
      p.batang(D, 0.08, [a, 16.9, 8], [a, 16.9, -28], 8);
      p.batang(B.bajaTerang, 0.05, [a * 0.9, 23.2, -5.2], [a, 16.6, -26.5], 6).batang(B.bajaTerang, 0.05, [a * 0.9, 23.2, -5.2], [a, 16.6, -15.5], 6).batang(B.bajaTerang, 0.05, [a * 0.9, 23.2, -5.2], [a, 16.2, 8.6], 6);
      for (let i = 0; i < 3; i++) p.kotak(i % 2 ? B.derekPutih : B.merah, 0.52, 1.12, 1.1, a, 15.2, -26.2 - i * 1.1);
    }
    for (let z = 8.4; z > -29; z -= 3.4) p.halus(D, 3.4, 0.3, 0.22, 0, 15.5, z, 0.02);
    // Rumah mesin, tangga, pagar, lampu
    p.halus(B.derekPutih, 4.6, 2.5, 5.4, 0, 17.4, 5.6, 0.06).halus(B.bajaGelap, 4.8, 0.14, 5.6, 0, 18.7, 5.6, 0.03);
    for (const a of [-1.2, 0, 1.2]) p.kotak(B.kaca, 0.8, 0.6, 0.02, a, 17.8, 8.31);
    if (utuh) {
      pagar(p, B.kuning, [[-5.6, 14.45, 6.1], [5.6, 14.45, 6.1]]); pagar(p, B.kuning, [[-5.6, 6.95, 5.5], [-5.6, 6.95, -5.5]]);
      // Tangga bersusun yang menempel di kaki derek sisi laut, dari tanah ke atas
      const ZT = -5.4, TT = 3.5;
      for (let i = 0; i < 4; i++) {
        const y0 = 0.1 + i * TT, s = i % 2 ? -1 : 1;
        for (const x of [6.1, 6.9]) p.batang(B.kuning, 0.05, [x, y0, s * -1.7 + ZT], [x, y0 + TT, s * 1.7 + ZT], 6);
        for (let k = 0; k < 12; k++) p.kotak(B.bajaTerang, 0.8, 0.03, 0.22, 6.5, y0 + (k + 0.5) * TT / 12, campur(s * -1.7, s * 1.7, (k + 0.5) / 12) + ZT);
        p.kotak(B.bajaTerang, 1.5, 0.05, 1, 6.3, y0 + TT, s * 2.0 + ZT);
      }
    }
    const berkas = bahanBerkas(0xffdcae, 0.05);
    for (const [a, z] of [[-3.6, -5.95], [0, -5.95], [3.6, -5.95], [-3.6, 5.0], [3.6, 5.0]]) {
      p.halus(B.bajaGelap, 0.6, 0.16, 0.3, a, 13.22, z, 0.03).kotak(B.lampuPutih, 0.5, 0.02, 0.22, a, 13.13, z);
      if (utuh && !ringan) { const o = new T.Mesh(new T.CylinderGeometry(0.25, 3.4, 12.6, 26, 1, true), berkas); o.position.set(a, 6.8, z); g.add(o); }
      lampu(x + a, 13.05, z, 1.5, 0xffd9a0);
    }
    p.kotak(B.lampuMerah, 0.22, 0.22, 0.22, 0, 23.8, -5.2); lampu(x, 23.8, -5.2, 0.9, 0xff3018);
    p.jadi(g);
    g.gerobak = new Rakit().halus(B.kuning, 3.4, 0.5, 2.6, 0, 14.3, 0, 0.05).tabung(B.bajaGelap, 0.42, 1.4, 0, 14.75, 0.4, 0, 0, Math.PI / 2).tabung(B.bajaGelap, 0.42, 1.4, 0, 14.75, -0.5, 0, 0, Math.PI / 2)
      .halus(B.derekPutih, 1.5, 1.7, 1.7, 2.5, 13.05, 0.4, 0.08).halus(B.kaca, 1.3, 0.95, 1.74, 2.5, 13.2, 0.4, 0.06).kotak(B.jendelaKapal, 0.9, 0.04, 0.9, 2.5, 13.75, 0.4).jadi(g);
    g.tali = [-1, 1].flatMap((a) => [-1, 1].map((b) => {
      const o = new T.Mesh(new T.CylinderGeometry(0.022, 0.022, 1, 7), B.bajaTerang);
      o.userData = { a, b }; g.add(o);
      return o;
    }));
    const r = new Rakit().halus(B.kuning, 5.5, 0.26, 0.34, 0, 0.24, 0.42, 0.03).halus(B.kuning, 5.5, 0.26, 0.34, 0, 0.24, -0.42, 0.03).halus(B.kuning, 1.9, 0.5, 1.5, 0, 0.5, 0, 0.05).halus(B.bajaGelap, 0.9, 0.5, 0.9, 0, 0.9, 0, 0.05);
    for (const a of [-1, 1]) { r.halus(B.kuning, 0.3, 0.26, 2.42, a * 2.85, 0.2, 0, 0.03); for (const b of [-1, 1]) r.halus(B.bajaGelap, 0.2, 0.34, 0.16, a * 2.88, 0.06, b * 1.14, 0.02).tabung(B.bajaTerang, 0.16, 0.1, a * 0.95, 0.85, b * 0.6, Math.PI / 2); }
    g.palang = r.jadi(g);
    g.atur = (y, z) => { // y = atap kontainer
      g.gerobak.position.z = z;
      g.palang.position.set(0, y, z);
      const pjg = 14.1 - y - 0.9;
      g.tali.forEach((o) => { o.scale.y = pjg; o.position.set(o.userData.a * 0.95, y + 0.9 + pjg / 2, z + o.userData.b * 0.6); });
    };
    g.position.x = x;
    dunia.add(g);
    return g;
  };

  // 8. KAPAL ----------------------------------------------------------
  const buatKapal = (Z_SLOT_LOKAL) => {
    const kapal = new T.Group(), DEK = 1.55;
    // Irisan lambung dari buritan ke haluan: x, setengah lebar atas, bawah, tinggi
    const iris = [[-21, 4.0, 2.6, 2.4], [-19, 4.55, 3.7, 2.3], [-15, 4.75, 4.4, 2.0], [0, 4.75, 4.5, 1.95], [9, 4.7, 4.1, 2.0], [14, 4.2, 2.9, 2.4], [18, 3.0, 1.35, 3.2], [21, 1.55, 0.45, 4.1], [23.6, 0.12, 0.06, 4.9]];
    const LAP = 7;
    const lambung = (n0, n1, b, tebal = 0) => {
      const pos = [], tepi = (i, n) => {
        const [x, a, c, atas] = iris[i], y = campur(-2.2, atas, n), l = campur(c, a, n ** 0.75) + tebal;
        return [x + (i >= 6 ? (n - 1) * (i - 5) * 1.05 : 0), y, l];
      };
      const segi = (p, q, r, s) => pos.push(...p, ...q, ...r, ...p, ...r, ...s);
      for (let k = 0; k < LAP; k++) {
        const y0 = campur(n0, n1, k / LAP), y1 = campur(n0, n1, (k + 1) / LAP);
        for (let i = 0; i < iris.length - 1; i++) for (const z of [1, -1]) {
          const t = (j, n) => { const [x, y, l] = tepi(j, n); return [x, y, l * z]; };
          const [p, q, r, s] = [t(i, y0), t(i + 1, y0), t(i + 1, y1), t(i, y1)];
          z > 0 ? segi(p, q, r, s) : segi(q, p, s, r);
        }
        const b0 = (z, n) => { const [x, y, l] = tepi(0, n); return [x, y, l * z]; };
        segi(b0(-1, y0), b0(1, y0), b0(1, y1), b0(-1, y1));
      }
      const g = new T.BufferGeometry();
      g.setAttribute("position", new T.Float32BufferAttribute(pos, 3));
      // Titik yang berimpit memakai arah rata-rata, jadi lambungnya mulus
      g.computeVertexNormals();
      const N = g.attributes.normal, P = g.attributes.position, peta = new Map(), kunci = (i) => `${P.getX(i).toFixed(2)},${P.getY(i).toFixed(2)},${P.getZ(i).toFixed(2)}`;
      for (let i = 0; i < P.count; i++) { const q = kunci(i); if (!peta.has(q)) peta.set(q, new T.Vector3()); peta.get(q).add(v.fromBufferAttribute(N, i)); }
      for (let i = 0; i < P.count; i++) { v.copy(peta.get(kunci(i))).normalize(); if (v.dot(nn.fromBufferAttribute(N, i)) > 0.6) N.setXYZ(i, v.x, v.y, v.z); }
      const o = new T.Mesh(petaMeter(g), b);
      o.castShadow = o.receiveShadow = true;
      kapal.add(o);
    };
    lambung(0.0, 0.28, B.merah); lambung(0.28, 0.305, B.putihKapal, 0.008); lambung(0.305, 0.955, B.lambung); lambung(0.955, 1, B.emasCat, 0.03);
    const dek = new T.Mesh(petaMeter(new T.ShapeGeometry(new T.Shape([...iris.map(([x, a]) => new T.Vector2(x, a - 0.1)), ...[...iris].reverse().map(([x, a]) => new T.Vector2(x, -a + 0.1))])).rotateX(-Math.PI / 2).toNonIndexed()), B.geladak);
    dek.position.y = DEK; dek.receiveShadow = true;
    kapal.add(dek);
    const p = new Rakit(), P = B.putihKapal;
    // Anjungan
    p.halus(P, 4.4, 7.2, 8.0, -16.9, DEK + 3.6, 0, 0.12).halus(P, 4.9, 0.18, 9.3, -16.8, DEK + 7.2, 0, 0.05).halus(P, 3.9, 1.7, 7.6, -16.7, DEK + 8.1, 0, 0.12).halus(P, 4.6, 0.16, 9.9, -16.6, DEK + 9.0, 0, 0.05);
    p.halus(B.kaca, 3.95, 0.72, 7.66, -16.66, DEK + 8.35, 0, 0.05);
    for (let i = 0; i < 9; i++) p.kotak(P, 4.0, 0.74, 0.07, -16.64, DEK + 8.35, -3.6 + i * 0.9);
    for (let a = 0; a < 4; a++) {
      p.halus(P, 4.7, 0.09, 8.3, -16.85, DEK + 1.75 * (a + 1) - 0.05, 0, 0.03);
      for (let b = 0; b < 7; b++) p.halus(acak(a * 7 + b) > 0.45 ? B.jendelaKapal : B.kaca, 0.03, 0.52, 0.42, -14.69, DEK + 0.95 + a * 1.75, -3.2 + b * 1.07, 0.02);
      for (let b = 0; b < 4; b++) for (const s of [1, -1]) p.halus(acak(a * 5 + b + s * 9 + 30) > 0.5 ? B.jendelaKapal : B.kaca, 0.42, 0.52, 0.03, -18.4 + b * 0.98, DEK + 0.95 + a * 1.75, s * 4.005, 0.02);
      if (a) pagar(p, P, [[-14.6, DEK + 1.75 * a, 4.3], [-19.1, DEK + 1.75 * a, 4.3]], 0.95);
    }
    // Sekoci, cerobong, tiang radar
    p.tambah(B.jingga, new T.CapsuleGeometry(0.62, 2.0, 8, 22), -17.4, DEK + 4.6, 4.75, 0, 0, Math.PI / 2).halus(B.kaca, 0.9, 0.24, 1.1, -17.0, DEK + 5.08, 4.75, 0.05);
    for (const x of [-18.6, -16.2]) p.batang(P, 0.07, [x, DEK + 3.6, 4.05], [x, DEK + 6.1, 4.9]).batang(P, 0.05, [x, DEK + 6.1, 4.9], [x, DEK + 5.2, 4.75]);
    p.halus(B.emasCat, 2.0, 3.2, 2.7, -19.6, DEK + 9.0, 0, 0.25).halus(B.hitamDoff, 2.1, 0.5, 2.8, -19.6, DEK + 10.6, 0, 0.2);
    for (const z of [-0.6, 0, 0.6]) p.tabung(B.bajaGelap, 0.18, 0.9, -19.6, DEK + 11, z);
    p.tabung(P, 0.09, 4.4, -16.2, DEK + 11.2, 0, 0, 0, 0, 0.05).kotak(P, 0.1, 0.1, 2.6, -16.2, DEK + 11.9, 0).halus(P, 0.24, 0.16, 2.0, -16.1, DEK + 12.7, 0, 0.05).tambah(P, new T.SphereGeometry(0.42, 20, 14), -17.6, DEK + 9.6, 2.6).tambah(P, new T.SphereGeometry(0.3, 20, 14), -17.6, DEK + 9.5, -2.6);
    // Haluan: tiang lampu, pagar, jangkar, pemecah ombak
    p.tabung(P, 0.13, 5.4, 19.4, 5.6, 0, 0, 0, 0, 0.07).kotak(B.lampuPutih, 0.18, 0.18, 0.18, 19.4, 8.4, 0).kotak(P, 0.12, 1.3, 7.4, 14.6, DEK + 0.65, 0).tabung(B.bajaGelap, 0.3, 1.4, 17, DEK + 0.75, 0.9, Math.PI / 2).tabung(B.bajaGelap, 0.3, 1.4, 17, DEK + 0.75, -0.9, Math.PI / 2);
    for (const s of [1, -1]) {
      pagar(p, P, iris.slice(0, 6).map(([x, a, , t]) => [x, t - 0.05, s * (a - 0.12)]), 0.9);
      p.halus(B.bajaGelap, 0.8, 0.9, 0.3, 17.4, 1.6, s * 2.72, 0.1, 0.35 * s);
      // Tiang pengikat muatan
      for (const x of [-9.6, -3.2, 3.2, 9.6]) p.kotak(B.bajaGelap, 0.22, 2.7, 0.18, x, DEK + 1.35, s * 4.3);
    }
    p.jadi(kapal);
    const cap = logo(LAMBANG, B.tinta, 1.7); cap.position.set(-19.6, DEK + 9.0, 1.36);
    const nama = logo(NAMA, B.emas, 8.6, 0.03); nama.position.set(11.4, 1.28, 4.56); nama.rotation.y = 0.045; nama.rotation.x = -0.05;
    nama.position.set(2, 1.15, 4.735); nama.rotation.set(-0.03, 0, 0);
    kapal.add(cap, nama);
    const d = [];
    for (let i = -1; i <= 1; i++) for (const z of [3.72, 1.24, -1.24, -3.72]) for (let k = 0; k < 4; k++) {
      if (i === 0 && z === 3.72 && k > 0) continue; // tempat kontainer emas
      if (k > (z > 3 ? 1 : z > 0 ? 2 : 3) - (i === 1 ? 1 : 0)) continue;
      d.push([i * 6.4, DEK + 0.12 + k * 2.6, z]);
    }
    for (const [z, k] of [[3.72, 0], [1.24, 0], [-1.24, 0], [-1.24, 1], [-3.72, 0], [-3.72, 1]]) d.push([-12.0 + 0.0, DEK + 0.12 + k * 2.6, z]);
    tumpukan(d.filter(([x]) => x > -11 || true).map(([x, y, z]) => [x === -12 ? -11.2 - 0.0 : x, y, z]).filter(([x]) => x !== -11.2), kapal);
    kapal.position.z = -14;
    dunia.add(kapal);
    kapal.slot = { y: DEK + 0.12 + 2.6, z: 3.72 };
    return kapal;
  };

  // 9. LAUT DAN LANGIT ------------------------------------------------
  const SANDI_LANGIT = "vec3 langitDi(vec3 a, float lod){ float u = atan(a.x, -a.z) / 6.2831853 + .5 + putar; vec3 c = textureLod(tLangit, vec2(u, 1. - acos(clamp(a.y, 0., 1.)) / 1.5707963 * .996), lod).rgb; return pow(c, vec3(2.4)) * 6.; }";
  const gLangit = tekstur(gambar.langit);
  gLangit.wrapT = T.ClampToEdgeWrapping; gLangit.repeat.set(1, 1);
  const cakrawala = { tLangit: { value: gLangit }, putar: { value: 0.085 }, senja: { value: 1 }, malam: { value: 0 }, surya: { value: new T.Vector3() }, kabut: { value: new T.Color() } };
  const WARNA_SURYA = `vec3 warnaLangit(vec3 a, float lod){
      vec3 c = langitDi(vec3(a.x, max(a.y, .0), a.z), lod);
      float s = max(dot(a, surya), 0.);
      vec3 h = c * c * .42 + c * .46 + vec3(1., .40, .10) * (pow(s, 18.) * .75 + pow(s, 220.) * 3.0);
      h += vec3(1., .55, .22) * smoothstep(.99955, .99972, s) * 26.;
      h = mix(h, kabut, exp(-max(a.y, 0.) * 15.) * .6);
      vec3 b = vec3(.012, .020, .046) + c * vec3(.035, .05, .085) + vec3(.10, .055, .03) * exp(-max(a.y, 0.) * 7.);
      return mix(h, b, malam) * senja;
    }`;
  const langit = new T.Mesh(new T.SphereGeometry(420, 48, 24), new T.ShaderMaterial({
    side: T.BackSide, depthWrite: false, fog: false, uniforms: cakrawala,
    vertexShader: "varying vec3 a; void main(){ a = position; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.); }",
    fragmentShader: `varying vec3 a; uniform sampler2D tLangit; uniform float putar, senja, malam; uniform vec3 surya, kabut; ${SANDI_LANGIT} ${WARNA_SURYA}
      void main(){ gl_FragColor = vec4(warnaLangit(normalize(a), 0.), 1.); }`,
  }));
  langit.renderOrder = -10; langit.frustumCulled = false;
  dunia.add(langit);

  const uLaut = { ...cakrawala, tN: { value: tekstur(gambar.ombakN) }, tB: { value: tekstur(gambar.buih) }, waktu: { value: 0 }, kapal: { value: 0 }, laju: { value: 0 }, lampuKapal: { value: 1 } };
  const laut = new T.Mesh(new T.PlaneGeometry(520, 460, ringan ? 130 : 220, ringan ? 110 : 200).rotateX(-Math.PI / 2), new T.ShaderMaterial({
    fog: false, uniforms: uLaut,
    vertexShader: `uniform float waktu; varying vec3 p; varying float puncak;
      vec3 ge(vec2 q, vec2 d, float l, float a, float s){ float k = 6.2831853 / l, f = k * dot(d, q) - s * sqrt(9.81 * k) * waktu; return vec3(d.x * a * cos(f), a * sin(f), d.y * a * cos(f)); }
      void main(){
        vec4 w = modelMatrix * vec4(position, 1.); vec2 q = w.xz;
        vec3 o = ge(q, normalize(vec2(1., .35)), 23., .26, 1.) + ge(q, normalize(vec2(.7, -.6)), 13., .15, 1.) + ge(q, normalize(vec2(.3, 1.)), 7.3, .085, 1.) + ge(q, normalize(vec2(1., -.1)), 4.1, .045, 1.1);
        w.xyz += o; puncak = o.y; p = w.xyz; gl_Position = projectionMatrix * viewMatrix * w;
      }`,
    fragmentShader: `uniform sampler2D tLangit, tN, tB; uniform float waktu, kapal, laju, putar, senja, malam; uniform vec3 surya, kabut; varying vec3 p; varying float puncak;
      ${SANDI_LANGIT} ${WARNA_SURYA}
      vec3 nn(vec2 u){ return texture2D(tN, u).xyz * 2. - 1.; }
      void main(){
        vec3 V = cameraPosition - p; float jauh = length(V); V /= jauh;
        vec2 q = p.xz;
        vec3 n = nn(q * .031 + waktu * vec2(.010, .004)) + nn(q.yx * .077 - waktu * vec2(.013, .009)) * .9 + nn(q * .21 + waktu * vec2(-.022, .031)) * .7 * exp(-jauh * .02);
        // Jejak dan gelombang haluan kapal
        vec2 r = q - vec2(kapal, -14.); float mundur = max(0., 21. - r.x), lebar = 4.6 + mundur * .16 - max(0., 3.6 - mundur * .35);
        float tepi = exp(-pow((abs(r.y) - lebar) / (.7 + mundur * .05), 2.)) * step(r.x, 22.5) * exp(-mundur * .022);
        float ekor = exp(-pow(r.y / (3.6 + max(0., -21. - r.x) * .07), 2.)) * smoothstep(-20., -23., r.x) * exp(max(0., -21. - r.x) * -.028);
        float gerak = (tepi + ekor) * laju;
        n.xy += (nn(q * .13 + waktu * .05).xy) * gerak * 1.6;
        float kuat = mix(.17, .10, smoothstep(20., 170., jauh));
        vec3 N = normalize(vec3(n.x * kuat, 1., -n.y * kuat));
        vec3 R = reflect(-V, N); R.y = abs(R.y) + .012; R = normalize(R);
        float F = .02 + .98 * pow(1. - max(dot(N, V), 0.), 5.);
        F *= mix(1., .72, smoothstep(30., 200., jauh));
        vec3 dalam = mix(vec3(.006, .030, .040), vec3(.003, .008, .016), malam) + vec3(.012, .060, .058) * max(0., puncak + .18) * senja * (1. - malam);
        vec3 pantul = warnaLangit(R, 1.5 + min(jauh * .012, 2.5));
        pantul = min(pantul, vec3(3.));
        float g = max(dot(R, surya), 0.);
        vec3 kilau = vec3(1., .50, .18) * (pow(g, 420.) * 60. + pow(g, 60.) * 1.7) * (1. - malam) * senja;
        vec3 w = mix(dalam, pantul, F) + kilau * (.25 + F);
        float b = texture2D(tB, q * .085 + n.xy * .02).r * .6 + texture2D(tB, q.yx * .23 + waktu * .01).r * .55;
        float buih = clamp(gerak * 1.5, 0., 1.) * smoothstep(.62 - gerak * .55, 1.0 - gerak * .35, b) + smoothstep(.40, .7, puncak) * smoothstep(.8, 1.15, b) * .35;
        w = mix(w, vec3(.62, .55, .52) * mix(.95, .10, malam) * senja, clamp(buih, 0., .92));
        w = mix(w, kabut * mix(1., .25, malam) * senja, smoothstep(60., 230., jauh) * .9);
        gl_FragColor = vec4(w, 1.);
      }`,
  }));
  laut.position.y = -1.5; laut.frustumCulled = false;
  dunia.add(laut);

  return { B, Rakit, logo, LAMBANG, NAMA, bahanKain, buatKotak, buatKain, penjepit, kontainer, tumpukan, buatTruk, buatDerek, buatKapal, langit, laut, uLaut, cakrawala, lampu, pendar, jalanLampu, bahanBerkas, nyala, acak, campur, pagar, petaMeter, kanvas, tekstur, BAN, PJ, TG, LB, TK };
};
