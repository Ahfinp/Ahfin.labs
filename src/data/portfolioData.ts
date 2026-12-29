export type AchievementCategory =
  | 'semua'
  | 'jaringan'
  | 'pengalaman'
  | 'akademik'
  | 'prestasi';

export interface AchievementItem {
  id: string;
  title: string;
  issuer: string;
  dateLabel: string;
  year: string;
  category: Exclude<AchievementCategory, 'semua'>;
  categoryLabel: string;
  credentialId?: string;
  highlight?: string;
  imageSrc?: string;
  imageAspect?: 'landscape' | 'portrait';
  pdfSrc?: string;
  summary: string;
  points: string[];
  featured?: boolean;
}

export interface ExperienceItem {
  id: string;
  role: string;
  company: string;
  period: string;
  location: string;
  note?: string;
  responsibilities: string[];
}

export interface EducationItem {
  id: string;
  school: string;
  degree: string;
  period: string;
  location: string;
  status?: string;
  description: string;
  skills: string[];
}

export interface FieldPhotoItem {
  id: string;
  title: string;
  subtitle: string;
  imageSrc: string;
  location: string;
  span?: 'wide' | 'normal';
}

export interface TechPillar {
  id: 'networking' | 'coding' | 'design' | 'blockchain';
  title: string;
  subtitle: string;
  description: string;
  skills: string[];
}

export const PROFILE = {
  name: 'Ahfin',
  fullName: 'Ahfin',
  portraitSrc: '/assets/aistudio/IMG-20261229-WA0002_2403462c.jpg',
  tagline: 'Computer Science Student & Network Engineer',
  campusLabel: 'BINUS University · Jakarta',
  headline: 'Dari jaringan lokal ke dunia kode tanpa kompromi.',
  summary:
    'Mahasiswa Computer Science di BINUS University (2026–2030) sekaligus lulusan TKJ SMKS Candra Naya. Terbiasa turun langsung menjaga jaringan ISP dan operasional IT event nasional, kini aktif mendalami C++, OOP, web, serta infrastruktur jaringan.',
  location: 'Tambora, Jakarta Barat',
  phoneDisplay: '0857-1459-3040',
  phoneRaw: '085714593040',
  whatsappUrl: 'https://wa.me/6285714593040',
  email: 'ahfinp@gmail.com',
  linkedinUrl: 'https://www.linkedin.com/in/ahfin-bong-66b6b8366',
  binusStartIso: '2026-09-01T00:00:00+07:00',
  binusGraduateIso: '2030-09-01T00:00:00+07:00',
  education: {
    school: 'BINUS University',
    major: 'Computer Science',
    period: 'Sep 2026 – Sep 2030',
    location: 'Jakarta',
  },
};

export const MARQUEE_ITEMS = [
  'BINUS Computer Science',
  'BNSP Junior Network Admin',
  'MikroTik MTCNA',
  'ISAT Net NOC',
  'JIEXPO IT Support',
  'C++ & OOP',
  'Cisco Cybersecurity',
  'TOEFL 593 (B2)',
];

export const EDUCATIONS: EducationItem[] = [
  {
    id: 'binus',
    school: 'BINUS University',
    degree: "Bachelor's Degree, Computer Science",
    period: 'Sep 2026 – Sep 2030',
    location: 'Jakarta',
    status: 'Sedang Berjalan',
    description:
      'Sedang menempuh studi S1 Computer Science dengan fokus membangun fondasi pemrograman, algoritma, struktur data, dan pengembangan perangkat lunak.',
    skills: ['C++', 'Object-Oriented Programming (OOP)', 'Computer Science'],
  },
  {
    id: 'candra-naya',
    school: 'SMKS Candra Naya',
    degree: 'Teknik Komputer dan Jaringan (TKJ)',
    period: 'Juli 2023 – Mei 2026',
    location: 'Jakarta Barat',
    status: 'Lulus',
    description:
      'Mempelajari fondasi jaringan komputer, administrasi perangkat MikroTik, pemasangan kabel LAN, keamanan jaringan dasar, serta perakitan dan pemeliharaan perangkat keras.',
    skills: ['MikroTik', 'LAN / WAN', 'Hardware & Troubleshooting'],
  },
];

