import {
  GameCatalogItem,
  GuideItem,
  PracticeQuestion,
  QuizQuestion,
  SlideMeta,
  SoftwareComponentInfo,
  VideoChapter,
} from '../types';

export const SLIDES_META: SlideMeta[] = [
  { id: 1, title: 'Halaman Utama', sub: 'Profil & Pembuka Modul', section: 'intro' },
  { id: 2, title: 'Cover Materi', sub: 'Pengenalan Komponen Software', section: 'intro' },
  { id: 3, title: 'Home', sub: 'Menu Navigasi Utama', section: 'menu' },
  { id: 4, title: 'Petunjuk', sub: 'Alur Belajar Aplikasi', section: 'guide' },
  { id: 5, title: '01.1 Pengertian', sub: 'Software, Hardware & Hubungannya', section: 'materi' },
  { id: 6, title: '01.2 Fungsi', sub: '5 Peran Utama Software', section: 'materi' },
  { id: 7, title: '01.3 Cara Kerja', sub: 'Simulasi Eksekusi Software', section: 'materi' },
  { id: 8, title: '02.1 Software Sistem', sub: 'OS, Driver, Firmware & Utilitas', section: 'materi' },
  { id: 9, title: '02.2 Software Aplikasi', sub: 'Aplikasi Produktivitas & Kreasi', section: 'materi' },
  { id: 10, title: '02.3 Software Pemrograman', sub: 'IDE, Compiler, Interpreter, Debugger', section: 'materi' },
  { id: 11, title: '03.1 Komponen OS', sub: 'Kernel, Memory, Process, File, UI', section: 'materi' },
  { id: 12, title: '03.2 Middleware & Driver', sub: 'Driver, Firmware UEFI, API', section: 'materi' },
  { id: 13, title: '03.3 Produktivitas & Web', sub: 'Office, Desain, Browser', section: 'materi' },
  { id: 14, title: '03.4 Utilitas & Keamanan', sub: 'Antivirus, Backup, Optimizer', section: 'materi' },
  { id: 15, title: '04.1 Booting & Kernel', sub: 'Inisiasi UEFI hingga OS Aktif', section: 'materi' },
  { id: 16, title: '04.2 Compiler & Interpreter', sub: 'Penerjemahan Kode ke Mesin', section: 'materi' },
  { id: 17, title: '04.3 Eksekusi & Antarmuka', sub: 'GUI, CLI & Manajemen Memori', section: 'materi' },
  { id: 18, title: '04.4 File System & Cloud', sub: 'NTFS, APFS, ext4 & Sinkronisasi', section: 'materi' },
  { id: 19, title: '05.1 Rawat Software', sub: 'Cara Menjaga Performa Software', section: 'materi' },
  { id: 20, title: '05.2 Etika Penggunaan', sub: 'Prinsip Memakai Software', section: 'materi' },
  { id: 21, title: '05.3 Keamanan Digital', sub: 'Proteksi Malware, Phishing & 2FA', section: 'materi' },
  { id: 22, title: 'Video Belajar', sub: 'Pemutaran Video Edukatif', section: 'video' },
  { id: 23, title: '06.1 Latihan Soal', sub: 'Uji Pemahaman Mandiri', section: 'latihan' },
  { id: 24, title: '06.2 Kuis Interaktif', sub: '5 Soal Kuis Utama Berwaktu', section: 'kuis' },
  { id: 25, title: '06.3 Hasil Belajar', sub: 'Scorecard & Sertifikat', section: 'hasil' },
  { id: 26, title: '06.4 Game Edukasi', sub: 'Lari Komponen (Level 1–3)', section: 'game' },
  { id: 27, title: '07 Kesimpulan', sub: 'Rangkuman Intisari Materi', section: 'kesimpulan' },
  { id: 28, title: 'Penutup', sub: 'Terima Kasih & Apresiasi', section: 'penutup' },
];

