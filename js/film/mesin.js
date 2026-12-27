/* ==================================================================
   MESIN GAMBAR FILM PEMBUKA

   Meniru kerja kamera sungguhan:
   1. Bahan      : tekstur dan cahaya dari folder aset/film
   2. Cermin     : pantulan di aspal basah dan lantai toko
   3. Kamera     : ruang tajam, pendar lampu, celah gelap, warna film

   Kualitas turun sendiri kalau perangkatnya kewalahan (lihat awasi).
   Foto cahaya: Poly Haven (CC0). Tekstur lain dibuat sendiri.
   ================================================================== */
window.FILM = {};

{
  const T = THREE;
  const FOLDER = new URL("../../aset/film/", document.currentScript.src).href;

  const gambarDari = (nama) => new Promise((ya, gagal) => {
    const g = new Image();
    g.crossOrigin = "anonymous";
    g.onload = () => ya(g);
    g.onerror = () => gagal(new Error(`Aset film tidak ada: ${nama}`));
    g.src = FOLDER + nama;
  });

  // 1. ASET -----------------------------------------------------------
  FILM.muatAset = async (ringan) => {
    const s = ringan ? 512 : 1024, daftar = {
      aspal: `aspal-${s}`, aspalN: "aspal-n-512", beton: `beton-${s}`, betonN: "beton-n-512", baja: `baja-${s}`, bajaN: `baja-n-${s}`,
      kertas: `kertas-512`, kertasN: "kertas-n-512", tenun: "tenun-512", tenunN: "tenun-n-512", batu: `batu-${s}`, ombakN: `ombak-n-${s}`,
      buih: "buih-512", genang: "genang", gedungA: `gedung-a-${s}`, gedungAE: `gedung-a-e-${s}`, gedungB: `gedung-b-${s}`, gedungBE: `gedung-b-e-${s}`,
      langit: "langit", gudang: "cahaya-gudang", senja: "cahaya-senja", malam: "cahaya-malam", toko: "cahaya-toko",
    };
    const isi = await Promise.all(Object.entries(daftar).map(async ([k, f]) => [k, await gambarDari(`${f}.webp`)]));
    return Object.fromEntries(isi);
  };

  FILM.buatMesin = async (canvas, ringan) => {
    const gambar = await FILM.muatAset(ringan);
    // Mutu tiap efek. Dimulai sedang, dinaikkan oleh sesuaikan() kalau
    // perangkatnya kuat, dan diturunkan satu per satu oleh awasi().
    const mutu = {
      rapat: Math.min(devicePixelRatio || 1, ringan ? 1.4 : 1),
      halus: 2, celah: !ringan, cermin: !ringan, kabur: true,
    };
    // Titik yang hitungannya gagal tidak boleh ikut berpendar
    T.ShaderChunk.opaque_fragment = "if (any(isnan(outgoingLight)) || any(isinf(outgoingLight))) outgoingLight = diffuseColor.rgb * .25;\n" + T.ShaderChunk.opaque_fragment.replace(/^if \(any[^\n]*\n/, "");
    const mesin = new T.WebGLRenderer({ canvas, antialias: false, powerPreference: "high-performance", alpha: false, stencil: false });
    mesin.toneMapping = T.NoToneMapping;
    mesin.shadowMap.enabled = true;
    mesin.shadowMap.type = T.PCFShadowMap;
    mesin.info.autoReset = false;

    const dunia = new T.Scene();
    dunia.fog = new T.FogExp2(0x000000, 0.004);
    const kamera = new T.PerspectiveCamera(40, 1, 0.12, 900);

    const tekstur = (g, { ulang = 1, ulangY = ulang, warna = false } = {}) => {
      const t = new T.Texture(g);
      t.wrapS = t.wrapT = T.RepeatWrapping;
      t.repeat.set(ulang, ulangY);
      t.colorSpace = warna ? T.SRGBColorSpace : T.NoColorSpace;
      t.anisotropy = ringan ? 4 : 8;
      t.needsUpdate = true;
      return t;
    };

    // Bahan bertekstur. Semua ukuran dalam meter, jadi "lebar" berarti
    // satu gambar menutupi sekian meter permukaan.
    const bahan = (jenis, warna, { kasar = 0.7, logam = 0, lebar = 2, relief = 1, ...lain } = {}) => new T.MeshStandardMaterial({
      color: warna, roughness: kasar, metalness: logam,
      ...(jenis ? {
        map: tekstur(gambar[jenis], { ulang: 1 / lebar, warna: true }),
        roughnessMap: tekstur(gambar[jenis], { ulang: 1 / lebar }),
        ...(gambar[`${jenis}N`] ? { normalMap: tekstur(gambar[`${jenis}N`], { ulang: 1 / lebar }), normalScale: new T.Vector2(relief, relief) } : {}),
      } : {}),
      ...lain,
    });

    // 2. CAHAYA LINGKUNGAN --------------------------------------------
    // Foto cahaya disandikan ke gambar biasa; di sini terangnya dikembalikan
    const cahayaDari = (g) => {
      const c = document.createElement("canvas");
      c.width = g.width; c.height = g.height;
      const k = c.getContext("2d", { willReadFrequently: true });
      k.drawImage(g, 0, 0);
      const a = k.getImageData(0, 0, c.width, c.height).data, b = new Uint16Array(a.length), tabel = new Uint16Array(256);
      for (let i = 0; i < 256; i++) tabel[i] = T.DataUtils.toHalfFloat((i / 255) ** 3.2 * 24);
      const satu = T.DataUtils.toHalfFloat(1);
      for (let y = 0; y < c.height; y++) for (let x = 0; x < c.width; x++) {
        const d = (y * c.width + x) * 4, e = ((c.height - 1 - y) * c.width + x) * 4;
        b[e] = tabel[a[d]]; b[e + 1] = tabel[a[d + 1]]; b[e + 2] = tabel[a[d + 2]]; b[e + 3] = satu;
      }
      const t = new T.DataTexture(b, c.width, c.height, T.RGBAFormat, T.HalfFloatType);
      t.mapping = T.EquirectangularReflectionMapping;
      t.colorSpace = T.LinearSRGBColorSpace;
      t.minFilter = t.magFilter = T.LinearFilter;
      t.needsUpdate = true;
      return t;
    };
    const pmrem = new T.PMREMGenerator(mesin), lingkungan = {};
    for (const n of ["gudang", "senja", "malam", "toko"]) {
      const t = cahayaDari(gambar[n]);
      lingkungan[n] = pmrem.fromEquirectangular(t);
      t.dispose();
    }

    // Bidang sebesar layar untuk semua pengolahan gambar
    const layar = new T.Mesh(new T.BufferGeometry(), null), pandang = new T.OrthographicCamera(-1, 1, 1, -1, 0, 1);
    layar.geometry.setAttribute("position", new T.Float32BufferAttribute([-1, -1, 0, 3, -1, 0, -1, 3, 0], 3));
    layar.geometry.setAttribute("uv", new T.Float32BufferAttribute([0, 0, 2, 0, 0, 2], 2));
    layar.frustumCulled = false;
    const olah = (fragmentShader, uniforms, lain = {}) => new T.ShaderMaterial({
      uniforms: Object.fromEntries(Object.entries(uniforms).map(([k, value]) => [k, { value }])), fragmentShader, depthTest: false, depthWrite: false,
      vertexShader: "varying vec2 vUv; void main(){ vUv = uv; gl_Position = vec4(position.xy, 0., 1.); }", ...lain,
    });
    const jalankan = (m, sasaran) => {
      layar.material = m;
      mesin.setRenderTarget(sasaran);
      mesin.render(layar, pandang);
    };
    const wadah = (w, h, lain = {}) => new T.WebGLRenderTarget(w, h, { type: T.HalfFloatType, depthBuffer: false, minFilter: T.LinearFilter, magFilter: T.LinearFilter, ...lain });

    // Dua suasana cahaya bisa dilebur, jadi perpindahannya tidak terasa
    const contoh = cahayaDari(gambar.gudang), campuran = pmrem.fromEquirectangular(contoh);
    contoh.dispose();
    const lebur = new T.ShaderMaterial({
      uniforms: { a: { value: null }, b: { value: null }, n: { value: 0 }, lod: { value: 0 } }, vertexShader: T.ShaderChunk.cube_vert, side: T.BackSide, depthTest: false, depthWrite: false,
      fragmentShader: "varying vec3 vWorldDirection; uniform samplerCube a, b; uniform float n, lod; void main(){ vec3 d = normalize(vWorldDirection); gl_FragColor = vec4(mix(textureLod(a, d, lod).rgb, textureLod(b, d, lod).rgb, n), 1.); }",
    });
    let suasana = "";
    const aturSuasana = (a, b, n) => {
      const kunci = `${a}${b}${n.toFixed(2)}`;
      if (kunci === suasana) return;
      suasana = kunci;
      const u = lebur.uniforms;
      u.a.value = lingkungan[a].texture; u.b.value = lingkungan[b].texture; u.n.value = n;
      campuran.texture.mipmaps.forEach((_, lod) => { u.lod.value = lod; pmrem._cubeMapGenerator.render(campuran, lod, lebur); });
      mesin.setRenderTarget(null);
    };
    aturSuasana("gudang", "gudang", 0);
    dunia.environment = campuran.texture;

    // 3. CERMIN LANTAI ------------------------------------------------
    const TINGGI_CERMIN = 0.05;
    const kacaCermin = new T.PerspectiveCamera(), matriksCermin = new T.Matrix4();
    const cermin = { tCermin: { value: null }, mCermin: { value: matriksCermin }, kuatCermin: { value: 0 }, basah: { value: 1 }, tGenang: { value: tekstur(gambar.genang, { ulang: 1 }) } };
    // Menambahkan pantulan ke bahan lantai. sifat: seberapa licin seluruh permukaannya
    const pantulkan = (m, licin) => {
      m.onBeforeCompile = (s) => {
        Object.assign(s.uniforms, cermin, { licin: { value: licin } });
        s.vertexShader = s.vertexShader.replace("#include <common>", "#include <common>\nvarying vec4 vCermin; varying vec3 vDunia; uniform mat4 mCermin;")
          .replace("#include <project_vertex>", "#include <project_vertex>\nvec4 dw = modelMatrix * vec4(transformed, 1.); vDunia = dw.xyz; vCermin = mCermin * dw;");
        s.fragmentShader = s.fragmentShader.replace("#include <common>", "#include <common>\nvarying vec4 vCermin; varying vec3 vDunia; uniform sampler2D tCermin, tGenang; uniform float kuatCermin, licin, basah;")
          .replace("#include <roughnessmap_fragment>", `#include <roughnessmap_fragment>
            float genang = texture2D(tGenang, vDunia.xz * .041).r * texture2D(tGenang, vDunia.zx * .013 + .37).r;
            float air = clamp(max(licin, (smoothstep(.02, .5, genang) * .85 + .18) * basah), 0., 1.);
            diffuseColor.rgb *= mix(1., .55, air * (1. - licin));
            roughnessFactor = mix(roughnessFactor, .12, air * .85);`)
          .replace("#include <normal_fragment_maps>", "#include <normal_fragment_maps>\nnormal = normalize(mix(normal, nonPerturbedNormal, air * .88));")
          .replace("#include <opaque_fragment>", `
            if (kuatCermin > .001) {
              vec3 nW = transformDirectionByInverseViewMatrix(normal, viewMatrix);
              float tegak = clamp(dot(normalize(vViewPosition), nonPerturbedNormal), 0., 1.);
              float fres = .045 + .955 * pow(1. - tegak, 4.);
              vec2 cu = vCermin.xy / vCermin.w + nW.xz * mix(.10, .018, air);
              float lod = mix(4.6, licin > .5 ? 1.2 : .7, air) ;
              vec3 pan = textureLod(tCermin, cu, lod).rgb;
              outgoingLight = outgoingLight + min(pan, vec3(9.)) * min(fres, licin > .9 ? .34 : 1.) * mix(.22, 1., air) * kuatCermin;
            }
            #include <opaque_fragment>`);
      };
      m.envMapIntensity = licin > 0.9 ? 0.04 : 0.35; // sisanya sudah diwakili cermin
      return m;
    };
    const wCermin = wadah(4, 4, { depthBuffer: true, generateMipmaps: true, minFilter: T.LinearMipmapLinearFilter });
    cermin.tCermin.value = wCermin.texture;
    const bidang = new T.Plane(), klip = new T.Vector4(), q = new T.Vector4(), arah = new T.Vector3(), titik = new T.Vector3();
    const lukisCermin = () => {
      const c = kacaCermin, y = TINGGI_CERMIN;
      kamera.updateMatrixWorld();
      c.position.set(kamera.position.x, 2 * y - kamera.position.y, kamera.position.z);
      kamera.getWorldDirection(arah);
      titik.copy(kamera.position).add(arah); titik.y = 2 * y - titik.y;
      c.up.set(0, 1, 0); c.lookAt(titik);
      c.near = kamera.near; c.far = 260;
      c.projectionMatrix.copy(kamera.projectionMatrix);
      c.updateMatrixWorld(); c.matrixWorldInverse.copy(c.matrixWorld).invert();
      // Gambar cermin terbalik mendatar terhadap layar, dibetulkan lewat matriks ini
      matriksCermin.set(0.5, 0, 0, 0.5, 0, 0.5, 0, 0.5, 0, 0, 0.5, 0.5, 0, 0, 0, 1).multiply(c.projectionMatrix).multiply(c.matrixWorldInverse);
      // Semua yang di bawah lantai dipotong
      bidang.setFromNormalAndCoplanarPoint(arah.set(0, 1, 0), titik.set(0, y, 0)).applyMatrix4(c.matrixWorldInverse);
      klip.set(bidang.normal.x, bidang.normal.y, bidang.normal.z, bidang.constant);
      const p = c.projectionMatrix.elements;
      q.set((Math.sign(klip.x) + p[8]) / p[0], (Math.sign(klip.y) + p[9]) / p[5], -1, (1 + p[10]) / p[14]);
      klip.multiplyScalar(2 / klip.dot(q));
      p[2] = klip.x; p[6] = klip.y; p[10] = klip.z + 1 - 0.003; p[14] = klip.w;
      c.projectionMatrixInverse.copy(c.projectionMatrix).invert();
      const simpan = cermin.kuatCermin.value, bayang = mesin.shadowMap.autoUpdate;
      cermin.kuatCermin.value = 0;
      cermin.tCermin.value = null; // tidak boleh dibaca selagi dilukis
      mesin.shadowMap.autoUpdate = false;
      mesin.setRenderTarget(wCermin);
      mesin.clear();
      mesin.render(dunia, c);
      mesin.shadowMap.autoUpdate = bayang;
      cermin.kuatCermin.value = simpan;
      cermin.tCermin.value = wCermin.texture;
    };

    // 4. KAMERA FILM --------------------------------------------------
    const lensa = { fokus: 6, bukaan: 0.5, terang: 1, pendar: 0.06, celah: 1, waktu: 0, pudar: 1, jenuh: 1.14 };
    let utama, wCelah, wCelah2, wKabur, wKabur2, turun = [], naik = [], W = 1, H = 1;
    const DEKAT = `uniform sampler2D tDalam; uniform mat4 invP; uniform vec2 dekatJauh;
      float jarak(vec2 u){ float d = texture2D(tDalam, u).x; return dekatJauh.x * dekatJauh.y / (dekatJauh.y - d * (dekatJauh.y - dekatJauh.x)); }
      vec3 posisi(vec2 u){ float z = jarak(u); vec4 p = invP * vec4(u * 2. - 1., 1., 1.); p.xyz /= p.w; return p.xyz / -p.z * z; }`;
    const dekatJauh = new T.Vector2(kamera.near, kamera.far);

    // Celah dan sudut yang sulit dijangkau cahaya
    const mCelah = olah(`varying vec2 vUv; ${DEKAT} uniform vec2 px; uniform float skala, seed;
      void main(){
        vec3 p = posisi(vUv); float z = -p.z;
        if (z > 160.) { gl_FragColor = vec4(1.); return; }
        vec3 kx = posisi(vUv + vec2(px.x, 0.)) - p, kx2 = p - posisi(vUv - vec2(px.x, 0.)), ky = posisi(vUv + vec2(0., px.y)) - p, ky2 = p - posisi(vUv - vec2(0., px.y));
        vec3 n = normalize(vec3(0., 0., 1e-9) + cross(abs(kx.z) < abs(kx2.z) ? kx : kx2, abs(ky.z) < abs(ky2.z) ? ky : ky2));
        float R = clamp(z * .075, .16, 1.5), a = fract(52.9829189 * fract(dot(gl_FragCoord.xy + seed, vec2(.06711056, .00583715)))) * 6.2831853, s = 0.;
        for (int i = 0; i < 10; i++) {
          float f = (float(i) + .5) / 10., r = f * f * R + .02, b = a + float(i) * 2.3999632;
          vec2 u = vUv + vec2(cos(b), sin(b)) * r * skala / z * vec2(px.x / px.y, 1.);
          vec3 v = posisi(u) - p; float d2 = dot(v, v);
          s += max(0., dot(v, n) - .012 * z * .12 - .006) / (d2 + .012) * smoothstep(R * R * 1.6, 0., d2) * R * .42;
        }
        s = s >= 0. ? s : 0.; // jaga-jaga kalau arah permukaannya tak terhitung
        gl_FragColor = vec4(clamp(1. - s / 10. * 2.6, 0., 1.), z, 0., 1.);
      }`, { tDalam: null, invP: null, dekatJauh, px: new T.Vector2(), skala: 1, seed: 0 });
    const mRata = olah(`varying vec2 vUv; uniform sampler2D t; uniform vec2 px;
      void main(){ vec2 c = texture2D(t, vUv).xy; float s = 0., w = 0.;
        for (int x = -2; x < 2; x++) for (int y = -2; y < 2; y++) { vec2 v = texture2D(t, vUv + (vec2(x, y) + .5) * px).xy; float k = exp(-abs(v.y - c.y) * 6. / (c.y * .1 + .3)); s += v.x * k; w += k; }
        gl_FragColor = vec4(s / w, c.y, 0., 1.); }`, { t: null, px: new T.Vector2() });

    // Ruang tajam: yang jauh dari titik fokus mekar menjadi bulatan
    const mKabur = olah(`varying vec2 vUv; ${DEKAT} uniform sampler2D t; uniform vec2 px; uniform float fokus, bukaan, seed;
      float coc(float z){ return clamp((z - fokus) / z * bukaan * (z < fokus ? 1.4 : 1.), -1., 1.); }
      void main(){
        float R = 11., c0 = coc(jarak(vUv)); vec3 s = min(texture2D(t, vUv).rgb, vec3(14.)); float w = 1., m = abs(c0);
        for (int i = 0; i < 36; i++) {
          float r = sqrt((float(i) + .5) / 36.) * R, b = float(i) * 2.3999632; vec2 u = vUv + vec2(cos(b), sin(b)) * r * px;
          float c = coc(jarak(u)), k = abs(c) * R;
          float g = smoothstep(r - 1.6, r + .4, c < 0. ? k : min(k, abs(c0) * R * 1.6 + .5));
          s += min(texture2D(t, u).rgb, vec3(14.)) * g; w += g; m = max(m, c < 0. ? abs(c) * g : 0.);
        }
        gl_FragColor = vec4(s / w, m);
      }`, { t: null, tDalam: null, invP: null, dekatJauh, px: new T.Vector2(), fokus: 6, bukaan: 0.5, seed: 0 });

    // Menghapus bintik sisa pengambilan contoh
    const mLicin = olah(`varying vec2 vUv; uniform sampler2D t; uniform vec2 px;
      void main(){ vec4 s = vec4(0.); for (int x = -1; x < 2; x++) for (int y = -1; y < 2; y++) s += texture2D(t, vUv + vec2(x, y) * px * 1.2) * (x == 0 ? 2. : 1.) * (y == 0 ? 2. : 1.); gl_FragColor = s / 16.; }`, { t: null, px: new T.Vector2() });

    // Pendar lampu
    const mTurun = olah(`varying vec2 vUv; uniform sampler2D t; uniform vec2 px; uniform float awal;
      vec3 a(vec2 o){ vec3 c = clamp(texture2D(t, vUv + o * px).rgb, vec3(0.), vec3(24.)); return awal > .5 ? c / (1. + max(c.r, max(c.g, c.b)) * .12) : c; }
      void main(){ gl_FragColor = vec4(a(vec2(0.)) * .25 + (a(vec2(-1.)) + a(vec2(1.)) + a(vec2(-1., 1.)) + a(vec2(1., -1.))) * .125 + (a(vec2(-2., 0.)) + a(vec2(2., 0.)) + a(vec2(0., 2.)) + a(vec2(0., -2.))) * .0625, 1.); }`, { t: null, px: new T.Vector2(), awal: 0 });
    const mNaik = olah(`varying vec2 vUv; uniform sampler2D t, u; uniform vec2 px;
      vec3 a(vec2 o){ return texture2D(t, vUv + o * px).rgb; }
      void main(){ vec3 s = a(vec2(0.)) * .25 + (a(vec2(-1., 0.)) + a(vec2(1., 0.)) + a(vec2(0., 1.)) + a(vec2(0., -1.))) * .125 + (a(vec2(-1.)) + a(vec2(1.)) + a(vec2(-1., 1.)) + a(vec2(1., -1.))) * .0625;
        gl_FragColor = vec4(mix(texture2D(u, vUv).rgb, s, .62), 1.); }`, { t: null, u: null, px: new T.Vector2() });

    // Hasil akhir: digabung, diberi warna film, butiran, dan tepi gelap
    const mAkhir = olah(`varying vec2 vUv; ${DEKAT} uniform sampler2D t, tCelah, tKabur, tPendar; uniform vec2 px; uniform float fokus, bukaan, terang, pendar, celah, waktu, pudar, jenuh, adaKabur, adaCelah;
      ${T.ShaderChunk.tonemapping_pars_fragment.replace("uniform float toneMappingExposure;", "const float toneMappingExposure = 1.;")}
      void main(){
        vec2 k = vUv - .5; float tepi = dot(k, k);
        vec3 c = texture2D(t, vUv).rgb;
        if (adaKabur > .5) {
          vec4 b = texture2D(tKabur, vUv); float s = 1.;
          for (int i = 0; i < 5; i++) { vec2 o = i == 0 ? vec2(0.) : i == 1 ? vec2(1., 0.) : i == 2 ? vec2(-1., 0.) : i == 3 ? vec2(0., 1.) : vec2(0., -1.);
            float z = jarak(vUv + o * px); s = min(s, abs(clamp((z - fokus) / z * bukaan * (z < fokus ? 1.4 : 1.), -1., 1.))); }
          c = mix(c, b.rgb, smoothstep(.05, .20, max(s, b.a)));
        }
        if (adaCelah > .5) c *= mix(1., texture2D(tCelah, vUv).x, celah);
        vec3 p = vec3(texture2D(tPendar, vUv + k * .0022).r, texture2D(tPendar, vUv).g, texture2D(tPendar, vUv - k * .0022).b);
        c = mix(c, p, pendar) * terang;
        c *= 1. - tepi * .95;
        c = AgXToneMapping(c * 1.55);
        // Kontras dan warna: bayangan kebiruan, cahaya keemasan
        c = pow(max(c, 0.), vec3(1.0));
        float l = dot(c, vec3(.2126, .7152, .0722));
        c = mix(vec3(l), c, jenuh);
        c = mix(c, c * c * (3. - 2. * c), .42);
        c += (vec3(-.004, .001, .010) * (1. - l) + vec3(.014, .004, -.012) * l);
        c = sRGBTransferOETF(vec4(max(c, 0.), 1.)).rgb;
        float g = fract(sin(dot(gl_FragCoord.xy + waktu * 61.7, vec2(12.9898, 78.233))) * 43758.5453) - .5;
        c += g * .020 * (1. - l * .6);
        gl_FragColor = vec4(c * pudar, 1.);
      }`, { t: null, tDalam: null, tCelah: null, tKabur: null, tPendar: null, invP: null, dekatJauh, px: new T.Vector2(), fokus: 6, bukaan: 0.5, terang: 1, pendar: 0.06, celah: 1, waktu: 0, pudar: 1, jenuh: 1.14, adaKabur: 1, adaCelah: 1 });

    const ukur = () => {
      const w = innerWidth, h = innerHeight, rapat = Math.min(mutu.rapat, Math.sqrt(3.2e6 / (w * h))); // layar 4K tidak perlu penuh
      mesin.setPixelRatio(rapat);
      mesin.setSize(w, h, false);
      kamera.aspect = w / h;
      W = Math.max(2, Math.floor(w * rapat)); H = Math.max(2, Math.floor(h * rapat));
      for (const r of [utama, wCelah, wCelah2, wKabur, wKabur2, ...turun, ...naik]) r?.dispose();
      utama = wadah(W, H, { depthBuffer: true, samples: mutu.halus, depthTexture: new T.DepthTexture(W, H, T.UnsignedIntType) });
      const a = W >> 1, b = H >> 1;
      wCelah = wadah(a, b, { minFilter: T.NearestFilter, magFilter: T.NearestFilter }); wCelah2 = wadah(a, b); wKabur = wadah(a, b); wKabur2 = wadah(a, b);
      turun = []; naik = [];
      for (let i = 0, x = a, y = b; i < 6 && x > 8 && y > 8; i++, x >>= 1, y >>= 1) { turun.push(wadah(x, y)); naik.push(wadah(x, y)); }
      wCermin.setSize(Math.max(4, Math.floor(W * 0.5)), Math.max(4, Math.floor(H * 0.5)));
    };
    addEventListener("resize", ukur);
    ukur();

    const lukis = () => {
      mesin.info.reset();
      dekatJauh.set(kamera.near, kamera.far);
      if (mutu.cermin && cermin.kuatCermin.value > 0.001) lukisCermin();
      else if (!mutu.cermin) cermin.kuatCermin.value = 0;
      mesin.setRenderTarget(utama);
      mesin.clear();
      mesin.render(dunia, kamera);
      const dalam = utama.depthTexture, inv = kamera.projectionMatrixInverse, a = W >> 1, b = H >> 1;
      if (mutu.celah) {
        let u = mCelah.uniforms;
        u.tDalam.value = dalam; u.invP.value = inv; u.px.value.set(1 / a, 1 / b); u.skala.value = kamera.projectionMatrix.elements[5] * 0.5; u.seed.value = 0;
        jalankan(mCelah, wCelah);
        u = mRata.uniforms; u.t.value = wCelah.texture; u.px.value.set(1 / a, 1 / b);
        jalankan(mRata, wCelah2);
      }
      const kabur = mutu.kabur && lensa.bukaan > 0.01;
      if (kabur) {
        const u = mKabur.uniforms;
        u.t.value = utama.texture; u.tDalam.value = dalam; u.invP.value = inv; u.px.value.set(1 / a, 1 / b).multiplyScalar(H / 1080);
        u.fokus.value = lensa.fokus; u.bukaan.value = lensa.bukaan;
        jalankan(mKabur, wKabur);
        mLicin.uniforms.t.value = wKabur.texture; mLicin.uniforms.px.value.set(1 / a, 1 / b);
        jalankan(mLicin, wKabur2);
      }
      turun.forEach((r, i) => {
        const u = mTurun.uniforms, s = i ? turun[i - 1] : utama;
        u.t.value = s.texture; u.px.value.set(1 / s.width, 1 / s.height); u.awal.value = i ? 0 : 1;
        jalankan(mTurun, r);
      });
      for (let i = turun.length - 2; i >= 0; i--) {
        const u = mNaik.uniforms, s = i === turun.length - 2 ? turun[i + 1] : naik[i + 1];
        u.t.value = s.texture; u.u.value = turun[i].texture; u.px.value.set(1 / s.width, 1 / s.height);
        jalankan(mNaik, naik[i]);
      }
      const u = mAkhir.uniforms;
      u.t.value = utama.texture; u.tDalam.value = dalam; u.invP.value = inv; u.tCelah.value = wCelah2.texture; u.tKabur.value = wKabur2.texture; u.tPendar.value = naik[0].texture;
      u.px.value.set(1 / W, 1 / H);
      for (const k of ["fokus", "bukaan", "terang", "pendar", "celah", "waktu", "pudar", "jenuh"]) u[k].value = lensa[k];
      u.adaKabur.value = kabur ? 1 : 0; u.adaCelah.value = mutu.celah ? 1 : 0;
      jalankan(mAkhir, null);
    };

    // Kalau gambar per detiknya turun, yang paling tidak terasa dikurangi dulu
    let lambat = 0;
    const awasi = (dt) => {
      if (dt > 250) return; // jendela sedang tertutup, bukan perangkatnya yang lambat
      lambat = dt > 23 ? lambat + 1 : Math.max(0, lambat - 0.35);
      if (lambat < 16) return;
      lambat = 0;
      turunkan();
    };
    const turunkan = () => {
      if (mutu.rapat > 1.01) mutu.rapat = 1;
      else if (mutu.halus > 2) mutu.halus = 2;
      else if (mutu.celah) mutu.celah = false;
      else if (mutu.rapat > 0.8) mutu.rapat = 0.8;
      else if (mutu.cermin) mutu.cermin = false;
      else if (mutu.rapat > 0.62) mutu.rapat = 0.62;
      else if (mutu.kabur) mutu.kabur = false;
      else return;
      ukur();
    };

    // 5. PERSIAPAN -----------------------------------------------------
    // Semuanya dikerjakan selagi lambang masih tampil, supaya filmnya
    // tidak tersendat saat sebuah benda muncul untuk pertama kali.
    const jeda = () => new Promise((r) => setTimeout(r));
    const siapkan = async (adegan, waktu) => {
      const gl = mesin.getContext(), titik = new Uint8Array(4);
      adegan(waktu[0]);
      mesin.setRenderTarget(utama);
      const rakit = mesin.compileAsync(dunia, kamera);
      mesin.setRenderTarget(null);
      await rakit;
      const semua = new Set(), terpotong = [];
      dunia.traverse((o) => {
        if (o.isMesh && o.frustumCulled) { terpotong.push(o); o.frustumCulled = false; }
        [o.material].flat().forEach((b) => { if (b) for (const v of Object.values(b)) if (v?.isTexture && v !== dunia.environment) semua.add(v); });
      });
      let i = 0;
      for (const t of semua) { mesin.initTexture(t); if (++i % 6 === 0) await jeda(); }
      for (const t of waktu) {
        adegan(t); lukis();
        // Tunggu kartu grafis benar-benar selesai, bukan hanya menerima tugas
        const pagar = gl.fenceSync(gl.SYNC_GPU_COMMANDS_COMPLETE, 0), batas = performance.now() + 1500;
        gl.flush();
        do await jeda(); while (pagar && gl.clientWaitSync(pagar, 0, 0) === gl.TIMEOUT_EXPIRED && performance.now() < batas);
        gl.deleteSync(pagar);
        terpotong.forEach((o) => { o.frustumCulled = true; }); // cukup sekali
      }
      // Ukur satu adegan terberat, lalu pilih mutu awalnya
      const lama = () => {
        let t = Infinity;
        for (let n = 0; n < 4; n++) {
          const a = performance.now();
          lukis(); gl.readPixels(0, 0, 1, 1, gl.RGBA, gl.UNSIGNED_BYTE, titik);
          if (n) t = Math.min(t, performance.now() - a);
        }
        return t;
      };
      const ms = lama();
      if (ms < 11 && !ringan) { mutu.rapat = Math.min(devicePixelRatio || 1, 1.5); mutu.halus = 4; ukur(); }
      else for (let n = 0; n < 3 && lama() > 70; n++) turunkan();
      lukis();
    };

    const buang = () => {
      removeEventListener("resize", ukur);
      dunia.traverse((o) => {
        o.geometry?.dispose();
        [o.material].flat().forEach((m) => { if (!m) return; for (const v of Object.values(m)) if (v?.isTexture) v.dispose(); m.dispose(); });
      });
      for (const r of [utama, wCelah, wCelah2, wKabur, wKabur2, wCermin, campuran, ...turun, ...naik, ...Object.values(lingkungan)]) r?.dispose();
      pmrem.dispose();
      mesin.dispose();
      mesin.forceContextLoss();
    };

    return { mesin, dunia, kamera, gambar, tekstur, bahan, pantulkan, cermin, lensa, mutu, aturSuasana, lukis, siapkan, awasi, buang, ringan };
  };
}
