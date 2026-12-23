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

            <div className="surface-card p-6 grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
              <div className="lg:col-span-5 space-y-3">
                <h3 className="text-2xl font-display font-extrabold text-slate-900">
                  Fondasi Pengendali Komputer
                </h3>
                <p className="text-slate-600 text-sm sm:text-base leading-relaxed">
                  <strong>Software Sistem</strong> mengelola komponen perangkat keras dan
                  menyediakan platform agar seluruh aplikasi dapat berjalan stabil.
                </p>
                <p className="text-xs text-blue-700 font-semibold">
                  Klik salah satu kartu di samping untuk melihat penjelasan lengkapnya.
                </p>
              </div>

              <div className="lg:col-span-7 grid grid-cols-2 sm:grid-cols-3 gap-3">
                {[
                  { id: 'kernel', name: 'Kernel OS', icon: Cpu, tag: 'Inti Sistem', grad: 'from-sky-500 to-blue-600' },
                  { id: 'firmware', name: 'BIOS / UEFI', icon: Sliders, tag: 'Firmware', grad: 'from-orange-500 to-amber-500' },
                  { id: 'driver', name: 'Device Driver', icon: Plug, tag: 'Penerjemah', grad: 'from-indigo-500 to-violet-600' },
                  { id: 'filesystem', name: 'File System', icon: FolderTree, tag: 'Struktur File', grad: 'from-emerald-500 to-teal-500' },
                  { id: 'antivirus', name: 'Antivirus', icon: ShieldCheck, tag: 'Proteksi', grad: 'from-rose-500 to-pink-500' },
                  { id: 'optimizer', name: 'Optimizer', icon: Gauge, tag: 'Utilitas', grad: 'from-cyan-500 to-sky-600' },
                ].map((item) => {
                  const Icon = item.icon;
                  return (
                    <button
                      key={item.id}
                      onClick={() => openComponentModal(item.id)}
                      className="p-4 rounded-xl bg-white border border-indigo-200 hover:border-indigo-400 hover:shadow-md flex flex-col items-center text-center transition-all cursor-pointer group"
                    >
                      <div
                        className={`w-12 h-12 rounded-xl bg-gradient-to-br ${item.grad} text-white flex items-center justify-center mb-2 shadow-sm group-hover:scale-110 transition-transform`}
                      >
                        <Icon className="w-6 h-6" />
                      </div>
                      <span className="font-semibold text-xs text-slate-900">{item.name}</span>
                      <span className="text-[11px] text-slate-500 mt-0.5">{item.tag}</span>
                    </button>
                  );
                })}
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
                    icon: Code2,
                    badge: 'Penulisan Kode',
                    desc: 'Lingkungan kerja lengkap dengan penyorot sintaks, pelengkap kode otomatis, dan terminal.',
                    task: 'Visual Studio Code, PyCharm, Android Studio.',
                    tone: 'bg-sky-50 border-sky-300 text-sky-700',
                  },
                  {
                    role: 'Compiler',
                    icon: FileCode2,
                    badge: 'Penerjemah Penuh',
                    desc: 'Menerjemahkan seluruh kode sumber sekaligus menjadi program mesin yang sangat cepat.',
                    task: 'GCC (C/C++), Rustc, TypeScript Compiler.',
                    tone: 'bg-orange-50 border-orange-300 text-orange-700',
                  },
                  {
                    role: 'Interpreter',
                    icon: Terminal,
                    badge: 'Eksekusi Langsung',
                    desc: 'Membaca dan menjalankan instruksi kode baris demi baris secara langsung.',
                    task: 'Python Interpreter, Node.js V8, PHP.',
                    tone: 'bg-emerald-50 border-emerald-300 text-emerald-700',
                  },
                  {
                    role: 'Debugger & Git',
                    icon: Wrench,
                    badge: 'Uji & Kolaborasi',
                    desc: 'Melacak kesalahan logika (bug) dan mencatat riwayat perubahan kode tim.',
                    task: 'Chrome DevTools, GDB, Git & GitHub.',
                    tone: 'bg-violet-50 border-violet-300 text-violet-700',
                  },
                ].map((item) => {
                  const Icon = item.icon;
                  return (
                    <div
                      key={item.role}
                      className="p-4 rounded-xl bg-slate-50 border border-slate-200 flex flex-col justify-between"
                    >
                      <div>
                        <div className="flex items-center justify-between mb-3">
                          <span className={`text-xs font-bold px-2 py-0.5 rounded border ${item.tone}`}>
                            {item.badge}
                          </span>
                          <Icon className="w-5 h-5 text-slate-600" />
                        </div>
                        <h4 className="font-display font-bold text-base text-slate-900 mb-1">
                          {item.role}
                        </h4>
                        <p className="text-xs text-slate-600 leading-relaxed mb-3">{item.desc}</p>
                      </div>
                      <div className="pt-2 border-t border-slate-200 text-[11px] text-slate-500">
                        Contoh: {item.task}
                      </div>
                    </div>
                  );
                })}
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

              <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-4">
                {[
                  { id: 'kernel', name: 'Kernel OS', icon: Cpu, desc: 'Jantung penghubung aplikasi dan hardware', grad: 'from-blue-600 to-cyan-500' },
                  { id: 'process-mgr', name: 'Process Manager', icon: Activity, desc: 'Mengatur jadwal multitasking CPU', grad: 'from-orange-500 to-amber-500' },
                  { id: 'memory-mgr', name: 'Memory Manager', icon: Layers, desc: 'Mengalokasikan ruang RAM aktif', grad: 'from-violet-600 to-fuchsia-500' },
                  { id: 'filesystem', name: 'File System', icon: FolderTree, desc: 'Menata berkas NTFS, APFS, & ext4', grad: 'from-emerald-500 to-teal-500' },
                  { id: 'ui-shell', name: 'UI (GUI & CLI)', icon: Layout, desc: 'Antarmuka grafis & baris perintah', grad: 'from-rose-500 to-pink-500' },
                ].map((item) => {
                  const Icon = item.icon;
                  return (
                    <button
                      key={item.id}
                      onClick={() => openComponentModal(item.id)}
                      className="p-4 rounded-xl bg-slate-50 hover:bg-white border border-indigo-200 hover:border-indigo-400 hover:shadow-md flex flex-col items-center text-center transition-all cursor-pointer group"
                    >
                      <div
                        className={`w-14 h-14 rounded-2xl bg-gradient-to-br ${item.grad} text-white flex items-center justify-center mb-3 shadow-sm group-hover:scale-105 transition-transform`}
                      >
                        <Icon className="w-7 h-7" />
                      </div>
                      <h4 className="font-display font-bold text-sm text-slate-900">{item.name}</h4>
                      <p className="text-[11px] text-slate-600 mt-1 line-clamp-2">{item.desc}</p>
                      <span className="mt-3 text-[11px] font-semibold text-indigo-600 flex items-center gap-1">
                        <span>Detail</span>
                        <ArrowRight className="w-3 h-3" />
                      </span>
                    </button>
                  );
                })}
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

            <div className="surface-card p-6 grid grid-cols-1 md:grid-cols-3 gap-4">
              {[
                {
                  id: 'driver',
                  title: 'Device Driver',
                  icon: Plug,
                  desc: 'Modul penerjemah agar OS memahami sinyal hardware tertentu seperti kartu grafis, audio, webcam, dan printer.',
                  note: 'Tanpa driver tepat, fitur perangkat tidak bekerja optimal.',
                  grad: 'from-sky-500 to-blue-600',
                  bg: 'bg-sky-50/70 border-sky-200',
                },
                {
                  id: 'firmware',
                  title: 'Firmware (BIOS/UEFI)',
                  icon: Sliders,
                  desc: 'Program tingkat rendah yang tersimpan permanen di chip ROM motherboard untuk menyalakan dan mengecek hardware saat boot.',
                  note: 'Mengatur urutan boot drive dan konfigurasi clock CPU.',
                  grad: 'from-orange-500 to-amber-500',
                  bg: 'bg-orange-50/70 border-orange-200',
                },
                {
                  id: 'api',
                  title: 'API & Library Runtime',
                  icon: Code2,
                  desc: 'Jembatan standar fungsi siap pakai (seperti DirectX, Vulkan, REST API) agar aplikasi dapat saling bertukar layanan.',
                  note: 'Mempercepat developer membangun fitur multimedia & cloud.',
                  grad: 'from-violet-600 to-fuchsia-500',
                  bg: 'bg-violet-50/70 border-violet-200',
                },
              ].map((item) => {
                const Icon = item.icon;
                return (
                  <button
                    key={item.id}
                    onClick={() => openComponentModal(item.id)}
                    className={`p-5 rounded-xl border hover:shadow-md text-left flex flex-col justify-between transition-all cursor-pointer ${item.bg}`}
                  >
                    <div>
                      <div className="flex items-center justify-between mb-3">
                        <span className="font-display font-bold text-base text-slate-900">
                          {item.title}
                        </span>
                        <div
                          className={`w-9 h-9 rounded-lg bg-gradient-to-br ${item.grad} text-white flex items-center justify-center`}
                        >
                          <Icon className="w-4 h-4" />
                        </div>
                      </div>
                      <p className="text-xs sm:text-sm text-slate-700 leading-relaxed">{item.desc}</p>
                    </div>
                    <div className="mt-4 pt-3 border-t border-slate-200/80 text-xs text-slate-600 font-medium">
                      {item.note}
                    </div>
                  </button>
                );
              })}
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
                Software Produktivitas, Desain & Web
              </h2>
              <span className="text-xs font-mono-num text-slate-500">3.3 Aplikasi Harian</span>
            </div>

            <div className="surface-card p-6 grid grid-cols-1 md:grid-cols-3 gap-4">
              {[
                {
                  id: 'office',
                  title: 'Office & Produktivitas',
                  icon: FileText,
                  desc: 'Mengolah dokumen teks, rumus spreadsheet, dan presentasi untuk tugas akademik maupun pekerjaan.',
                  example: 'MS Word, Excel, PowerPoint, Google Docs.',
                  grad: 'from-blue-600 to-sky-500',
                },
                {
                  id: 'multimedia',
                  title: 'Desain & Multimedia',
                  icon: Palette,
                  desc: 'Merancang antarmuka UI, poster visual, animasi vektor, serta menyunting audio dan video HD.',
                  example: 'Figma, Canva, Photoshop, CapCut, VLC.',
                  grad: 'from-fuchsia-600 to-rose-500',
                },
                {
                  id: 'browser',
                  title: 'Web Browser & Kolaborasi',
                  icon: Globe,
                  desc: 'Menerjemahkan halaman web HTML/JS dengan sandbox keamanan sekaligus mendukung rapat daring.',
                  example: 'Google Chrome, Firefox, Edge, Zoom.',
                  grad: 'from-emerald-500 to-teal-500',
                },
              ].map((item) => {
                const Icon = item.icon;
                return (
                  <button
                    key={item.id}
                    onClick={() => openComponentModal(item.id)}
                    className="p-5 rounded-xl bg-slate-50 hover:bg-white border border-slate-200 hover:border-indigo-400 hover:shadow-md text-left flex flex-col justify-between transition-all cursor-pointer"
                  >
                    <div>
                      <div className="flex items-center gap-3 mb-3">
                        <div
                          className={`w-10 h-10 rounded-xl bg-gradient-to-br ${item.grad} text-white flex items-center justify-center`}
                        >
                          <Icon className="w-5 h-5" />
                        </div>
                        <h4 className="font-display font-bold text-base text-slate-900">{item.title}</h4>
                      </div>
                      <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">{item.desc}</p>
                    </div>
                    <div className="mt-4 pt-3 border-t border-slate-200 text-xs text-slate-500 font-medium">
                      Contoh: {item.example}
                    </div>
                  </button>
                );
              })}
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
                Software Utilitas & Keamanan Sistem
              </h2>
              <span className="text-xs font-mono-num text-slate-500">3.4 Utilitas</span>
            </div>

            <div className="surface-card p-6 grid grid-cols-1 md:grid-cols-3 gap-4">
              <button
                onClick={() => openComponentModal('antivirus')}
                className="p-5 rounded-xl bg-rose-50/70 hover:bg-rose-50 border border-rose-200 hover:border-rose-400 text-left flex flex-col justify-between transition-all cursor-pointer"
              >
                <div>
                  <div className="flex items-center gap-2 mb-2 text-rose-700">
                    <ShieldCheck className="w-5 h-5" />
                    <h4 className="font-display font-bold text-base text-slate-900">
                      Antivirus & Firewall
                    </h4>
                  </div>
                  <p className="text-xs sm:text-sm text-slate-700 leading-relaxed">
                    Mendeteksi malware secara real-time dan menyaring lalu lintas jaringan mencurigakan.
                  </p>
                </div>
                <div className="mt-4 p-3 rounded-lg bg-white border border-rose-200 font-mono-num text-xs text-rose-800">
                  Proteksi aktif · Cegah Trojan & Ransomware
                </div>
              </button>

              <button
                onClick={() => openComponentModal('backup')}
                className="p-5 rounded-xl bg-emerald-50/80 hover:bg-emerald-50 border-2 border-emerald-400 text-left flex flex-col justify-between transition-all cursor-pointer shadow-sm"
              >
                <div>
                  <div className="flex items-center justify-between mb-2">
                    <div className="flex items-center gap-2 text-emerald-700">
                      <Cloud className="w-5 h-5" />
                      <h4 className="font-display font-bold text-base text-slate-900">
                        Backup & Cloud Sync
                      </h4>
                    </div>
                    <span className="text-[11px] font-bold text-emerald-700">Wajib Aktif</span>
                  </div>
                  <p className="text-xs sm:text-sm text-slate-700 leading-relaxed">
                    Menyalin dokumen penting otomatis ke cloud atau drive eksternal agar tidak hilang.
                  </p>
                </div>
                <div className="mt-4 p-3 rounded-lg bg-white border border-emerald-200 font-mono-num text-xs text-emerald-800">
                  Google Drive · OneDrive · Auto-Sync
                </div>
              </button>

              <button
                onClick={() => openComponentModal('optimizer')}
                className="p-5 rounded-xl bg-sky-50/70 hover:bg-sky-50 border border-sky-200 hover:border-sky-400 text-left flex flex-col justify-between transition-all cursor-pointer"
              >
                <div>
                  <div className="flex items-center gap-2 mb-2 text-sky-700">
                    <Gauge className="w-5 h-5" />
                    <h4 className="font-display font-bold text-base text-slate-900">
                      System Optimizer
                    </h4>
                  </div>
                  <p className="text-xs sm:text-sm text-slate-700 leading-relaxed">
                    Membersihkan cache sementara, memantau beban CPU/RAM, dan mengatur aplikasi startup.
                  </p>
                </div>
                <div className="mt-4 p-3 rounded-lg bg-white border border-sky-200 font-mono-num text-xs text-sky-800">
                  Disk Cleanup · Resource Monitor
                </div>
              </button>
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

            <div className="surface-card p-6 space-y-4">
              {currentSlide === 15 && (
                <>
                  <h3 className="text-2xl font-display font-extrabold text-slate-900">
                    Proses Booting Hingga Sistem Siap Dipakai
                  </h3>
                  <p className="text-slate-700 text-sm sm:text-base leading-relaxed">
                    Saat komputer dinyalakan, firmware <strong>UEFI/BIOS</strong> memeriksa perangkat
                    keras (POST), lalu memanggil <strong>Bootloader</strong> untuk memuat{' '}
                    <strong>Kernel Sistem Operasi</strong> dari SSD ke RAM.
                  </p>
                  <div className="p-4 rounded-xl bg-sky-50 border border-sky-200 text-xs sm:text-sm text-sky-900 font-medium">
                    Alur Booting: Power ON → UEFI/BIOS POST → Bootloader → Kernel OS → Desktop Siap
                  </div>
                </>
              )}

              {currentSlide === 16 && (
                <>
                  <h3 className="text-2xl font-display font-extrabold text-slate-900">
                    Compiler vs Interpreter
                  </h3>
                  <p className="text-slate-700 text-sm sm:text-base leading-relaxed">
                    CPU hanya memahami bahasa mesin biner (0 dan 1), sehingga kode sumber program
                    harus diterjemahkan terlebih dahulu.
                  </p>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs sm:text-sm">
                    <div className="p-3.5 rounded-xl bg-orange-50 border border-orange-200 text-orange-950">
                      <strong>Compiler (C++, Rust, Go):</strong> Menerjemahkan seluruh kode sekaligus
                      menjadi file mesin yang cepat.
                    </div>
                    <div className="p-3.5 rounded-xl bg-emerald-50 border border-emerald-200 text-emerald-950">
                      <strong>Interpreter (Python, JavaScript):</strong> Menjalankan kode baris demi
                      baris secara langsung.
                    </div>
                  </div>
                </>
              )}

              {currentSlide === 17 && (
                <>
                  <h3 className="text-2xl font-display font-extrabold text-slate-900">
                    Manajemen Proses &amp; Antarmuka GUI / CLI
                  </h3>
                  <p className="text-slate-700 text-sm sm:text-base leading-relaxed">
                    Saat aplikasi dibuka, sistem operasi mengalokasikan memori RAM dan menjadwalkan
                    CPU, lalu pengguna berinteraksi lewat <strong>GUI</strong> atau terminal{' '}
                    <strong>CLI</strong>.
                  </p>
                  <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 pt-2">
                    {[
                      { name: 'GUI Desktop', icon: AppWindow },
                      { name: 'CLI Terminal', icon: Terminal },
                      { name: 'RAM Allocation', icon: Layers },
                      { name: 'Driver I/O', icon: Plug },
                    ].map((out) => {
                      const Icon = out.icon;
                      return (
                        <div
                          key={out.name}
                          className="p-3 rounded-xl bg-violet-50 border border-violet-200 text-center text-xs font-semibold text-violet-900"
                        >
                          <Icon className="w-5 h-5 mx-auto mb-1 text-violet-600" />
                          {out.name}
                        </div>
                      );
                    })}
                  </div>
                </>
              )}

              {currentSlide === 18 && (
                <>
                  <h3 className="text-2xl font-display font-extrabold text-slate-900">
                    File System &amp; Cloud Storage
                  </h3>
                  <p className="text-slate-700 text-sm sm:text-base leading-relaxed">
                    Agar hasil kerja tersimpan permanen saat perangkat dimatikan, software memakai{' '}
                    <strong>File System</strong> (NTFS, APFS, ext4) untuk menyimpan data ke SSD
                    serta sinkronisasi cloud antar perangkat.
                  </p>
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
        <div className="fixed inset-0 z-50 bg-slate-950/55 backdrop-blur-sm flex items-center justify-center p-4">
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            className="w-full max-w-lg bg-white border-2 border-blue-200 rounded-2xl shadow-2xl p-6 relative"
          >
            <button
              onClick={() => {
                soundEngine.playClick();
                setSelectedComponent(null);
              }}
              aria-label="Tutup Detail"
              className="absolute top-4 right-4 p-1.5 rounded-lg text-slate-500 hover:text-slate-900 hover:bg-slate-100 cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>

            <div className="flex items-center gap-3 mb-4">
              <div className="w-12 h-12 rounded-xl bg-[#0c1d5e] text-amber-300 flex items-center justify-center">
                {(() => {
                  const Icon = ICON_LOOKUP[selectedComponent.iconName] || Layers;
                  return <Icon className="w-6 h-6" />;
                })()}
              </div>
              <div>
                <div className="text-xs font-bold text-blue-700">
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
                <div className="text-xs font-bold text-[#0c1d5e] mb-1">Fungsi &amp; Mekanisme:</div>
                <p className="text-xs text-slate-700">{selectedComponent.detail}</p>
              </div>
              <div className="p-3.5 rounded-xl bg-emerald-50 border border-emerald-200">
                <div className="text-xs font-bold text-emerald-800 mb-1">Contoh Nyata:</div>
                <p className="text-xs text-emerald-700">{selectedComponent.example}</p>
              </div>
            </div>
          </motion.div>
        </div>
      )}
    </div>
  );
}