export const GUIDE_ITEMS: GuideItem[] = [
  {
    id: 0,
    title: 'MATERI',
    desc: 'Pelajari pengertian, komponen, dan cara kerja software',
    detail: 'Mencakup 5 bab inti lengkap dengan simulasi interaktif alur kerja software.',
    slideId: 5,
  },
  {
    id: 1,
    title: 'VIDEO',
    desc: 'Tonton video pembelajaran komponen software',
    detail: 'Penjelasan visual cara kerja sistem operasi, driver, dan aplikasi.',
    slideId: 22,
  },
  {
    id: 2,
    title: 'LATIHAN & KUIS',
    desc: 'Uji pemahaman dan raih sertifikat digital',
    detail: 'Latihan soal mandiri dilanjutkan kuis berwaktu untuk membuka sertifikat.',
    slideId: 23,
  },
  {
    id: 3,
    title: 'GAME',
    desc: 'Mainkan Lari Komponen Software (Level 1–3)',
    detail: 'Lari, lompat 2x melewati virus, kumpulkan koin & kartu sesuai kategori tiap level!',
    slideId: 26,
  },
];

export const SOFTWARE_COMPONENTS_DATA: SoftwareComponentInfo[] = [
  {
    id: 'kernel',
    name: 'Kernel Sistem Operasi',
    category: 'system',
    categoryLabel: 'Komponen Sistem Operasi',
    iconName: 'Cpu',
    description: 'Inti terdalam sistem operasi yang menjembatani aplikasi dengan perangkat keras.',
    detail:
      'Kernel mengelola penjadwalan proses CPU, alokasi memori RAM, kontrol perangkat I/O, serta menjaga isolasi keamanan antar program.',
    example: 'Linux Kernel pada Ubuntu & Android, atau Windows NT Kernel pada Windows 11.',
  },
  {
    id: 'process-mgr',
    name: 'Process Manager',
    category: 'system',
    categoryLabel: 'Komponen Sistem Operasi',
    iconName: 'Activity',
    description: 'Mengatur pembuatan, penjadwalan, dan penghentian proses program yang sedang berjalan.',
    detail:
      'Memastikan beberapa aplikasi dapat berjalan bersamaan (multitasking) secara adil tanpa saling memblokir CPU.',
    example: 'Task Manager di Windows atau Activity Monitor di macOS yang menampilkan aplikasi aktif.',
  },
  {
    id: 'memory-mgr',
    name: 'Memory Manager',
    category: 'system',
    categoryLabel: 'Komponen Sistem Operasi',
    iconName: 'Layers',
    description: 'Mengalokasikan dan membebaskan ruang memori RAM untuk setiap aplikasi aktif.',
    detail:
      'Mencegah dua aplikasi menimpa data memori milik program lain serta mengelola virtual memory saat RAM penuh.',
    example: 'Membagi RAM saat kamu membuka puluhan tab browser sambil mendengarkan musik.',
  },
  {
    id: 'filesystem',
    name: 'File System Manager',
    category: 'system',
    categoryLabel: 'Komponen Sistem Operasi',
    iconName: 'FolderTree',
    description: 'Mengatur cara data disimpan, dinamai, dikelompokkan dalam folder, dan diakses di disk.',
    detail:
      'Mendukung format struktur data seperti NTFS (Windows), APFS (macOS), dan ext4 (Linux) lengkap dengan izin akses file.',
    example: 'Menyimpan folder tugas Informatika dan mengatur izin baca-tulis berkas.',
  },
  {
    id: 'ui-shell',
    name: 'User Interface (GUI & CLI)',
    category: 'system',
    categoryLabel: 'Komponen Sistem Operasi',
    iconName: 'Layout',
    description: 'Lapisan antarmuka tempat pengguna berinteraksi langsung dengan sistem operasi.',
    detail:
      'Terdiri dari GUI (Graphical User Interface) berbasis ikon visual dan CLI (Command Line Interface) berbasis perintah teks.',
    example: 'Desktop Windows/macOS (GUI) dan Terminal / PowerShell / Bash (CLI).',
  },
  {
    id: 'driver',
    name: 'Device Driver',
    category: 'middleware',
    categoryLabel: 'Middleware & Penghubung',
    iconName: 'Plug',
    description:
      'Program penerjemah khusus yang menjadi jembatan antara sistem operasi dan perangkat keras spesifik agar bisa saling berkomunikasi.',
    detail:
      'Setiap merek printer, kartu grafis (GPU), audio, webcam, atau adaptor Wi-Fi memiliki bahasa sinyal elektronik berbeda. Driver menerjemahkan perintah umum OS (misal "Cetak dokumen" atau "Render layar 144Hz") menjadi instruksi hardware yang tepat.',
    example:
      'NVIDIA GeForce Driver / AMD Adrenalin (kartu grafis game & desain), Realtek Audio Driver (speaker & mikrofon), Epson/HP Printer Driver (printer), dan Intel Wi-Fi Driver.',
  },
  {
    id: 'firmware',
    name: 'Firmware (BIOS / UEFI)',
    category: 'middleware',
    categoryLabel: 'Middleware & Penghubung',
    iconName: 'Sliders',
    description:
      'Perangkat lunak permanen tingkat rendah yang tertanam langsung di dalam chip memori ROM/flash pada motherboard atau perangkat elektronik.',
    detail:
      'Berbeda dari aplikasi biasa yang terhapus saat PC mati, firmware tetap tersimpan meski tanpa listrik. Saat tombol power ditekan, UEFI/BIOS melakukan POST (mengecek CPU, RAM, keyboard, SSD), mengatur kecepatan kipas/clock, lalu memanggil Bootloader OS.',
    example:
      'Menu UEFI Setup pada laptop ASUS/Lenovo/Dell untuk memilih boot dari Flashdisk saat instal ulang Windows, serta firmware di dalam router Wi-Fi, smart TV, dan SSD.',
  },
  {
    id: 'api',
    name: 'Middleware, API & Library Runtime',
    category: 'middleware',
    categoryLabel: 'Middleware & Penghubung',
    iconName: 'Code2',
    description:
      'Lapisan perangkat lunak perantara dan kumpulan fungsi siap pakai yang menghubungkan antar aplikasi maupun layanan server/cloud.',
    detail:
      'Middleware mengatur pertukaran data, autentikasi login, dan kompatibilitas antar program berbeda tanpa developer harus menulis ulang kode dari nol. Runtime library menyediakan mesin pendukung agar aplikasi grafis 3D, game, atau web bisa berjalan mulus.',
    example:
      'DirectX & Vulkan (menghubungkan game ke kartu grafis), Google Maps API (menampilkan peta di aplikasi ojek online), Payment Gateway API (Midtrans/QRIS), dan Visual C++ / .NET Runtime.',
  },
  {
    id: 'office',
    name: 'Software Produktivitas (Office)',
    category: 'application',
    categoryLabel: 'Software Aplikasi',
    iconName: 'FileText',
    description:
      'Kumpulan aplikasi kerja untuk membuat dokumen teks terformat, mengolah data angka & tabel rumus, membuat presentasi visual, hingga pencatatan digital.',
    detail:
      'Pengolah kata mendukung tata letak paragraf, daftar isi otomatis, dan sitasi. Spreadsheet mengelola ribuan baris data dengan rumus logika (SUM, IF, VLOOKUP) dan grafik batang. Aplikasi presentasi menggabungkan teks, gambar, transisi, dan bagan agar mudah dipaparkan di depan audiens.',
    example:
      'Microsoft Word & Google Docs (makalah/laporan), Microsoft Excel & Google Sheets (nilai siswa/keuangan), PowerPoint & Google Slides (bahan presentasi), serta Notion & LibreOffice.',
  },
  {
    id: 'multimedia',
    name: 'Software Desain & Multimedia',
    category: 'application',
    categoryLabel: 'Software Aplikasi',
    iconName: 'Palette',
    description:
      'Aplikasi kreatif untuk merancang grafis vektor, antarmuka aplikasi (UI/UX), menyunting foto, mengedit video/audio multi-track, hingga memutar film dan musik.',
    detail:
      'Software ini memanfaatkan pemrosesan paralel GPU untuk merender lapisan (layer) gambar, gradasi warna presisi, efek visual, potongan klip video HD/4K, dan gelombang suara stereo. Memungkinkan kreator menghasilkan poster, animasi, hingga prototype aplikasi interaktif.',
    example:
      'Figma & Canva (desain poster & UI/UX), Adobe Photoshop & GIMP (edit foto), CapCut & Adobe Premiere Pro (edit video), Audacity (edit audio), serta VLC Media Player & Spotify.',
  },
  {
    id: 'browser',
    name: 'Web Browser & Kolaborasi',
    category: 'application',
    categoryLabel: 'Software Aplikasi',
    iconName: 'Globe',
    description:
      'Aplikasi gerbang utama untuk mengakses informasi internet, menjalankan aplikasi berbasis web/cloud, serta berinteraksi rapat dan belajar jarak jauh.',
    detail:
      'Browser memiliki rendering engine yang membaca kode HTML, CSS, dan JavaScript lalu menampilkannya menjadi halaman interaktif. Fitur multi-tab dan isolasi keamanan (sandbox) mencegah satu situs berbahaya merusak sistem operasi. Aplikasi kolaborasi menghubungkan kamera, mikrofon, dan berbagi layar secara real-time.',
    example:
      'Google Chrome, Mozilla Firefox, Microsoft Edge, dan Safari (browser web), ditambah Zoom, Google Meet, Microsoft Teams, dan Discord (rapat & kolaborasi daring).',
  },
  {
    id: 'antivirus',
    name: 'Antivirus & Firewall',
    category: 'utility',
    categoryLabel: 'Software Utilitas',
    iconName: 'ShieldCheck',
    description:
      'Perangkat lunak pelindung berlapis yang menjaga komputer dari virus, trojan, spyware, ransomware, serta akses jaringan mencurigakan.',
    detail:
      'Antivirus bekerja secara real-time memindai file yang baru diunduh atau flashdisk yang dicolokkan dengan mencocokkan tanda tangan malware (signature) dan perilaku aneh. Firewall menyaring lalu lintas koneksi keluar-masuk internet agar peretas tidak bisa masuk lewat port tersembunyi.',
    example:
      'Windows Defender (bawaan Windows 11), Bitdefender, Kaspersky, Malwarebytes, dan Windows Firewall.',
  },
  {
    id: 'backup',
    name: 'Backup & Cloud Sync',
    category: 'utility',
    categoryLabel: 'Software Utilitas',
    iconName: 'Cloud',
    description:
      'Utilitas pencadangan otomatis yang menyalin berkas penting dari SSD/harddisk ke server cloud internet atau media penyimpanan terpisah.',
    detail:
      'Jika laptop rusak, hilang, terkena ransomware, atau file tugas tidak sengaja terhapus, salinan cadangan tetap bisa dipulihkan (restore) dari riwayat versi sebelumnya. Sinkronisasi cloud juga memungkinkan file yang sama dibuka di HP, tablet, dan laptop.',
    example:
      'Google Drive Sync, Microsoft OneDrive, iCloud Drive, Dropbox, dan Time Machine (macOS).',
  },
  {
    id: 'optimizer',
    name: 'System Monitor & Optimizer',
    category: 'utility',
    categoryLabel: 'Software Utilitas',
    iconName: 'Gauge',
    description:
      'Alat bantu pemeliharaan untuk membersihkan file sementara (cache), mengatur program startup, serta memantau beban CPU, RAM, suhu, dan kapasitas SSD.',
    detail:
      'Cache dan file instalasi lama yang menumpuk bisa memenuhi ruang disk dan memperlambat kinerja. Optimizer juga membantu mengenali aplikasi mana yang menyedot RAM atau daya baterai berlebih agar komputer tetap responsif saat belajar atau bekerja.',
    example:
      'Disk Cleanup & Storage Sense (Windows), Task Manager / Resource Monitor, CCleaner, dan Activity Monitor (macOS).',
  },
];

