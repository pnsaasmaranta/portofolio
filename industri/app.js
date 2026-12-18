/* ==========================================================================
   PupukKu — Web Panel Pengawas & Integrasi Kios (Interactive Engine)
   Kelompok 8 · S1 Pendidikan Teknik Informatika · Universitas Negeri Malang
   ========================================================================== */

(() => {
  "use strict";

  // --------------------------------------------------------------------------
  // 1. State & Domain Data (100% selaras Figma P1, K1, K2 & Laporan Industri)
  // --------------------------------------------------------------------------

  const PERIOD_PRESETS = {
    "7d": {
      label: "7 hari terakhir",
      realisasi: 16,
      realisasiDelta: "+2,4% vs pekan lalu",
      verif: 91,
      verifDelta: "+1,2% vs pekan lalu",
      aduanDelta: "+6 dalam 7 hari",
      districts: [
        { name: "Kec. Ngadi", pct: 86, kiosCount: 11, targetTon: 42 },
        { name: "Kec. Sumber", pct: 78, kiosCount: 10, targetTon: 38 },
        { name: "Kec. Tirto", pct: 66, kiosCount: 12, targetTon: 40 },
        { name: "Kec. Mulyo", pct: 62, kiosCount: 9, targetTon: 34 },
        { name: "Kec. Harjo", pct: 49, kiosCount: 10, targetTon: 36 },
        { name: "Kec. Rejo", pct: 37, kiosCount: 10, targetTon: 39 },
      ],
    },
    "30d": {
      label: "30 hari terakhir",
      realisasi: 57,
      realisasiDelta: "+4% vs bulan lalu",
      verif: 87,
      verifDelta: "+2,1% vs bulan lalu",
      aduanDelta: "+18 minggu ini",
      districts: [
        { name: "Kec. Ngadi", pct: 82, kiosCount: 11, targetTon: 145 },
        { name: "Kec. Sumber", pct: 74, kiosCount: 10, targetTon: 132 },
        { name: "Kec. Tirto", pct: 61, kiosCount: 12, targetTon: 138 },
        { name: "Kec. Mulyo", pct: 58, kiosCount: 9, targetTon: 118 },
        { name: "Kec. Harjo", pct: 45, kiosCount: 10, targetTon: 126 },
        { name: "Kec. Rejo", pct: 33, kiosCount: 10, targetTon: 140 },
      ],
    },
    mt1: {
      label: "Musim Tanam I",
      realisasi: 72,
      realisasiDelta: "+9,5% vs MT III 2025",
      verif: 89,
      verifDelta: "+3,8% vs MT III 2025",
      aduanDelta: "+31 sepanjang MT I",
      districts: [
        { name: "Kec. Ngadi", pct: 91, kiosCount: 11, targetTon: 420 },
        { name: "Kec. Sumber", pct: 84, kiosCount: 10, targetTon: 390 },
        { name: "Kec. Tirto", pct: 73, kiosCount: 12, targetTon: 410 },
        { name: "Kec. Mulyo", pct: 68, kiosCount: 9, targetTon: 350 },
        { name: "Kec. Harjo", pct: 56, kiosCount: 10, targetTon: 375 },
        { name: "Kec. Rejo", pct: 44, kiosCount: 10, targetTon: 405 },
      ],
    },
  };

  const state = {
    activeView: "ringkasan",
    period: "30d",
    syncBonusRealisasi: 0,
    syncBonusNgadi: 0,
    baseOpenAduanOffset: 119, // 119 historis + 5 tiket terbuka aktif di daftar = 124 (tepat sesuai Figma!)
    miniMapFilter: "all",
    fullMapFilter: "all",
    fullMapDistrict: "all",
    selectedMiniKiosId: null,
    selectedFullKiosId: "KJ-0142",
    aduanStatusFilter: "all",
    aduanCategoryFilter: "all",
    kiosFilter: "all",
    petaniFilter: "all",
    simScreen: "k1",
    simSelectedQrIndex: 0,
    k1TebusHariIni: 18,
    unreadNotifs: true,

    kiosList: [
      {
        id: "KJ-0142",
        name: "Kios Tani Jaya",
        district: "Kec. Ngadi",
        village: "Desa Ngadirojo",
        owner: "Slamet Riyadi",
        phone: "0812-3401-8821",
        distributor: "CV Tani Abadi",
        score: 4.8,
        urea: 320,
        npk: 120,
        organik: 0,
        updatedAt: "08.10 WIB",
        mapX: 21,
        mapY: 36,
        featuredScore: true,
        inspectionScheduled: false,
      },
      {
        id: "KJ-0155",
        name: "Gapoktan Mekar",
        district: "Kec. Sumber",
        village: "Desa Sumberagung",
        owner: "H. Mulyono",
        phone: "0813-5521-4410",
        distributor: "PT Agro Makmur",
        score: 4.7,
        urea: 480,
        npk: 340,
        organik: 210,
        updatedAt: "08.25 WIB",
        mapX: 44,
        mapY: 23,
        featuredScore: true,
        inspectionScheduled: false,
      },
      {
        id: "KJ-0164",
        name: "UD Sumber Makmur",
        district: "Kec. Tirto",
        village: "Desa Tirtomoyo",
        owner: "Suyanto",
        phone: "0812-8871-9032",
        distributor: "PT Agro Makmur",
        score: 4.5,
        urea: 410,
        npk: 260,
        organik: 180,
        updatedAt: "07.55 WIB",
        mapX: 62,
        mapY: 74,
        featuredScore: true,
        inspectionScheduled: false,
      },
      {
        id: "KJ-0208",
        name: "UD Sari Tani",
        district: "Kec. Rejo",
        village: "Desa Rejowinangun",
        owner: "Bambang Prasetyo",
        phone: "0857-4902-1174",
        distributor: "CV Subur Sentosa",
        score: 3.1,
        urea: 0,
        npk: 35,
        organik: 0,
        updatedAt: "Kemarin 16.40",
        mapX: 85,
        mapY: 71,
        featuredScore: true,
        inspectionScheduled: false,
      },
      {
        id: "KJ-0189",
        name: "Kios Mekar",
        district: "Kec. Harjo",
        village: "Desa Harjomulyo",
        owner: "Dwi Santoso",
        phone: "0821-3349-6502",
        distributor: "CV Subur Sentosa",
        score: 3.3,
        urea: 0,
        npk: 0,
        organik: 45,
        updatedAt: "07.15 WIB",
        mapX: 32,
        mapY: 68,
        featuredScore: false,
        inspectionScheduled: false,
      },
      {
        id: "KJ-0171",
        name: "Gapoktan Makmur",
        district: "Kec. Tirto",
        village: "Desa Tirto Wetan",
        owner: "Supardi",
        phone: "0815-6720-3381",
        distributor: "PT Agro Makmur",
        score: 4.4,
        urea: 140,
        npk: 95,
        organik: 110,
        updatedAt: "08.02 WIB",
        mapX: 74,
        mapY: 39,
        featuredScore: false,
        inspectionScheduled: false,
      },
      {
        id: "KJ-0193",
        name: "Kios Mitra Pangan",
        district: "Kec. Mulyo",
        village: "Desa Mulyorejo",
        owner: "Rina Kusuma",
        phone: "0812-6619-2045",
        distributor: "KUD Jaya Tani",
        score: 4.1,
        urea: 115,
        npk: 80,
        organik: 60,
        updatedAt: "08.32 WIB",
        mapX: 12,
        mapY: 74,
        featuredScore: false,
        inspectionScheduled: false,
      },
      {
        id: "KJ-0214",
        name: "Kios Barokah Tani",
        district: "Kec. Rejo",
        village: "Desa Rejosari",
        owner: "Ahmad Fauzi",
        phone: "0856-4410-8912",
        distributor: "KUD Jaya Tani",
        score: 3.2,
        urea: 90,
        npk: 40,
        organik: 0,
        updatedAt: "Kemarin 15.15",
        mapX: 54,
        mapY: 50,
        featuredScore: false,
        inspectionScheduled: false,
      },
    ],

    aduanList: [
      {
        id: "LP-0317",
        date: "13 Des 2026 · 07.45",
        category: "Harga di atas HET",
        kiosId: "KJ-0142",
        kios: "Kios Tani Jaya",
        district: "Kec. Ngadi",
        reporter: "Sukarno (Gapoktan Tani Makmur)",
        status: "Diproses",
        gps: "-7.9782, 112.6319 (Desa Ngadirojo)",
        detail:
          "Nota pembelian Urea 50 kg tertera Rp 125.000 (HET resmi Rp 112.500/zak). Pelapor melampirkan foto struk tulis tangan dan meminta verifikasi ulang admin kios.",
        note: "Korlap Kec. Ngadi sedang konfirmasi nota resmi ke pemilik kios hari ini pukul 10.00 WIB.",
        featured: true,
      },
      {
        id: "LP-0316",
        date: "13 Des 2026 · 07.12",
        category: "Dipaksa beli nonsubsidi",
        kiosId: "KJ-0208",
        kios: "UD Sari Tani",
        district: "Kec. Rejo",
        reporter: "Wagiman (Petani e-RDKK)",
        status: "Baru",
        gps: "-8.0314, 112.6911 (Desa Rejowinangun)",
        detail:
          "Petani diminta membeli 1 botol pupuk cair nonsubsidi Rp 65.000 sebagai syarat menebus kuota NPK Phonska subsidi. Sudah dilaporkan oleh 3 petani dalam pekan yang sama.",
        note: "",
        featured: true,
      },
      {
        id: "LP-0312",
        date: "12 Des 2026 · 14.30",
        category: "Stok kosong saat jadwal",
        kiosId: "KJ-0189",
        kios: "Kios Mekar",
        district: "Kec. Harjo",
        reporter: "Siti Aminah (Ketua Poktan Harjo)",
        status: "Baru",
        gps: "-8.0195, 112.6488 (Desa Harjomulyo)",
        detail:
          "Antrean penebusan MT I pukul 09.00 WIB terhenti karena Urea dan NPK Phonska kosong (0 kg). Pengiriman dari CV Subur Sentosa terlambat 2 hari.",
        note: "",
        featured: true,
      },
      {
        id: "LP-0309",
        date: "11 Des 2026 · 11.20",
        category: "Data penerima salah",
        kiosId: "KJ-0171",
        kios: "Gapoktan Makmur",
        district: "Kec. Tirto",
        reporter: "Paiman (Petani e-RDKK)",
        status: "Selesai",
        gps: "-7.9910, 112.6754 (Desa Tirto Wetan)",
        detail:
          "Luas lahan pada data e-RDKK tercatat 0,25 ha padahal SPPT terbaru 0,50 ha sehingga kuota NPK kurang 40 kg.",
        note: "Sinkronisasi NIK & luas lahan telah diperbarui oleh operator PPL Kec. Tirto. Kuota susulan aktif.",
        featured: true,
      },
      {
        id: "LP-0306",
        date: "10 Des 2026 · 16.05",
        category: "Harga di atas HET",
        kiosId: "KJ-0214",
        kios: "Kios Barokah Tani",
        district: "Kec. Rejo",
        reporter: "Mulyadi (Petani e-RDKK)",
        status: "Baru",
        gps: "-8.0277, 112.6810 (Desa Rejosari)",
        detail:
          "NPK Phonska dijual Rp 130.000 per zak (melebihi HET Rp 115.000) dengan alasan biaya angkut tambahan tanpa papan informasi harga.",
        note: "",
        featured: false,
      },
      {
        id: "LP-0302",
        date: "09 Des 2026 · 09.40",
        category: "Stok kosong saat jadwal",
        kiosId: "KJ-0193",
        kios: "Kios Mitra Pangan",
        district: "Kec. Mulyo",
        reporter: "Haryanto (Poktan Mulyo)",
        status: "Diproses",
        gps: "-7.9985, 112.6122 (Desa Mulyorejo)",
        detail:
          "Stok Pupuk Organik menipis menjelang jadwal tebus kelompok tani blok barat.",
        note: "KUD Jaya Tani menjadwalkan drop pasokan 2 ton pada 14 Des 2026.",
        featured: false,
      },
      {
        id: "LP-0298",
        date: "07 Des 2026 · 13.15",
        category: "Data penerima salah",
        kiosId: "KJ-0155",
        kios: "Gapoktan Mekar",
        district: "Kec. Sumber",
        reporter: "Jumadi (Petani e-RDKK)",
        status: "Selesai",
        gps: "-7.9690, 112.6520 (Desa Sumberagung)",
        detail: "Salah ketik 1 digit NIK pada daftar cetak gapoktan sehingga kode QR gagal dipindai.",
        note: "Diperbaiki langsung melalui pemutakhiran data e-RDKK Kecamatan Sumber.",
        featured: false,
      },
    ],

    qrQueue: [
      {
        code: "PK-2612-0842",
        farmer: "Pak Slamet",
        gapoktan: "Tani Makmur",
        nik: "3507••••••••4821",
        district: "Kec. Ngadi",
        kios: "Kios Tani Jaya",
        ureaKg: 50,
        npkKg: 40,
        totalHet: 215000,
        status: "Menunggu Tebus",
      },
      {
        code: "PK-2612-0849",
        farmer: "Bu Kartini",
        gapoktan: "Tani Sejahtera",
        nik: "3507••••••••1904",
        district: "Kec. Ngadi",
        kios: "Kios Tani Jaya",
        ureaKg: 40,
        npkKg: 30,
        totalHet: 169500,
        status: "Menunggu Tebus",
      },
    ],

    petaniList: [
      {
        code: "PK-2612-0842",
        farmer: "Pak Slamet",
        gapoktan: "Tani Makmur",
        district: "Kec. Ngadi",
        kios: "Kios Tani Jaya",
        ureaKg: 50,
        npkKg: 40,
        totalHet: 215000,
        status: "Menunggu Tebus",
      },
      {
        code: "PK-2612-0849",
        farmer: "Bu Kartini",
        gapoktan: "Tani Sejahtera",
        district: "Kec. Ngadi",
        kios: "Kios Tani Jaya",
        ureaKg: 40,
        npkKg: 30,
        totalHet: 169500,
        status: "Menunggu Tebus",
      },
      {
        code: "PK-2612-0835",
        farmer: "Pak Sutarjo",
        gapoktan: "Sumber Makmur I",
        district: "Kec. Sumber",
        kios: "Gapoktan Mekar",
        ureaKg: 60,
        npkKg: 50,
        totalHet: 262500,
        status: "Sudah Ditebus",
      },
      {
        code: "PK-2612-0829",
        farmer: "Pak Darman",
        gapoktan: "Tirto Subur",
        district: "Kec. Tirto",
        kios: "UD Sumber Makmur",
        ureaKg: 50,
        npkKg: 50,
        totalHet: 237500,
        status: "Sudah Ditebus",
      },
      {
        code: "PK-2612-0818",
        farmer: "Bu Poniyem",
        gapoktan: "Mulyo Tani",
        district: "Kec. Mulyo",
        kios: "Kios Mitra Pangan",
        ureaKg: 30,
        npkKg: 25,
        totalHet: 132500,
        status: "Sudah Ditebus",
      },
      {
        code: "PK-2612-0811",
        farmer: "Pak Wagiman",
        gapoktan: "Rejo Makmur",
        district: "Kec. Rejo",
        kios: "UD Sari Tani",
        ureaKg: 45,
        npkKg: 35,
        totalHet: 191250,
        status: "Menunggu Tebus",
      },
    ],

    notifications: [
      {
        text: "<strong>Aduan Baru #LP-0316</strong>: Dugaan pemaksaan beli nonsubsidi di <strong>UD Sari Tani (Kec. Rejo)</strong>.",
        time: "18 menit lalu",
      },
      {
        text: "<strong>Stok Habis (0 kg)</strong>: Urea &amp; NPK di <strong>Kios Mekar (Kec. Harjo)</strong> perlu relokasi pasokan.",
        time: "52 menit lalu",
      },
      {
        text: "<strong>Sinkronisasi Kios</strong>: 18 transaksi QR e-RDKK dari <strong>Kios Tani Jaya</strong> tercatat pagi ini.",
        time: "08.10 WIB",
      },
    ],
  };

  // --------------------------------------------------------------------------
  // 2. Utilities
  // --------------------------------------------------------------------------

  const $ = (sel, root = document) => root.querySelector(sel);
  const $$ = (sel, root = document) => Array.from(root.querySelectorAll(sel));

  function esc(str) {
    return String(str ?? "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  function formatIDR(num) {
    return "Rp " + Number(num).toLocaleString("id-ID");
  }

  function formatScore(num) {
    return Number(num).toFixed(1).replace(".", ",");
  }

  function getKiosStockStatus(k) {
    // Sesuai logika lapangan: jika Urea/NPK habis (0) -> habis; jika salah satu menipis (<150) atau organik 0 pd kios kecil -> evaluasi
    if (k.urea === 0 || k.npk === 0) return "habis";
    if (k.urea < 160 || k.npk < 130) {
      // Kios Tani Jaya pada Figma tampil hijau di peta (Urea 320 aman) namun NPK 120 menipis di K1.
      // Jika Urea >= 250 tetap tampil 'aman' di ringkasan wilayah agar konsisten dengan P1 Figma!
      if (k.urea >= 250 && k.npk >= 80) return "aman";
      return "menipis";
    }
    return "aman";
  }

  function getStatusLabel(statusKey) {
    if (statusKey === "aman") return "Aman";
    if (statusKey === "menipis") return "Menipis";
    return "Habis";
  }

  function getAduanOpenCount() {
    const activeOpen = state.aduanList.filter((a) => a.status !== "Selesai").length;
    return state.baseOpenAduanOffset + activeOpen;
  }

  function getLowScoreCount() {
    const lowInSample = state.kiosList.filter((k) => k.score < 3.5).length;
    // 6 historis di kecamatan lain + 3 di daftar terpantau = 9 dari 62 kios (sesuai Figma!)
    return 6 + lowInSample;
  }

  function showToast(title, subtitle = "", variant = "success") {
    const stack = $("#toastStack");
    const toast = document.createElement("div");
    toast.className = `toast ${variant === "warn" ? "warn" : ""}`;
    toast.innerHTML = `
      <div class="toast-icon" aria-hidden="true">
        <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round">
          ${variant === "warn" ? '<path d="M12 9v4"/><path d="M12 17h.01"/>' : '<polyline points="20 6 9 17 4 12"/>'}
        </svg>
      </div>
      <div>
        <div style="font-weight: 700;">${esc(title)}</div>
        ${subtitle ? `<div style="font-size: 12px; color: #cde1d5; margin-top: 2px;">${esc(subtitle)}</div>` : ""}
      </div>
    `;
    stack.appendChild(toast);
    setTimeout(() => {
      toast.style.opacity = "0";
      toast.style.transform = "translateY(8px)";
      toast.style.transition = "all 0.22s ease";
      setTimeout(() => toast.remove(), 240);
    }, 4200);
  }

  // --------------------------------------------------------------------------
  // 3. View Navigation & Header Updates
  // --------------------------------------------------------------------------

  const VIEW_META = {
    ringkasan: {
      title: "Ringkasan Wilayah",
      sub: "Kab. Contoh · Musim Tanam I 2026/27 · data per 13 Des 2026",
    },
    "peta-stok": {
      title: "Peta Stok Kios",
      sub: "Pemantauan sebaran Urea, NPK Phonska, dan Pupuk Organik secara real-time",
    },
    aduan: {
      title: "Manajemen Aduan",
      sub: "Pelacakan tiket pelanggaran HET, bundling nonsubsidi, dan stok kosong",
    },
    kios: {
      title: "Kios & Distributor",
      sub: "Evaluasi kepatuhan HET dan peringkat skor kinerja 62 kios resmi",
    },
    petani: {
      title: "Petani & Gapoktan",
      sub: "Verifikasi penerima kuota e-RDKK dan sinkronisasi penebusan QR",
    },
    laporan: {
      title: "Laporan & Ekspor",
      sub: "Unduh CSV audit, cetak ringkasan rapat dinas, dan dokumentasi proyek",
    },
  };

  function switchView(viewId) {
    state.activeView = viewId;
    $$(".view-section").forEach((sec) => {
      sec.classList.toggle("active", sec.id === `view-${viewId}`);
    });
    $$(".nav-item[data-view]").forEach((btn) => {
      btn.classList.toggle("active", btn.dataset.view === viewId);
    });

    const meta = VIEW_META[viewId] || VIEW_META.ringkasan;
    $("#pageTitle").textContent = meta.title;
    $("#pageSubtitle").innerHTML = `
      <span>${esc(meta.sub)}</span>
      <span id="liveSyncBadge" class="sync-pill">
        <span class="sync-dot"></span>
        Sinkron Kios Aktif
      </span>
    `;

    closeMobileSidebar();
    renderAll();
  }

  // --------------------------------------------------------------------------
  // 4. Renderers
  // --------------------------------------------------------------------------

  function renderKPIs() {
    const preset = PERIOD_PRESETS[state.period];
    const realisasi = Math.min(100, preset.realisasi + state.syncBonusRealisasi);
    const openAduan = getAduanOpenCount();
    const lowKios = getLowScoreCount();

    $("#kpiRealisasiVal").textContent = `${realisasi}%`;
    $("#kpiRealisasiDelta").innerHTML = `<span class="up">&#8593;</span> ${esc(preset.realisasiDelta)}`;
    $("#kpiRealisasiBar").style.width = `${realisasi}%`;

    $("#kpiVerifVal").textContent = `${preset.verif}%`;
    $("#kpiVerifDelta").innerHTML = `<span class="up">&#8593;</span> ${esc(preset.verifDelta)}`;
    $("#kpiVerifBar").style.width = `${preset.verif}%`;

    $("#kpiAduanVal").textContent = String(openAduan);
    $("#kpiAduanDelta").innerHTML = `<span class="down">&#8595;</span> ${esc(preset.aduanDelta)}`;
    $("#kpiAduanBar").style.width = `${Math.min(100, Math.round((openAduan / 260) * 100))}%`;

    $("#kpiKiosVal").textContent = String(lowKios);
    $("#kpiKiosDelta").innerHTML = `<span class="down">&#8595;</span> dari 62 kios`;
    $("#kpiKiosBar").style.width = `${Math.min(100, Math.round((lowKios / 62) * 100))}%`;

    $("#sidebarAduanBadge").textContent = String(openAduan);
    const pendingQr = state.qrQueue.filter((q) => q.status === "Menunggu Tebus").length;
    $("#sidebarQueueBadge").textContent = String(pendingQr);
  }

  function renderDistrictChart() {
    const preset = PERIOD_PRESETS[state.period];
    const container = $("#districtChartContainer");

    const rowsHtml = preset.districts
      .map((d) => {
        const pct = d.name === "Kec. Ngadi" ? Math.min(100, d.pct + state.syncBonusNgadi) : d.pct;
        const tone = pct >= 70 ? "green" : pct >= 50 ? "amber" : "red";
        return `
          <button class="district-row" type="button" data-district="${esc(d.name)}" title="Lihat detail ${esc(d.name)}">
            <span class="district-name">${esc(d.name)}</span>
            <span class="district-bar-track">
              <span class="district-bar-fill ${tone}" style="width: ${pct}%;"></span>
            </span>
            <span class="district-pct ${tone}">${pct}%</span>
          </button>
        `;
      })
      .join("");

    container.innerHTML = `
      <div class="target-line-layer" aria-hidden="true">
        <div class="target-line">
          <span class="target-line-tag">70%</span>
        </div>
      </div>
      ${rowsHtml}
    `;

    $$(".district-row", container).forEach((row) => {
      row.addEventListener("click", () => {
        const dist = row.dataset.district;
        state.fullMapDistrict = dist;
        $("#fullMapDistrictFilter").value = dist;
        switchView("peta-stok");
        showToast(`Filter Wilayah: ${dist}`, "Menampilkan sebaran stok kios di kecamatan terpilih.");
      });
    });
  }

  function renderMapPins(pinsEl, tooltipEl, filterStatus, districtFilter, isFull) {
    pinsEl.innerHTML = "";

    const filteredKios = state.kiosList.filter((k) => {
      if (districtFilter && districtFilter !== "all" && k.district !== districtFilter) return false;
      return true;
    });

    filteredKios.forEach((k) => {
      const status = getKiosStockStatus(k);
      const dimmed = filterStatus !== "all" && status !== filterStatus;
      const isSelected = (isFull ? state.selectedFullKiosId : state.selectedMiniKiosId) === k.id;

      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = `map-pin-btn pin-${status} ${dimmed ? "dimmed" : ""} ${isSelected ? "selected" : ""}`;
      btn.style.left = `${k.mapX}%`;
      btn.style.top = `${k.mapY}%`;
      btn.setAttribute("aria-label", `${k.name} (${getStatusLabel(status)})`);
      btn.innerHTML = `<span class="pin-halo"><span class="pin-core"></span></span>`;

      const showTip = () => {
        if (isFull) state.selectedFullKiosId = k.id;
        else state.selectedMiniKiosId = k.id;
        renderMapTooltip(tooltipEl, k, isFull);
        if (isFull) renderFullMapList();
      };

      btn.addEventListener("mouseenter", showTip);
      btn.addEventListener("click", (e) => {
        e.stopPropagation();
        showTip();
      });

      pinsEl.appendChild(btn);
    });

    const selectedId = isFull ? state.selectedFullKiosId : state.selectedMiniKiosId;
    const activeKios = filteredKios.find((k) => k.id === selectedId);
    if (activeKios && (filterStatus === "all" || getKiosStockStatus(activeKios) === filterStatus)) {
      renderMapTooltip(tooltipEl, activeKios, isFull);
    } else {
      tooltipEl.classList.remove("open");
    }
  }

  function renderMapTooltip(tooltipEl, k, isFull) {
    const status = getKiosStockStatus(k);
    if (isFull) {
      tooltipEl.classList.toggle("flip-top", k.mapY > 52);
    }
    tooltipEl.innerHTML = `
      <div class="map-tooltip-top">
        <div>
          <div class="map-tooltip-name">${esc(k.name)} <span style="font-weight: 500; color: var(--ink-400);">· ${esc(k.id)}</span></div>
          <div style="font-size: 11px; color: var(--ink-500);">${esc(k.village)}, ${esc(k.district)}</div>
        </div>
        <span class="badge badge-${status}">${getStatusLabel(status)}</span>
      </div>
      <div class="map-tooltip-stocks">
        <div class="map-stock-pill">
          <span>Urea</span>
          <strong style="${k.urea === 0 ? "color: var(--red-600);" : ""}">${k.urea} kg</strong>
        </div>
        <div class="map-stock-pill">
          <span>NPK Phonska</span>
          <strong style="${k.npk === 0 ? "color: var(--red-600);" : ""}">${k.npk} kg</strong>
        </div>
        <div class="map-stock-pill">
          <span>Organik</span>
          <strong style="${k.organik === 0 ? "color: var(--red-600);" : ""}">${k.organik} kg</strong>
        </div>
      </div>
      <div class="map-tooltip-foot">
        <span>Diperbarui ${esc(k.updatedAt)}</span>
        <div style="display: flex; gap: 10px;">
          ${isFull && status !== "aman" ? `<button class="card-meta-link" data-restock-req="${esc(k.id)}" type="button" style="font-size: 11.5px;">Minta Pasokan</button>` : ""}
          <button class="card-meta-link" data-open-kios="${esc(k.id)}" type="button" style="font-size: 11.5px;">Profil Kios &rarr;</button>
        </div>
      </div>
    `;
    tooltipEl.classList.add("open");

    const openBtn = $("[data-open-kios]", tooltipEl);
    if (openBtn) {
      openBtn.addEventListener("click", (e) => {
        e.stopPropagation();
        openKiosDrawer(k.id);
      });
    }
    const reqBtn = $("[data-restock-req]", tooltipEl);
    if (reqBtn) {
      reqBtn.addEventListener("click", (e) => {
        e.stopPropagation();
        requestDistributorSupply(k);
      });
    }
  }

  function renderFullMapList() {
    const listEl = $("#fullMapKiosList");
    const filtered = state.kiosList.filter((k) => {
      const st = getKiosStockStatus(k);
      if (state.fullMapFilter !== "all" && st !== state.fullMapFilter) return false;
      if (state.fullMapDistrict !== "all" && k.district !== state.fullMapDistrict) return false;
      return true;
    });

    $("#fullMapCount").textContent = `${filtered.length} kios`;

    if (filtered.length === 0) {
      listEl.innerHTML = `<div style="padding: 24px; text-align: center; color: var(--ink-400); font-size: 13px;">Tidak ada kios sesuai filter saat ini.</div>`;
      return;
    }

    listEl.innerHTML = filtered
      .map((k) => {
        const st = getKiosStockStatus(k);
        const isActive = state.selectedFullKiosId === k.id;
        return `
          <div class="kios-stock-card ${isActive ? "active" : ""}" data-select-kios="${esc(k.id)}">
            <div style="display: flex; align-items: center; justify-content: space-between; gap: 8px; margin-bottom: 6px;">
              <div>
                <div style="font-weight: 700; font-size: 13.5px; color: var(--ink-900);">${esc(k.name)}</div>
                <div style="font-size: 11.5px; color: var(--ink-500);">${esc(k.district)} &middot; ${esc(k.distributor)}</div>
              </div>
              <span class="badge badge-${st}">${getStatusLabel(st)}</span>
            </div>
            <div style="display: flex; gap: 12px; font-size: 12px; color: var(--ink-700); margin-bottom: 8px;" class="tabular">
              <span>Urea: <strong style="${k.urea === 0 ? "color: var(--red-600);" : ""}">${k.urea} kg</strong></span>
              <span>NPK: <strong style="${k.npk === 0 ? "color: var(--red-600);" : ""}">${k.npk} kg</strong></span>
              <span>Org: <strong>${k.organik} kg</strong></span>
            </div>
            <div style="display: flex; align-items: center; justify-content: space-between; font-size: 11px; color: var(--ink-400);">
              <span>Update ${esc(k.updatedAt)}</span>
              <button class="card-meta-link" data-open-kios="${esc(k.id)}" type="button" style="font-size: 11.5px;">Lihat Profil</button>
            </div>
          </div>
        `;
      })
      .join("");

    $$("[data-select-kios]", listEl).forEach((card) => {
      card.addEventListener("click", () => {
        state.selectedFullKiosId = card.dataset.selectKios;
        renderMapPins($("#fullMapPins"), $("#fullMapTooltip"), state.fullMapFilter, state.fullMapDistrict, true);
        renderFullMapList();
      });
    });

    $$("[data-open-kios]", listEl).forEach((btn) => {
      btn.addEventListener("click", (e) => {
        e.stopPropagation();
        openKiosDrawer(btn.dataset.openKios);
      });
    });
  }

  function renderRecentAduan() {
    const tbody = $("#recentAduanBody");
    const rows = state.aduanList.slice(0, 4);
    tbody.innerHTML = rows
      .map((a) => {
        const badgeCls = `badge-${a.status.toLowerCase()}`;
        const btnText = a.status === "Selesai" ? "Detail" : "Tindak Lanjuti";
        const btnCls = a.status === "Selesai" ? "btn-outline" : "btn-soft";
        return `
          <tr>
            <td class="ticket-id">${esc(a.id)}</td>
            <td class="nowrap" style="font-weight: 500; color: var(--ink-900);">${esc(a.category)}</td>
            <td class="nowrap">${esc(a.kios)}</td>
            <td class="nowrap">${esc(a.district)}</td>
            <td><span class="badge ${badgeCls}">${esc(a.status)}</span></td>
            <td style="text-align: right;">
              <button class="btn btn-sm ${btnCls}" data-open-aduan="${esc(a.id)}" type="button">${btnText}</button>
            </td>
          </tr>
        `;
      })
      .join("");

    $$("[data-open-aduan]", tbody).forEach((btn) => {
      btn.addEventListener("click", () => openAduanDrawer(btn.dataset.openAduan));
    });
  }

  function renderFullAduanTable() {
    const tbody = $("#fullAduanBody");
    const filtered = state.aduanList.filter((a) => {
      if (state.aduanStatusFilter !== "all" && a.status !== state.aduanStatusFilter) return false;
      if (state.aduanCategoryFilter !== "all" && a.category !== state.aduanCategoryFilter) return false;
      return true;
    });

    const baruCount = state.aduanList.filter((a) => a.status === "Baru").length;
    const diprosesCount = state.aduanList.filter((a) => a.status === "Diproses").length;
    $("#aduanSummaryMeta").textContent = `${filtered.length} tiket tampil · ${baruCount} Baru · ${diprosesCount} Diproses`;

    if (filtered.length === 0) {
      tbody.innerHTML = `<tr><td colspan="8" style="text-align: center; padding: 28px; color: var(--ink-400);">Tidak ada tiket aduan yang cocok dengan filter.</td></tr>`;
      return;
    }

    tbody.innerHTML = filtered
      .map((a) => {
        const badgeCls = `badge-${a.status.toLowerCase()}`;
        const btnText = a.status === "Selesai" ? "Detail" : "Tindak Lanjuti";
        const btnCls = a.status === "Selesai" ? "btn-outline" : "btn-soft";
        return `
          <tr>
            <td class="ticket-id">${esc(a.id)}</td>
            <td style="font-size: 12px; color: var(--ink-500); white-space: nowrap;">${esc(a.date)}</td>
            <td style="font-weight: 600; color: var(--ink-900);">${esc(a.category)}</td>
            <td>${esc(a.kios)}</td>
            <td>${esc(a.district)}</td>
            <td style="font-size: 12.5px;">${esc(a.reporter)}</td>
            <td><span class="badge ${badgeCls}">${esc(a.status)}</span></td>
            <td style="text-align: right;">
              <button class="btn btn-sm ${btnCls}" data-open-aduan="${esc(a.id)}" type="button">${btnText}</button>
            </td>
          </tr>
        `;
      })
      .join("");

    $$("[data-open-aduan]", tbody).forEach((btn) => {
      btn.addEventListener("click", () => openAduanDrawer(btn.dataset.openAduan));
    });
  }

  function renderKiosScoreWidget() {
    const container = $("#kiosScoreList");
    const featured = state.kiosList.filter((k) => k.featuredScore);

    container.innerHTML = featured
      .map((k) => {
        const isLow = k.score < 3.5;
        return `
          <button class="score-row" type="button" data-open-kios="${esc(k.id)}">
            <div class="score-left">
              <div class="score-icon ${isLow ? "low" : "good"}" aria-hidden="true">
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                  <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2" />
                </svg>
              </div>
              <div>
                <div class="score-name">${esc(k.name)}</div>
                <div class="score-sub">${esc(k.district)} &middot; ${esc(k.id)}</div>
              </div>
            </div>
            <div class="score-val ${isLow ? "low" : "good"}">${formatScore(k.score)}</div>
          </button>
        `;
      })
      .join("");

    $$("[data-open-kios]", container).forEach((btn) => {
      btn.addEventListener("click", () => openKiosDrawer(btn.dataset.openKios));
    });
  }

  function renderKiosDirectory() {
    const tbody = $("#kiosDirectoryBody");
    const filtered = state.kiosList.filter((k) => {
      if (state.kiosFilter === "low") return k.score < 3.5;
      if (state.kiosFilter === "critical") return getKiosStockStatus(k) !== "aman";
      return true;
    });

    tbody.innerHTML = filtered
      .map((k) => {
        const st = getKiosStockStatus(k);
        const isLow = k.score < 3.5;
        return `
          <tr>
            <td>
              <div style="font-weight: 700; color: var(--ink-900);">${esc(k.name)}</div>
              <div style="font-size: 11.5px; color: var(--ink-400);">${esc(k.id)} &middot; ${esc(k.owner)}</div>
            </td>
            <td>${esc(k.district)}</td>
            <td>${esc(k.distributor)}</td>
            <td class="tabular" style="font-size: 12.5px;">
              <strong>${k.urea}</strong> / <strong>${k.npk}</strong> / ${k.organik} kg
            </td>
            <td><span class="badge badge-${st}">${getStatusLabel(st)}</span></td>
            <td>
              <span class="score-val ${isLow ? "low" : "good"}">${formatScore(k.score)} &#9733;</span>
            </td>
            <td style="text-align: right;">
              <button class="btn btn-sm btn-outline" data-open-kios="${esc(k.id)}" type="button">Profil &amp; Audit</button>
            </td>
          </tr>
        `;
      })
      .join("");

    $$("[data-open-kios]", tbody).forEach((btn) => {
      btn.addEventListener("click", () => openKiosDrawer(btn.dataset.openKios));
    });
  }

  function renderPetaniTable() {
    const tbody = $("#petaniTableBody");
    const filtered = state.petaniList.filter((p) => {
      if (state.petaniFilter !== "all" && p.status !== state.petaniFilter) return false;
      return true;
    });

    tbody.innerHTML = filtered
      .map((p) => {
        const isDone = p.status === "Sudah Ditebus";
        return `
          <tr>
            <td class="ticket-id">${esc(p.code)}</td>
            <td>
              <div style="font-weight: 700; color: var(--ink-900);">${esc(p.farmer)}</div>
              <div style="font-size: 11.5px; color: var(--ink-400);">Gapoktan ${esc(p.gapoktan)}</div>
            </td>
            <td>
              <div>${esc(p.kios)}</div>
              <div style="font-size: 11.5px; color: var(--ink-400);">${esc(p.district)}</div>
            </td>
            <td class="tabular">Urea <strong>${p.ureaKg} kg</strong> &middot; NPK <strong>${p.npkKg} kg</strong></td>
            <td class="tabular" style="font-weight: 700;">${formatIDR(p.totalHet)}</td>
            <td>
              <span class="badge ${isDone ? "badge-selesai" : "badge-diproses"}">
                ${isDone ? "Sudah Ditebus (Tersinkron)" : "Menunggu Tebus"}
              </span>
            </td>
          </tr>
        `;
      })
      .join("");
  }

  function renderNotifications() {
    $("#notifDot").style.display = state.unreadNotifs ? "block" : "none";
    $("#notifList").innerHTML = state.notifications
      .map(
        (n) => `
          <div class="notif-item">
            <div>${n.text}</div>
            <span class="notif-time">${esc(n.time)}</span>
          </div>
        `
      )
      .join("");
  }

  function renderAll() {
    renderKPIs();
    renderDistrictChart();
    renderMapPins($("#miniMapPins"), $("#miniMapTooltip"), state.miniMapFilter, "all", false);
    renderMapPins($("#fullMapPins"), $("#fullMapTooltip"), state.fullMapFilter, state.fullMapDistrict, true);
    renderFullMapList();
    renderRecentAduan();
    renderFullAduanTable();
    renderKiosScoreWidget();
    renderKiosDirectory();
    renderPetaniTable();
    renderNotifications();
  }

  // --------------------------------------------------------------------------
  // 5. Slide-Over Drawer (Detail Aduan, Profil Kios, Catat Aduan Baru)
  // --------------------------------------------------------------------------

  function openDrawer(title, sub, bodyHtml, footerHtml) {
    $("#drawerTitle").textContent = title;
    $("#drawerSub").textContent = sub;
    $("#drawerBody").innerHTML = bodyHtml;
    $("#drawerFooter").innerHTML = footerHtml;
    $("#drawerBackdrop").classList.add("open");
    $("#drawerPanel").classList.add("open");
  }

  function closeDrawer() {
    $("#drawerBackdrop").classList.remove("open");
    $("#drawerPanel").classList.remove("open");
  }

  function openAduanDrawer(ticketId) {
    const a = state.aduanList.find((item) => item.id === ticketId);
    if (!a) return;

    const bodyHtml = `
      <div style="display: flex; align-items: center; justify-content: space-between; gap: 10px;">
        <span class="badge badge-${a.status.toLowerCase()}">${esc(a.status)}</span>
        <span style="font-size: 12px; color: var(--ink-400);">${esc(a.date)}</span>
      </div>

      <div class="detail-kv-grid">
        <div class="detail-kv">
          <span>Jenis Pelanggaran / Masalah</span>
          <strong>${esc(a.category)}</strong>
        </div>
        <div class="detail-kv">
          <span>Kios Terlapor</span>
          <strong>${esc(a.kios)} (${esc(a.district)})</strong>
        </div>
        <div class="detail-kv">
          <span>Pelapor</span>
          <strong>${esc(a.reporter)}</strong>
        </div>
        <div class="detail-kv">
          <span>Koordinat Bukti GPS</span>
          <strong class="tabular" style="font-size: 12px;">${esc(a.gps)}</strong>
        </div>
      </div>

      <div class="detail-kv">
        <span>Kronologi &amp; Bukti Lapangan</span>
        <p style="margin: 6px 0 0; font-size: 13px; color: var(--ink-700); line-height: 1.6;">${esc(a.detail)}</p>
      </div>

      <div class="form-group">
        <label class="form-label" for="aduanStatusInput">Perbarui Status Tindak Lanjut</label>
        <select id="aduanStatusInput" class="form-select">
          <option value="Baru" ${a.status === "Baru" ? "selected" : ""}>Baru (Menunggu Verifikasi)</option>
          <option value="Diproses" ${a.status === "Diproses" ? "selected" : ""}>Diproses (Inspeksi Lapangan)</option>
          <option value="Selesai" ${a.status === "Selesai" ? "selected" : ""}>Selesai (Terselesaikan &amp; Notifikasi Petani)</option>
        </select>
      </div>

      <div class="form-group">
        <label class="form-label" for="aduanNoteInput">Catatan Pengawas Dinas Pertanian</label>
        <textarea id="aduanNoteInput" class="form-textarea" rows="3" placeholder="Tuliskan hasil verifikasi lapangan, teguran HET, atau jadwal relokasi stok...">${esc(a.note)}</textarea>
      </div>
    `;

    const footerHtml = `
      <button id="drawerCancelBtn" class="btn btn-outline" type="button">Batal</button>
      <button id="saveAduanBtn" class="btn btn-primary" type="button">Simpan Tindak Lanjut</button>
    `;

    openDrawer(`Tiket Aduan ${a.id}`, `${a.kios} · ${a.district}`, bodyHtml, footerHtml);

    $("#drawerCancelBtn").addEventListener("click", closeDrawer);
    $("#saveAduanBtn").addEventListener("click", () => {
      const nextStatus = $("#aduanStatusInput").value;
      const nextNote = $("#aduanNoteInput").value.trim();
      const prevStatus = a.status;
      a.status = nextStatus;
      a.note = nextNote;

      state.notifications.unshift({
        text: `<strong>Tindak Lanjut ${esc(a.id)}</strong>: Status diubah <strong>${esc(prevStatus)} &rarr; ${esc(nextStatus)}</strong> (${esc(a.kios)}).`,
        time: "Baru saja",
      });
      state.unreadNotifs = true;

      renderAll();
      closeDrawer();
      showToast(
        `Tiket ${a.id} diperbarui (${nextStatus})`,
        nextStatus === "Selesai"
          ? "Angka Aduan Terbuka berkurang & notifikasi terkirim ke pelapor."
          : "Catatan pengawas tersimpan di log audit."
      );
    });
  }

  function openNewAduanDrawer() {
    const kiosOptions = state.kiosList
      .map((k) => `<option value="${esc(k.id)}">${esc(k.name)} (${esc(k.district)})</option>`)
      .join("");

    const bodyHtml = `
      <div class="form-group">
        <label class="form-label" for="newAduanCat">Jenis Masalah</label>
        <select id="newAduanCat" class="form-select">
          <option value="Harga di atas HET">Harga di atas HET</option>
          <option value="Dipaksa beli nonsubsidi">Dipaksa beli nonsubsidi</option>
          <option value="Stok kosong saat jadwal">Stok kosong saat jadwal</option>
          <option value="Data penerima salah">Data penerima salah</option>
        </select>
      </div>
      <div class="form-group">
        <label class="form-label" for="newAduanKios">Kios Terlapor</label>
        <select id="newAduanKios" class="form-select">${kiosOptions}</select>
      </div>
      <div class="form-group">
        <label class="form-label" for="newAduanReporter">Nama Pelapor / Kelompok Tani</label>
        <input id="newAduanReporter" class="form-input" type="text" placeholder="Contoh: Pak Suparman (Poktan Makmur)" />
      </div>
      <div class="form-group">
        <label class="form-label" for="newAduanDetail">Ringkasan Laporan Lapangan</label>
        <textarea id="newAduanDetail" class="form-textarea" rows="3" placeholder="Jelaskan temuan harga, stok, atau kendala e-RDKK..."></textarea>
      </div>
    `;

    const footerHtml = `
      <button id="drawerCancelBtn" class="btn btn-outline" type="button">Batal</button>
      <button id="createAduanSubmit" class="btn btn-primary" type="button">Buat Tiket Aduan</button>
    `;

    openDrawer("Catat Aduan Lapangan Baru", "Nomor tiket akan dibuat otomatis", bodyHtml, footerHtml);

    $("#drawerCancelBtn").addEventListener("click", closeDrawer);
    $("#createAduanSubmit").addEventListener("click", () => {
      const cat = $("#newAduanCat").value;
      const kiosId = $("#newAduanKios").value;
      const reporter = $("#newAduanReporter").value.trim() || "Pelapor Lapangan (Anonim)";
      const detail = $("#newAduanDetail").value.trim() || "Temuan pengawasan lapangan menunggu tindak lanjut korlap kecamatan.";
      const kiosObj = state.kiosList.find((k) => k.id === kiosId) || state.kiosList[0];

      const nextNum = 318 + Math.max(0, state.aduanList.length - 7);
      const newTicket = {
        id: `LP-0${nextNum}`,
        date: "13 Des 2026 · Baru saja",
        category: cat,
        kiosId: kiosObj.id,
        kios: kiosObj.name,
        district: kiosObj.district,
        reporter,
        status: "Baru",
        gps: `-7.9921, 112.6408 (${kiosObj.village})`,
        detail,
        note: "",
        featured: true,
      };

      state.aduanList.unshift(newTicket);
      state.notifications.unshift({
        text: `<strong>Tiket Baru ${esc(newTicket.id)}</strong>: ${esc(cat)} di <strong>${esc(kiosObj.name)}</strong>.`,
        time: "Baru saja",
      });
      state.unreadNotifs = true;
      renderAll();
      closeDrawer();
      showToast(`Tiket ${newTicket.id} tercatat`, `${cat} — ${kiosObj.name} (${kiosObj.district})`);
    });
  }

  function openKiosDrawer(kiosId) {
    const k = state.kiosList.find((item) => item.id === kiosId);
    if (!k) return;

    const status = getKiosStockStatus(k);
    const linkedAduan = state.aduanList.filter((a) => a.kiosId === k.id);

    const aduanHtml =
      linkedAduan.length > 0
        ? linkedAduan
            .map(
              (a) => `
              <div style="display: flex; align-items: center; justify-content: space-between; gap: 10px; padding: 10px 12px; border: 1px solid var(--border); border-radius: 10px;">
                <div>
                  <div style="font-size: 13px; font-weight: 700;">${esc(a.id)} &middot; ${esc(a.category)}</div>
                  <div style="font-size: 11.5px; color: var(--ink-500);">${esc(a.date)}</div>
                </div>
                <button class="btn btn-sm btn-soft" data-jump-aduan="${esc(a.id)}" type="button">${esc(a.status)}</button>
              </div>
            `
            )
            .join("")
        : `<div style="font-size: 12.5px; color: var(--ink-400); padding: 10px 12px; background: var(--surface-subtle); border-radius: 10px;">Tidak ada aduan terbuka pada kios ini.</div>`;

    const bodyHtml = `
      <div style="display: flex; align-items: center; justify-content: space-between; gap: 10px;">
        <span class="badge badge-${status}">Stok ${getStatusLabel(status)}</span>
        <span class="score-val ${k.score < 3.5 ? "low" : "good"}">Skor ${formatScore(k.score)} &#9733;</span>
      </div>

      <div class="detail-kv-grid">
        <div class="detail-kv">
          <span>Pemilik / Admin Kios</span>
          <strong>${esc(k.owner)}</strong>
        </div>
        <div class="detail-kv">
          <span>Kontak Kios</span>
          <strong class="tabular">${esc(k.phone)}</strong>
        </div>
        <div class="detail-kv">
          <span>Wilayah Layanan</span>
          <strong>${esc(k.village)}, ${esc(k.district)}</strong>
        </div>
        <div class="detail-kv">
          <span>Distributor Penyuplai</span>
          <strong>${esc(k.distributor)}</strong>
        </div>
      </div>

      <div>
        <div class="form-label" style="margin-bottom: 8px;">Stok Pupuk Real-Time (Update ${esc(k.updatedAt)})</div>
        <div class="map-tooltip-stocks">
          <div class="map-stock-pill">
            <span>Urea</span>
            <strong style="${k.urea === 0 ? "color: var(--red-600);" : ""}">${k.urea} kg</strong>
          </div>
          <div class="map-stock-pill">
            <span>NPK Phonska</span>
            <strong style="${k.npk === 0 ? "color: var(--red-600);" : ""}">${k.npk} kg</strong>
          </div>
          <div class="map-stock-pill">
            <span>Pupuk Organik</span>
            <strong style="${k.organik === 0 ? "color: var(--red-600);" : ""}">${k.organik} kg</strong>
          </div>
        </div>
      </div>

      <div>
        <div class="form-label" style="margin-bottom: 8px;">Riwayat Aduan Terkait (${linkedAduan.length})</div>
        <div style="display: flex; flex-direction: column; gap: 8px;">${aduanHtml}</div>
      </div>
    `;

    const footerHtml = `
      <button id="reqSupplyDrawerBtn" class="btn btn-outline" type="button">Minta Pasokan</button>
      ${
        k.id === "KJ-0142"
          ? `<button id="openSimFromKiosDrawer" class="btn btn-gold" type="button">Buka Simulasi K1/K2</button>`
          : `<button id="scheduleInspectBtn" class="btn btn-primary" type="button">${k.inspectionScheduled ? "Inspeksi Terjadwal ✓" : "Jadwalkan Inspeksi"}</button>`
      }
    `;

    openDrawer(k.name, `${k.id} · ${k.district}`, bodyHtml, footerHtml);

    $$("[data-jump-aduan]", $("#drawerBody")).forEach((btn) => {
      btn.addEventListener("click", () => openAduanDrawer(btn.dataset.jumpAduan));
    });

    $("#reqSupplyDrawerBtn").addEventListener("click", () => {
      requestDistributorSupply(k);
    });

    const simBtn = $("#openSimFromKiosDrawer");
    if (simBtn) {
      simBtn.addEventListener("click", () => {
        closeDrawer();
        openKiosSimulator("k1");
      });
    }

    const inspectBtn = $("#scheduleInspectBtn");
    if (inspectBtn) {
      inspectBtn.addEventListener("click", () => {
        k.inspectionScheduled = true;
        state.notifications.unshift({
          text: `<strong>Inspeksi Terjadwal</strong>: Korlap ${esc(k.district)} ditugaskan ke <strong>${esc(k.name)}</strong>.`,
          time: "Baru saja",
        });
        state.unreadNotifs = true;
        renderNotifications();
        closeDrawer();
        showToast(`Inspeksi ${k.name} dijadwalkan`, `Korlap ${k.district} menerima surat tugas digital.`);
      });
    }
  }

  function requestDistributorSupply(k) {
    state.notifications.unshift({
      text: `<strong>Permintaan Pasokan Terkirim</strong>: ${esc(k.distributor)} diminta mengirim Urea/NPK ke <strong>${esc(k.name)}</strong>.`,
      time: "Baru saja",
    });
    state.unreadNotifs = true;
    renderNotifications();
    showToast(`Permintaan pasokan dikirim ke ${k.distributor}`, `Prioritas pengiriman untuk ${k.name} (${k.district}).`);
  }

  // --------------------------------------------------------------------------
  // 6. K1 / K2 Mobile Kios Simulator (Real-Time Sync to P1!)
  // --------------------------------------------------------------------------

  function openKiosSimulator(screen = "k1") {
    state.simScreen = screen;
    $("#kiosSimModal").classList.add("open");
    renderPhoneSimulator();
  }

  function closeKiosSimulator() {
    $("#kiosSimModal").classList.remove("open");
  }

  function renderPhoneSimulator() {
    const frame = $("#phoneFrame");
    const kios = state.kiosList.find((k) => k.id === "KJ-0142");
    const pendingList = state.qrQueue.filter((q) => q.status === "Menunggu Tebus");

    $("#switchK1Btn").className = `btn btn-sm ${state.simScreen === "k1" ? "btn-soft" : "btn-outline"}`;
    $("#switchK2Btn").className = `btn btn-sm ${state.simScreen === "k2" ? "btn-soft" : "btn-outline"}`;

    if (state.simScreen === "k1") {
      const ureaStatus = kios.urea === 0 ? "habis" : kios.urea < 150 ? "menipis" : "tersedia";
      const npkStatus = kios.npk === 0 ? "habis" : kios.npk < 150 ? "menipis" : "tersedia";
      const orgStatus = kios.organik === 0 ? "habis" : kios.organik < 150 ? "menipis" : "tersedia";

      const labelMap = { tersedia: "Tersedia", menipis: "Menipis", habis: "Habis" };
      const barMap = { tersedia: "green", menipis: "amber", habis: "red" };

      frame.innerHTML = `
        <div class="phone-statusbar">
          <span>09:41</span>
          <span>5G &middot; 100%</span>
        </div>
        <div class="k1-header">
          <div class="k1-top-row">
            <div class="k1-kios-id">
              <div class="k1-kios-avatar" aria-hidden="true">
                <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="m2 7 4.41-4.41A2 2 0 0 1 7.83 2h8.34a2 2 0 0 1 1.42.59L22 7"/><path d="M4 12v8a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-8"/><path d="M2 7h20"/></svg>
              </div>
              <div>
                <div style="font-weight: 800; font-size: 14px;">${esc(kios.name)}</div>
                <div style="font-size: 11px; color: #b7dec4;">${esc(kios.id)} &middot; Skor ${formatScore(kios.score)} &#9733;</div>
              </div>
            </div>
            <span style="font-size: 11px; background: rgba(255,255,255,0.14); padding: 4px 8px; border-radius: 999px;">K1</span>
          </div>
          <div class="k1-stats-grid">
            <div class="k1-stat-box">
              <div class="k1-stat-num">${state.k1TebusHariIni}</div>
              <div class="k1-stat-lbl">Tebus hari ini</div>
            </div>
            <div class="k1-stat-box">
              <div class="k1-stat-num">${pendingList.length}</div>
              <div class="k1-stat-lbl">Perlu verifikasi</div>
            </div>
            <div class="k1-stat-box">
              <div class="k1-stat-num">0</div>
              <div class="k1-stat-lbl">Aduan terbuka</div>
            </div>
          </div>
        </div>

        <div class="k1-body">
          <div style="display: flex; align-items: center; justify-content: space-between;">
            <strong style="font-size: 13px;">Stok saat ini</strong>
            <span style="font-size: 11px; color: var(--ink-400);">Diperbarui ${esc(kios.updatedAt)}</span>
          </div>

          ${[
            { key: "urea", title: "Urea", kg: kios.urea, st: ureaStatus, max: 450 },
            { key: "npk", title: "NPK Phonska", kg: kios.npk, st: npkStatus, max: 350 },
            { key: "organik", title: "Pupuk Organik", kg: kios.organik, st: orgStatus, max: 300 },
          ]
            .map(
              (item) => `
              <div class="k1-stock-card">
                <div class="k1-stock-top">
                  <div>
                    <div style="font-size: 11.5px; color: var(--ink-500); font-weight: 600;">${item.title}</div>
                    <div class="k1-stock-kg ${item.st === "habis" ? "habis" : ""}">${item.kg} kg</div>
                  </div>
                  <div style="display: flex; align-items: center; gap: 6px;">
                    <span class="badge badge-${item.st}" style="padding: 3px 8px; font-size: 11px;">${labelMap[item.st]}</span>
                    <button class="btn btn-sm btn-soft" data-k1-restock="${item.key}" type="button" style="height: 28px; padding: 0 9px;">+ Perbarui</button>
                  </div>
                </div>
                <div class="progress-track" style="height: 6px;">
                  <div class="progress-fill ${barMap[item.st]}" style="width: ${Math.min(100, Math.max(item.kg === 0 ? 4 : 12, Math.round((item.kg / item.max) * 100)))}%;"></div>
                </div>
              </div>
            `
            )
            .join("")}

          <div style="font-size: 11.5px; color: var(--ink-500); margin-top: auto; padding-top: 6px;">
            ${
              pendingList.length > 0
                ? `${pendingList.length} penebusan menunggu verifikasi &mdash; tekan Scan`
                : "Semua antrean penebusan hari ini sudah tersinkron!"
            }
          </div>

          <button id="k1ScanBtn" class="btn btn-gold" type="button" style="width: 100%; height: 46px; font-size: 14px;">
            Scan Kode Tebus
          </button>
        </div>
      `;

      $$("[data-k1-restock]", frame).forEach((btn) => {
        btn.addEventListener("click", () => {
          const field = btn.dataset.k1Restock;
          kios[field] += 100;
          kios.updatedAt = "Baru saja";
          state.notifications.unshift({
            text: `<strong>Update Stok Kios</strong>: ${esc(kios.name)} menambah +100 kg ${field.toUpperCase()} (Tersinkron ke Peta Stok).`,
            time: "Baru saja",
          });
          state.unreadNotifs = true;
          renderPhoneSimulator();
          renderAll();
          showToast("Stok Kios Diperbarui (+100 kg)", "Peta Stok di Panel Pengawas P1 otomatis ter-update.");
        });
      });

      $("#k1ScanBtn", frame).addEventListener("click", () => {
        state.simScreen = "k2";
        renderPhoneSimulator();
      });
    } else {
      // K2 Scan & Verifikasi QR Screen
      const activeQr = pendingList[0] || state.qrQueue[0];
      const alreadyDone = activeQr.status === "Sudah Ditebus";

      frame.innerHTML = `
        <div class="phone-statusbar dark-cam">
          <span>09:41</span>
          <span>5G &middot; 100%</span>
        </div>
        <div class="k2-screen">
          <div class="k2-topbar">
            <button id="k2BackBtn" class="k2-back-btn" type="button" aria-label="Kembali ke K1">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2"><path d="m15 18-6-6 6-6"/></svg>
            </button>
            <strong style="font-size: 14px;">Scan Kode Tebus</strong>
            <span style="margin-left: auto; font-size: 11px; color: #9dc2ad;">K2</span>
          </div>

          <div class="k2-viewfinder-wrap">
            <div class="k2-scanner-box">
              <span class="k2-corner tl"></span>
              <span class="k2-corner tr"></span>
              <span class="k2-corner bl"></span>
              <span class="k2-corner br"></span>
              <div class="k2-laser"></div>
              <svg width="86" height="86" viewBox="0 0 24 24" fill="none" stroke="rgba(255,255,255,0.28)" stroke-width="1.6">
                <rect width="5" height="5" x="3" y="3" rx="1"/>
                <rect width="5" height="5" x="16" y="3" rx="1"/>
                <rect width="5" height="5" x="3" y="16" rx="1"/>
                <path d="M21 16h-3a2 2 0 0 0-2 2v3"/>
                <path d="M12 7v3a2 2 0 0 1-2 2H7"/>
                <path d="M16 12h2"/>
              </svg>
            </div>
            <div style="font-size: 11.5px; color: #a7c7b5; margin-top: 12px;">Arahkan kamera ke kode QR petani</div>
          </div>

          <div class="k2-sheet">
            <div class="k2-valid-head">
              <div class="k2-check-circle" aria-hidden="true">
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.8"><polyline points="20 6 9 17 4 12"/></svg>
              </div>
              <div>
                <div style="font-weight: 800; font-size: 14px;">${alreadyDone ? "Sudah Diserahkan" : "Kode valid"}</div>
                <div style="font-size: 11px; color: var(--ink-500);">${esc(activeQr.code)} &middot; NIK terverifikasi e-RDKK</div>
              </div>
            </div>

            <div class="k2-kv-row"><span>Penerima</span><strong>${esc(activeQr.farmer)} &middot; ${esc(activeQr.gapoktan)}</strong></div>
            <div class="k2-kv-row"><span>Urea</span><strong>${activeQr.ureaKg} kg</strong></div>
            <div class="k2-kv-row"><span>NPK Phonska</span><strong>${activeQr.npkKg} kg</strong></div>
            <div class="k2-kv-row" style="border-top: 1px solid #edf2ee; margin-top: 4px; padding-top: 7px;">
              <span>Total (sesuai HET)</span>
              <strong style="color: var(--forest-700); font-size: 13.5px;">${formatIDR(activeQr.totalHet)}</strong>
            </div>

            <div class="k2-actions">
              <button id="k2RejectBtn" class="btn btn-sm btn-danger-soft" type="button" style="height: 40px;">Tolak</button>
              <button id="k2ConfirmBtn" class="btn btn-sm btn-primary" type="button" style="height: 40px;" ${alreadyDone ? "disabled" : ""}>
                ${alreadyDone ? "Tersinkron ✓" : "Konfirmasi Penyerahan"}
              </button>
            </div>
          </div>
        </div>
      `;

      $("#k2BackBtn", frame).addEventListener("click", () => {
        state.simScreen = "k1";
        renderPhoneSimulator();
      });

      $("#k2RejectBtn", frame).addEventListener("click", () => {
        state.simScreen = "k1";
        renderPhoneSimulator();
        showToast("Penyerahan Dibatalkan (Look Back)", "Kembali ke Dashboard Kios K1 tanpa memotong kuota.", "warn");
      });

      const confirmBtn = $("#k2ConfirmBtn", frame);
      if (confirmBtn && !alreadyDone) {
        confirmBtn.addEventListener("click", () => {
          activeQr.status = "Sudah Ditebus";
          const petaniRec = state.petaniList.find((p) => p.code === activeQr.code);
          if (petaniRec) petaniRec.status = "Sudah Ditebus";

          kios.urea = Math.max(0, kios.urea - activeQr.ureaKg);
          kios.npk = Math.max(0, kios.npk - activeQr.npkKg);
          kios.updatedAt = "Baru saja";

          state.k1TebusHariIni += 1;
          state.syncBonusRealisasi += 1;
          state.syncBonusNgadi += 1;

          state.notifications.unshift({
            text: `<strong>Tersinkron dari Kios Tani Jaya</strong>: Penyerahan ${esc(activeQr.code)} (${esc(activeQr.farmer)}, ${formatIDR(activeQr.totalHet)}) terverifikasi e-RDKK.`,
            time: "Baru saja",
          });
          state.unreadNotifs = true;

          state.simScreen = "k1";
          renderPhoneSimulator();
          renderAll();
          showToast(
            "Tersinkron ke Panel Pengawas (P1)!",
            `${activeQr.code} (${activeQr.farmer}) selesai. Stok kios & realisasi Kec. Ngadi diperbarui.`
          );
        });
      }
    }
  }

  // --------------------------------------------------------------------------
  // 7. Global Search & CSV Export
  // --------------------------------------------------------------------------

  function handleGlobalSearch(query) {
    const dropdown = $("#searchDropdown");
    const q = query.trim().toLowerCase();
    if (!q) {
      dropdown.classList.remove("open");
      return;
    }

    const matchedAduan = state.aduanList.filter(
      (a) =>
        a.id.toLowerCase().includes(q) ||
        a.category.toLowerCase().includes(q) ||
        a.kios.toLowerCase().includes(q) ||
        a.district.toLowerCase().includes(q)
    );
    const matchedKios = state.kiosList.filter(
      (k) =>
        k.name.toLowerCase().includes(q) ||
        k.id.toLowerCase().includes(q) ||
        k.district.toLowerCase().includes(q) ||
        k.village.toLowerCase().includes(q)
    );

    let html = "";
    if (matchedAduan.length) {
      html += `<div class="search-drop-group">Tiket Aduan</div>`;
      html += matchedAduan
        .slice(0, 4)
        .map(
          (a) => `
          <button class="search-drop-item" type="button" data-search-aduan="${esc(a.id)}">
            <div>
              <strong>${esc(a.id)}</strong> &middot; ${esc(a.category)}
              <div style="font-size: 11px; color: var(--ink-400);">${esc(a.kios)} (${esc(a.district)})</div>
            </div>
            <span class="badge badge-${a.status.toLowerCase()}">${esc(a.status)}</span>
          </button>
        `
        )
        .join("");
    }
    if (matchedKios.length) {
      html += `<div class="search-drop-group">Kios &amp; Desa</div>`;
      html += matchedKios
        .slice(0, 4)
        .map((k) => {
          const st = getKiosStockStatus(k);
          return `
            <button class="search-drop-item" type="button" data-search-kios="${esc(k.id)}">
              <div>
                <strong>${esc(k.name)}</strong>
                <div style="font-size: 11px; color: var(--ink-400);">${esc(k.village)}, ${esc(k.district)}</div>
              </div>
              <span class="badge badge-${st}">${getStatusLabel(st)}</span>
            </button>
          `;
        })
        .join("");
    }

    if (!html) {
      html = `<div style="padding: 16px; text-align: center; font-size: 12.5px; color: var(--ink-400);">Tidak ditemukan hasil untuk "${esc(query)}".</div>`;
    }

    dropdown.innerHTML = html;
    dropdown.classList.add("open");

    $$("[data-search-aduan]", dropdown).forEach((btn) => {
      btn.addEventListener("click", () => {
        dropdown.classList.remove("open");
        openAduanDrawer(btn.dataset.searchAduan);
      });
    });

    $$("[data-search-kios]", dropdown).forEach((btn) => {
      btn.addEventListener("click", () => {
        dropdown.classList.remove("open");
        openKiosDrawer(btn.dataset.searchKios);
      });
    });
  }

  function downloadCsv(filename, headers, rows) {
    const csvLines = [
      headers.join(","),
      ...rows.map((r) => r.map((cell) => `"${String(cell).replace(/"/g, '""')}"`).join(",")),
    ];
    const blob = new Blob(["\uFEFF" + csvLines.join("\n")], { type: "text/csv;charset=utf-8;" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = filename;
    document.body.appendChild(a);
    a.click();
    a.remove();
    URL.revokeObjectURL(url);
  }

  function handleExport(type) {
    $("#exportPopover").classList.remove("open");
    if (type === "print") {
      window.print();
      return;
    }
    if (type === "realisasi") {
      const preset = PERIOD_PRESETS[state.period];
      const rows = preset.districts.map((d) => {
        const pct = d.name === "Kec. Ngadi" ? Math.min(100, d.pct + state.syncBonusNgadi) : d.pct;
        return [d.name, `${pct}%`, pct >= 70 ? "Tercapai (>=70%)" : "Di bawah target", d.kiosCount, preset.label];
      });
      downloadCsv("pupukku-realisasi-wilayah.csv", ["Kecamatan", "Realisasi", "Status Target", "Jumlah Kios", "Periode"], rows);
      showToast("CSV Realisasi Diunduh", "Berkas pupukku-realisasi-wilayah.csv siap dibuka di Excel.");
      return;
    }
    if (type === "aduan") {
      const rows = state.aduanList.map((a) => [a.id, a.date, a.category, a.kios, a.district, a.reporter, a.status, a.note]);
      downloadCsv(
        "pupukku-rekap-aduan.csv",
        ["No Aduan", "Tanggal", "Jenis Masalah", "Kios", "Wilayah", "Pelapor", "Status", "Catatan Pengawas"],
        rows
      );
      showToast("CSV Rekap Aduan Diunduh", "Berkas pupukku-rekap-aduan.csv siap untuk bahan audit.");
    }
  }

  // --------------------------------------------------------------------------
  // 8. Event Wiring & Bootstrap
  // --------------------------------------------------------------------------

  function closeMobileSidebar() {
    $("#sidebar").classList.remove("open");
    $("#sidebarBackdrop").classList.remove("open");
  }

  function bindEvents() {
    // Sidebar navigation
    $$(".nav-item[data-view]").forEach((btn) => {
      btn.addEventListener("click", () => switchView(btn.dataset.view));
    });

    $$("[data-jump]").forEach((btn) => {
      btn.addEventListener("click", () => switchView(btn.dataset.jump));
    });

    $("#kpiAduanCard").addEventListener("click", () => switchView("aduan"));
    $("#kpiKiosCard").addEventListener("click", () => {
      state.kiosFilter = "low";
      $$("#kiosFilterTabs .tab-pill").forEach((b) => b.classList.toggle("active", b.dataset.kfilter === "low"));
      switchView("kios");
    });

    // Mobile sidebar toggle
    $("#mobileMenuBtn").addEventListener("click", () => {
      $("#sidebar").classList.add("open");
      $("#sidebarBackdrop").classList.add("open");
    });
    $("#sidebarBackdrop").addEventListener("click", closeMobileSidebar);

    // Period select
    $("#periodSelect").addEventListener("change", (e) => {
      state.period = e.target.value;
      renderKPIs();
      renderDistrictChart();
      showToast(`Periode diubah: ${PERIOD_PRESETS[state.period].label}`, "Metrik KPI dan grafik kecamatan diperbarui.");
    });

    // Global Search
    $("#globalSearchInput").addEventListener("input", (e) => handleGlobalSearch(e.target.value));
    $("#globalSearchInput").addEventListener("focus", (e) => {
      if (e.target.value.trim()) handleGlobalSearch(e.target.value);
    });

    // Mini Map filter chips
    $$("#miniMapFilters .chip-btn").forEach((btn) => {
      btn.addEventListener("click", () => {
        state.miniMapFilter = btn.dataset.status;
        $$("#miniMapFilters .chip-btn").forEach((b) => b.classList.toggle("active", b === btn));
        renderMapPins($("#miniMapPins"), $("#miniMapTooltip"), state.miniMapFilter, "all", false);
      });
    });

    // Full Map filters
    $$("#fullMapStatusFilters .tab-pill").forEach((btn) => {
      btn.addEventListener("click", () => {
        state.fullMapFilter = btn.dataset.status;
        $$("#fullMapStatusFilters .tab-pill").forEach((b) => b.classList.toggle("active", b === btn));
        renderMapPins($("#fullMapPins"), $("#fullMapTooltip"), state.fullMapFilter, state.fullMapDistrict, true);
        renderFullMapList();
      });
    });

    $("#fullMapDistrictFilter").addEventListener("change", (e) => {
      state.fullMapDistrict = e.target.value;
      renderMapPins($("#fullMapPins"), $("#fullMapTooltip"), state.fullMapFilter, state.fullMapDistrict, true);
      renderFullMapList();
    });

    // Hide mini map tooltip when clicking empty map stage
    $("#miniMapStage").addEventListener("click", () => {
      state.selectedMiniKiosId = null;
      $("#miniMapTooltip").classList.remove("open");
    });

    // Aduan filters & add
    $$("#aduanStatusTabs .tab-pill").forEach((btn) => {
      btn.addEventListener("click", () => {
        state.aduanStatusFilter = btn.dataset.status;
        $$("#aduanStatusTabs .tab-pill").forEach((b) => b.classList.toggle("active", b === btn));
        renderFullAduanTable();
      });
    });

    $("#aduanCategoryFilter").addEventListener("change", (e) => {
      state.aduanCategoryFilter = e.target.value;
      renderFullAduanTable();
    });

    $("#addAduanBtn").addEventListener("click", openNewAduanDrawer);

    // Kios directory filter
    $$("#kiosFilterTabs .tab-pill").forEach((btn) => {
      btn.addEventListener("click", () => {
        state.kiosFilter = btn.dataset.kfilter;
        $$("#kiosFilterTabs .tab-pill").forEach((b) => b.classList.toggle("active", b === btn));
        renderKiosDirectory();
      });
    });

    // Petani filter
    $$("#petaniFilterTabs .tab-pill").forEach((btn) => {
      btn.addEventListener("click", () => {
        state.petaniFilter = btn.dataset.pfilter;
        $$("#petaniFilterTabs .tab-pill").forEach((b) => b.classList.toggle("active", b === btn));
        renderPetaniTable();
      });
    });

    // Export Popover & Buttons
    $("#exportBtn").addEventListener("click", (e) => {
      e.stopPropagation();
      $("#notifPopover").classList.remove("open");
      $("#exportPopover").classList.toggle("open");
    });

    $$("[data-export]").forEach((btn) => {
      btn.addEventListener("click", () => handleExport(btn.dataset.export));
    });

    // Notification Popover
    $("#notifBtn").addEventListener("click", (e) => {
      e.stopPropagation();
      $("#exportPopover").classList.remove("open");
      $("#notifPopover").classList.toggle("open");
    });

    $("#markReadBtn").addEventListener("click", () => {
      state.unreadNotifs = false;
      renderNotifications();
    });

    // Drawer close
    $("#drawerCloseBtn").addEventListener("click", closeDrawer);
    $("#drawerBackdrop").addEventListener("click", closeDrawer);

    // Kios Simulator triggers
    $("#openKiosSimSidebar").addEventListener("click", () => openKiosSimulator("k1"));
    $("#openKiosSimFromMap").addEventListener("click", () => openKiosSimulator("k1"));
    $("#openKiosSimFromPetani").addEventListener("click", () => openKiosSimulator("k2"));
    $("#closeKiosSimBtn").addEventListener("click", closeKiosSimulator);
    $("#doneKiosSimBtn").addEventListener("click", closeKiosSimulator);
    $("#switchK1Btn").addEventListener("click", () => {
      state.simScreen = "k1";
      renderPhoneSimulator();
    });
    $("#switchK2Btn").addEventListener("click", () => {
      state.simScreen = "k2";
      renderPhoneSimulator();
    });

    $("#kiosSimModal").addEventListener("click", (e) => {
      if (e.target === $("#kiosSimModal")) closeKiosSimulator();
    });

    // Close popovers on outside click / Escape
    document.addEventListener("click", (e) => {
      if (!e.target.closest(".popover-anchor")) {
        $("#exportPopover").classList.remove("open");
        $("#notifPopover").classList.remove("open");
      }
      if (!e.target.closest(".search-wrap")) {
        $("#searchDropdown").classList.remove("open");
      }
    });

    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape") {
        closeDrawer();
        closeKiosSimulator();
        closeMobileSidebar();
        $("#exportPopover").classList.remove("open");
        $("#notifPopover").classList.remove("open");
        $("#searchDropdown").classList.remove("open");
      }
    });
  }

  document.addEventListener("DOMContentLoaded", () => {
    bindEvents();
    renderAll();
  });
})();
