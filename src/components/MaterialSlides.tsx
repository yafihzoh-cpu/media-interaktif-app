import { useState } from 'react';
import { motion } from 'motion/react';
import {
  Activity,
  AlertTriangle,
  AppWindow,
  ArrowRight,
  Check,
  ChevronLeft,
  ChevronRight,
  Cloud,
  Code2,
  Cpu,
  FileCode2,
  FileText,
  FolderTree,
  Gauge,
  Globe,
  HardDrive,
  Layers,
  Layout,
  Lock,
  Palette,
  Plug,
  ShieldCheck,
  Sliders,
  Terminal,
  Wrench,
  X,
} from 'lucide-react';
import { SOFTWARE_COMPONENTS_DATA } from '../data/curriculum';
import { SoftwareComponentInfo } from '../types';
import { soundEngine } from '../utils/sound';
import { SoftwareFlowSimulator } from './IposSimulator';
import { COMPONENT_IMAGE_MAP, VISUAL_ASSETS } from '../data/visualAssets';

interface HardwareExample {
  id: string;
  name: string;
  role: string;
  desc: string;
  softwareLink: string;
  img: string;
}

const HARDWARE_EXAMPLES: HardwareExample[] = [
  {
    id: 'cpu',
    name: 'CPU (Processor)',
    role: 'Pemrosesan · Inti Komputer',
    desc: 'Chip kotak logam kecil yang menjadi otak pemroses seluruh perhitungan dan perintah.',
    softwareLink: 'Menjalankan instruksi kode dari sistem operasi dan aplikasi secara berurutan.',
    img: VISUAL_ASSETS.cpu,
  },
  {
    id: 'ram',
    name: 'RAM (Memori)',
    role: 'Memori Kerja · Sementara',
    desc: 'Papan sirkuit panjang berkepingan memori untuk menyimpan data aplikasi yang sedang aktif.',
    softwareLink: 'Menampung program yang sedang dibuka agar cepat diakses oleh CPU.',
    img: VISUAL_ASSETS.ram,
  },
  {
    id: 'ssd',
    name: 'SSD / Harddisk',
    role: 'Penyimpanan Data · Permanen',
    desc: 'Media penyimpan berbentuk kotak ramping atau keping M.2 untuk seluruh file dan sistem.',
    softwareLink: 'Menyimpan file sistem operasi, installer aplikasi, dokumen, dan foto pengguna.',
    img: VISUAL_ASSETS.ssd,
  },
  {
    id: 'keyboard',
    name: 'Keyboard',
    role: 'Perangkat Input · Teks',
    desc: 'Papan tombol fisik berisi huruf, angka, dan tombol fungsi untuk mengetik perintah.',
    softwareLink: 'Mengirim kode ketikan ke aplikasi pengolah kata, browser, atau pintasan sistem.',
    img: VISUAL_ASSETS.keyboard,
  },
  {
    id: 'mouse',
    name: 'Mouse',
    role: 'Perangkat Input · Penunjuk',
    desc: 'Alat genggam ergonomis untuk menggerakkan kursor, memilih menu, dan menggulir layar.',
    softwareLink: 'Mengontrol antarmuka grafis (GUI) pada sistem operasi dan aplikasi desain.',
    img: VISUAL_ASSETS.mouse,
  },
  {
    id: 'monitor',
    name: 'Monitor',
    role: 'Perangkat Output · Visual',
    desc: 'Layar datar yang menampilkan gambar, teks, video, dan tampilan antarmuka komputer.',
    softwareLink: 'Menampilkan hasil olahan visual dari aplikasi dan sistem operasi kepada pengguna.',
    img: VISUAL_ASSETS.monitor,
  },
];

const ICON_LOOKUP: Record<string, typeof Cpu> = {
  Cpu,
  Activity,
  Layers,
  FolderTree,
  Layout,
  Plug,
  Sliders,
  Code2,
  FileText,
  Palette,
  Globe,
  ShieldCheck,
  Cloud,
  Gauge,
};