export const VIDEO_CHAPTERS: VideoChapter[] = [
  {
    title: '1. Pengenalan Sistem & Perangkat Lunak',
    time: '00:00',
    desc: 'Memahami bagaimana perangkat lunak memberi instruksi pada perangkat keras agar komputer dapat bekerja.',
  },
  {
    title: '2. Sistem Operasi, Kernel & Driver',
    time: '01:45',
    desc: 'Peran sistem operasi sebagai pengelola sumber daya serta driver sebagai penerjemah antar komponen.',
  },
  {
    title: '3. Software Aplikasi & Produktivitas',
    time: '03:30',
    desc: 'Mengenal aplikasi pengolah kata, spreadsheet, browser, desain grafis, dan multimedia.',
  },
  {
    title: '4. Software Pemrograman & Translasi Kode',
    time: '05:15',
    desc: 'Cara kerja IDE, compiler, interpreter, dan debugger dalam membangun sebuah perangkat lunak.',
  },
  {
    title: '5. Utilitas, Perawatan & Keamanan Software',
    time: '07:00',
    desc: 'Pentingnya update rutin, pencadangan data cloud, serta perlindungan antivirus dan firewall.',
  },
];

export const PRACTICE_QUESTIONS: PracticeQuestion[] = [
  {
    id: 1,
    question: 'Komponen inti sistem operasi yang menghubungkan perangkat lunak aplikasi dengan hardware disebut...',
    options: [
      { key: 'A', text: 'Web Browser' },
      { key: 'B', text: 'Kernel' },
      { key: 'C', text: 'Spreadsheet' },
      { key: 'D', text: 'Screensaver' },
    ],
    correctAnswer: 'B',
    explanation:
      'Kernel adalah komponen paling inti dari sistem operasi yang mengatur CPU, memori RAM, dan komunikasi langsung ke perangkat keras.',
    hint: 'Ingat bagian paling inti (pusat kendali) di dalam Sistem Operasi.',
  },
  {
    id: 2,
    question: 'Program kecil yang bertugas menerjemahkan perintah sistem operasi agar dikenali oleh printer atau kartu grafis adalah...',
    options: [
      { key: 'A', text: 'Device Driver' },
      { key: 'B', text: 'Text Editor' },
      { key: 'C', text: 'Media Player' },
      { key: 'D', text: 'Compression Tool' },
    ],
    correctAnswer: 'A',
    explanation:
      'Device Driver berfungsi sebagai penerjemah antara sistem operasi dan perangkat keras spesifik seperti printer, GPU, audio, maupun Wi-Fi.',
    hint: 'Namanya berarti "pengendali/pengemudi" perangkat keras.',
  },
  {
    id: 3,
    question: 'Perbedaan utama antara Compiler dan Interpreter adalah...',
    options: [
      { key: 'A', text: 'Compiler hanya untuk desain grafis, Interpreter untuk video' },
      { key: 'B', text: 'Compiler menerjemahkan seluruh kode sekaligus sebelum dijalankan, sedangkan Interpreter baris demi baris' },
      { key: 'C', text: 'Interpreter tidak membutuhkan CPU sama sekali' },
      { key: 'D', text: 'Compiler hanya berjalan tanpa sistem operasi' },
    ],
    correctAnswer: 'B',
    explanation:
      'Compiler mengonversi seluruh kode sumber menjadi file mesin terlebih dahulu, sedangkan Interpreter mengeksekusi kode sumber secara langsung baris demi baris.',
    hint: 'Perhatikan cara keduanya menerjemahkan source code: sekaligus vs baris per baris.',
  },
];

