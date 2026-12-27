/* ==================================================================
   MENU

   1. Menandai bagian yang sedang dibaca (aria-current pada tautannya)
   2. Membuka dan menutup menu satu layar di HP dan tablet

   Mau menambah menu? Cukup tambah <a href="#id-bagian"> di dalam
   <nav id="menu"> di index.html. letak() berasal dari js/gulir.js.
   ================================================================== */
{
  const akar = document.documentElement, kepala = document.querySelector(".kepala");
  const tombol = kepala.querySelector(".menu-tombol"), menu = kepala.querySelector("nav");
  const isiHalaman = document.querySelectorAll("main, footer, .outro");
  kepala.classList.add("bermenu");

  // 1. BAGIAN YANG SEDANG DIBACA ----------------------------------------
  const tujuan = [...menu.querySelectorAll('a[href^="#"]')].map((a) => ({ a, el: document.querySelector(a.hash) })).filter((t) => t.el);
  let aktif = null;
  const tandai = () => {
    const garis = scrollY + innerHeight * 0.3;
    let kini = tujuan[0];
    for (const t of tujuan) if (letak(t.el).atas <= garis) kini = t;
    kepala.classList.toggle("padat", scrollY > innerHeight * 1.3);
    if (kini === aktif) return;
    aktif?.a.removeAttribute("aria-current");
    kini.a.setAttribute("aria-current", "true");
    aktif = kini;
  };
  addEventListener("scroll", tandai, { passive: true });
  addEventListener("load", tandai);
  tandai();

  // 2. MENU SATU LAYAR --------------------------------------------------
  const atur = (buka) => {
    if (akar.classList.contains("menu-buka") === buka) return;
    akar.classList.toggle("menu-buka", buka);
    tombol.setAttribute("aria-expanded", buka);
    isiHalaman.forEach((el) => { el.inert = buka; }); // Tab tidak keluar dari menu
  };
  tombol.addEventListener("click", () => atur(!akar.classList.contains("menu-buka")));
  menu.addEventListener("click", (e) => { if (e.target.closest("a")) atur(false); });
  addEventListener("keydown", (e) => {
    if (e.key !== "Escape" || !akar.classList.contains("menu-buka")) return;
    atur(false);
    tombol.focus();
  });
  matchMedia("(min-width: 901px)").addEventListener("change", () => atur(false));
}
