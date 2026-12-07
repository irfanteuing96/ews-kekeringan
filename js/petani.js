// =====================================================================
// petani.js — TAMPILAN PETANI (peran awal). Huruf besar, tombol besar,
// bahasa sehari-hari, ikon garis (SVG), tanpa angka teknis H/V/C/R.
// Tidak ada rumus di sini: semua angka diambil dari hasil app.js (window.EWS),
// dan isian "Data sawah saya" ditulis ke form asli lalu memanggil Generate.
// =====================================================================

(function () {
  const K = window.CONFIG;
  const $ = (id) => document.getElementById(id);
  let E = null; // window.EWS, diisi setelah app.js siap

  // ---------- Ikon garis (24×24, warna ikut teks) ----------
  const svg = (isi, kelas = "ikon") =>
    `<svg class="${kelas}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9"
      stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${isi}</svg>`;
  const IKON = {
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

  // ---------- Kata-kata sederhana untuk petani ----------
  const TEKS_STATUS = {
    "Aman":    { ikon: "aman",    judul: "Aman",    kalimat: "Air untuk sawah diperkirakan cukup sepanjang musim." },
    "Waspada": { ikon: "waspada", judul: "Waspada", kalimat: "Air mulai kurang. Siapkan cadangan air dari sekarang." },
    "Siaga":   { ikon: "siaga",   judul: "Siaga",   kalimat: "Sawah terancam kering. Air perlu diatur dengan ketat." },
    "Awas":    { ikon: "awas",    judul: "Awas",    kalimat: "Kekeringan berat. Sebaiknya jangan menanam dulu." },
    "Tidak ditanami": { ikon: "bera", judul: "Kosong", kalimat: "Sawah belum ditanami atau sudah panen." },
  };
  // Tinggi air di gambar sawah (0–1) untuk tiap status.
  const TINGGI_AIR = { "Aman": 0.78, "Waspada": 0.5, "Siaga": 0.26, "Awas": 0.06, "Tidak ditanami": 0.4 };
  const SARAN_STATUS = {
    "Aman":    "Lanjutkan tanam seperti biasa dan cek air sawah secara rutin.",
    "Waspada": "Cek air sawah setiap hari dan siapkan cadangan air: pompa, sumur, atau embung.",
    "Siaga":   "Atur giliran air bersama kelompok tani. Dahulukan sawah yang padinya sedang berbunga.",
    "Awas":    "Sebaiknya tunda tanam. Kalau tetap menanam, siapkan pompa dan air cadangan sejak awal.",
  };
  // Saran tambahan mengikuti penyebab risiko (kode sama dengan CONFIG.pemicuRekomendasi).
  const SARAN_PEMICU = {
    SP: "Air irigasi kurang: atur giliran air dan nyalakan pompa atau sumur bila ada.",
    ST: "Cadangan air sedikit: hemat air dan tampung air hujan di embung atau kolam.",
    Vs: "Padi sedang berbunga: utamakan air untuk sawah ini, jangan sampai kering.",
    Vf: "Tanah cepat kering: perbaiki pematang, beri air sedikit-sedikit tapi sering.",
    H:  "Hujan diperkirakan kurang: tunda tanam atau pilih padi umur pendek.",
  };
  const FASE = {
    initial:     { ikon: "tunas",     nama: "Baru tanam" },
    development: { ikon: "tumbuh",    nama: "Tumbuh" },
    mid:         { ikon: "berbunga",  nama: "Berbunga" },
    late:        { ikon: "menguning", nama: "Menguning" },
  };
  function teksHujan(mm) {
    if (mm < 20) return { ikon: "terik", nama: "Hampir tidak hujan" };
    if (mm < 50) return { ikon: "berawan", nama: "Hujan sedikit" };
    if (mm < 100) return { ikon: "gerimis", nama: "Hujan sedang" };
    return { ikon: "hujan", nama: "Hujan banyak" };
  }
  const IKON_KONDISI = ["airPenuh", "airSetengah", "retak", "puso"];
  const NAMA_BULAN = ["Januari", "Februari", "Maret", "April", "Mei", "Juni", "Juli", "Agustus", "September", "Oktober", "November", "Desember"];

  // ---------- Pilihan "Data sawah saya" (nilai = angka yang ditulis ke form asli) ----------
  // Nilai disusun supaya pilihan awal sama persis dengan data contoh di data-lahan.js.
  const PILIHAN = {
    tanah: { judul: "Jenis tanah sawah", daftar: [
      { label: "Liat", sub: "lengket, lama kering", nilai: "clay" },
      { label: "Lempung", sub: "sedang", nilai: "loam" },
      { label: "Berpasir", sub: "cepat kering", nilai: "sandy loam" },
    ] },
    resap: { judul: "Seberapa cepat air sawah surut?", daftar: [
      { label: "Lambat", sub: "genangan bertahan lama", nilai: 2 },
      { label: "Sedang", sub: "", nilai: 4.5 },
      { label: "Cepat", sub: "cepat surut", nilai: 7 },
    ] },
    irigasi: { judul: "Air dari saluran irigasi", daftar: [
      { label: "Tidak ada", sub: "tadah hujan", nilai: 0 },
      { label: "Sedikit", sub: "", nilai: 3 },
      { label: "Cukup", sub: "", nilai: 5 },
      { label: "Banyak", sub: "", nilai: 7 },
    ] },
    embung: { judul: "Embung atau kolam penampung", daftar: [
      { label: "Tidak punya", sub: "", nilai: 0 },
      { label: "Kecil", sub: "sekitar 500 m³", nilai: 500 },
      { label: "Sedang", sub: "sekitar 1.500 m³", nilai: 1500 },
      { label: "Besar", sub: "sekitar 3.000 m³", nilai: 3000 },
    ] },
    pompa: { judul: "Pompa air", daftar: [
      { label: "Tidak punya", sub: "", nilai: [0, 0] },
      { label: "Punya", sub: "dipakai sekitar 4 jam sehari", nilai: [5, 4] },
    ] },
  };
  const pilihan = {}; // indeks pilihan tiap kelompok
  let kondisiLapor = null;

  function terdekat(daftar, nilai) {
    let terbaik = 0;
    daftar.forEach((p, i) => {
      if (Math.abs(p.nilai - nilai) < Math.abs(daftar[terbaik].nilai - nilai)) terbaik = i;
    });
    return terbaik;
  }
  function bacaPilihanAwal() {
    const skor = K.skorTekstur[$("inTekstur").value] || 3;
    pilihan.tanah = skor <= 2 ? 0 : skor === 3 ? 1 : 2;
    pilihan.resap = terdekat(PILIHAN.resap.daftar, Number($("inPerkolasi").value));
    pilihan.irigasi = terdekat(PILIHAN.irigasi.daftar, Number($("inIrigasi").value));
    pilihan.embung = terdekat(PILIHAN.embung.daftar, Number($("inEmbung").value));
    pilihan.pompa = Number($("inPompaDebit").value) > 0 && Number($("inPompaJam").value) > 0 ? 1 : 0;
  }

  // Gambar penampang sawah: tanah, genangan air (tinggi sesuai status), dan rumpun padi.
  function gambarSawah(status) {
    const tinggi = TINGGI_AIR[status] ?? 0.4;
    const dasar = 104, puncak = 62; // y permukaan tanah & y genangan tertinggi
    const yAir = dasar - (dasar - puncak) * tinggi;
    const rumpun = [40, 92, 144, 196, 248, 300].map((x, i) => {
      const t = 30 + (i % 2) * 6;
      return `<g transform="translate(${x} ${dasar})" class="sawah-padi">
        <path d="M0 0 C-2 -${t * 0.6} -9 -${t * 0.9} -14 -${t}"/><path d="M0 0 C1 -${t * 0.7} 2 -${t} 4 -${t + 6}"/>
        <path d="M0 0 C3 -${t * 0.6} 10 -${t * 0.85} 15 -${t - 2}"/></g>`;
    }).join("");
    const retak = status === "Awas" || status === "Siaga"
      ? `<path class="sawah-retak" d="M66 104l3 7-4 6 3 8M70 111l6 3M162 104l-3 8 4 7-2 9M161 112l-6 4M252 104l4 6-3 7 3 9M253 117l6 2"/>` : "";
    return `<svg class="sawah" viewBox="0 0 340 140" preserveAspectRatio="none" aria-hidden="true">
      <rect class="sawah-tanah" x="0" y="${dasar}" width="340" height="${140 - dasar}"/>
      ${tinggi > 0.08 ? `<path class="sawah-air" d="M0 ${yAir} Q42 ${yAir - 4} 85 ${yAir} T170 ${yAir} T255 ${yAir} T340 ${yAir} V${dasar} H0z"/>` : ""}
      ${retak}${rumpun}
      <line class="sawah-garis" x1="324" y1="${puncak - 6}" x2="324" y2="${dasar}"/>
      ${[0, 0.5, 1].map((p) => `<line class="sawah-garis" x1="318" x2="330" y1="${dasar - (dasar - puncak) * p}" y2="${dasar - (dasar - puncak) * p}"/>`).join("")}
    </svg>`;
  }

  // ---------- Kerangka halaman (dibuat sekali) ----------
  function buatKerangka() {
    $("tampilanPetani").innerHTML = `
      <header class="p-sapa">
        <p class="p-sapa-halo">Halo, Bapak/Ibu Tani</p>
        <h1 class="p-sapa-judul">Sawah <span id="pNama"></span></h1>
      </header>

      <section class="p-status" id="pStatus" aria-live="polite"></section>

      <section class="p-blok">
        <h2 class="p-judul">Yang perlu dilakukan</h2>
        <ul class="p-aksi" id="pAksi"></ul>
      </section>

      <section class="p-blok">
        <h2 class="p-judul">Kalender musim tanam</h2>
        <p class="p-petunjuk">Satu kotak = 10 hari. Ketuk kotak untuk melihat keterangannya.</p>
        <div class="p-kalender" id="pKalender"></div>
        <div class="p-legenda" id="pLegenda"></div>
        <div class="p-detail" id="pDetail"></div>
      </section>

      <div class="p-tombol-grup">
        <a class="p-tombol p-tombol-utama" id="pTombolWa" target="_blank" rel="noopener">${IKON.bagikan}Bagikan ke WhatsApp</a>
        <button type="button" class="p-tombol p-tombol-garis" id="pTombolLapor">${IKON.lapor}Lapor kondisi sawah</button>
      </div>

      <section class="p-blok" id="pKartuLapor">
        <h2 class="p-judul">Bagaimana sawah Anda sekarang?</h2>
        <p class="p-petunjuk">Laporan untuk <b id="pLaporTanggal"></b></p>
        <div class="p-pilihan p-pilihan-lapor" id="pPilihKondisi"></div>
        <label class="p-label" for="pPelapor">Nama Anda</label>
        <input type="text" id="pPelapor" class="p-input" placeholder="Contoh: Pak Darman" autocomplete="name" />
        <button type="button" class="p-tombol p-tombol-utama p-tombol-penuh" id="pKirimLapor">Kirim laporan</button>
        <p class="p-pesan" id="pInfoLapor" role="status"></p>
      </section>

      <details class="p-blok p-lipat" id="pKartuData">
        <summary><span class="p-judul">Data sawah saya</span><span class="p-ubah">${IKON.ubah}<span>Ubah</span></span></summary>
        <label class="p-label" for="pTanam">Kapan mulai tanam?</label>
        <select id="pTanam" class="p-input"></select>
        <div id="pPilihanData"></div>
        <button type="button" class="p-tombol p-tombol-utama p-tombol-penuh" id="pHitung">Hitung ulang perkiraan</button>
        <p class="p-pesan" id="pInfoData" role="status"></p>
      </details>

      <p class="p-catatan">Perkiraan ini dari data cuaca dan model komputer, jadi bisa berbeda dengan kenyataan.
        Tetap cek sawah Anda dan tanyakan ke penyuluh.</p>`;

    $("pTanam").innerHTML = [...$("inDasarianTanam").options].map((o) =>
      `<option value="${o.value}">${E.rentangTanggal(E.DATA[Number(o.value)].kunci)}</option>`).join("");

    $("pPilihKondisi").innerHTML = K.kondisiLapangan.map((k, i) => `
      <button type="button" class="p-opsi p-opsi-ikon" data-kondisi="${k.tingkat}" aria-pressed="false">
        ${IKON[IKON_KONDISI[i]] || ""}<span class="p-opsi-label">${k.nama}</span><span class="p-opsi-sub">${k.ciri}</span>
      </button>`).join("");
    $("pPilihKondisi").addEventListener("click", (e) => {
      const tombol = e.target.closest("[data-kondisi]");
      if (!tombol) return;
      kondisiLapor = Number(tombol.dataset.kondisi);
      $("pPilihKondisi").querySelectorAll(".p-opsi").forEach((b) => {
        b.classList.toggle("aktif", b === tombol);
        b.setAttribute("aria-pressed", b === tombol);
      });
    });

    $("pTombolLapor").addEventListener("click", () =>
      $("pKartuLapor").scrollIntoView({ behavior: "smooth", block: "start" }));
    $("pKirimLapor").addEventListener("click", kirimLaporan);
    $("pHitung").addEventListener("click", hitungUlang);
    $("pKalender").addEventListener("click", (e) => {
      const kotak = e.target.closest("[data-i]");
      if (kotak) E.pilihBaris(Number(kotak.dataset.i));
    });
    $("pLegenda").innerHTML = Object.values(FASE).map((f) => `<span>${IKON[f.ikon]}${f.nama}</span>`).join("");
  }

  function gambarPilihanData() {
    $("pPilihanData").innerHTML = Object.entries(PILIHAN).map(([kunci, kel]) => `
      <p class="p-label">${kel.judul}</p>
      <div class="p-pilihan" data-kelompok="${kunci}" role="group" aria-label="${kel.judul}">
        ${kel.daftar.map((p, i) => `
          <button type="button" class="p-opsi ${pilihan[kunci] === i ? "aktif" : ""}" data-i="${i}" aria-pressed="${pilihan[kunci] === i}">
            <span class="p-opsi-label">${p.label}</span>${p.sub ? `<span class="p-opsi-sub">${p.sub}</span>` : ""}
          </button>`).join("")}
      </div>`).join("");
    $("pPilihanData").querySelectorAll("[data-kelompok]").forEach((grup) => {
      grup.addEventListener("click", (e) => {
        const tombol = e.target.closest("[data-i]");
        if (!tombol) return;
        pilihan[grup.dataset.kelompok] = Number(tombol.dataset.i);
        grup.querySelectorAll(".p-opsi").forEach((b) => {
          b.classList.toggle("aktif", b === tombol);
          b.setAttribute("aria-pressed", b === tombol);
        });
        $("pInfoData").textContent = "Tekan “Hitung ulang perkiraan” untuk melihat hasil baru.";
      });
    });
  }

  // "Penyebab: saran" → judul tebal + kalimat berhuruf besar di awal.
  function teksSaran(s) {
    const [kepala, ...isi] = s.split(": ");
    const sisa = isi.join(": ");
    return isi.length ? `<li><b>${kepala}.</b> ${sisa.charAt(0).toUpperCase() + sisa.slice(1)}</li>` : `<li>${s}</li>`;
  }

  // Kelas warna status untuk CSS (aman, waspada, siaga, awas, bera)
  const kelasStatus = (nama) => (nama === "Tidak ditanami" ? "bera" : nama.toLowerCase());

  // ---------- Isi yang berubah tiap kali hasil dihitung ----------
  function gambar() {
    const k = E.keadaan;
    if (!k.hasil.length) return;
    const hasil = k.hasil;
    const parah = hasil[E.indeksPalingParah(hasil)];
    const ts = TEKS_STATUS[parah.status.nama];
    const rawan = hasil.filter((h) => h.status.nama === parah.status.nama && !h.bera);

    $("pNama").textContent = k.lahan.nama.replace(/^Hamparan Sawah\s+/i, "");
    $("pTanam").value = k.indeksTanam;

    // 1. Status musim ini + gambar genangan sawah
    const aman = parah.status.nama === "Aman";
    $("pStatus").className = `p-status s-${kelasStatus(parah.status.nama)}`;
    $("pStatus").innerHTML = `
      <div class="p-status-teks">
        <p class="p-status-label">Musim tanam ini</p>
        <p class="p-status-judul">${IKON[ts.ikon]}${ts.judul}</p>
        <p class="p-status-kalimat">${ts.kalimat}</p>
        ${aman ? "" : `<p class="p-status-kapan">Paling rawan ${rawan.map((h) => E.rentangTanggal(h.baris.kunci)).join(" dan ")}${
          rawan.some((h) => h.fase && h.fase.kode === "mid") ? ", saat padi berbunga" : ""}.</p>`}
      </div>
      ${gambarSawah(parah.status.nama)}`;

    // 2. Yang perlu dilakukan (saran utama + saran sesuai penyebab, tanpa duplikat)
    const saran = [SARAN_STATUS[parah.status.nama] || SARAN_STATUS.Aman];
    const kode = new Set(hasil.filter((h) => !h.bera && h.status.nama !== "Aman").flatMap((h) => h.pemicu.map((p) => p.kode)));
    kode.forEach((c) => SARAN_PEMICU[c] && saran.push(SARAN_PEMICU[c]));
    $("pAksi").innerHTML = saran.map(teksSaran).join("");

    // 3. Kalender: satu baris per bulan, satu kotak per dasarian
    const perBulan = new Map();
    hasil.forEach((h, i) => {
      const bulan = h.baris.kunci.slice(0, 7);
      if (!perBulan.has(bulan)) perBulan.set(bulan, []);
      perBulan.get(bulan).push({ h, i });
    });
    $("pKalender").innerHTML = [...perBulan.entries()].map(([bulan, isi]) => `
      <div class="p-bulan">
        <div class="p-bulan-nama">${NAMA_BULAN[Number(bulan.slice(5, 7)) - 1]}<small>${bulan.slice(0, 4)}</small></div>
        <div class="p-bulan-kotak">${isi.map(({ h, i }) => {
          const t = TEKS_STATUS[h.status.nama];
          const fase = h.fase ? FASE[h.fase.kode] : null;
          const tgl = E.rentangTanggal(h.baris.kunci).split(" ")[0];
          return `<button type="button" class="p-kotak s-${kelasStatus(h.status.nama)} ${i === k.pilihan ? "terpilih" : ""}" data-i="${i}"
              aria-pressed="${i === k.pilihan}" aria-label="${E.rentangTanggal(h.baris.kunci)}: ${h.status.nama}">
            <span class="p-kotak-tgl">${tgl}</span>${IKON[fase ? fase.ikon : "kosong"]}<span class="p-kotak-status">${t.judul}</span>
          </button>`;
        }).join("")}</div>
      </div>`).join("");

    // 4. Keterangan kotak terpilih
    const h = hasil[k.pilihan];
    const t = TEKS_STATUS[h.status.nama];
    const hujan = teksHujan(h.baris.p_rf);
    const fase = h.fase ? FASE[h.fase.kode] : null;
    const saranKotak = h.bera ? ["Sawah belum ditanami atau sudah panen."]
      : [SARAN_STATUS[h.status.nama], ...h.pemicu.map((p) => SARAN_PEMICU[p.kode]).filter(Boolean)];
    $("pDetail").className = `p-detail s-${kelasStatus(h.status.nama)}`;
    $("pDetail").innerHTML = `
      <div class="p-detail-kepala">
        <span class="p-detail-tgl">${E.rentangTanggal(h.baris.kunci)}</span>
        <span class="p-detail-status">${IKON[t.ikon]}${t.judul}</span>
      </div>
      <div class="p-detail-baris">
        <div class="p-info">${IKON[fase ? fase.ikon : "kosong"]}<span>${fase ? `Padi ${fase.nama.toLowerCase()}` : "Tidak ditanami"}${h.bera ? "" : `<small>umur ${h.hst} hari</small>`}</span></div>
        <div class="p-info p-info-air">${IKON[hujan.ikon]}<span>${hujan.nama}<small>sekitar ${Math.round(h.baris.p_rf)} mm dalam 10 hari</small></span></div>
      </div>
      <ul class="p-detail-saran">${saranKotak.map(teksSaran).join("")}</ul>`;
    $("pLaporTanggal").textContent = E.rentangTanggal(h.baris.kunci);

    // 5. Tombol WhatsApp: buka WhatsApp dengan pesan ringkasan (petani sendiri yang memilih penerima).
    $("pTombolWa").href = "https://wa.me/?text=" + encodeURIComponent(E.teksWa());
  }

  // ---------- Aksi ----------
  function hitungUlang() {
    const isi = (kel) => PILIHAN[kel].daftar[pilihan[kel]].nilai;
    $("inDasarianTanam").value = $("pTanam").value;
    $("inAwc").value = ""; // pakai jenis tanah
    $("inAwc").dispatchEvent(new Event("change"));
    $("inTekstur").value = isi("tanah");
    $("inPerkolasi").value = isi("resap");
    $("inIrigasi").value = isi("irigasi");
    $("inEmbung").value = isi("embung");
    [$("inPompaDebit").value, $("inPompaJam").value] = isi("pompa");
    E.generate();
    $("pInfoData").textContent = "Perkiraan sudah diperbarui.";
    $("pStatus").scrollIntoView({ behavior: "smooth", block: "start" });
  }

  function kirimLaporan() {
    const info = $("pInfoLapor");
    info.className = "p-pesan";
    if (kondisiLapor === null) {
      info.textContent = "Pilih dulu kondisi sawah Anda.";
      info.classList.add("salah");
      return;
    }
    $("lapDasarian").value = E.keadaan.pilihan;
    $("lapKondisi").value = kondisiLapor;
    $("lapPelapor").value = $("pPelapor").value.trim() || "Petani";
    $("lapCatatan").value = "";
    $("formLaporan").dispatchEvent(new Event("submit", { cancelable: true }));
    const gagal = /^Gagal/.test($("lapInfo").textContent);
    info.textContent = gagal ? "Laporan tidak tersimpan. Penyimpanan di perangkat ini tidak bisa dipakai."
      : "Laporan terkirim. Terima kasih.";
    info.classList.add(gagal ? "salah" : "berhasil");
    if (!gagal) {
      kondisiLapor = null;
      $("pPilihKondisi").querySelectorAll(".p-opsi").forEach((b) => {
        b.classList.remove("aktif");
        b.setAttribute("aria-pressed", "false");
      });
    }
  }

  function mulai() {
    E = window.EWS;
    if (!E) return;
    // Logo header: ikon padi garis (dipakai semua peran).
    const logo = document.querySelector(".header .logo");
    if (logo) logo.innerHTML = IKON.padi;
    buatKerangka();
    bacaPilihanAwal();
    gambarPilihanData();
    gambar();
    document.addEventListener("ews:ubah", gambar);
  }

  // app.js memulai di DOMContentLoaded; petani.js dimuat setelahnya jadi pendengar ini jalan sesudahnya.
  document.addEventListener("DOMContentLoaded", mulai);
})();