export const QUIZ_QUESTIONS: QuizQuestion[] = [
  {
    id: 1,
    question: 'Manakah yang termasuk kategori Perangkat Lunak Sistem (System Software)?',
    options: [
      { key: 'A', text: 'Microsoft Word' },
      { key: 'B', text: 'Linux Ubuntu & Device Driver' },
      { key: 'C', text: 'Figma' },
      { key: 'D', text: 'Spotify' },
    ],
    correctAnswer: 'B',
    explanation:
      'Linux Ubuntu (Sistem Operasi) dan Device Driver bertugas mengatur kerja sistem komputer dan perangkat keras, sehingga termasuk System Software.',
  },
  {
    id: 2,
    question: 'Firmware yang tertanam di motherboard dan melakukan pemeriksaan awal (POST) saat komputer menyala adalah...',
    options: [
      { key: 'A', text: 'UEFI / BIOS' },
      { key: 'B', text: 'Google Chrome' },
      { key: 'C', text: 'Adobe Premiere' },
      { key: 'D', text: 'LibreOffice' },
    ],
    correctAnswer: 'A',
    explanation:
      'UEFI/BIOS merupakan firmware permanen pada motherboard yang menguji komponen saat booting sebelum memuat sistem operasi.',
  },
  {
    id: 3,
    question: 'Komponen Sistem Operasi yang bertugas mengatur pembagian dan pembebasan ruang RAM untuk setiap program aktif adalah...',
    options: [
      { key: 'A', text: 'Memory Manager' },
      { key: 'B', text: 'Media Player' },
      { key: 'C', text: 'Web Browser' },
      { key: 'D', text: 'Disk Cleanup' },
    ],
    correctAnswer: 'A',
    explanation:
      'Memory Manager mengalokasikan ruang RAM secara aman agar beberapa aplikasi dapat berjalan bersamaan tanpa saling menimpa data.',
  },
  {
    id: 4,
    question: 'Komponen pada IDE (Integrated Development Environment) yang digunakan programmer untuk melacak dan memperbaiki kesalahan kode adalah...',
    options: [
      { key: 'A', text: 'Debugger' },
      { key: 'B', text: 'Screensaver' },
      { key: 'C', text: 'Defragmenter' },
      { key: 'D', text: 'Media Codec' },
    ],
    correctAnswer: 'A',
    explanation:
      'Debugger membantu programmer memeriksa jalannya program langkah demi langkah dan menemukan bug (kesalahan logika/sintaks).',
  },
  {
    id: 5,
    question: 'Tindakan paling aman dalam memelihara dan menggunakan software adalah...',
    options: [
      { key: 'A', text: 'Mengunduh installer dari tautan tidak dikenal' },
      { key: 'B', text: 'Menonaktifkan pembaruan keamanan sistem operasi' },
      { key: 'C', text: 'Rutin memperbarui sistem, mengunduh dari sumber resmi, dan mengaktifkan antivirus' },
      { key: 'D', text: 'Memberikan semua izin aplikasi mencurigakan' },
    ],
    correctAnswer: 'C',
    explanation:
      'Update rutin menutup celah keamanan, sumber resmi bebas dari malware sisipan, dan antivirus melindungi sistem secara aktif.',
  },
];

