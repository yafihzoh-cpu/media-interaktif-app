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
  { id: 26, title: '06.4 Game Edukasi', sub: 'Robo-Byte Runner: Lari & Koin', section: 'game' },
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
    desc: 'Mainkan Robo-Byte Runner: Lari & Kumpulkan Koin',
    detail: 'Lari, lompat 2x melewati virus malware, dan kumpulkan koin serta kartu software!',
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
    description: 'Program penerjemah khusus agar sistem operasi dapat mengenali dan mengendalikan hardware.',
    detail:
      'Tanpa driver yang tepat, sistem operasi tidak tahu cara mengirim sinyal gambar ke GPU atau mencetak halaman ke printer.',
    example: 'Driver kartu grafis NVIDIA/AMD, driver Wi-Fi, dan driver printer.',
  },
  {
    id: 'firmware',
    name: 'Firmware (BIOS / UEFI)',
    category: 'middleware',
    categoryLabel: 'Middleware & Penghubung',
    iconName: 'Sliders',
    description: 'Perangkat lunak permanen yang tertanam langsung di chip ROM/flash pada motherboard.',
    detail:
      'Menjalankan pemeriksaan awal perangkat keras (POST) saat komputer dinyalakan lalu menyerahkan kendali ke sistem operasi.',
    example: 'Menu UEFI Setup untuk mengatur urutan boot SSD/Flashdisk dan konfigurasi dasar PC.',
  },
  {
    id: 'api',
    name: 'API & Library Runtime',
    category: 'middleware',
    categoryLabel: 'Middleware & Penghubung',
    iconName: 'Code2',
    description: 'Kumpulan fungsi dan protokol siap pakai yang menghubungkan antar komponen software.',
    detail:
      'Memungkinkan pengembang memanggil fitur kamera, peta, atau grafis 3D tanpa menulis ulang kode dari nol.',
    example: 'DirectX / Vulkan untuk game 3D, serta Web API untuk mengambil data cuaca atau peta.',
  },
  {
    id: 'office',
    name: 'Software Produktivitas',
    category: 'application',
    categoryLabel: 'Software Aplikasi',
    iconName: 'FileText',
    description: 'Aplikasi untuk mengolah dokumen teks, tabel perhitungan angka, dan bahan presentasi.',
    detail:
      'Digunakan luas di sekolah dan dunia kerja untuk penulisan laporan, analisis data statistik, hingga paparan visual.',
    example: 'Microsoft Word, Excel, PowerPoint, Google Docs, dan LibreOffice.',
  },
  {
    id: 'multimedia',
    name: 'Software Desain & Multimedia',
    category: 'application',
    categoryLabel: 'Software Aplikasi',
    iconName: 'Palette',
    description: 'Aplikasi untuk membuat desain grafis, mengedit foto/video, serta memutar media.',
    detail:
      'Memanfaatkan akselerasi GPU untuk merender grafik vektor, layer ilustrasi, audio multi-track, dan video beresolusi tinggi.',
    example: 'Figma, Canva, Adobe Photoshop, CapCut, dan VLC Media Player.',
  },
  {
    id: 'browser',
    name: 'Web Browser & Kolaborasi',
    category: 'application',
    categoryLabel: 'Software Aplikasi',
    iconName: 'Globe',
    description: 'Aplikasi gerbang akses informasi web, aplikasi cloud, dan komunikasi daring.',
    detail:
      'Menerjemahkan kode HTML, CSS, dan JavaScript menjadi halaman interaktif dengan perlindungan sandbox keamanan.',
    example: 'Google Chrome, Mozilla Firefox, Microsoft Edge, dan Zoom.',
  },
  {
    id: 'antivirus',
    name: 'Antivirus & Firewall',
    category: 'utility',
    categoryLabel: 'Software Utilitas',
    iconName: 'ShieldCheck',
    description: 'Perangkat lunak pelindung sistem dari virus, trojan, ransomware, dan akses jaringan ilegal.',
    detail:
      'Memindai file secara real-time, memblokir tautan phishing berbahaya, dan menyaring lalu lintas koneksi internet.',
    example: 'Windows Defender, Bitdefender, dan Firewall bawaan sistem operasi.',
  },
  {
    id: 'backup',
    name: 'Backup & Cloud Sync',
    category: 'utility',
    categoryLabel: 'Software Utilitas',
    iconName: 'Cloud',
    description: 'Utilitas pencadangan otomatis untuk mengamankan salinan berkas penting di cloud atau drive lain.',
    detail:
      'Mencegah kehilangan data permanen saat terjadi kerusakan SSD, serangan ransomware, atau kesalahan hapus file.',
    example: 'Google Drive Sync, OneDrive, dan Time Machine.',
  },
  {
    id: 'optimizer',
    name: 'System Monitor & Optimizer',
    category: 'utility',
    categoryLabel: 'Software Utilitas',
    iconName: 'Gauge',
    description: 'Alat bantu membersihkan file sampah sementara dan memantau kesehatan kinerja sistem.',
    detail:
      'Mengelola aplikasi startup, menghapus cache usang, dan mengecek kapasitas penyimpanan serta suhu sistem.',
    example: 'Disk Cleanup, Storage Sense, dan Resource Monitor.',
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
