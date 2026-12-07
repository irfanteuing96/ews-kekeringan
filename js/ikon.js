// =====================================================================
// ikon.js — ikon garis SVG (24×24, warnanya ikut warna teks) untuk SEMUA
// tampilan. Dipakai lewat window.IKON.nama, atau di HTML dengan atribut
// data-ikon="nama" (diisi otomatis saat halaman dimuat).
// =====================================================================

(function () {
  const svg = (isi, kelas = "ikon") =>
    `<svg class="${kelas}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9"
      stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${isi}</svg>`;
  const IKON = {
    // --- dipakai dashboard (P3A, Penyuluh, Admin) ---
    suhu: svg(`<path d="M10 14.5V5a2 2 0 0 1 4 0v9.5a4 4 0 1 1-4 0z"/><path d="M12 9v7"/>`),
    lembap: svg(`<path d="M12 3.5s6 6.4 6 10.8a6 6 0 0 1-12 0c0-4.4 6-10.8 6-10.8z"/><path d="M9.5 13.5h5M10.5 16.5h3"/>`),
    angin: svg(`<path d="M3 8h11a2.5 2.5 0 1 0-2.5-2.5"/><path d="M3 12h16a2.5 2.5 0 1 1-2.5 2.5"/><path d="M3 16h8"/>`),
    uap: svg(`<path d="M8 20c-2-2 2-4 0-6s2-4 0-6"/><path d="M12 20c-2-2 2-4 0-6s2-4 0-6"/><path d="M16 20c-2-2 2-4 0-6s2-4 0-6"/>`),
    neraca: svg(`<path d="M12 4v16M7 20h10M5 7h14"/><path d="M5 7l-2.5 6a2.5 2.5 0 0 0 5 0z"/><path d="M19 7l-2.5 6a2.5 2.5 0 0 0 5 0z"/>`),
    lampu: svg(`<path d="M9 18h6M10 21h4"/><path d="M8.5 14.5A6 6 0 1 1 15.5 14.5c-.8.7-1.5 1.6-1.5 2.5h-4c0-.9-.7-1.8-1.5-2.5z"/>`),
    hitung: svg(`<path d="M13 2.5L5 13.5h6l-1 8 8-11h-6z"/>`),
    ulang: svg(`<path d="M4 12a8 8 0 1 0 2.4-5.7"/><path d="M4 4v4.5h4.5"/>`),
    kirim: svg(`<path d="M21 3L10 14"/><path d="M21 3l-7 18-4-7-7-4z"/>`),
    unduh: svg(`<path d="M12 4v11"/><path d="M7 10.5l5 5 5-5"/><path d="M5 20h14"/>`),
    pengguna: svg(`<circle cx="12" cy="8" r="3.8"/><path d="M4.5 20.5c.8-4 3.8-6 7.5-6s6.7 2 7.5 6"/>`),
    // --- dipakai tampilan petani & keduanya ---

    tunas: svg(`<path d="M12 21v-8"/><path d="M12 13c0-3.3-2.2-5.5-5.5-5.5 0 3.3 2.2 5.5 5.5 5.5z"/><path d="M12 11c0-3.3 2.2-5.5 5.5-5.5 0 3.3-2.2 5.5-5.5 5.5z"/>`),
    tumbuh: svg(`<path d="M12 21V5"/><path d="M12 15c-3.3 0-5.5-2.2-5.5-5.5 3.3 0 5.5 2.2 5.5 5.5z"/><path d="M12 11c3.3 0 5.5-2.2 5.5-5.5-3.3 0-5.5 2.2-5.5 5.5z"/><path d="M12 19c3 0 5-2 5-5-3 0-5 2-5 5z"/>`),
    berbunga: svg(`<path d="M7 21c.5-6 3-11 9-15"/><ellipse cx="10.3" cy="14" rx="1.1" ry="2" transform="rotate(35 10.3 14)" fill="currentColor"/><ellipse cx="12.6" cy="10.6" rx="1.1" ry="2" transform="rotate(45 12.6 10.6)" fill="currentColor"/><ellipse cx="15.3" cy="7.7" rx="1.1" ry="2" transform="rotate(55 15.3 7.7)" fill="currentColor"/><path d="M8.6 17.5l-2-1.2M11 12.4l-2.2-.8M13.6 9.2l-2-1"/>`),
    menguning: svg(`<path d="M6 21c1-7 4-12 9-13 2.5-.4 3.5 1.5 3.5 4"/><ellipse cx="18.5" cy="14.3" rx="1.1" ry="1.9" fill="currentColor"/><ellipse cx="18" cy="18.2" rx="1.1" ry="1.9" fill="currentColor"/><ellipse cx="15.6" cy="11.4" rx="1.1" ry="1.9" transform="rotate(-20 15.6 11.4)" fill="currentColor"/><ellipse cx="15.2" cy="15.6" rx="1.1" ry="1.9" fill="currentColor"/>`),
    kosong: svg(`<path d="M4 19h16"/><path d="M7 19l1.5-3M12 19v-3M17 19l-1.5-3" stroke-dasharray="1 2.4"/>`),
    hujan: svg(`<path d="M7 15.5a4 4 0 0 1 .6-8 5.2 5.2 0 0 1 9.9 1.6A3.3 3.3 0 0 1 17 15.5z"/><path d="M8.5 18.5l-1 2M12.5 18.5l-1 2M16.5 18.5l-1 2"/>`),
    gerimis: svg(`<path d="M7 15.5a4 4 0 0 1 .6-8 5.2 5.2 0 0 1 9.9 1.6A3.3 3.3 0 0 1 17 15.5z"/><path d="M10 19v1M14 19v1"/>`),
    berawan: svg(`<circle cx="8" cy="8" r="3"/><path d="M8 2.5v1M2.5 8h1M4.1 4.1l.7.7M11.9 4.1l-.7.7"/><path d="M9 19a3.5 3.5 0 0 1 .4-7 4.6 4.6 0 0 1 8.7 1.4A2.9 2.9 0 0 1 17.6 19z"/>`),
    terik: svg(`<circle cx="12" cy="12" r="4"/><path d="M12 2.5v2M12 19.5v2M2.5 12h2M19.5 12h2M5.3 5.3l1.4 1.4M17.3 17.3l1.4 1.4M5.3 18.7l1.4-1.4M17.3 6.7l1.4-1.4"/>`),
    aman: svg(`<circle cx="12" cy="12" r="9"/><path d="M8 12.3l2.7 2.7L16 9.6"/>`),
    waspada: svg(`<path d="M12 3.5L21.5 20h-19z"/><path d="M12 10v4.5"/><circle cx="12" cy="17.3" r=".6" fill="currentColor"/>`),
    siaga: svg(`<path d="M8.2 3h7.6L21 8.2v7.6L15.8 21H8.2L3 15.8V8.2z"/><path d="M12 7.5v5.5"/><circle cx="12" cy="16.3" r=".6" fill="currentColor"/>`),
    awas: svg(`<path d="M8.2 3h7.6L21 8.2v7.6L15.8 21H8.2L3 15.8V8.2z"/><path d="M9 9l6 6M15 9l-6 6"/>`),
    bera: svg(`<circle cx="12" cy="12" r="9"/><path d="M8 12h8"/>`),
    bagikan: svg(`<circle cx="18" cy="5.5" r="2.5"/><circle cx="6" cy="12" r="2.5"/><circle cx="18" cy="18.5" r="2.5"/><path d="M8.2 10.8l7.6-4.1M8.2 13.2l7.6 4.1"/>`),
    lapor: svg(`<rect x="5" y="4" width="14" height="17" rx="2"/><path d="M9 4V3h6v1"/><path d="M8.5 10h7M8.5 13.5h7M8.5 17h4"/>`),
    ubah: svg(`<path d="M4 20h4L19 9l-4-4L4 16z"/><path d="M13.5 6.5l4 4"/>`),
    tutup: svg(`<path d="M6 15l6-6 6 6"/>`),
    airPenuh: svg(`<path d="M12 3.5s6 6.4 6 10.8a6 6 0 0 1-12 0c0-4.4 6-10.8 6-10.8z" fill="currentColor" fill-opacity=".25"/><path d="M9.2 15.2a3 3 0 0 0 2.4 2.4"/>`),
    airSetengah: svg(`<path d="M12 3.5s6 6.4 6 10.8a6 6 0 0 1-12 0c0-4.4 6-10.8 6-10.8z"/><path d="M6.1 14.6h11.8a6 6 0 0 1-11.8 0z" fill="currentColor" fill-opacity=".3" stroke="none"/>`),
    retak: svg(`<path d="M2.5 10.5h19"/><path d="M6 10.5l1.5 3-2 2.5 1 4"/><path d="M12 10.5l-1 3.5 2 2.5-1.2 3.5"/><path d="M17.5 10.5l1.5 3-1.8 2 .8 3.5"/><path d="M7.5 13.5l3-.2M13 16.5l4.2-.5"/><path d="M12 3.5v2.5M8 5l1 1.6M16 5l-1 1.6"/>`),
    puso: svg(`<path d="M3 19h18"/><path d="M8 19c0-4-1.5-6-3-7M8 19c0-5 1.5-8 4-10M16 19c0-3 1-5 3-6M12.5 19c0-3.5-.5-6-2-8"/>`),
    padi: svg(`<path d="M7 21c.5-6 3-11 9-15"/><ellipse cx="10.3" cy="14" rx="1.1" ry="2" transform="rotate(35 10.3 14)" fill="currentColor"/><ellipse cx="12.6" cy="10.6" rx="1.1" ry="2" transform="rotate(45 12.6 10.6)" fill="currentColor"/><ellipse cx="15.3" cy="7.7" rx="1.1" ry="2" transform="rotate(55 15.3 7.7)" fill="currentColor"/>`, "ikon ikon-logo"),
  };


  window.IKON = IKON;
  document.addEventListener("DOMContentLoaded", () => {
    document.querySelectorAll("[data-ikon]").forEach((el) => {
      if (IKON[el.dataset.ikon]) el.insertAdjacentHTML("afterbegin", IKON[el.dataset.ikon]);
    });
  });
})();
