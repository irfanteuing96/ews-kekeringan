// =====================================================================
// petani.js — TAMPILAN PETANI (peran awal). Huruf besar, tombol besar,
// bahasa sehari-hari, tanpa angka teknis H/V/C/R.
// Tidak ada rumus di sini: semua angka diambil dari hasil app.js (window.EWS),
// dan isian "Data sawah saya" ditulis ke form asli lalu memanggil Generate.
// =====================================================================

(function () {
  const K = window.CONFIG;
  const $ = (id) => document.getElementById(id);
  let E = null; // window.EWS, diisi setelah app.js siap

  // ---------- Kata-kata sederhana untuk petani ----------
  const TEKS_STATUS = {
    "Aman":    { ikon: "✅", judul: "AMAN",    kalimat: "Air untuk sawah diperkirakan cukup." },
    "Waspada": { ikon: "⚠️", judul: "WASPADA", kalimat: "Air mulai kurang. Mulai hati-hati dan siapkan cadangan air." },
    "Siaga":   { ikon: "🟠", judul: "SIAGA",   kalimat: "Sawah terancam kekeringan. Air perlu diatur dengan ketat." },
    "Awas":    { ikon: "🚨", judul: "AWAS",    kalimat: "Kekeringan berat. Sebaiknya jangan menanam dulu." },
    "Tidak ditanami": { ikon: "⚪", judul: "TIDAK DITANAMI", kalimat: "Sawah belum ditanami atau sudah panen." },
  };
  const SARAN_STATUS = {
    "Aman":    "Lanjutkan tanam seperti biasa dan cek air sawah secara rutin.",
    "Waspada": "Cek air sawah setiap hari dan siapkan sumber air cadangan (pompa, sumur, atau embung).",
    "Siaga":   "Atur giliran air dengan kelompok tani. Dahulukan sawah yang padinya sedang berbunga.",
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
    initial:     { ikon: "🌱", nama: "Baru tanam" },
    development: { ikon: "🌿", nama: "Tumbuh" },
    mid:         { ikon: "🌾", nama: "Berbunga" },
    late:        { ikon: "🍚", nama: "Menguning" },
  };
  function teksHujan(mm) {
    if (mm < 20) return { ikon: "☀️", nama: "Hujan sangat sedikit" };
    if (mm < 50) return { ikon: "🌤️", nama: "Hujan sedikit" };
    if (mm < 100) return { ikon: "🌦️", nama: "Hujan sedang" };
    return { ikon: "🌧️", nama: "Hujan banyak" };
  }
  const IKON_KONDISI = ["💧", "🌤️", "🏜️", "🔥"];

  // ---------- Pilihan "Data sawah saya" (nilai = angka yang ditulis ke form asli) ----------
  // Nilai disusun supaya pilihan awal sama persis dengan data contoh di data-lahan.js.
  const PILIHAN = {
    tanah: { judul: "Jenis tanah sawah", daftar: [
      { label: "Tanah liat", sub: "lengket, lama kering", nilai: "clay" },
      { label: "Tanah lempung", sub: "sedang", nilai: "loam" },
      { label: "Tanah berpasir", sub: "cepat kering", nilai: "sandy loam" },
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
    embung: { judul: "Embung / kolam penampung", daftar: [
      { label: "Tidak punya", sub: "", nilai: 0 },
      { label: "Kecil", sub: "± 500 m³", nilai: 500 },
      { label: "Sedang", sub: "± 1.500 m³", nilai: 1500 },
      { label: "Besar", sub: "± 3.000 m³", nilai: 3000 },
    ] },
    pompa: { judul: "Pompa air", daftar: [
      { label: "Tidak punya", sub: "", nilai: [0, 0] },
      { label: "Punya", sub: "± 4 jam sehari", nilai: [5, 4] },
    ] },
  };
  const pilihan = {}; // indeks pilihan tiap kelompok
  let kondisiLapor = null;

  // Pilihan yang paling dekat dengan angka di form asli (untuk tanda awal).
  function terdekat(daftar, nilai) {
    let terbaik = 0;
    daftar.forEach((p, i) => {
      if (Math.abs(p.nilai - nilai) < Math.abs(daftar[terbaik].nilai - nilai)) terbaik = i;
    });
    return terbaik;
  }
  function bacaPilihanAwal() {
    const tekstur = $("inTekstur").value;
    const skor = K.skorTekstur[tekstur] || 3;
    pilihan.tanah = skor <= 2 ? 0 : skor === 3 ? 1 : 2;
    pilihan.resap = terdekat(PILIHAN.resap.daftar, Number($("inPerkolasi").value));
    pilihan.irigasi = terdekat(PILIHAN.irigasi.daftar, Number($("inIrigasi").value));
    pilihan.embung = terdekat(PILIHAN.embung.daftar, Number($("inEmbung").value));
    pilihan.pompa = Number($("inPompaDebit").value) > 0 && Number($("inPompaJam").value) > 0 ? 1 : 0;
  }

  // ---------- Kerangka halaman (dibuat sekali) ----------
  function buatKerangka() {
    $("tampilanPetani").innerHTML = `
      <div class="p-sapa">
        <div class="p-sapa-judul">Halo, Bapak/Ibu Tani 👋</div>
        <div class="p-sapa-sub">Perkiraan kekeringan untuk sawah <b id="pNama"></b></div>
      </div>

      <div class="p-status" id="pStatus"></div>

      <div class="p-kartu">
        <h2 class="p-judul">✅ Yang perlu dilakukan</h2>
        <ol class="p-aksi" id="pAksi"></ol>
      </div>

      <div class="p-kartu">
        <h2 class="p-judul">📅 Kalender 4 bulan ke depan</h2>
        <p class="p-petunjuk">Ketuk satu kotak untuk melihat keterangan 10 hari itu.</p>
        <div class="p-kalender" id="pKalender"></div>
        <div class="p-legenda" id="pLegenda"></div>
        <div class="p-detail" id="pDetail"></div>
      </div>

      <div class="p-tombol-grup">
        <a class="p-tombol p-tombol-wa" id="pTombolWa" target="_blank" rel="noopener">📲 Bagikan ke WhatsApp</a>
        <button type="button" class="p-tombol p-tombol-lapor" id="pTombolLapor">📝 Lapor kondisi sawah</button>
      </div>

      <div class="p-kartu" id="pKartuLapor">
        <h2 class="p-judul">📝 Bagaimana kondisi sawah Anda sekarang?</h2>
        <p class="p-petunjuk">Laporan untuk: <b id="pLaporTanggal"></b></p>
        <div class="p-pilihan p-pilihan-lapor" id="pPilihKondisi"></div>
        <label class="p-label">Nama Anda
          <input type="text" id="pPelapor" class="p-input" placeholder="mis. Pak Darman" autocomplete="name" />
        </label>
        <button type="button" class="p-tombol p-tombol-utama" id="pKirimLapor">Kirim laporan</button>
        <div class="p-pesan" id="pInfoLapor" role="status"></div>
      </div>

      <details class="p-kartu p-lipat" id="pKartuData">
        <summary class="p-judul">🌾 Data sawah saya <span class="p-ubah">Ubah ›</span></summary>
        <label class="p-label">Kapan mulai tanam?
          <select id="pTanam" class="p-input"></select>
        </label>
        <div id="pPilihanData"></div>
        <button type="button" class="p-tombol p-tombol-utama" id="pHitung">🔄 Hitung ulang perkiraan</button>
        <div class="p-pesan" id="pInfoData" role="status"></div>
      </details>

      <p class="p-catatan">Perkiraan dari data cuaca dan model komputer. Bisa berbeda dengan kenyataan,
        jadi tetap cek sawah Anda dan tanyakan ke penyuluh.</p>`;

    // Tanggal tanam: sama dengan pilihan di form asli, ditulis dengan tanggal yang mudah dibaca.
    $("pTanam").innerHTML = [...$("inDasarianTanam").options].map((o) => {
      const kunci = E.DATA[Number(o.value)].kunci;
      return `<option value="${o.value}">${E.rentangTanggal(kunci)}</option>`;
    }).join("");

    $("pPilihKondisi").innerHTML = K.kondisiLapangan.map((k, i) => `
      <button type="button" class="p-opsi" data-kondisi="${k.tingkat}">
        <span class="p-opsi-ikon">${IKON_KONDISI[i] || "•"}</span>
        <span class="p-opsi-label">${k.nama}</span><span class="p-opsi-sub">${k.ciri}</span>
      </button>`).join("");
    $("pPilihKondisi").addEventListener("click", (e) => {
      const tombol = e.target.closest("[data-kondisi]");
      if (!tombol) return;
      kondisiLapor = Number(tombol.dataset.kondisi);
      $("pPilihKondisi").querySelectorAll(".p-opsi").forEach((b) => b.classList.toggle("aktif", b === tombol));
    });

    $("pTombolLapor").addEventListener("click", () =>
      $("pKartuLapor").scrollIntoView({ behavior: "smooth", block: "start" }));
    $("pKirimLapor").addEventListener("click", kirimLaporan);
    $("pHitung").addEventListener("click", hitungUlang);
    $("pKalender").addEventListener("click", (e) => {
      const kotak = e.target.closest("[data-i]");
      if (kotak) E.pilihBaris(Number(kotak.dataset.i));
    });
  }

  function gambarPilihanData() {
    $("pPilihanData").innerHTML = Object.entries(PILIHAN).map(([kunci, kel]) => `
      <div class="p-label">${kel.judul}</div>
      <div class="p-pilihan" data-kelompok="${kunci}">
        ${kel.daftar.map((p, i) => `
          <button type="button" class="p-opsi ${pilihan[kunci] === i ? "aktif" : ""}" data-i="${i}">
            <span class="p-opsi-label">${p.label}</span>${p.sub ? `<span class="p-opsi-sub">${p.sub}</span>` : ""}
          </button>`).join("")}
      </div>`).join("");
    $("pPilihanData").querySelectorAll("[data-kelompok]").forEach((grup) => {
      grup.addEventListener("click", (e) => {
        const tombol = e.target.closest("[data-i]");
        if (!tombol) return;
        pilihan[grup.dataset.kelompok] = Number(tombol.dataset.i);
        grup.querySelectorAll(".p-opsi").forEach((b) => b.classList.toggle("aktif", b === tombol));
        $("pInfoData").textContent = "Tekan “Hitung ulang” untuk melihat hasil baru.";
      });
    });
  }

  // ---------- Isi yang berubah tiap kali hasil dihitung ----------
  function gambar() {
    const k = E.keadaan;
    if (!k.hasil.length) return;
    const hasil = k.hasil;
    const parah = hasil[E.indeksPalingParah(hasil)];
    const ts = TEKS_STATUS[parah.status.nama];
    const rawan = hasil.filter((h) => h.status.nama === parah.status.nama && !h.bera);

    $("pNama").textContent = k.lahan.nama;
    $("pTanam").value = k.indeksTanam;

    // 1. Status musim ini
    const aman = parah.status.nama === "Aman";
    $("pStatus").style.setProperty("--warna", parah.status.warna);
    $("pStatus").innerHTML = `
      <div class="p-status-ikon">${ts.ikon}</div>
      <div>
        <div class="p-status-label">Musim tanam ini</div>
        <div class="p-status-judul">${ts.judul}</div>
        <div class="p-status-kalimat">${ts.kalimat}</div>
        ${aman ? "" : `<div class="p-status-kapan">Paling rawan: <b>${rawan.map((h) => E.rentangTanggal(h.baris.kunci)).join(", ")}</b>
          ${rawan.some((h) => h.fase && h.fase.kode === "mid") ? " (saat padi berbunga)" : ""}</div>`}
      </div>`;

    // 2. Yang perlu dilakukan (saran utama + saran sesuai penyebab, tanpa duplikat)
    const saran = [SARAN_STATUS[parah.status.nama] || SARAN_STATUS.Aman];
    const kode = new Set(hasil.filter((h) => !h.bera && h.status.nama !== "Aman").flatMap((h) => h.pemicu.map((p) => p.kode)));
    kode.forEach((c) => SARAN_PEMICU[c] && saran.push(SARAN_PEMICU[c]));
    $("pAksi").innerHTML = saran.map((s) => `<li>${s}</li>`).join("");

    // 3. Kalender 12 kotak
    $("pKalender").innerHTML = hasil.map((h, i) => {
      const t = TEKS_STATUS[h.status.nama];
      const fase = h.fase ? FASE[h.fase.kode] : null;
      return `<button type="button" class="p-kotak ${i === k.pilihan ? "terpilih" : ""}" data-i="${i}"
          style="--warna:${h.status.warna}" aria-label="${E.rentangTanggal(h.baris.kunci)}: ${h.status.nama}">
        <span class="p-kotak-tgl">${E.rentangTanggal(h.baris.kunci).replace(/ \d{4}$/, "")}</span>
        <span class="p-kotak-ikon">${fase ? fase.ikon : "–"}</span>
        <span class="p-kotak-status">${t.judul === "TIDAK DITANAMI" ? "Kosong" : h.status.nama}</span>
      </button>`;
    }).join("");
    $("pLegenda").innerHTML = Object.values(FASE).map((f) => `<span>${f.ikon} ${f.nama}</span>`).join("");

    // 4. Keterangan kotak terpilih
    const h = hasil[k.pilihan];
    const t = TEKS_STATUS[h.status.nama];
    const hujan = teksHujan(h.baris.p_rf);
    const fase = h.fase ? FASE[h.fase.kode] : null;
    const saranKotak = h.bera ? ["Sawah belum ditanami / sudah panen."]
      : [SARAN_STATUS[h.status.nama], ...h.pemicu.map((p) => SARAN_PEMICU[p.kode]).filter(Boolean)];
    $("pDetail").style.setProperty("--warna", h.status.warna);
    $("pDetail").innerHTML = `
      <div class="p-detail-kepala">
        <div><div class="p-detail-tgl">${E.rentangTanggal(h.baris.kunci)}</div>
          <div class="p-detail-status">${t.ikon} ${t.judul}</div></div>
      </div>
      <div class="p-detail-baris">
        <div class="p-info">${fase ? fase.ikon : "⚪"}<span>${fase ? `Padi ${fase.nama.toLowerCase()}` : "Tidak ditanami"}${h.bera ? "" : `<small>umur ${h.hst} hari</small>`}</span></div>
        <div class="p-info">${hujan.ikon}<span>${hujan.nama}<small>± ${Math.round(h.baris.p_rf)} mm dalam 10 hari</small></span></div>
      </div>
      <ul class="p-detail-saran">${saranKotak.map((s) => `<li>${s}</li>`).join("")}</ul>`;
    $("pLaporTanggal").textContent = E.rentangTanggal(h.baris.kunci);

    // 5. Tombol WhatsApp: buka WhatsApp dengan pesan ringkasan (pengguna sendiri yang memilih penerima).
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
    $("pInfoData").textContent = "✓ Perkiraan sudah diperbarui.";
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
    info.textContent = gagal ? "Laporan gagal disimpan di perangkat ini." : "✓ Terima kasih, laporan Anda sudah tercatat.";
    info.classList.add(gagal ? "salah" : "berhasil");
    if (!gagal) {
      kondisiLapor = null;
      $("pPilihKondisi").querySelectorAll(".p-opsi").forEach((b) => b.classList.remove("aktif"));
    }
  }

  function mulai() {
    E = window.EWS;
    if (!E) return;
    buatKerangka();
    bacaPilihanAwal();
    gambarPilihanData();
    gambar();
    document.addEventListener("ews:ubah", gambar);
  }

  // app.js memulai di DOMContentLoaded; petani.js dimuat setelahnya jadi pendengar ini jalan sesudahnya.
  document.addEventListener("DOMContentLoaded", mulai);
})();