export const KEY_METRICS = [
  { value: 'BINUS', label: 'S1 Computer Science (2026–2030)' },
  { value: 'BNSP', label: 'Junior Network Administrator' },
  { value: '593', label: 'Skor TOEFL Prediction (B2)' },
  { value: '10', label: 'Sertifikat & Pencapaian Resmi' },
];

export const FIELD_PHOTOS: FieldPhotoItem[] = [
  {
    id: 'it-team',
    title: 'Tim IT Support Operasional',
    subtitle: 'Jakarta Fair Kemayoran · JIEXPO 2026',
    location: 'Kemayoran, Jakarta Pusat',
    imageSrc: '/assets/field/it-support-team.jpg',
    span: 'wide',
  },
  {
    id: 'equipment',
    title: 'Peralatan Operasional Gate & CCTV',
    subtitle: 'Thermal printer, Hikvision CCTV, access point & laptop',
    location: 'JIEXPO Kemayoran',
    imageSrc: '/assets/field/jiexpo-equipment.jpg',
  },
  {
    id: 'lan-cable',
    title: 'Persiapan Kabel LAN & Conduit',
    subtitle: 'Penarikan jalur jaringan kabel untuk booth & operasional',
    location: 'Lapangan',
    imageSrc: '/assets/field/lan-cable.jpg',
  },
  {
    id: 'turnstile',
    title: 'Sistem Turnstile Access Control',
    subtitle: 'Pemeliharaan & pengecekan konektivitas gate otomatis',
    location: 'JIEXPO Kemayoran',
    imageSrc: '/assets/field/turnstile-gate.jpg',
    span: 'wide',
  },
];

export const CATEGORY_FILTERS: {
  id: AchievementCategory;
  label: string;
}[] = [
  { id: 'semua', label: 'Semua' },
  { id: 'jaringan', label: 'Jaringan & Keamanan' },
  { id: 'pengalaman', label: 'Pengalaman Kerja' },
  { id: 'akademik', label: 'Akademik & Bahasa' },
  { id: 'prestasi', label: 'Prestasi & Organisasi' },
];

export const EXPERIENCES: ExperienceItem[] = [
  {
    id: 'jiexpo',
    role: 'IT Support (Part-Time)',
    company: 'PT Jakarta International Expo (JIEXPO)',
    period: 'Mei 2026 – Juli 2026',
    location: 'Kemayoran, Jakarta Pusat',
    note: 'Event Jakarta Fair Kemayoran · 11 Juni – 12 Juli 2026',
    responsibilities: [
      'Memberikan dukungan teknis selama operasional Jakarta Fair Kemayoran (PRJ) untuk memastikan seluruh sistem IT berjalan optimal.',
      'Melakukan instalasi, konfigurasi, dan pemeliharaan komputer, printer thermal, turnstile gate, serta perangkat jaringan acara.',
      'Mengonfigurasi jaringan LAN, IP Address, Gateway, DNS, dan koneksi internet pada perangkat pengguna sesuai kebutuhan operasional.',
      'Melakukan troubleshooting hardware, software, dan jaringan secara cepat untuk meminimalkan downtime operasional.',
      'Menjalankan pengecekan, maintenance berkala, dan bantuan teknis langsung kepada panitia maupun pengguna.',
    ],
  },
  {
    id: 'isatnet',
    role: 'IT Support / NOC / Teknisi Jaringan',
    company: 'PT Insan Sarana Telematika (ISAT Net)',
    period: '28 Juli 2025 – 21 November 2025',
    location: 'Jakarta Barat',
    note: 'Program Magang Industri ISP · Hasil: Baik',
    responsibilities: [
      'Memantau kondisi jaringan secara real-time menggunakan software monitoring demi menjaga stabilitas koneksi pelanggan.',
      'Memeriksa jalur jaringan kabel dan nirkabel untuk mendeteksi gangguan, penurunan sinyal, serta potensi kendala infrastruktur.',
      'Melaksanakan instalasi router di rumah pelanggan, termasuk konfigurasi dasar IP Address dan konektivitas internet.',
      'Melakukan penarikan dan terminasi kabel, pemasangan perangkat jaringan, serta pengujian koneksi.',
      'Berkoordinasi bersama teknisi lapangan dan mengelola tiket gangguan pelanggan (pencatatan, eskalasi, dokumentasi).',
    ],
  },
];

