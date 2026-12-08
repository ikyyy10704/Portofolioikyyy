import type { Language } from "./LanguageProvider";

interface ExperienceEntry {
  role: string;
  company: string;
  date: string;
  description: string[];
}

interface SiteContent {
  nav: {
    home: string;
    about: string;
    skills: string;
    projects: string;
    experience: string;
    contact: string;
    backToPortfolio: string;
    problem: string;
  };
  hero: {
    badge: string;
    title: string;
    intro: string;
    viewProjects: string;
    downloadCv: string;
    photoAlt: string;
  };
  about: {
    eyebrow: string;
    heading: string;
    paragraphs: string[];
    stats: { value: string; label: string }[];
  };
  skills: {
    eyebrow: string;
    heading: string;
    groups: { title: string; subtitle: string }[];
  };
  projects: {
    eyebrow: string;
    heading: string;
    filters: { all: string; data: string; fullstack: string };
    filterLabel: string;
  };
  experience: {
    eyebrow: string;
    heading: string;
    entries: ExperienceEntry[];
  };
  detail: {
    problemHeading: string;
    aboutProject: string;
    readReport: string;
    visitSite: string;
    watchVideo: string;
    viewSource: string;
    keyVisual: string;
  };
  footer: {
    tagline: string;
    location: string;
    followMe: string;
    workTogether: string;
    servicesTitle: string;
    services: string[];
    quickLinksTitle: string;
    copyright: string;
    privacy: string;
    terms: string;
  };
}