export const GAME_ITEMS_CATALOG: GameCatalogItem[] = [
  // System Software
  { name: 'Windows 11', category: 'system', categoryLabel: 'Software Sistem', icon: '🪟' },
  { name: 'Linux Ubuntu', category: 'system', categoryLabel: 'Software Sistem', icon: '🐧' },
  { name: 'macOS Sonoma', category: 'system', categoryLabel: 'Software Sistem', icon: '🍏' },
  { name: 'Android OS', category: 'system', categoryLabel: 'Software Sistem', icon: '🤖' },
  { name: 'Device Driver', category: 'system', categoryLabel: 'Software Sistem', icon: '🔌' },
  { name: 'BIOS / UEFI', category: 'system', categoryLabel: 'Software Sistem', icon: '⚙️' },
  { name: 'Kernel OS', category: 'system', categoryLabel: 'Software Sistem', icon: '🧠' },
  { name: 'File System', category: 'system', categoryLabel: 'Software Sistem', icon: '🗂️' },
  { name: 'Antivirus', category: 'system', categoryLabel: 'Software Sistem', icon: '🛡️' },
  { name: 'Disk Cleanup', category: 'system', categoryLabel: 'Software Sistem', icon: '🧹' },

  // Application Software
  { name: 'Microsoft Word', category: 'application', categoryLabel: 'Software Aplikasi', icon: '📝' },
  { name: 'Microsoft Excel', category: 'application', categoryLabel: 'Software Aplikasi', icon: '📊' },
  { name: 'PowerPoint', category: 'application', categoryLabel: 'Software Aplikasi', icon: '📽️' },
  { name: 'Google Chrome', category: 'application', categoryLabel: 'Software Aplikasi', icon: '🌐' },
  { name: 'Figma Desain', category: 'application', categoryLabel: 'Software Aplikasi', icon: '🎨' },
  { name: 'Canva Studio', category: 'application', categoryLabel: 'Software Aplikasi', icon: '✨' },
  { name: 'VLC Player', category: 'application', categoryLabel: 'Software Aplikasi', icon: '🎬' },
  { name: 'Spotify Music', category: 'application', categoryLabel: 'Software Aplikasi', icon: '🎵' },
  { name: 'Zoom Meeting', category: 'application', categoryLabel: 'Software Aplikasi', icon: '📹' },
  { name: 'CapCut Editor', category: 'application', categoryLabel: 'Software Aplikasi', icon: '🎞️' },

  // Programming Software
  { name: 'VS Code IDE', category: 'programming', categoryLabel: 'Software Pemrograman', icon: '💻' },
  { name: 'Python Interpreter', category: 'programming', categoryLabel: 'Software Pemrograman', icon: '🐍' },
  { name: 'GCC Compiler', category: 'programming', categoryLabel: 'Software Pemrograman', icon: '⚡' },
  { name: 'Code Debugger', category: 'programming', categoryLabel: 'Software Pemrograman', icon: '🔍' },
  { name: 'Git Version Ctrl', category: 'programming', categoryLabel: 'Software Pemrograman', icon: '🌿' },
  { name: 'Android Studio', category: 'programming', categoryLabel: 'Software Pemrograman', icon: '📱' },
];