export const TECH_PILLARS: TechPillar[] = [
  {
    id: 'networking',
    title: 'Jaringan & Infrastruktur',
    subtitle: 'Bidang Utama',
    description:
      'Konfigurasi perangkat MikroTik, pemantauan NOC, manajemen bandwidth, serta penanganan gangguan LAN dan WAN di lingkungan ISP maupun event.',
    skills: ['MikroTik RouterOS', 'LAN / WAN', 'TCP/IP & DNS', 'Troubleshooting'],
  },
  {
    id: 'coding',
    title: 'Coding & Web',
    subtitle: 'Kuliah & Eksplorasi',
    description:
      'Mendalami C++ dan OOP di perkuliahan BINUS sekaligus membangun web portofolio responsif yang ringan dan rapi.',
    skills: ['C++', 'OOP', 'HTML5 & CSS3', 'JavaScript'],
  },
  {
    id: 'design',
    title: 'Design & UI Minimalis',
    subtitle: 'Estetika Bersih',
    description:
      'Menyusun hierarki visual yang berani, mudah dibaca, dan terstruktur dengan kontras tinggi untuk presentasi maupun antarmuka.',
    skills: ['UI Gelap & Minimalis', 'Tipografi', 'Struktur Konten', 'Visual Teknis'],
  },
  {
    id: 'blockchain',
    title: 'Blockchain & Keamanan',
    subtitle: 'Eksplorasi & Literasi',
    description:
      'Pemahaman dasar ancaman siber dan perlindungan sistem melalui sertifikasi Cisco, disertai ketertarikan pada teknologi terdesentralisasi.',
    skills: ['Cybersecurity Dasar', 'Keamanan Jaringan', 'Literasi Web3', 'Privasi Data'],
  },
];