const english: SiteContent = {
  nav: {
    home: "Home",
    about: "About",
    skills: "Skills",
    projects: "Projects",
    experience: "Experience",
    contact: "Contact Me",
    backToPortfolio: "Back to Portfolio",
    problem: "Problem",
  },
  hero: {
    badge: "Full Stack Developer + Data Scientist",
    title: "Building web systems and data products that solve real business problems.",
    intro:
      "I am Rizki Pangestu, an Information Systems student at Universitas Amikom Yogyakarta with hands-on experience in production web applications, machine learning, analytics dashboards, and AI-powered product features.",
    viewProjects: "View Projects",
    downloadCv: "Download CV",
    photoAlt: "Rizki Pangestu - Full Stack Developer & Data Scientist",
  },
  about: {
    eyebrow: "About",
    heading: "A hybrid builder for software, analytics, and creative problem solving.",
    paragraphs: [
      "My work connects full stack engineering with data science. I have built production systems for a multi-tenant ERP/POS/ESS SaaS platform, construction operations, laboratory workflows, an online exam platform, an AI content platform, SaaS laundry management, and a trading journal with AI-driven analysis.",
      "On the data side, I work with machine learning, computer vision, predictive analytics, recommendation systems, and dashboarding. I enjoy turning raw information into products that are practical, clear, and ready for users.",
    ],
    stats: [
      { value: "3.87", label: "GPA / 4.00" },
      { value: "18", label: "Real Projects" },
      { value: "45%", label: "Engagement Growth" },
      { value: "2", label: "Languages" },
    ],
  },
  skills: {
    eyebrow: "Skills",
    heading: "Technical toolkit from CV and project experience.",
    groups: [
      {
        title: "Full Stack Development",
        subtitle: "Production web systems and API integration",
      },
      {
        title: "Data Science & Analytics",
        subtitle: "Machine learning, dashboards, and predictive analytics",
      },
      {
        title: "Design & Creative",
        subtitle: "Visual communication for products and campaigns",
      },
    ],
  },
  projects: {
    eyebrow: "Projects",
    heading: "My Portfolio.",
    filters: { all: "All", data: "Data", fullstack: "Fullstack" },
    filterLabel: "Filter projects by field",
  },
  experience: {
    eyebrow: "Experience",
    heading: "Career, education, and organization highlights.",
    entries: [
      {
        role: "Full Stack Developer & System Analyst Intern",
        company: "PT. Zyscor Teknologi Digital · Yogyakarta",
        date: "Sep 2026 - Dec 2026",
        description: [
          "Redesigned the multi-tenant onboarding flow of a SaaS ERP/POS/ESS platform and optimized initial data loading, shortening setup time and reducing user complaints across 4 client businesses, including SMEs.",
          "Led a 3-person team as project manager for the Construction industry template, resolving flow and logic issues across ERP, POS, and ESS modules.",
          "Strengthened account security during registration, implementing stricter password policies, encryption for sensitive data, multi-factor authentication, and email/phone verification for account recovery.",
        ],
      },
      {
        role: "Full Stack Developer & System Analyst",
        company: "PT. Gasni Aditama Konstruksi · BSD, Tangerang",
        date: "Jul 2025 - Sep 2026",
        description: [
          "Built and integrated new modules (PHP/CodeIgniter 3, MySQL, REST API) for an in-house construction management system used across 15 active projects by 12 field staff, covering multi-project scheduling and field reporting.",
          "Maintained data accuracy and system reliability across modules through ongoing monitoring and structured data management.",
        ],
      },
      {
        role: "Internship Leader, Junior Graphic Designer",
        company: "KBMDG Studio · Padang",
        date: "Jan 2022 - May 2022",
        description: [
          "Selected as Internship Batch 12 Leader, coordinating a team of interns and liaising with the creative lead on project delivery and timelines.",
          "Awarded “Best Intern” of the batch for design quality and overall performance.",
          "Conceptualized and delivered 20+ design projects (Adobe Illustrator, Photoshop, After Effects) with a 100% client satisfaction rate; pioneered a workflow that cut revision cycles by 40%.",
        ],
      },
      {
        role: "Data Scientist Participant",
        company: "Coding Camp 2026 by DBS Foundation x Dicoding · Bandung",
        date: "Feb 2026 - Jun 2026",
        description: [
          "Served as Data Scientist in a cross-functional capstone team, building “Jivara”, a health-tech application using computer vision for food detection and medication adherence tracking.",
          "Led data collection, transformation, and dataset preparation for the computer vision model, and defined the business problem framing for the team.",
          "Built a Streamlit dashboard to visualize food–drug interaction monitoring and adherence tracking.",
          "Completed an intensive Data Science learning path (Python, machine learning, data processing, visualization), passing all 3 mandatory achievement checkpoints.",
        ],
      },
      {
        role: "Member, Data Science Division",
        company: "AMCC (Amikom Computer Club) · Sleman",
        date: "Nov 2023 - Jul 2025",
        description: [
          "Collaborated with fellow members on data-related projects, technical problem-solving, and internal knowledge-sharing workshops.",
          "Completed a structured final project assigned by AMCC facilitators as part of the division's learning program.",
        ],
      },
      {
        role: "Leadership & Activities",
        company: "Organizations, talks, and events",
        date: "2023 - 2026",
        description: [
          "Board of Directors, Business Pillar Division, JJC Amikom Jogja (2026).",
          "Speaker, “Blockchain 101” Talk Show, FORBISDA HIPMI DIY, presented on blockchain fundamentals and Web3 trends (2026).",
          "Speaker, RAKERCAB & FORBISCAB HIPMI BPC Kota Yogyakarta, delivered a session on crypto investment to around 100 participants (2026).",
          "Head of OKK Division, HIPMI PT Amikom Yogyakarta, led membership recruitment and cadre development (2024).",
          "Delegate, AIESEC Future Leaders Winter Peak (AIESEC in UGM), completed an intensive youth leadership program (2024).",
          "Chairman, HIPMI PT Amikom Inauguration Committee, coordinated the inauguration event (2023).",
          "Liaison Officer, International Business Pitching Competition, CYE JCI (2023).",
        ],
      },
    ],
  },
  detail: {
    problemHeading: "The Problem",
    aboutProject: "About the Project",
    readReport: "Read Full Report (PDF)",
    visitSite: "Visit Live Site",
    watchVideo: "Watch Demo Video",
    viewSource: "View Source Code",
    keyVisual: "key visualisation",
  },
  footer: {
    tagline:
      "A creator exploring tech and AI. Building digital experiences and sharing the journey.",
    location: "Daerah Istimewa Yogyakarta, Indonesia",
    followMe: "Follow me",
    workTogether: "Let's Work Together",
    servicesTitle: "Services",
    services: [
      "Full Stack Development",
      "Data Science & ML",
      "Web Analytics",
      "UI/UX Design",
      "Company Profile",
    ],
    quickLinksTitle: "Quick Links",
    copyright: "© 2026 Rizki Pangestu. All rights reserved.",
    privacy: "Privacy Policy",
    terms: "Terms of Service",
  },
};