export function MaterialSlides({
  currentSlide,
  onNavigateSlide,
}: {
  currentSlide: number;
  onNavigateSlide: (slide: number) => void;
}) {
  const [selectedComponent, setSelectedComponent] = useState<SoftwareComponentInfo | null>(null);
  const [zoomedHardware, setZoomedHardware] = useState<HardwareExample | null>(null);
  const [activeApp, setActiveApp] = useState<string | null>(null);

  const openComponentModal = (id: string) => {
    soundEngine.playClick();
    const found = SOFTWARE_COMPONENTS_DATA.find((c) => c.id === id);
    if (found) setSelectedComponent(found);
  };

  const chapters = [
    { label: '01 · Pengertian', start: 5, end: 7 },
    { label: '02 · Jenis', start: 8, end: 10 },
    { label: '03 · Komponen', start: 11, end: 14 },
    { label: '04 · Cara Kerja', start: 15, end: 18 },
    { label: '05 · Keamanan', start: 19, end: 21 },
  ];

  return (
    <div className="w-full min-h-[calc(100vh-56px)] py-6 px-3 sm:px-6 flex flex-col justify-between">
      {/* Chapter Quick Navigation Bar (Mobile/Tablet) */}
      <div className="w-full max-w-5xl mx-auto mb-4 lg:hidden">
        <div className="flex items-center gap-1.5 overflow-x-auto no-scrollbar p-1.5 rounded-xl bg-white border border-blue-200/80 shadow-xs">
          {chapters.map((ch) => {
            const isCurrent = currentSlide >= ch.start && currentSlide <= ch.end;
            return (
              <button
                key={ch.label}
                onClick={() => {
                  soundEngine.playClick();
                  onNavigateSlide(ch.start);
                }}
                className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  isCurrent
                    ? 'bg-[#0c1d5e] text-amber-300 font-bold shadow-xs'
                    : 'text-slate-600 hover:bg-sky-50 hover:text-blue-800'
                }`}
              >
                {ch.label}
              </button>
            );
          })}
        </div>
      </div>

      <div className="w-full max-w-5xl mx-auto flex-1 flex flex-col justify-center">
        {/* Slide 5: 01.1 Pengertian Software */}
        {currentSlide === 5 && (
          <motion.div
            key="s5"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            className="space-y-5"
          >
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2.5">
                <span className="text-xs font-mono-num font-bold text-blue-700">Bab 01</span>
                <span className="text-slate-300">/</span>
                <h2 className="text-xl sm:text-2xl font-display font-bold text-slate-900">
                  Pengenalan Perangkat Lunak (Software)
                </h2>
              </div>
              <span className="text-xs font-mono-num text-slate-500">1.1 Pengertian</span>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-stretch">
              <div className="lg:col-span-5 surface-navy text-white p-6 flex flex-col items-center justify-center text-center">
                <Layers className="w-12 h-12 mb-3 text-amber-300" />
                <h3 className="text-2xl font-display font-extrabold text-white mb-2">
                  Pengertian Software
                </h3>
                <p className="text-xs sm:text-sm text-blue-100 max-w-xs">
                  Instruksi digital yang menggerakkan seluruh perangkat keras komputer.
                </p>
              </div>

              <div className="lg:col-span-7 surface-card p-6 flex flex-col justify-between gap-4">
                <div className="p-4 rounded-xl bg-sky-50 border border-blue-200 text-slate-700 text-sm sm:text-base leading-relaxed">
                  <strong className="text-[#0c1d5e]">Software (Perangkat Lunak)</strong> adalah
                  kumpulan instruksi terprogram dan data digital yang memberi perintah kepada
                  komputer agar dapat menjalankan tugas tertentu.
                </div>

                <div>
                  <div className="text-xs font-semibold text-slate-500 mb-2">
                    3 Kelompok Utama Software:
                  </div>
                  <div className="grid grid-cols-3 gap-2 text-center text-xs font-bold">
                    <div className="p-3 rounded-xl bg-sky-100 border border-sky-300 text-sky-800">
                      1. Software Sistem
                    </div>
                    <div className="p-3 rounded-xl bg-fuchsia-100 border border-fuchsia-300 text-fuchsia-800">
                      2. Software Aplikasi
                    </div>
                    <div className="p-3 rounded-xl bg-emerald-100 border border-emerald-300 text-emerald-800">
                      3. Pemrograman
                    </div>
                  </div>
                </div>
              </div>
            </div>
            {/* Sisipan Ringkas: Pengertian Hardware & Hubungan dengan Software */}
            <div className="surface-card p-5 grid grid-cols-1 md:grid-cols-2 gap-4 items-stretch">
              <div className="p-4 rounded-xl bg-amber-50/70 border border-amber-200 space-y-1.5">
                <div className="flex items-center gap-2 font-display font-bold text-sm text-amber-900">
                  <Cpu className="w-4 h-4 text-amber-600 shrink-0" />
                  <span>Pengertian Hardware (Perangkat Keras)</span>
                </div>
                <p className="text-xs sm:text-sm text-slate-700 leading-relaxed">
                  <strong>Hardware</strong> adalah komponen fisik komputer yang dapat dilihat dan
                  disentuh, seperti <strong>CPU, RAM, SSD/harddisk, keyboard, mouse,</strong> dan{' '}
                  <strong>monitor</strong>.
                </p>
              </div>

              <div className="p-4 rounded-xl bg-indigo-50/70 border border-indigo-200 space-y-1.5">
                <div className="flex items-center gap-2 font-display font-bold text-sm text-[#0c1d5e]">
                  <Layers className="w-4 h-4 text-blue-700 shrink-0" />
                  <span>Hubungan Hardware &amp; Software</span>
                </div>
                <p className="text-xs sm:text-sm text-slate-700 leading-relaxed">
                  Keduanya saling bergantung: <strong>hardware</strong> adalah fisik/mesin,
                  sedangkan <strong>software</strong> memberi instruksi lewat sistem operasi &amp;
                  driver agar hardware berfungsi.
                </p>
              </div>
            </div>

            {/* Galeri Contoh Gambar Komponen Hardware */}
            <div className="space-y-3 pt-1">
              <div className="flex flex-wrap items-baseline justify-between gap-2">
                <h3 className="text-base sm:text-lg font-display font-bold text-slate-900">
                  Contoh Gambar Komponen Hardware
                </h3>
                <span className="text-xs text-slate-500">Klik gambar untuk memperbesar</span>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                {HARDWARE_EXAMPLES.map((hw) => (
                  <button
                    key={hw.id}
                    type="button"
                    onClick={() => {
                      soundEngine.playClick();
                      setZoomedHardware(hw);
                    }}
                    className="group bg-white border border-slate-200 hover:border-blue-400 rounded-xl overflow-hidden text-left transition-all hover:shadow-md cursor-pointer flex flex-col"
                  >
                    <div className="aspect-[4/3] w-full bg-slate-50 overflow-hidden border-b border-slate-100">
                      <img
                        src={hw.img}
                        alt={hw.name}
                        loading="lazy"
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                      />
                    </div>
                    <div className="p-3.5 space-y-1 flex-1 flex flex-col">
                      <div className="text-[11px] font-semibold text-blue-700">{hw.role}</div>
                      <div className="font-display font-bold text-sm text-slate-900">
                        {hw.name}
                      </div>
                      <p className="text-xs text-slate-600 leading-relaxed">{hw.desc}</p>
                    </div>
                  </button>
                ))}
              </div>
            </div>
          </motion.div>
        )}

        {/* Slide 6: 01.2 Fungsi Software */}
        {currentSlide === 6 && (
          <motion.div
            key="s6"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            className="space-y-5"
          >
            <div className="flex items-center justify-between">
              <h2 className="text-xl sm:text-2xl font-display font-bold text-slate-900">
                Fungsi Utama Komponen Software
              </h2>
              <span className="text-xs font-mono-num text-slate-500">1.2 Peran Penting</span>
            </div>

            <div className="surface-card p-6 space-y-3">
              {[
                {
                  num: '1',
                  title: 'Mengelola Hardware',
                  desc: 'Mengatur pembagian CPU, RAM, penyimpanan, dan perangkat I/O agar bekerja sinkron.',
                  color: 'bg-sky-600',
                },
                {
                  num: '2',
                  title: 'Menjembatani Manusia & Mesin',
                  desc: 'Menyediakan antarmuka grafis (GUI) atau perintah teks (CLI) yang mudah digunakan.',
                  color: 'bg-violet-600',
                },
                {
                  num: '3',
                  title: 'Menjalankan Aplikasi',
                  desc: 'Memastikan banyak aplikasi dapat berjalan bersamaan dengan aman.',
                  color: 'bg-fuchsia-600',
                },
                {
                  num: '4',
                  title: 'Mengolah & Mengamankan Data',
                  desc: 'Mengubah data menjadi informasi serta melindungi file dari ancaman virus.',
                  color: 'bg-orange-500',
                },
                {
                  num: '5',
                  title: 'Otomatisasi Tugas',
                  desc: 'Menjalankan perhitungan cepat, skrip program, dan pencadangan data otomatis.',
                  color: 'bg-emerald-600',
                },
              ].map((row) => (
                <div
                  key={row.num}
                  className="p-3.5 rounded-xl bg-slate-50 border border-slate-200 flex items-start gap-3 text-sm"
                >
                  <span
                    className={`w-6 h-6 rounded-lg ${row.color} text-white font-mono-num font-bold text-xs flex items-center justify-center shrink-0`}
                  >
                    {row.num}
                  </span>
                  <div className="text-slate-700">
                    <strong className="text-slate-900">{row.title}</strong> — {row.desc}
                  </div>
                </div>
              ))}
            </div>
          </motion.div>
        )}

        {/* Slide 7: 01.3 Cara Kerja Software + Simulasi */}
        {currentSlide === 7 && (
          <motion.div
            key="s7"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            className="space-y-5"
          >
            <div className="flex items-center justify-between">
              <h2 className="text-xl sm:text-2xl font-display font-bold text-slate-900">
                Alur Kerja Eksekusi Software
              </h2>
              <span className="text-xs font-mono-num text-slate-500">1.3 Simulasi</span>
            </div>

            <SoftwareFlowSimulator />
          </motion.div>
        )}

        {/* Slide 8: 02.1 Software Sistem */}
        {currentSlide === 8 && (
          <motion.div
            key="s8"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            className="space-y-5"
          >
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2.5">
                <span className="text-xs font-mono-num font-bold text-sky-600">Bab 02</span>
                <span className="text-slate-300">/</span>
                <h2 className="text-xl sm:text-2xl font-display font-bold text-slate-900">
                  Klasifikasi Utama Software
                </h2>
              </div>
              <span className="text-xs font-mono-num text-slate-500">2.1 Software Sistem</span>
            </div>

            <div className="surface-card p-6 space-y-5">
              <div className="flex flex-col md:flex-row md:items-end justify-between gap-3">
                <div className="space-y-1.5 max-w-2xl">
                  <h3 className="text-xl sm:text-2xl font-display font-extrabold text-slate-900">
                    Fondasi Pengendali Komputer
                  </h3>
                  <p className="text-slate-600 text-sm sm:text-base leading-relaxed">
                    <strong>Software Sistem</strong> mengelola komponen perangkat keras dan
                    menyediakan platform agar seluruh aplikasi dapat berjalan stabil.
                  </p>
                </div>
                <p className="text-xs text-blue-700 font-semibold shrink-0">
                  Klik kartu untuk detail &amp; contohnya
                </p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                {[
                  {
                    id: 'kernel',
                    name: 'Kernel OS',
                    tag: 'Inti Sistem Operasi',
                    short: 'Jembatan utama yang mengatur CPU, RAM, dan komunikasi langsung ke hardware.',
                    img: VISUAL_ASSETS.kernel,
                  },
                  {
                    id: 'firmware',
                    name: 'BIOS / UEFI',
                    tag: 'Firmware Motherboard',
                    short: 'Program permanen di chip ROM yang mengecek hardware saat komputer dinyalakan.',
                    img: VISUAL_ASSETS.firmware,
                  },
                  {
                    id: 'driver',
                    name: 'Device Driver',
                    tag: 'Penerjemah Hardware',
                    short: 'Membuat OS mengenali printer, kartu grafis (GPU), audio, dan Wi-Fi.',
                    img: VISUAL_ASSETS.driver,
                  },
                  {
                    id: 'filesystem',
                    name: 'File System',
                    tag: 'Struktur Penyimpanan',
                    short: 'Menata berkas dan folder di SSD/harddisk (NTFS, APFS, ext4).',
                    img: VISUAL_ASSETS.filesystem,
                  },
                  {
                    id: 'antivirus',
                    name: 'Antivirus & Firewall',
                    tag: 'Proteksi Sistem',
                    short: 'Mendeteksi malware real-time dan menyaring koneksi jaringan berbahaya.',
                    img: VISUAL_ASSETS.antivirus,
                  },
                  {
                    id: 'optimizer',
                    name: 'System Optimizer',
                    tag: 'Utilitas Performa',
                    short: 'Membersihkan cache sementara dan memantau beban CPU/RAM.',
                    img: VISUAL_ASSETS.optimizer,
                  },
                ].map((item) => (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => openComponentModal(item.id)}
                    className="rounded-xl bg-white border border-slate-200 hover:border-blue-400 hover:shadow-md text-left transition-all cursor-pointer group overflow-hidden flex flex-col"
                  >
                    <div className="aspect-[4/3] w-full bg-slate-100 overflow-hidden border-b border-slate-100">
                      <img
                        src={item.img}
                        alt={item.name}
                        loading="lazy"
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                      />
                    </div>
                    <div className="p-3.5 space-y-1 flex-1 flex flex-col">
                      <div className="text-[11px] font-semibold text-blue-700">{item.tag}</div>
                      <div className="font-display font-bold text-sm text-slate-900">
                        {item.name}
                      </div>
                      <p className="text-xs text-slate-600 leading-relaxed flex-1">{item.short}</p>
                      <span className="pt-2 text-[11px] font-semibold text-indigo-600 inline-flex items-center gap-1">
                        <span>Lihat detail &amp; contoh</span>
                        <ArrowRight className="w-3 h-3" />
                      </span>
                    </div>
                  </button>
                ))}
              </div>
            </div>
          </motion.div>
        )}

        {/* Slide 9: 02.2 Software Aplikasi */}
        {currentSlide === 9 && (
          <motion.div
            key="s9"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            className="space-y-5"
          >
            <div className="flex items-center justify-between">
              <h2 className="text-xl sm:text-2xl font-display font-bold text-slate-900">
                Perangkat Lunak Aplikasi (Application Software)
              </h2>
              <span className="text-xs font-mono-num text-slate-500">2.2 Software Aplikasi</span>
            </div>

            <div className="surface-card p-6 grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
              <div className="lg:col-span-5 space-y-3">
                <h3 className="text-2xl font-display font-extrabold text-slate-900">
                  Aplikasi untuk Tugas Pengguna
                </h3>
                <p className="text-slate-600 text-sm sm:text-base leading-relaxed">
                  <strong>Software Aplikasi</strong> adalah program untuk membantu aktivitas
                  pengguna, mulai dari mengetik dokumen, mengolah angka, desain grafis, hingga
                  menjelajah web.
                </p>
                <p className="text-xs text-fuchsia-700 font-semibold">
                  Klik ikon aplikasi untuk melihat kategori fungsinya.
                </p>
              </div>

              <div className="lg:col-span-7">
                <div className="p-4 rounded-2xl bg-gradient-to-br from-fuchsia-50 to-indigo-50 border border-fuchsia-200">
                  <div className="grid grid-cols-2 gap-3">
                    {[
                      { name: 'MS Word / Docs', type: 'Pengolah Kata', icon: '📄' },
                      { name: 'Excel / Sheets', type: 'Spreadsheet & Data', icon: '📊' },
                      { name: 'Figma / Canva', type: 'Desain UI & Grafis', icon: '🎨' },
                      { name: 'Google Chrome', type: 'Web Browser', icon: '🌐' },
                      { name: 'VLC Player', type: 'Pemutar Video', icon: '🎬' },
                      { name: 'Spotify', type: 'Streaming Audio', icon: '🎵' },
                    ].map((app) => (
                      <button
                        key={app.name}
                        onClick={() => {
                          soundEngine.playClick();
                          setActiveApp(`${app.name} — Kategori Aplikasi: ${app.type}`);
                        }}
                        className={`p-3 rounded-xl border text-left flex items-center gap-3 transition-all cursor-pointer ${
                          activeApp?.startsWith(app.name)
                            ? 'bg-gradient-to-r from-violet-600 to-fuchsia-600 text-white border-violet-600 shadow-sm'
                            : 'bg-white border-slate-200 hover:border-fuchsia-400 text-slate-800'
                        }`}
                      >
                        <span className="text-2xl">{app.icon}</span>
                        <div className="min-w-0">
                          <div className="font-bold text-xs truncate">{app.name}</div>
                          <div
                            className={`text-[11px] truncate ${
                              activeApp?.startsWith(app.name) ? 'text-fuchsia-100' : 'text-slate-500'
                            }`}
                          >
                            {app.type}
                          </div>
                        </div>
                      </button>
                    ))}
                  </div>
                  {activeApp && (
                    <div className="mt-3 p-2.5 rounded-lg bg-white border border-fuchsia-300 text-fuchsia-900 text-xs font-semibold">
                      {activeApp}
                    </div>
                  )}
                </div>
              </div>
            </div>
          </motion.div>
        )}

        {/* Slide 10: 02.3 Software Pemrograman */}
        {currentSlide === 10 && (
          <motion.div
            key="s10"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            className="space-y-5"
          >
            <div className="flex items-center justify-between">
              <h2 className="text-xl sm:text-2xl font-display font-bold text-slate-900">
                Perangkat Lunak Pemrograman (Programming Software)
              </h2>
              <span className="text-xs font-mono-num text-slate-500">2.3 Software Pemrograman</span>
            </div>

            <div className="surface-card p-6 space-y-5">
              <p className="text-slate-700 text-sm sm:text-base leading-relaxed">
                <strong>Software Pemrograman</strong> adalah alat bantu yang digunakan oleh developer
                atau siswa untuk menulis, menerjemahkan, menguji, serta memperbaiki kode sumber guna
                membangun aplikasi dan sistem baru.
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                {[
                  {
                    role: 'IDE & Code Editor',
                    label: 'Penulisan Kode',
                    desc: 'Lingkungan kerja lengkap dengan penyorot sintaks warna, pelengkap kode otomatis, pengelola folder proyek, dan terminal terintegrasi.',
                    task: 'Visual Studio Code, PyCharm, Android Studio.',
                    img: VISUAL_ASSETS.ide,
                  },
                  {
                    role: 'Compiler',
                    label: 'Penerjemah Penuh',
                    desc: 'Menerjemahkan seluruh kode sumber sekaligus menjadi satu file program mesin biner (.exe/binary) sehingga berjalan sangat cepat.',
                    task: 'GCC (C/C++), Rustc, TypeScript Compiler.',
                    img: VISUAL_ASSETS.compiler,
                  },
                  {
                    role: 'Interpreter',
                    label: 'Eksekusi Langsung',
                    desc: 'Membaca dan menjalankan instruksi kode baris demi baris secara langsung tanpa membuat file biner terpisah terlebih dahulu.',
                    task: 'Python Interpreter, Node.js V8, PHP.',
                    img: VISUAL_ASSETS.interpreter,
                  },
                  {
                    role: 'Debugger & Git',
                    label: 'Uji & Kolaborasi',
                    desc: 'Melacak kesalahan logika (bug) langkah demi langkah serta mencatat riwayat perubahan kode agar aman dikerjakan bersama tim.',
                    task: 'Chrome DevTools, GDB, Git & GitHub.',
                    img: VISUAL_ASSETS.debuggerGit,
                  },
                ].map((item) => (
                  <div
                    key={item.role}
                    className="rounded-xl bg-white border border-slate-200 overflow-hidden flex flex-col justify-between shadow-2xs"
                  >
                    <div>
                      <div className="aspect-[4/3] w-full bg-slate-100 overflow-hidden border-b border-slate-100">
                        <img
                          src={item.img}
                          alt={item.role}
                          loading="lazy"
                          className="w-full h-full object-cover"
                        />
                      </div>
                      <div className="p-4">
                        <div className="text-[11px] font-semibold text-blue-700 mb-0.5">
                          {item.label}
                        </div>
                        <h4 className="font-display font-bold text-base text-slate-900 mb-1.5">
                          {item.role}
                        </h4>
                        <p className="text-xs text-slate-600 leading-relaxed">{item.desc}</p>
                      </div>
                    </div>
                    <div className="px-4 py-2.5 bg-slate-50 border-t border-slate-100 text-[11px] text-slate-600">
                      <strong className="text-slate-800">Contoh:</strong> {item.task}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </motion.div>
        )}

        {/* Slide 11: 03.1 Komponen Sistem Operasi */}
        {currentSlide === 11 && (
          <motion.div
            key="s11"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            className="space-y-5"
          >
            <div className="flex items-center justify-between">
              <h2 className="text-xl sm:text-2xl font-display font-bold text-slate-900">
                Anatomi Komponen Sistem Operasi
              </h2>
              <span className="text-xs font-mono-num text-slate-500">3.1 Komponen OS</span>
            </div>

            <div className="surface-card p-6">
              <div className="text-center mb-6">
                <h3 className="text-lg font-display font-bold text-indigo-700">
                  5 Modul Inti di Dalam Sistem Operasi
                </h3>
                <p className="text-xs sm:text-sm text-slate-500 mt-1">
                  Klik kartu komponen untuk mempelajari peran teknisnya secara mendalam
                </p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                {[
                  {
                    id: 'kernel',
                    name: 'Kernel OS',
                    role: 'Pusat Kendali Sistem',
                    desc: 'Jantung terdalam sistem operasi yang menjembatani perintah aplikasi dengan CPU, RAM, dan perangkat keras.',
                    example: 'Linux Kernel (Android/Ubuntu), Windows NT Kernel.',
                    img: VISUAL_ASSETS.kernel,
                  },
                  {
                    id: 'process-mgr',
                    name: 'Process Manager',
                    role: 'Penjadwal Multitasking',
                    desc: 'Mengatur giliran eksekusi CPU agar banyak aplikasi berjalan mulus bersamaan tanpa saling membekukan sistem.',
                    example: 'Task Manager (Windows), Activity Monitor (macOS).',
                    img: VISUAL_ASSETS.processMgr,
                  },
                  {
                    id: 'memory-mgr',
                    name: 'Memory Manager',
                    role: 'Pengelola Ruang RAM',
                    desc: 'Membagi dan mengamankan alamat memori RAM untuk tiap aplikasi aktif agar data program tidak saling tertimpa.',
                    example: 'Mengatur RAM saat membuka banyak tab browser.',
                    img: VISUAL_ASSETS.memoryMgr,
                  },
                  {
                    id: 'filesystem',
                    name: 'File System',
                    role: 'Penata Berkas & Izin',
                    desc: 'Mengelola struktur folder, penamaan file, hak akses baca-tulis, dan lokasi fisik data pada SSD/harddisk.',
                    example: 'NTFS (Windows), APFS (macOS), ext4 (Linux).',
                    img: VISUAL_ASSETS.filesystem,
                  },
                  {
                    id: 'ui-shell',
                    name: 'UI (GUI & CLI)',
                    role: 'Antarmuka Pengguna',
                    desc: 'Lapisan visual (jendela & ikon klik) maupun baris perintah teks tempat manusia memberi instruksi ke OS.',
                    example: 'Desktop GUI Windows & Terminal / PowerShell.',
                    img: VISUAL_ASSETS.guiDesktop,
                  },
                ].map((item) => (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => openComponentModal(item.id)}
                    className="rounded-xl bg-white border border-slate-200 hover:border-indigo-400 hover:shadow-md text-left transition-all cursor-pointer group overflow-hidden flex flex-col"
                  >
                    <div className="aspect-[4/3] w-full bg-slate-100 overflow-hidden border-b border-slate-100">
                      <img
                        src={item.img}
                        alt={item.name}
                        loading="lazy"
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                      />
                    </div>
                    <div className="p-4 flex-1 flex flex-col justify-between gap-2">
                      <div>
                        <div className="text-[11px] font-semibold text-indigo-700">{item.role}</div>
                        <h4 className="font-display font-bold text-sm sm:text-base text-slate-900 mt-0.5">
                          {item.name}
                        </h4>
                        <p className="text-xs text-slate-600 mt-1 leading-relaxed">{item.desc}</p>
                      </div>
                      <div className="pt-2 border-t border-slate-100 flex items-center justify-between gap-2 text-[11px]">
                        <span className="text-slate-500 truncate">Contoh: {item.example}</span>
                        <ArrowRight className="w-3.5 h-3.5 text-indigo-600 shrink-0" />
                      </div>
                    </div>
                  </button>
                ))}
              </div>
            </div>
          </motion.div>
        )}

        {/* Slide 12: 03.2 Middleware, Driver & Firmware */}
        {currentSlide === 12 && (
          <motion.div
            key="s12"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            className="space-y-5"
          >
            <div className="flex items-center justify-between">
              <h2 className="text-xl sm:text-2xl font-display font-bold text-slate-900">
                Middleware, Device Driver & Firmware
              </h2>
              <span className="text-xs font-mono-num text-slate-500">3.2 Lapisan Penghubung</span>
            </div>

            <div className="surface-card p-6 space-y-4">
              <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                Selain inti Sistem Operasi, komputer membutuhkan lapisan penghubung agar aplikasi
                bisa berbicara lancar dengan perangkat keras maupun layanan internet. Klik tiap kartu
                untuk melihat penjelasan lebih lengkap.
              </p>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                {[
                  {
                    id: 'driver',
                    title: 'Device Driver',
                    role: 'Penerjemah Perangkat Keras',
                    desc: 'Program khusus agar sistem operasi memahami bahasa sinyal hardware spesifik seperti GPU, printer, speaker, webcam, dan Wi-Fi.',
                    why: 'Tanpa driver tepat, fitur resolusi layar tinggi, suara, atau cetak dokumen tidak berjalan optimal.',
                    example:
                      'NVIDIA GeForce / AMD Driver (GPU), Realtek Audio, Epson/HP Printer Driver, Intel Wi-Fi Driver.',
                    img: VISUAL_ASSETS.driver,
                  },
                  {
                    id: 'firmware',
                    title: 'Firmware (BIOS / UEFI)',
                    role: 'Software Permanen di Chip ROM',
                    desc: 'Instruksi tingkat rendah yang tertanam langsung di chip motherboard. Tetap tersimpan walau komputer dimatikan dan tanpa listrik.',
                    why: 'Menjalankan cek awal hardware (POST) dan memilih drive mana yang memuat Sistem Operasi saat booting.',
                    example:
                      'Menu UEFI Setup (ASUS, Lenovo, Dell) untuk boot dari Flashdisk, firmware router Wi-Fi, dan firmware SSD.',
                    img: VISUAL_ASSETS.firmware,
                  },
                  {
                    id: 'api',
                    title: 'Middleware & API Runtime',
                    role: 'Jembatan Antar Aplikasi',
                    desc: 'Perangkat lunak perantara dan kumpulan fungsi siap pakai yang menghubungkan antar aplikasi, game, basis data, dan layanan cloud.',
                    why: 'Memudahkan developer memakai fitur peta, pembayaran, atau grafis 3D tanpa menulis ulang dari nol.',
                    example:
                      'DirectX / Vulkan (grafis game), Google Maps API, Payment Gateway QRIS, Visual C++ / .NET Runtime.',
                    img: VISUAL_ASSETS.apiMiddleware,
                  },
                ].map((item) => (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => openComponentModal(item.id)}
                    className="group rounded-xl bg-white border border-slate-200 hover:border-blue-400 hover:shadow-md text-left flex flex-col overflow-hidden transition-all cursor-pointer"
                  >
                    <div className="aspect-[4/3] w-full bg-slate-100 overflow-hidden border-b border-slate-100">
                      <img
                        src={item.img}
                        alt={item.title}
                        loading="lazy"
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                      />
                    </div>
                    <div className="p-4 flex-1 flex flex-col justify-between gap-3">
                      <div className="space-y-1.5">
                        <div className="text-[11px] font-semibold text-blue-700">{item.role}</div>
                        <h4 className="font-display font-bold text-base text-slate-900">
                          {item.title}
                        </h4>
                        <p className="text-xs text-slate-700 leading-relaxed">{item.desc}</p>
                        <p className="text-xs text-slate-600 leading-relaxed pt-1 border-t border-slate-100">
                          <strong className="text-slate-800">Fungsi kunci:</strong> {item.why}
                        </p>
                      </div>
                      <div className="p-3 rounded-lg bg-sky-50 border border-blue-100 text-[11px] text-slate-700 leading-relaxed">
                        <strong className="text-[#0c1d5e] block mb-0.5">Contoh Nyata:</strong>
                        {item.example}
                      </div>
                    </div>
                  </button>
                ))}
              </div>
            </div>
          </motion.div>
        )}

        {/* Slide 13: 03.3 Software Produktivitas & Multimedia */}
        {currentSlide === 13 && (
          <motion.div
            key="s13"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            className="space-y-5"
          >
            <div className="flex items-center justify-between">
              <h2 className="text-xl sm:text-2xl font-display font-bold text-slate-900">
                Software Produktivitas, Desain &amp; Web
              </h2>
              <span className="text-xs font-mono-num text-slate-500">3.3 Aplikasi Harian</span>
            </div>

            <div className="surface-card p-6 space-y-4">
              <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                Kelompok ini adalah perangkat lunak yang paling sering dipakai langsung oleh siswa,
                guru, desainer, maupun pekerja kantor untuk menyelesaikan tugas sehari-hari.
              </p>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                {[
                  {
                    id: 'office',
                    title: 'Office & Produktivitas',
                    role: 'Dokumen, Data & Presentasi',
                    desc: 'Mengolah teks terformat (makalah & daftar isi otomatis), spreadsheet rumus logika/grafik angka (SUM, IF, VLOOKUP), serta slide presentasi visual.',
                    detail: 'Mendukung kerja tim lewat penyimpanan cloud dan pengeditan bersama secara real-time.',
                    example: 'MS Word, Excel, PowerPoint, Google Docs, Google Sheets, LibreOffice, Notion.',
                    img: VISUAL_ASSETS.office,
                  },
                  {
                    id: 'multimedia',
                    title: 'Desain & Multimedia',
                    role: 'Grafis, UI/UX, Audio & Video',
                    desc: 'Memanfaatkan akselerasi GPU untuk merancang poster vektor, antarmuka aplikasi (UI/UX), menyunting lapisan foto, serta memotong video HD dan audio.',
                    detail: 'Termasuk pula aplikasi pemutar film, musik, dan perekam suara digital beresolusi tinggi.',
                    example: 'Figma, Canva, Adobe Photoshop, GIMP, CapCut, Premiere Pro, Audacity, VLC, Spotify.',
                    img: VISUAL_ASSETS.multimedia,
                  },
                  {
                    id: 'browser',
                    title: 'Web Browser & Kolaborasi',
                    role: 'Akses Web & Rapat Daring',
                    desc: 'Mesin perender yang menerjemahkan kode HTML, CSS, dan JavaScript menjadi halaman web interaktif lengkap dengan proteksi sandbox keamanan tiap tab.',
                    detail: 'Dipadukan aplikasi rapat daring yang menghubungkan kamera, mikrofon, dan berbagi layar.',
                    example: 'Google Chrome, Mozilla Firefox, Microsoft Edge, Safari, Zoom, Google Meet, Teams.',
                    img: VISUAL_ASSETS.browser,
                  },
                ].map((item) => (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => openComponentModal(item.id)}
                    className="group rounded-xl bg-white border border-slate-200 hover:border-indigo-400 hover:shadow-md text-left flex flex-col overflow-hidden transition-all cursor-pointer"
                  >
                    <div className="aspect-[4/3] w-full bg-slate-100 overflow-hidden border-b border-slate-100">
                      <img
                        src={item.img}
                        alt={item.title}
                        loading="lazy"
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                      />
                    </div>
                    <div className="p-4 flex-1 flex flex-col justify-between gap-3">
                      <div className="space-y-1.5">
                        <div className="text-[11px] font-semibold text-fuchsia-700">{item.role}</div>
                        <h4 className="font-display font-bold text-base text-slate-900">
                          {item.title}
                        </h4>
                        <p className="text-xs text-slate-700 leading-relaxed">{item.desc}</p>
                        <p className="text-xs text-slate-600 leading-relaxed pt-1 border-t border-slate-100">
                          {item.detail}
                        </p>
                      </div>
                      <div className="p-3 rounded-lg bg-slate-50 border border-slate-200 text-[11px] text-slate-700 leading-relaxed">
                        <strong className="text-slate-900 block mb-0.5">Contoh Aplikasi:</strong>
                        {item.example}
                      </div>
                    </div>
                  </button>
                ))}
              </div>
            </div>
          </motion.div>
        )}

        {/* Slide 14: 03.4 Utilitas & Keamanan */}
        {currentSlide === 14 && (
          <motion.div
            key="s14"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            className="space-y-5"
          >
            <div className="flex items-center justify-between">
              <h2 className="text-xl sm:text-2xl font-display font-bold text-slate-900">
                Software Utilitas &amp; Keamanan Sistem
              </h2>
              <span className="text-xs font-mono-num text-slate-500">3.4 Utilitas</span>
            </div>

            <div className="surface-card p-6 grid grid-cols-1 md:grid-cols-3 gap-4">
              {[
                {
                  id: 'antivirus',
                  title: 'Antivirus & Firewall',
                  role: 'Proteksi Malware Real-Time',
                  desc: 'Memindai file unduhan & flashdisk dari virus, trojan, spyware, dan ransomware sekaligus menyaring lalu lintas jaringan internet yang mencurigakan.',
                  example: 'Windows Defender, Bitdefender, Kaspersky, Malwarebytes, Windows Firewall.',
                  img: VISUAL_ASSETS.antivirus,
                },
                {
                  id: 'backup',
                  title: 'Backup & Cloud Sync',
                  role: 'Pencadangan Otomatis · Wajib Aktif',
                  desc: 'Menyalin dokumen penting otomatis ke server cloud atau drive eksternal sehingga data bisa dipulihkan bila laptop rusak atau file terhapus.',
                  example: 'Google Drive Sync, Microsoft OneDrive, iCloud Drive, Dropbox, Time Machine.',
                  img: VISUAL_ASSETS.backup,
                },
                {
                  id: 'optimizer',
                  title: 'System Optimizer',
                  role: 'Perawatan & Pemantau Performa',
                  desc: 'Membersihkan file cache sampah sementara, mengatur program startup saat booting, dan memantau pemakaian CPU, RAM, suhu, serta kesehatan SSD.',
                  example: 'Disk Cleanup, Storage Sense, Task Manager / Resource Monitor, Activity Monitor.',
                  img: VISUAL_ASSETS.optimizer,
                },
              ].map((item) => (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => openComponentModal(item.id)}
                  className="group rounded-xl bg-white border border-slate-200 hover:border-blue-400 hover:shadow-md text-left flex flex-col overflow-hidden transition-all cursor-pointer"
                >
                  <div className="aspect-[4/3] w-full bg-slate-100 overflow-hidden border-b border-slate-100">
                    <img
                      src={item.img}
                      alt={item.title}
                      loading="lazy"
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                    />
                  </div>
                  <div className="p-4 flex-1 flex flex-col justify-between gap-3">
                    <div className="space-y-1.5">
                      <div className="text-[11px] font-semibold text-emerald-700">{item.role}</div>
                      <h4 className="font-display font-bold text-base text-slate-900">
                        {item.title}
                      </h4>
                      <p className="text-xs text-slate-700 leading-relaxed">{item.desc}</p>
                    </div>
                    <div className="p-3 rounded-lg bg-slate-50 border border-slate-200 text-[11px] text-slate-700 leading-relaxed">
                      <strong className="text-slate-900 block mb-0.5">Contoh Nyata:</strong>
                      {item.example}
                    </div>
                  </div>
                </button>
              ))}
            </div>
          </motion.div>
        )}

        {/* Slides 15–18: 04 Siklus Eksekusi Software */}
        {currentSlide >= 15 && currentSlide <= 18 && (
          <motion.div
            key={`s${currentSlide}`}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            className="space-y-5"
          >
            <div className="flex items-center justify-between">
              <h2 className="text-xl sm:text-2xl font-display font-bold text-slate-900">
                Bagaimana Software Bekerja di Komputer
              </h2>
              <span className="text-xs font-mono-num text-slate-500">
                {currentSlide === 15 && '4.1 Booting & Kernel'}
                {currentSlide === 16 && '4.2 Compiler vs Interpreter'}
                {currentSlide === 17 && '4.3 Eksekusi & Antarmuka'}
                {currentSlide === 18 && '4.4 File System & Cloud'}
              </span>
            </div>

            <div className="surface-card p-6 space-y-5">
              {currentSlide === 15 && (
                <>
                  <div className="space-y-2">
                    <h3 className="text-2xl font-display font-extrabold text-slate-900">
                      Proses Booting Hingga Sistem Siap Dipakai
                    </h3>
                    <p className="text-slate-700 text-sm sm:text-base leading-relaxed">
                      Saat tombol power ditekan, komputer belum langsung menampilkan desktop. Listrik
                      membangunkan chip <strong>UEFI/BIOS</strong> di motherboard untuk memeriksa
                      kesehatan CPU, RAM, keyboard, dan SSD (proses <em>POST</em>), lalu memanggil{' '}
                      <strong>Bootloader</strong> guna memuat <strong>Kernel OS</strong> dari SSD ke
                      dalam RAM hingga antarmuka desktop muncul siap digunakan.
                    </p>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3.5">
                    {[
                      {
                        step: 'Langkah 1',
                        title: 'Power ON & UEFI/BIOS',
                        desc: 'Firmware pada motherboard aktif dan menjalankan tes POST ke seluruh hardware.',
                        img: VISUAL_ASSETS.firmware,
                      },
                      {
                        step: 'Langkah 2',
                        title: 'Bootloader Baca SSD',
                        desc: 'UEFI menunjuk SSD/Harddisk tempat sistem operasi Windows/Linux/macOS tersimpan.',
                        img: VISUAL_ASSETS.ssd,
                      },
                      {
                        step: 'Langkah 3',
                        title: 'Muat Kernel ke RAM',
                        desc: 'Kernel Sistem Operasi dan Device Driver disalin ke RAM agar proses super cepat.',
                        img: VISUAL_ASSETS.kernel,
                      },
                      {
                        step: 'Langkah 4',
                        title: 'Desktop Siap Dipakai',
                        desc: 'Layar login dan GUI desktop muncul. Pengguna bisa membuka aplikasi.',
                        img: VISUAL_ASSETS.guiDesktop,
                      },
                    ].map((s) => (
                      <div
                        key={s.step}
                        className="rounded-xl bg-white border border-slate-200 overflow-hidden flex flex-col"
                      >
                        <div className="aspect-[4/3] w-full bg-slate-100 overflow-hidden border-b border-slate-100">
                          <img
                            src={s.img}
                            alt={s.title}
                            loading="lazy"
                            className="w-full h-full object-cover"
                          />
                        </div>
                        <div className="p-3.5 space-y-1">
                          <div className="text-[11px] font-bold text-blue-700">{s.step}</div>
                          <div className="font-display font-bold text-sm text-slate-900">
                            {s.title}
                          </div>
                          <p className="text-xs text-slate-600 leading-relaxed">{s.desc}</p>
                        </div>
                      </div>
                    ))}
                  </div>
                </>
              )}

              {currentSlide === 16 && (
                <>
                  <div className="space-y-2">
                    <h3 className="text-2xl font-display font-extrabold text-slate-900">
                      Compiler vs Interpreter: Cara Menerjemahkan Kode
                    </h3>
                    <p className="text-slate-700 text-sm sm:text-base leading-relaxed">
                      Manusia menulis program dalam bahasa yang mudah dibaca (seperti Python atau
                      C++), tetapi <strong>CPU</strong> hanya mengerti angka biner (<code>0</code>{' '}
                      dan <code>1</code>). Karena itu, kode sumber wajib diterjemahkan terlebih
                      dahulu lewat dua metode utama:
                    </p>
                  </div>

                  <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
                    <div className="rounded-xl bg-orange-50/60 border border-orange-200 overflow-hidden flex flex-col">
                      <div className="aspect-[16/9] w-full bg-slate-100 overflow-hidden border-b border-orange-100">
                        <img
                          src={VISUAL_ASSETS.compiler}
                          alt="Alur Kerja Compiler"
                          loading="lazy"
                          className="w-full h-full object-cover"
                        />
                      </div>
                      <div className="p-4 space-y-2">
                        <div className="text-[11px] font-bold text-orange-700">
                          Metode 1 · Terjemah Sekaligus
                        </div>
                        <h4 className="font-display font-bold text-base text-slate-900">
                          Compiler (C++, Rust, Go)
                        </h4>
                        <p className="text-xs sm:text-sm text-slate-700 leading-relaxed">
                          Seluruh file kode sumber dicek dan diterjemahkan sekaligus menjadi file
                          program mesin (contoh: <code>.exe</code>). Jika ada error, seluruh proses
                          kompilasi berhenti hingga diperbaiki.
                        </p>
                        <div className="p-2.5 rounded-lg bg-white border border-orange-200 text-xs text-orange-950 font-medium">
                          Alur: Kode Sumber → Compiler → File Biner (.exe) → Dijalankan Sangat Cepat
                        </div>
                      </div>
                    </div>

                    <div className="rounded-xl bg-emerald-50/60 border border-emerald-200 overflow-hidden flex flex-col">
                      <div className="aspect-[16/9] w-full bg-slate-100 overflow-hidden border-b border-emerald-100">
                        <img
                          src={VISUAL_ASSETS.interpreter}
                          alt="Alur Kerja Interpreter"
                          loading="lazy"
                          className="w-full h-full object-cover"
                        />
                      </div>
                      <div className="p-4 space-y-2">
                        <div className="text-[11px] font-bold text-emerald-700">
                          Metode 2 · Baris demi Baris
                        </div>
                        <h4 className="font-display font-bold text-base text-slate-900">
                          Interpreter (Python, JavaScript, PHP)
                        </h4>
                        <p className="text-xs sm:text-sm text-slate-700 leading-relaxed">
                          Kode dibaca, diterjemahkan, dan langsung dijalankan baris demi baris.
                          Sangat praktis untuk belajar, uji coba cepat, dan pengembangan web.
                        </p>
                        <div className="p-2.5 rounded-lg bg-white border border-emerald-200 text-xs text-emerald-950 font-medium">
                          Alur: Kode Baris 1 → Eksekusi → Baris 2 → Eksekusi (Langsung Muncul Hasil)
                        </div>
                      </div>
                    </div>
                  </div>
                </>
              )}

              {currentSlide === 17 && (
                <>
                  <div className="space-y-2">
                    <h3 className="text-2xl font-display font-extrabold text-slate-900">
                      Eksekusi Multitasking, RAM &amp; Antarmuka (GUI / CLI)
                    </h3>
                    <p className="text-slate-700 text-sm sm:text-base leading-relaxed">
                      Ketika kamu membuka Chrome, Word, dan Spotify bersamaan,{' '}
                      <strong>Process Manager</strong> membagi giliran kerja CPU dalam milidetik,{' '}
                      <strong>Memory Manager</strong> memberi ruang RAM khusus untuk tiap aplikasi,
                      lalu kamu berinteraksi lewat tampilan grafis (<strong>GUI</strong>) atau
                      perintah teks (<strong>CLI</strong>).
                    </p>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3.5">
                    {[
                      {
                        step: 'Tahap 1',
                        name: 'Process Manager',
                        desc: 'Menjadwalkan giliran CPU agar banyak aplikasi berjalan bersamaan tanpa lag.',
                        img: VISUAL_ASSETS.processMgr,
                      },
                      {
                        step: 'Tahap 2',
                        name: 'Memory Manager (RAM)',
                        desc: 'Menyediakan ruang kerja sementara tiap aplikasi agar tidak saling bertabrakan.',
                        img: VISUAL_ASSETS.memoryMgr,
                      },
                      {
                        step: 'Tahap 3',
                        name: 'Antarmuka GUI',
                        desc: 'Pengguna mengklik ikon, tombol, dan jendela visual dengan mouse atau layar sentuh.',
                        img: VISUAL_ASSETS.guiDesktop,
                      },
                      {
                        step: 'Alternatif',
                        name: 'Antarmuka CLI',
                        desc: 'Teknisi atau programmer mengetik perintah teks langsung di Terminal / PowerShell.',
                        img: VISUAL_ASSETS.interpreter,
                      },
                    ].map((out) => (
                      <div
                        key={out.name}
                        className="rounded-xl bg-white border border-slate-200 overflow-hidden flex flex-col"
                      >
                        <div className="aspect-[4/3] w-full bg-slate-100 overflow-hidden border-b border-slate-100">
                          <img
                            src={out.img}
                            alt={out.name}
                            loading="lazy"
                            className="w-full h-full object-cover"
                          />
                        </div>
                        <div className="p-3.5 space-y-1">
                          <div className="text-[11px] font-bold text-violet-700">{out.step}</div>
                          <div className="font-display font-bold text-sm text-slate-900">
                            {out.name}
                          </div>
                          <p className="text-xs text-slate-600 leading-relaxed">{out.desc}</p>
                        </div>
                      </div>
                    ))}
                  </div>
                </>
              )}

              {currentSlide === 18 && (
                <>
                  <div className="space-y-2">
                    <h3 className="text-2xl font-display font-extrabold text-slate-900">
                      Cara File System &amp; Cloud Storage Menyimpan Data
                    </h3>
                    <p className="text-slate-700 text-sm sm:text-base leading-relaxed">
                      Data di dalam RAM akan hilang saat listrik padam. Saat kamu menekan{' '}
                      <strong>Save (Ctrl+S)</strong>, <strong>File System</strong> (seperti NTFS
                      di Windows, APFS di macOS, atau ext4 di Linux) mengatur nama file, ekstensi,
                      izin akses, dan lokasi penyimpanan di <strong>SSD/Harddisk</strong>, lalu dapat
                      disinkronkan otomatis ke <strong>Cloud</strong>.
                    </p>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                    {[
                      {
                        step: 'Langkah 1',
                        title: 'File System Menata Data',
                        desc: 'Aplikasi menyerahkan data ke OS. File System memberi nama, folder, dan tabel lokasi (NTFS / APFS / ext4).',
                        img: VISUAL_ASSETS.filesystem,
                      },
                      {
                        step: 'Langkah 2',
                        title: 'Tulis Permanen ke SSD',
                        desc: 'Driver penyimpanan menulis sinyal bit data secara permanen ke chip flash SSD atau piringan harddisk.',
                        img: VISUAL_ASSETS.ssd,
                      },
                      {
                        step: 'Langkah 3',
                        title: 'Sinkronisasi ke Cloud',
                        desc: 'Salinan file otomatis diunggah ke Google Drive / OneDrive agar aman dan bisa dibuka dari HP maupun laptop lain.',
                        img: VISUAL_ASSETS.backup,
                      },
                    ].map((item) => (
                      <div
                        key={item.step}
                        className="rounded-xl bg-white border border-slate-200 overflow-hidden flex flex-col"
                      >
                        <div className="aspect-[4/3] w-full bg-slate-100 overflow-hidden border-b border-slate-100">
                          <img
                            src={item.img}
                            alt={item.title}
                            loading="lazy"
                            className="w-full h-full object-cover"
                          />
                        </div>
                        <div className="p-4 space-y-1">
                          <div className="text-[11px] font-bold text-emerald-700">{item.step}</div>
                          <div className="font-display font-bold text-sm text-slate-900">
                            {item.title}
                          </div>
                          <p className="text-xs text-slate-600 leading-relaxed">{item.desc}</p>
                        </div>
                      </div>
                    ))}
                  </div>
                </>
              )}
            </div>
          </motion.div>
        )}

        {/* Slides 19–21: 05 Pemeliharaan, Etika & Keamanan Software */}
        {currentSlide >= 19 && currentSlide <= 21 && (
          <motion.div
            key={`s${currentSlide}`}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            className="space-y-5"
          >
            <div className="flex items-center justify-between">
              <h2 className="text-xl sm:text-2xl font-display font-bold text-slate-900">
                Pemeliharaan &amp; Keamanan Software
              </h2>
              <span className="text-xs font-mono-num text-slate-500">
                {currentSlide === 19 && '5.1 Rawat Software'}
                {currentSlide === 20 && '5.2 Etika Penggunaan'}
                {currentSlide === 21 && '5.3 Keamanan Digital'}
              </span>
            </div>

            <div className="surface-card p-6">
              {currentSlide === 19 && (
                <div>
                  <h3 className="text-lg font-display font-bold text-indigo-700 mb-4">
                    5.1 Cara Merawat Performa Perangkat Lunak
                  </h3>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 text-xs sm:text-sm text-slate-700">
                    {[
                      '1. Lakukan pembaruan (update) sistem operasi & patch keamanan secara rutin.',
                      '2. Perbarui device driver penting (GPU, Wi-Fi, audio) dari sumber resmi.',
                      '3. Bersihkan cache dan hapus aplikasi yang tidak terpakai.',
                      '4. Nonaktifkan aplikasi startup yang tidak dibutuhkan saat booting.',
                      '5. Jalankan pemindaian antivirus berkala untuk mendeteksi ancaman.',
                      '6. Cadangkan berkas penting ke cloud atau drive eksternal.',
                    ].map((tip) => (
                      <div
                        key={tip}
                        className="p-3 rounded-xl bg-sky-50/70 border border-sky-200 flex items-center gap-2.5"
                      >
                        <Check className="w-4 h-4 text-emerald-600 shrink-0" />
                        <span>{tip}</span>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {currentSlide === 20 && (
                <div>
                  <h3 className="text-lg font-display font-bold text-emerald-700 mb-4">
                    5.2 Etika Menggunakan Perangkat Lunak
                  </h3>
                  <div className="space-y-2.5 text-xs sm:text-sm text-slate-700">
                    {[
                      'Unduh aplikasi hanya dari situs resmi pengembang atau toko aplikasi terpercaya.',
                      'Hormati privasi dan data orang lain saat memakai aplikasi kolaborasi daring.',
                      'Periksa izin akses (permissions) aplikasi sebelum menginstalnya di perangkat.',
                      'Gunakan perangkat lunak secara bijak untuk belajar, berkarya, dan komunikasi positif.',
                    ].map((tip, idx) => (
                      <div
                        key={tip}
                        className="p-3.5 rounded-xl bg-emerald-50/70 border border-emerald-200 flex items-center gap-3"
                      >
                        <span className="w-6 h-6 rounded-lg bg-emerald-600 text-white font-mono-num font-bold text-xs flex items-center justify-center shrink-0">
                          {idx + 1}
                        </span>
                        <span>{tip}</span>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {currentSlide === 21 && (
                <div>
                  <h3 className="text-lg font-display font-bold text-rose-600 mb-4">
                    5.3 Proteksi Software &amp; Keamanan Digital
                  </h3>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs sm:text-sm">
                    {[
                      { icon: ShieldCheck, title: 'Aktifkan Antivirus & Firewall', desc: 'Cegah trojan, spyware, dan koneksi jaringan berbahaya secara real-time.' },
                      { icon: AlertTriangle, title: 'Waspada Phishing & Tautan Palsu', desc: 'Jangan mengunduh file .exe/.apk mencurigakan dari tautan tidak dikenal.' },
                      { icon: Lock, title: 'Autentikasi 2 Faktor (2FA)', desc: 'Tambahkan verifikasi lapis kedua selain kata sandi kuat di semua akun.' },
                      { icon: HardDrive, title: 'Backup Anti-Ransomware', desc: 'Simpan cadangan terpisah di cloud agar data aman jika sistem terinfeksi.' },
                    ].map((item) => {
                      const Icon = item.icon;
                      return (
                        <div
                          key={item.title}
                          className="p-3.5 rounded-xl bg-slate-50 border border-slate-200 flex items-start gap-3"
                        >
                          <Icon className="w-5 h-5 text-indigo-600 shrink-0 mt-0.5" />
                          <div>
                            <strong className="text-slate-900 block">{item.title}</strong>
                            <span className="text-slate-600 text-xs">{item.desc}</span>
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </div>
              )}
            </div>
          </motion.div>
        )}
      </div>

      {/* Material Navigation Arrows Footer */}
      <div className="w-full max-w-5xl mx-auto mt-6 pt-4 border-t border-blue-200 flex items-center justify-between">
        <button
          onClick={() => {
            soundEngine.playClick();
            onNavigateSlide(currentSlide - 1);
          }}
          aria-label="Slide Sebelumnya"
          title="Sebelumnya"
          className="w-11 h-11 rounded-xl bg-white hover:bg-sky-50 border border-blue-200 text-[#0c1d5e] flex items-center justify-center transition-colors cursor-pointer shadow-xs shrink-0"
        >
          <ChevronLeft className="w-5 h-5" />
        </button>

        <button
          onClick={() => {
            soundEngine.playClick();
            onNavigateSlide(currentSlide + 1);
          }}
          aria-label="Slide Selanjutnya"
          title="Selanjutnya"
          className="w-11 h-11 rounded-xl bg-amber-400 hover:bg-amber-300 text-[#0c1d5e] flex items-center justify-center transition-colors cursor-pointer shadow-xs shrink-0"
        >
          <ChevronRight className="w-5 h-5" />
        </button>
      </div>

      {/* Software Component Detail Modal */}
      {selectedComponent && (
        <div
          onClick={() => {
            soundEngine.playClick();
            setSelectedComponent(null);
          }}
          className="fixed inset-0 z-50 bg-slate-950/60 backdrop-blur-sm flex items-center justify-center p-4"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-xl bg-white border border-blue-200 rounded-2xl shadow-2xl overflow-hidden relative max-h-[90vh] flex flex-col"
          >
            <button
              onClick={() => {
                soundEngine.playClick();
                setSelectedComponent(null);
              }}
              aria-label="Tutup Detail"
              className="absolute top-3 right-3 z-10 p-2 rounded-full bg-white/90 text-slate-700 hover:text-slate-950 hover:bg-white shadow-sm cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>

            {COMPONENT_IMAGE_MAP[selectedComponent.id] && (
              <div className="aspect-[16/9] w-full bg-slate-100 overflow-hidden border-b border-slate-100 shrink-0">
                <img
                  src={COMPONENT_IMAGE_MAP[selectedComponent.id]}
                  alt={selectedComponent.name}
                  className="w-full h-full object-cover"
                />
              </div>
            )}

            <div className="p-5 sm:p-6 overflow-y-auto space-y-3">
              <div className="flex items-center gap-3">
                {!COMPONENT_IMAGE_MAP[selectedComponent.id] && (
                  <div className="w-12 h-12 rounded-xl bg-[#0c1d5e] text-amber-300 flex items-center justify-center shrink-0">
                    {(() => {
                      const Icon = ICON_LOOKUP[selectedComponent.iconName] || Layers;
                      return <Icon className="w-6 h-6" />;
                    })()}
                  </div>
                )}
                <div>
                  <div className="text-xs font-semibold text-blue-700">
                    {selectedComponent.categoryLabel}
                  </div>
                  <h3 className="font-display font-bold text-xl text-slate-900">
                    {selectedComponent.name}
                  </h3>
                </div>
              </div>

              <div className="space-y-3 text-sm text-slate-700 leading-relaxed">
                <p>{selectedComponent.description}</p>
                <div className="p-3.5 rounded-xl bg-sky-50 border border-blue-200">
                  <div className="text-xs font-bold text-[#0c1d5e] mb-1">
                    Fungsi &amp; Cara Kerja:
                  </div>
                  <p className="text-xs sm:text-sm text-slate-700 leading-relaxed">
                    {selectedComponent.detail}
                  </p>
                </div>
                <div className="p-3.5 rounded-xl bg-emerald-50 border border-emerald-200">
                  <div className="text-xs font-bold text-emerald-800 mb-1">Contoh Nyata:</div>
                  <p className="text-xs sm:text-sm text-emerald-800 leading-relaxed">
                    {selectedComponent.example}
                  </p>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      )}

      {/* Hardware Photo Zoom Modal */}
      {zoomedHardware && (
        <div
          onClick={() => {
            soundEngine.playClick();
            setZoomedHardware(null);
          }}
          className="fixed inset-0 z-50 bg-slate-950/60 backdrop-blur-sm flex items-center justify-center p-4"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-xl bg-white border border-slate-200 rounded-2xl shadow-2xl overflow-hidden relative"
          >
            <button
              type="button"
              onClick={() => {
                soundEngine.playClick();
                setZoomedHardware(null);
              }}
              aria-label="Tutup Gambar"
              className="absolute top-3 right-3 z-10 p-2 rounded-full bg-white/90 text-slate-700 hover:text-slate-950 hover:bg-white shadow-sm cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>

            <div className="aspect-[4/3] w-full bg-slate-50 border-b border-slate-100">
              <img
                src={zoomedHardware.img}
                alt={zoomedHardware.name}
                className="w-full h-full object-cover"
              />
            </div>

            <div className="p-5 sm:p-6 space-y-2.5">
              <div className="text-xs font-semibold text-blue-700">{zoomedHardware.role}</div>
              <h3 className="font-display font-bold text-xl text-slate-900">
                {zoomedHardware.name}
              </h3>
              <p className="text-sm text-slate-700 leading-relaxed">{zoomedHardware.desc}</p>
              <div className="pt-2 border-t border-slate-100 text-xs sm:text-sm text-slate-700">
                <strong className="text-[#0c1d5e]">Hubungan dengan Software:</strong>{' '}
                {zoomedHardware.softwareLink}
              </div>
            </div>
          </motion.div>
        </div>
      )}
    </div>
  );
}