export const ACHIEVEMENTS: AchievementItem[] = [
  {
    id: 'bnsp-jna',
    title: 'Junior Network Administrator (BNSP)',
    issuer: 'LSP Media Informatika · BNSP',
    dateLabel: '19 Mei 2026 – Mei 2029',
    year: '2026',
    category: 'jaringan',
    categoryLabel: 'Jaringan & Keamanan',
    credentialId: '61100 2522 4 0034379 2026',
    highlight: 'No. Reg. ICT 2121 04024 2026',
    imageSrc: '/assets/certs/bnsp.jpg',
    imageAspect: 'portrait',
    summary:
      'Sertifikat kompetensi nasional BNSP kualifikasi Network Administrator Muda (Junior Network Administrator) di bidang Network and Infrastructure.',
    points: [
      'Diterbitkan di Bekasi, 19 Mei 2026 atas nama Badan Nasional Sertifikasi Profesi (BNSP).',
      'Kualifikasi kompetensi: Network Administration & Network Design.',
      'Ditandatangani Direktur Eksekutif LSP Media Informatika, Rinaldo Reza Pradana, S.E.',
      'Berlaku selama 3 tahun sejak tanggal penerbitan.',
    ],
    featured: true,
  },
  {
    id: 'mtcna',
    title: 'MikroTik Certified Network Associate (MTCNA)',
    issuer: 'MikroTikls SIA · Sky Networks Solusindo',
    dateLabel: '24 Januari 2025 – Januari 2028',
    year: '2025',
    category: 'jaringan',
    categoryLabel: 'Jaringan & Keamanan',
    credentialId: '2501NA8331',
    highlight: 'Berlaku 3 tahun',
    imageSrc: '/assets/certs/mtcna.jpg',
    imageAspect: 'portrait',
    summary:
      'Sertifikasi internasional resmi dari MikroTik yang membuktikan kompetensi dasar konfigurasi routing, bridging, manajemen jaringan LAN/WAN, dan nirkabel.',
    points: [
      'Konfigurasi awal perangkat MikroTik mencakup IP Address, routing, dan bridging.',
      'Memahami prinsip pengelolaan jaringan LAN dan WAN secara terstruktur.',
      'Memonitor serta menganalisis lalu lintas jaringan untuk kestabilan layanan.',
      'Konfigurasi mode wireless bridge dan station pada perangkat MikroTik.',
    ],
    featured: true,
  },
  {
    id: 'cisco-cybersecurity',
    title: 'Introduction to Cybersecurity',
    issuer: 'Cisco Networking Academy · GMD Academy',
    dateLabel: '20 Mei 2025 – Mei 2028',
    year: '2025',
    category: 'jaringan',
    categoryLabel: 'Jaringan & Keamanan',
    highlight: 'Verified Student Credential',
    imageSrc: '/assets/certs/cisco.jpg',
    imageAspect: 'landscape',
    pdfSrc: '/assets/aistudio/Cisco_from_ahfin_bong_cbdbc787.pdf',
    summary:
      'Kredensial resmi Cisco Networking Academy terkait dasar keamanan siber, identifikasi ancaman umum, dan perlindungan operasional jaringan organisasi.',
    points: [
      'Memahami dampak potensi ancaman siber dan praktik aman saat daring.',
      'Mengenali jenis serangan siber, kerentanan sistem, serta metode pencegahannya.',
      'Diselesaikan melalui Cisco Networking Academy & GMD Academy (Alejandro Pérez Conesa).',
    ],
    featured: true,
  },
  {
    id: 'pkm-futsal-binus',
    title: 'Pengabdian Kepada Masyarakat (PKM) — Futsal BINUS',
    issuer: 'Organisasi Kemahasiswaan Futsal BINUS',
    dateLabel: '10 Desember – 16 Desember 2026',
    year: '2026',
    category: 'prestasi',
    categoryLabel: 'Prestasi & Organisasi',
    highlight: 'E-Certificate · Bina Nusantara Futsal Club',
    imageSrc: '/assets/certs/pkm-binus.jpg',
    imageAspect: 'landscape',
    pdfSrc: '/assets/aistudio/Hijau_Emas_Elegan_Modern_Sertifikat_Penghargaan_Lomba_Sertifikat_6e7ff2b9.pdf',
    summary:
      'Berpartisipasi dan bekerja sama dalam kegiatan Pengabdian Kepada Masyarakat (PKM) yang diselenggarakan oleh Organisasi Kemahasiswaan Futsal BINUS University.',
    points: [
      'Dilaksanakan pada 10–16 Desember 2026.',
      'Penanggung Jawab Acara: Ratu Febriyanti.',
      'Ketua Acara PKM: Haura Nazihah Rizky Fascinar.',
    ],
  },
  {
    id: 'isatnet-internship',
    title: 'Sertifikat Magang Industri ISP — ISAT Net',
    issuer: 'PT Insan Sarana Telematika',
    dateLabel: '28 Juli – 21 November 2025',
    year: '2025',
    category: 'pengalaman',
    categoryLabel: 'Pengalaman Kerja',
    highlight: 'Predikat Baik',
    imageSrc: '/assets/certs/isatnet.jpg',
    imageAspect: 'landscape',
    pdfSrc: '/assets/aistudio/Sertifikat_Magang_Ahfin_Desember_2025_f5aaf418.pdf',
    summary:
      'Menyelesaikan program praktik kerja industri sebagai IT Support / NOC / Teknisi Jaringan di PT Insan Sarana Telematika dengan hasil Baik.',
    points: [
      'Monitoring jaringan real-time dan pengelolaan tiket gangguan pelanggan.',
      'Instalasi router pelanggan, terminasi kabel, dan pengujian konektivitas.',
      'Ditandatangani oleh Direktur PT Insan Sarana Telematika, Fredy Candra.',
    ],
  },
  {
    id: 'jiexpo-2026',
    title: 'Partisipasi Jakarta Fair Kemayoran 2026',
    issuer: 'PT Jakarta International Expo (JIEXPO)',
    dateLabel: '11 Juni – 12 Juli 2026',
    year: '2026',
    category: 'pengalaman',
    categoryLabel: 'Pengalaman Kerja',
    highlight: 'IT Support Event Nasional',
    imageSrc: '/assets/certs/jiexpo.jpg',
    imageAspect: 'landscape',
    summary:
      'Penghargaan resmi atas keterlibatan dalam mendukung operasional teknis Jakarta Fair Kemayoran 2026 yang diselenggarakan oleh PT JIEXPO.',
    points: [
      'Dukungan teknis LAN, printer, komputer, dan konektivitas internet selama pameran.',
      'Pemeliharaan berkala perangkat dan respons cepat atas kendala panitia.',
      'Ditandatangani oleh Human Resource Manager, Yehya Wiyanto S.',
    ],
  },
  {
    id: 'toefl-englishnesia',
    title: 'TOEFL Prediction Test — Skor 593',
    issuer: 'Englishnesia by Studiku',
    dateLabel: '30 April 2026',
    year: '2026',
    category: 'akademik',
    categoryLabel: 'Akademik & Bahasa',
    credentialId: '55992/ENG/TOEFL-SIM/13/2026',
    highlight: 'CEFR B2 · Upper-Intermediate',
    imageSrc: '/assets/certs/toefl.jpg',
    imageAspect: 'landscape',
    pdfSrc: '/assets/aistudio/englishnesia_Toefl_certificate_01dfc39f.pdf',
    summary:
      'Sertifikat penyelesaian tes prediksi TOEFL dengan total skor 593 (level B2 Upper-Intermediate), mendukung komunikasi dan pembacaan dokumentasi teknis berbahasa Inggris.',
    points: [
      'Listening Comprehension: 45',
      'Structure & Written Expression: 66',
      'Reading Comprehension: 67',
      'Total Skor: 593 (berlaku 1 tahun sejak tanggal terbit)',
    ],
  },
  {
    id: 'badminton-juara-3',
    title: 'Juara 3 Lomba Badminton Ganda Campuran',
    issuer: 'SMKS Candra Naya',
    dateLabel: '15–18 Desember 2025',
    year: '2025',
    category: 'prestasi',
    categoryLabel: 'Prestasi & Organisasi',
    highlight: 'Class Meeting Semester Ganjil',
    imageSrc: '/assets/certs/badminton.jpg',
    imageAspect: 'landscape',
    pdfSrc: '/assets/aistudio/badminton_from_ahfin_bong_350e9680.pdf',
    summary:
      'Meraih juara ketiga dalam kompetisi badminton ganda campuran tingkat sekolah, menunjukkan sportivitas, ketangkasan, dan kerja sama tim.',
    points: [
      'Diselenggarakan di Jakarta pada 15–18 Desember 2025.',
      'Melatih koordinasi pasangan, fokus, dan konsistensi selama pertandingan.',
    ],
  },
  {
    id: 'jota-joti-2023',
    title: 'JOTA-JOTI Kwarcab Jakarta Barat 2023',
    issuer: 'Kwartir Cabang Gerakan Pramuka Jakarta Barat',
    dateLabel: '20–22 Oktober 2023',
    year: '2023',
    category: 'prestasi',
    categoryLabel: 'Prestasi & Organisasi',
    highlight: 'Jamboree On The Air & Internet',
    imageSrc: '/assets/certs/pramuka.png',
    imageAspect: 'landscape',
    summary:
      'Piagam penghargaan sebagai peserta kegiatan komunikasi radio amatir dan internet tingkat cabang (Jamboree On The Air – Jamboree On The Internet).',
    points: [
      'Terlibat dalam aktivitas komunikasi jarak jauh berbasis jaringan internet dan radio.',
      'Ditandatangani oleh Ketua Kwarcab Jakarta Barat, Dr. Agus Ramdani, S.Sos., MAP.',
    ],
  },
  {
    id: 'markoding-2023',
    title: 'Bootcamp Innovation Challenge 2023',
    issuer: 'Markoding · Kemendikbudristek · Disdik DKI · UNICEF',
    dateLabel: 'September 2023',
    year: '2023',
    category: 'akademik',
    categoryLabel: 'Akademik & Bahasa',
    highlight: 'Generasi Terampil',
    summary:
      'Berpartisipasi aktif dalam bootcamp pengembangan keterampilan teknologi dan inovasi berbasis praktik untuk melatih pemecahan masalah secara sistematis.',
    points: [
      'Mengerjakan studi kasus dan tantangan inovasi berbasis kerja tim.',
      'Program kolaboratif yang didukung oleh Kemendikbudristek, Dinas Pendidikan DKI Jakarta, dan UNICEF.',
      'Memperoleh sertifikat partisipasi resmi sebagai peserta bootcamp.',
    ],
  },
];