export const GAME_HAZARDS: GameCatalogItem[] = [
  { name: 'Malware Trojan', category: 'hazard', categoryLabel: 'Ancaman Virus!', icon: '👾' },
  { name: 'Ransomware', category: 'hazard', categoryLabel: 'Ancaman Virus!', icon: '💣' },
  { name: 'Link Phishing', category: 'hazard', categoryLabel: 'Ancaman Virus!', icon: '🕸️' },
];

export const GAME_POWERUPS: GameCatalogItem[] = [
  {
    name: 'Overclock 2x',
    category: 'system',
    categoryLabel: 'Power-Up Skor x2',
    icon: '🚀',
    powerUp: 'double',
  },
  {
    name: 'Slow-Mo Cache',
    category: 'system',
    categoryLabel: 'Power-Up Lambat',
    icon: '❄️',
    powerUp: 'slow',
  },
  {
    name: 'Firewall Shield',
    category: 'system',
    categoryLabel: 'Power-Up Perisai',
    icon: '🛡️',
    powerUp: 'shield',
  },
  {
    name: 'Cloud Backup +1',
    category: 'application',
    categoryLabel: 'Pulihkan +1 Nyawa',
    icon: '💖',
    powerUp: 'heal',
  },
  {
    name: 'Magnet Kode',
    category: 'programming',
    categoryLabel: 'Tarik Target Otomatis',
    icon: '🧲',
    powerUp: 'magnet',
  },
];