const indonesian: SiteContent = {
  nav: {
    home: "Beranda",
    about: "Tentang",
    skills: "Keahlian",
    projects: "Proyek",
    experience: "Pengalaman",
    contact: "Hubungi Saya",
    backToPortfolio: "Kembali ke Portofolio",
    problem: "Masalah",
  },
  hero: {
    badge: "Full Stack Developer + Data Scientist",
    title: "Membangun sistem web dan produk data yang menyelesaikan masalah bisnis nyata.",
    intro:
      "Saya Rizki Pangestu, mahasiswa Sistem Informasi di Universitas Amikom Yogyakarta dengan pengalaman langsung membangun aplikasi web produksi, machine learning, dasbor analitik, dan fitur produk berbasis AI.",
    viewProjects: "Lihat Proyek",
    downloadCv: "Unduh CV",
    photoAlt: "Rizki Pangestu - Full Stack Developer & Data Scientist",
  },
  about: {
    eyebrow: "Tentang",
    heading: "Perpaduan antara rekayasa perangkat lunak, analitik, dan pemecahan masalah kreatif.",
    paragraphs: [
      "Pekerjaan saya menghubungkan full stack engineering dengan data science. Saya sudah membangun sistem produksi untuk platform SaaS ERP/POS/ESS multi-tenant, operasional konstruksi, alur kerja laboratorium, platform ujian online, platform konten berbasis AI, manajemen laundry berbasis SaaS, dan jurnal trading dengan analisis berbasis AI.",
      "Di sisi data, saya bekerja dengan machine learning, computer vision, analitik prediktif, sistem rekomendasi, dan dasbor. Saya menikmati proses mengubah data mentah menjadi produk yang praktis, jelas, dan siap dipakai pengguna.",
    ],
    stats: [
      { value: "3.87", label: "IPK / 4.00" },
      { value: "18", label: "Proyek Nyata" },
      { value: "45%", label: "Pertumbuhan Engagement" },
      { value: "2", label: "Bahasa" },
    ],
  },
  skills: {
    eyebrow: "Keahlian",
    heading: "Perangkat teknis dari pengalaman kerja dan proyek.",
    groups: [
      {
        title: "Full Stack Development",
        subtitle: "Sistem web produksi dan integrasi API",
      },
      {
        title: "Data Science & Analitik",
        subtitle: "Machine learning, dasbor, dan analitik prediktif",
      },
      {
        title: "Desain & Kreatif",
        subtitle: "Komunikasi visual untuk produk dan kampanye",
      },
    ],
  },
  projects: {
    eyebrow: "Proyek",
    heading: "Portofolio Saya.",
    filters: { all: "Semua", data: "Data", fullstack: "Fullstack" },
    filterLabel: "Saring proyek berdasarkan bidang",
  },
  experience: {
    eyebrow: "Pengalaman",
    heading: "Sorotan karier, pendidikan, dan organisasi.",
    entries: [
      {
        role: "Full Stack Developer & System Analyst Intern",
        company: "PT. Zyscor Teknologi Digital · Yogyakarta",
        date: "Sep 2026 - Des 2026",
        description: [
          "Merancang ulang alur onboarding multi-tenant platform SaaS ERP/POS/ESS dan mengoptimalkan pemuatan data awal, mempersingkat waktu setup dan mengurangi keluhan pengguna di 4 bisnis klien, termasuk UMKM.",
          "Memimpin tim 3 orang sebagai project manager template industri Konstruksi, menuntaskan masalah alur dan logika di modul ERP, POS, dan ESS.",
          "Memperkuat keamanan akun saat registrasi dengan aturan kata sandi lebih ketat, enkripsi data sensitif, autentikasi multi-faktor, serta verifikasi email/telepon untuk pemulihan akun.",
        ],
      },
      {
        role: "Full Stack Developer & System Analyst",
        company: "PT. Gasni Aditama Konstruksi · BSD, Tangerang",
        date: "Jul 2025 - Sep 2026",
        description: [
          "Membangun dan mengintegrasikan modul baru (PHP/CodeIgniter 3, MySQL, REST API) untuk sistem manajemen konstruksi internal yang dipakai di 15 proyek aktif oleh 12 staf lapangan, mencakup penjadwalan multi-proyek dan laporan lapangan.",
          "Menjaga akurasi data dan keandalan sistem di seluruh modul melalui pemantauan rutin dan pengelolaan data terstruktur.",
        ],
      },
      {
        role: "Internship Leader, Junior Graphic Designer",
        company: "KBMDG Studio · Padang",
        date: "Jan 2022 - Mei 2022",
        description: [
          "Terpilih sebagai Ketua Magang Angkatan 12, mengoordinasikan tim magang dan menjadi penghubung dengan creative lead untuk penyelesaian dan jadwal proyek.",
          "Meraih penghargaan “Best Intern” angkatan atas kualitas desain dan kinerja keseluruhan.",
          "Merancang dan menyelesaikan 20+ proyek desain (Adobe Illustrator, Photoshop, After Effects) dengan tingkat kepuasan klien 100%; merintis alur kerja yang memangkas siklus revisi hingga 40%.",
        ],
      },
      {
        role: "Peserta Data Scientist",
        company: "Coding Camp 2026 by DBS Foundation x Dicoding · Bandung",
        date: "Feb 2026 - Jun 2026",
        description: [
          "Berperan sebagai Data Scientist dalam tim capstone lintas fungsi, membangun “Jivara”, aplikasi health-tech berbasis computer vision untuk deteksi makanan dan pemantauan kepatuhan minum obat.",
          "Memimpin pengumpulan, transformasi, dan penyiapan dataset untuk model computer vision, serta merumuskan kerangka masalah bisnis untuk tim.",
          "Membangun dasbor Streamlit untuk memvisualisasikan pemantauan interaksi obat dan makanan serta kepatuhan minum obat.",
          "Menyelesaikan learning path Data Science intensif (Python, machine learning, pengolahan data, visualisasi) dan lulus ketiga checkpoint pencapaian wajib.",
        ],
      },
      {
        role: "Anggota Divisi Data Science",
        company: "AMCC (Amikom Computer Club) · Sleman",
        date: "Nov 2023 - Jul 2025",
        description: [
          "Berkolaborasi dengan sesama anggota pada proyek berbasis data, pemecahan masalah teknis, dan workshop berbagi pengetahuan internal.",
          "Menyelesaikan proyek akhir terstruktur dari fasilitator AMCC sebagai bagian dari program pembelajaran divisi.",
        ],
      },
      {
        role: "Kepemimpinan & Kegiatan",
        company: "Organisasi, pembicara, dan acara",
        date: "2023 - 2026",
        description: [
          "Board of Directors, Divisi Pilar Bisnis, JJC Amikom Jogja (2026).",
          "Pembicara, Talk Show “Blockchain 101”, FORBISDA HIPMI DIY, membawakan materi dasar blockchain dan tren Web3 (2026).",
          "Pembicara, RAKERCAB & FORBISCAB HIPMI BPC Kota Yogyakarta, membawakan sesi investasi kripto untuk sekitar 100 peserta (2026).",
          "Ketua Divisi OKK, HIPMI PT Amikom Yogyakarta, memimpin rekrutmen anggota dan kaderisasi (2024).",
          "Delegasi, AIESEC Future Leaders Winter Peak (AIESEC in UGM), menyelesaikan program kepemimpinan pemuda intensif (2024).",
          "Ketua Panitia Pelantikan HIPMI PT Amikom, mengoordinasikan acara pelantikan (2023).",
          "Liaison Officer, International Business Pitching Competition, CYE JCI (2023).",
        ],
      },
    ],
  },
  detail: {
    problemHeading: "Latar Belakang Masalah",
    aboutProject: "Tentang Proyek Ini",
    readReport: "Baca Laporan Lengkap (PDF)",
    visitSite: "Kunjungi Situs",
    watchVideo: "Tonton Video Demo",
    viewSource: "Lihat Kode Sumber",
    keyVisual: "visualisasi utama",
  },
  footer: {
    tagline:
      "Seorang kreator yang menekuni teknologi dan AI. Membangun pengalaman digital dan membagikan prosesnya.",
    location: "Daerah Istimewa Yogyakarta, Indonesia",
    followMe: "Ikuti saya",
    workTogether: "Mari Bekerja Sama",
    servicesTitle: "Layanan",
    services: [
      "Full Stack Development",
      "Data Science & ML",
      "Web Analytics",
      "Desain UI/UX",
      "Company Profile",
    ],
    quickLinksTitle: "Tautan Cepat",
    copyright: "© 2026 Rizki Pangestu. Seluruh hak cipta dilindungi.",
    privacy: "Kebijakan Privasi",
    terms: "Syarat Layanan",
  },
};

const contentByLanguage: Record<Language, SiteContent> = {
  en: english,
  id: indonesian,
};

export function siteContent(language: Language): SiteContent {
  return contentByLanguage[language] ?? english;
}
