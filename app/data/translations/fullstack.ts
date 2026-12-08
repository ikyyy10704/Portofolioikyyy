import type { ProjectTranslation } from "../localize";

export const fullstackTranslations: Record<string, ProjectTranslation> = {
  "zyscor-saas-erp-pos-ess": {
    title: "Platform SaaS Zyscor: ERP, POS & ESS untuk UMKM",
    category: "Full Stack · Proyek Kerja",
    description:
      "Merancang ulang alur onboarding dan memperbaiki template Konstruksi pada platform SaaS multi-tenant (ERP, POS, ESS) yang dipakai 4 bisnis klien termasuk UMKM, sambil memimpin tim 3 orang.",
    longDescription:
      "Zyscor adalah platform SaaS multi-tenant dari PT. Zyscor Teknologi Digital yang menyatukan ERP, kasir (point of sale), dan employee self service bagi usaha kecil dan menengah. Saya magang di sana pada September sampai Desember 2026 sebagai Full Stack Developer dan System Analyst, sekaligus project manager untuk template industri Konstruksi. Pekerjaan saya mencakup alur onboarding inti, template Konstruksi di ketiga modul, dan lapisan keamanan akun.",
    caseStudy: {
      context:
        "PT. Zyscor Teknologi Digital · Sep 2026 - Des 2026 · Peran: Full Stack Developer, System Analyst & Project Manager (template Konstruksi).",
      problemHeading: "Masalah",
      problem: [
        "Pengguna baru tersangkut sebelum sempat memakai produk. Alur awal tidak mengikuti cara bisnis menyiapkan dirinya, sehingga banyak yang membuat perusahaan tidak lengkap, salah memilih template, atau berhenti di tengah setup, dan beban dukungan jatuh ke tim.",
        "Template industri Konstruksi punya masalah alur dan logika yang melintasi batas modul: masalah di ERP muncul lagi di POS atau ESS, sehingga memperbaiki satu layar demi satu layar tidak pernah menuntaskannya.",
        "Seiring bertambahnya bisnis yang bergabung, pemuatan data awal menjadi lambat dan keamanan akun perlu naik kelas dari sekadar kata sandi menjadi sesuatu yang dipercaya pemilik usaha untuk menyimpan data perusahaannya.",
      ],
      highlightLabels: ["Bisnis Klien", "Tim Dipimpin", "Modul", "Periode"],
      sections: {
        onboarding: {
          heading: "Desain Ulang Onboarding",
          navLabel: "Onboarding",
          body:
            "Alur inti dibangun ulang mengikuti urutan bisnis menyiapkan dirinya, sehingga setiap layar berikutnya bisa mengandalkan data yang dibutuhkannya sudah ada.",
          bullets: [
            "Alur baru: masuk, pilih atau buat perusahaan, pilih template bisnis, lalu isi data perusahaan. Setiap langkah hanya meminta apa yang dibutuhkan langkah berikutnya.",
            "Pemuatan data awal dioptimalkan sehingga perusahaan baru lebih cepat sampai ke dashboard yang siap pakai.",
            "Hasil: waktu setup lebih singkat dan keluhan pengguna berkurang di 4 bisnis klien, termasuk UMKM, yang memakai platform ini.",
          ],
          captions: [
            "Halaman masuk, langkah pertama alur onboarding yang baru.",
            "Dashboard bisnis yang dibuka perusahaan setelah setup selesai.",
          ],
        },
        "construction-template": {
          heading: "Template Konstruksi",
          navLabel: "Template",
          body:
            "Sebagai project manager template Konstruksi, saya memimpin tim 3 orang untuk menuntaskan masalah alur dan logika yang melintasi ERP, POS, dan ESS, alih-alih menambal tiap modul secara terpisah.",
          bullets: [
            "Memetakan setiap alur kerja konstruksi dari awal sampai akhir di ketiga modul sebelum mengubah kode, agar perbaikan di satu modul tidak merusak modul lain.",
            "Membagi pekerjaan ke tim dan meninjau hasilnya terhadap alur yang sudah dipetakan.",
          ],
          captions: ["Modul kasir (point of sale).", "Manajemen pelanggan di dalam modul ERP."],
        },
        security: {
          heading: "Keamanan Akun",
          navLabel: "Keamanan",
          body:
            "Pemilik usaha menyimpan data perusahaan dan karyawan di platform ini, sehingga lapisan akun diperkuat.",
          bullets: [
            "Aturan kata sandi yang lebih ketat.",
            "Enkripsi data sensitif.",
            "Autentikasi multi-faktor (MFA).",
            "Verifikasi email dan nomor telepon untuk pemulihan akun.",
          ],
        },
      },
    },
  },

  "construction-management-system": {
    title: "Sistem Manajemen Konstruksi",
    category: "Full Stack · Proyek Kerja",
    description:
      "Membangun dan mengintegrasikan modul sistem manajemen konstruksi internal di PT. Gasni Aditama Konstruksi, dipakai di 15 proyek aktif oleh 12 staf lapangan untuk penjadwalan, absensi, laporan lapangan, dan portal klien real-time.",
    longDescription:
      "Sebelum sistem ini ada, PT. Gasni Aditama Konstruksi menjalankan proyeknya lewat grup WhatsApp dan kertas. Jadwal, absensi, laporan lapangan, dan termin pembayaran tersimpan di tempat berbeda, dan klien harus bertanya untuk tahu perkembangan proyeknya. Saya bekerja sebagai Full Stack Developer dan System Analyst, memetakan SOP pemilik perusahaan menjadi satu sistem yang mencakup penjadwalan, absensi, laporan lapangan, keuangan proyek, dan portal klien.",
    caseStudy: {
      context:
        "PT. Gasni Aditama Konstruksi, BSD Tangerang · Jul 2025 - Sep 2026 · Peran: Full Stack Developer & System Analyst · Video demo memakai data dummy.",
      problemHeading: "Masalah",
      problem: [
        "Informasi proyek tersebar di chat WhatsApp dan formulir kertas. Project manager harus mengejar staf lapangan untuk update, dan tidak ada satu tampilan yang menyatukan jadwal, progres, dan keuangan sebuah proyek.",
        "Klien tidak punya akses langsung ke proyeknya. Setiap pertanyaan soal progres atau termin pembayaran harus lewat telepon atau chat.",
      ],
      highlightLabels: ["Proyek Aktif", "Staf Lapangan", "Libur Lebaran Ditangani", "Stack"],
      sections: {
        "sop-mapping": {
          heading: "Dari SOP ke Sistem",
          navLabel: "SOP",
          body:
            "Perancangan dimulai dari SOP pemilik perusahaan, bukan dari layar. Setiap prosedur menjadi alur dengan penanggung jawab dan serah terima yang jelas.",
          bullets: [
            "Penjadwalan dengan bobot item pekerjaan dan milestone mingguan, sehingga progres fisik dan progres keuangan bisa dibandingkan berdampingan.",
            "Pemantauan absensi yang terhubung dengan mesin fingerprint.",
            "Mekanisme jeda dan sinkron ulang untuk libur Lebaran 14 hari, sehingga jadwal bergeser bersama alih-alih semua item tampil terlambat.",
          ],
          captions: [
            "Perbandingan progres (keuangan, fisik, pengeluaran modal) di atas timeline jadwal mingguan.",
            "Pemantauan absensi real-time dari mesin fingerprint.",
          ],
        },
        reporting: {
          heading: "Laporan Lapangan & Review",
          navLabel: "Laporan",
          body:
            "Staf lapangan mengirim laporan lewat sistem, project manager meninjaunya, dan update yang disetujui diteruskan ke dashboard klien.",
          bullets: [
            "Tugas diberikan ke staf lapangan dengan tenggat dan progress bar, lalu ditutup dengan mengunggah hasilnya.",
            "Hanya update yang sudah ditinjau yang sampai ke klien, sehingga tampilan klien tetap akurat.",
            "Termin pembayaran per proyek dicatat lengkap dengan bukti bayar di setiap termin.",
          ],
          captions: [
            "Daftar tugas site engineer: setiap permintaan laporan punya tenggat, status, dan langkah unggah.",
            "Termin pembayaran per proyek, dengan jumlah terbayar, sisa tagihan, dan bukti bayar.",
          ],
        },
        "client-portal": {
          heading: "Portal Klien",
          navLabel: "Portal Klien",
          body:
            "Portal klien lahir dari permintaan klien saat demo. Kini klien bisa melihat progres mingguan, foto lapangan, dan jadwal pembayaran proyeknya sendiri tanpa perlu bertanya.",
          captions: ["Portal klien dengan update progres mingguan dan ringkasan pembayaran (data dummy)."],
        },
        impact: {
          heading: "Dampak",
          bullets: [
            "Dipakai di 15 proyek aktif oleh 12 staf lapangan.",
            "Menggantikan WhatsApp dan kertas sebagai sumber data utama untuk jadwal, progres, dan termin pembayaran.",
          ],
        },
      },
    },
  },

  "suluh-perjuangan-cat": {
    title: "Suluh Perjuangan CAT: Platform Ujian Berbasis Komputer",
    category: "Full Stack · Klien Freelance",
    description:
      "Membangun platform ujian berbasis komputer untuk DPC PDI Perjuangan Kabupaten Sleman, dengan bank soal berversi, paket ujian acak, pemantauan langsung, dan kontrol integritas ujian.",
    longDescription:
      "Platform ujian berbasis komputer (CAT) yang dibangun untuk DPC PDI Perjuangan Kabupaten Sleman pada Oktober sampai November 2026. Peserta mendaftar, diverifikasi admin, lalu mengikuti ujian berwaktu yang dinilai otomatis. Admin mengelola bank soal berversi, membuat paket ujian acak, memantau ujian secara langsung, dan mengekspor hasil. Repositorinya privat, jadi halaman ini menjelaskan sistemnya beserta tangkapan layar.",
    caseStudy: {
      context:
        "Proyek klien freelance untuk DPC PDI Perjuangan Kabupaten Sleman · Okt - Nov 2026 · Peran: Full Stack Developer · Repositori privat.",
      problemHeading: "Kebutuhan",
      problem: [
        "Klien perlu menjalankan ujian seleksi untuk banyak peserta dengan hasil yang bisa dipertanggungjawabkan: setiap peserta mendapat paket yang adil, tidak ada soal yang bisa diubah diam-diam setelahnya, dan setiap upaya kecurangan meninggalkan jejak.",
      ],
      highlightLabels: ["Peran Pengguna", "Login", "Keamanan Admin", "Selesai"],
      sections: {
        participant: {
          heading: "Sisi Peserta",
          navLabel: "Peserta",
          bullets: [
            "Pendaftaran dengan verifikasi admin sebelum peserta bisa ikut ujian.",
            "Login dengan nomor WhatsApp dan token ujian.",
            "Ujian berwaktu dengan penilaian otomatis.",
          ],
          captions: ["Halaman utama untuk peserta."],
        },
        admin: {
          heading: "Sisi Admin",
          navLabel: "Admin",
          bullets: [
            "Bank soal berversi: mengedit soal membuat versi baru, sehingga hasil yang sudah tercatat tidak pernah berubah.",
            "Impor Excel dengan deteksi soal duplikat.",
            "Paket ujian acak yang dibuat dari blueprint.",
            "Pemantauan ujian langsung, ekspor hasil, serta statistik nilai dan tingkat kelulusan.",
          ],
          captions: [
            "Bank soal dengan versi dan impor Excel.",
            "Paket ujian yang dibuat dari blueprint.",
            "Hasil ujian dengan fitur ekspor.",
            "Statistik nilai dan tingkat kelulusan. Angka yang tampil adalah data demo, bukan hasil ujian sebenarnya.",
          ],
        },
        integrity: {
          heading: "Integritas Ujian",
          navLabel: "Integritas",
          bullets: [
            "Kunci satu tab sehingga ujian tidak bisa dibuka dua kali.",
            "Keluar dari layar penuh dan berpindah tab dicatat sebagai pelanggaran.",
            "Autentikasi dua faktor dan penguncian akun untuk admin.",
            "Token login terenkripsi dan audit log untuk aksi admin.",
          ],
        },
      },
    },
  },

  "labsys-lims": {
    title: "Labsys: Sistem Informasi Manajemen Laboratorium",
    category: "Full Stack · Klien Freelance",
    description:
      "Merancang dan membangun sistem informasi manajemen laboratorium yang mencakup pasien dan sampel, alur kerja lab, inventaris, kontrol kualitas, dan pelaporan, dengan akses multi-role serta laporan PDF dan Excel otomatis.",
    longDescription:
      "Labsys adalah sistem informasi manajemen laboratorium yang dibangun untuk klien freelance pada 2025. Saya bekerja sebagai System Analyst dan Full Stack Developer, mulai dari memetakan alur kerja lab sampai menyerahkan sistemnya. Sistem ini mencakup lima area inti: manajemen pasien dan sampel, alur kerja lab, inventaris, kontrol kualitas, serta administrasi dan pelaporan.",
    caseStudy: {
      context: "Proyek klien freelance · 2025 · Peran: System Analyst & Full Stack Developer.",
      problemHeading: "Kebutuhan",
      problem: [
        "Lab membutuhkan satu sistem untuk mengikuti sampel dari pendaftaran sampai hasil, mencatat reagen dan peralatan, dan membuat laporan tanpa menyalin manual antar spreadsheet.",
      ],
      highlightLabels: ["Area Inti", "Akses", "Laporan", "Stack"],
      sections: {
        modules: {
          heading: "Modul Inti",
          navLabel: "Modul",
          bullets: [
            "Manajemen pasien dan sampel.",
            "Alur kerja lab dari penerimaan sampel sampai hasil.",
            "Inventaris, dengan pelacakan dari sampel ke stok.",
            "Kontrol kualitas.",
            "Administrasi dan pelaporan, dengan laporan PDF dan Excel otomatis.",
          ],
          captions: [
            "Dashboard admin.",
            "Manajemen data sampel.",
            "Inventaris sampel, menghubungkan tiap sampel dengan stok yang dipakainya.",
            "Inventaris lab untuk reagen dan peralatan.",
          ],
        },
        access: {
          heading: "Peran & Pelaporan",
          navLabel: "Peran",
          bullets: [
            "Akses multi-role sehingga setiap staf hanya melihat layar sesuai tugasnya.",
            "Laporan dibuat otomatis dalam format PDF dan Excel, bukan disusun manual.",
          ],
        },
      },
    },
  },

  kreasikan: {
    title: "KreasiKan: Platform Konten Media Sosial Berbasis AI",
    category: "Full Stack · GEMASTIK",
    description:
      "Merancang arsitektur dan membangun platform konten media sosial berbasis AI: pipeline AI asinkron lima langkah, pencarian semantik dengan pgvector, langganan dan kredit lewat Stripe, serta penyimpanan Cloudflare R2.",
    longDescription:
      "KreasiKan adalah proyek kelompok untuk GEMASTIK 2025 yang membantu pelaku usaha merencanakan dan membuat konten media sosial dengan AI. Saya berperan sebagai System Analyst dan Full Stack Developer: merancang arsitektur, kontrak API, isolasi multi-tenant, dan buku besar kredit, lalu membangun pipeline AI, pencarian, pembayaran, dan penyimpanan.",
    caseStudy: {
      context: "GEMASTIK 2025 · Proyek kelompok · Peran: System Analyst & Full Stack Developer.",
      problemHeading: "Ide",
      problem: [
        "Usaha kecil tahu mereka butuh konten media sosial rutin, tetapi jarang punya waktu untuk merencanakan kampanye, menulis postingan, dan mengatur kalender. KreasiKan mengubah brief singkat menjadi rencana kampanye, konten, dan jadwal.",
      ],
      highlightLabels: ["Langkah Pipeline AI", "Pencarian", "Pembayaran", "Kompetisi"],
      sections: {
        architecture: {
          heading: "Arsitektur",
          navLabel: "Arsitektur",
          bullets: [
            "Merancang arsitektur sistem dan kontrak API agar anggota tim bisa membangun secara paralel.",
            "Isolasi multi-tenant sehingga setiap bisnis hanya melihat datanya sendiri.",
            "Buku besar kredit yang mencatat setiap kredit masuk dan keluar, sehingga saldo selalu bisa ditelusuri.",
          ],
        },
        features: {
          heading: "Yang Saya Bangun",
          navLabel: "Fitur",
          bullets: [
            "Pipeline AI asinkron lima langkah untuk pembuatan konten, agar proses panjang tidak menahan pengguna.",
            "Pencarian semantik dengan pgvector.",
            "Langganan dan pembelian kredit lewat Stripe.",
            "Penyimpanan file di Cloudflare R2.",
          ],
          captions: [
            "Halaman utama.",
            "Membuat konten dengan AI.",
            "Rencana kampanye yang dihasilkan.",
            "Kalender konten.",
          ],
        },
      },
    },
  },
};
