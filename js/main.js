/* 1. Isi tiap lembar muncul saat lembarnya terlihat
   2. Video berputar tanpa suara saat terlihat */

// 1. GERAKAN MUNCUL --------------------------------------------------
document.documentElement.classList.add("siap");

const pengamatLembar = new IntersectionObserver((daftar) => {
  daftar.forEach((d) => {
    if (!d.isIntersecting) return;
    d.target.classList.add("tampak");
    pengamatLembar.unobserve(d.target); // cukup sekali
  });
}, { threshold: 0.25 });

document.querySelectorAll(".lembar").forEach((l) => pengamatLembar.observe(l));

// 2. VIDEO -----------------------------------------------------------
const pengamatVideo = new IntersectionObserver((daftar) => {
  daftar.forEach(({ target, isIntersecting }) => {
    if (isIntersecting) target.play().catch(() => {}); // browser boleh menolak
    else target.pause();
  });
});

document.querySelectorAll("video").forEach((v) => {
  pengamatVideo.observe(v);
  // Tombol jeda dan suara hanya muncul saat disentuh kursor atau jari
  v.addEventListener("pointerenter", () => { v.controls = true; });
  v.addEventListener("pointerleave", () => { v.controls = false; });
});
