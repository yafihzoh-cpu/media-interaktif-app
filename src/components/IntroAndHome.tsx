import { motion } from 'motion/react';
import {
  ArrowRight,
  Award,
  BookOpen,
  CheckCircle2,
  Gamepad2,
  HelpCircle,
  Layers,
  PenTool,
  Play,
  Sparkles,
  Trophy,
  Video,
} from 'lucide-react';
import { soundEngine } from '../utils/sound';

const COVER_BANNER_URL = '/assets/aistudio/f7e6fc24-fdc0-4ac5-8364-e3eb95642c61_cbd4fa33.png';
const UNIV_LOGO_URL = '/assets/aistudio/LOGO-UNIV-UNUHA__1__f9667bc4.webp';
const FIP_LOGO_URL = '/assets/aistudio/FAKULTAS-ILMU-PENDIDIKAN-1024x1013_0794e712.png';

/**
 * Slide 1: Halaman Utama (Gambar Sampul Utama yang Dapat Diklik)
 */
export function WelcomeLandingSlide({
  onEnter,
  onGoMenu,
}: {
  onEnter: () => void;
  onGoMenu: () => void;
}) {
  const handleStart = () => {
    soundEngine.playBoot();
    soundEngine.startBgm();
    onEnter();
  };

  return (
    <div className="w-full min-h-[calc(100vh-56px)] flex flex-col justify-center items-center py-5 px-3 sm:px-6 bright-grid-bg">
      <div className="w-full max-w-5xl mx-auto flex flex-col items-center gap-3.5">
        <motion.button
          type="button"
          onClick={handleStart}
          initial={{ opacity: 0, scale: 0.98 }}
          animate={{ opacity: 1, scale: 1 }}
          whileHover={{ scale: 1.008 }}
          whileTap={{ scale: 0.992 }}
          transition={{ duration: 0.2 }}
          aria-label="Mulai Pengenalan Software"
          className="group relative w-full rounded-2xl sm:rounded-3xl overflow-hidden shadow-2xl border-2 border-[#0c1d5e]/25 hover:border-amber-400 focus:outline-none focus-visible:ring-4 focus-visible:ring-amber-400 cursor-pointer bg-white block"
        >
          <img
            src={COVER_BANNER_URL}
            alt="Pengenalan Software - Yuliana Afihzoh (NIM 2483207067, Prodi PTI) - Klik Mulai"
            className="w-full h-auto block select-none"
            draggable={false}
          />

          {/* Centered Dual-Logo Lockup (Logo Hijau UNUHA di samping Logo Biru Pendidikan) */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute top-[1.8%] left-1/2 -translate-x-1/2 h-[27%] px-3 sm:px-5 rounded-2xl bg-gradient-to-b from-[#edf3ff] via-[#f4f8ff] to-[#fafcff] flex items-center justify-center gap-2 sm:gap-4"
          >
            <img
              src={UNIV_LOGO_URL}
              alt=""
              className="h-[88%] w-auto aspect-square object-contain rounded-lg sm:rounded-2xl border-2 border-[#fbbf24] shadow-sm select-none"
              draggable={false}
            />
            <img
              src={FIP_LOGO_URL}
              alt=""
              className="h-[95%] w-auto aspect-square object-contain drop-shadow-sm select-none"
              draggable={false}
            />
          </div>

          {/* Mask window control icons (-, □, ×) in top-right corner of cover image */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute top-0 right-0 w-[16%] h-[11%] rounded-bl-2xl bg-gradient-to-bl from-[#dbe7fa] via-[#e2ecfc] to-[#e8f0fc]"
          />

          <span
            aria-hidden="true"
            className="pointer-events-none absolute left-1/2 -translate-x-1/2 bottom-[6%] w-[21%] h-[12%] rounded-full ring-0 group-hover:ring-4 ring-amber-300/80 shadow-[0_0_24px_rgba(251,191,36,0)] group-hover:shadow-[0_0_28px_rgba(251,191,36,0.75)] transition-all duration-300"
          />
        </motion.button>

        <div className="flex flex-wrap items-center justify-center gap-3 text-xs text-slate-600">
          <span>Klik tombol Mulai pada gambar untuk melanjutkan</span>
          <span aria-hidden="true">·</span>
          <button
            type="button"
            onClick={() => {
              soundEngine.playClick();
              soundEngine.startBgm();
              onGoMenu();
            }}
            className="font-bold text-[#0c1d5e] hover:text-blue-700 hover:underline cursor-pointer whitespace-nowrap"
          >
            Langsung ke Menu Utama
          </button>
        </div>
      </div>
    </div>
  );
}

/**
 * Slide 2: Pengenalan Komponen Software (Ringkas & Terpusat)
 */
export function CoverSlide({
  onStart,
  onExplore,
}: {
  onStart: () => void;
  onExplore: (slideId: number) => void;
}) {
  return (
    <div className="w-full py-8 px-4 sm:px-6 flex flex-col justify-center items-center min-h-[calc(100vh-56px)]">
      <div className="w-full max-w-3xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.25 }}
          className="surface-navy text-white p-8 sm:p-12 text-center flex flex-col items-center"
        >
          <div className="text-xs sm:text-sm font-bold text-amber-300 tracking-wide mb-3">
            Informatika Kelas 11 SMA · Modul Interaktif
          </div>

          <h1 className="text-3xl sm:text-5xl font-display font-extrabold leading-[1.12] tracking-tight text-balance">
            Pengenalan <span className="text-amber-300">Komponen</span> Software
          </h1>

          <p className="mt-5 max-w-2xl text-blue-100 text-sm sm:text-base leading-relaxed">
            Pelajari dasar perangkat lunak komputer mulai dari sistem operasi, driver &amp;
            firmware, aplikasi, pemrograman, hingga keamanan digital dengan simulasi, video, kuis,
            dan game interaktif.
          </p>

          <div className="mt-8 flex flex-wrap items-center justify-center gap-3.5">
            <button
              onClick={() => {
                soundEngine.playBoot();
                soundEngine.startBgm();
                onStart();
              }}
              className="px-7 py-3.5 rounded-xl bg-amber-400 hover:bg-amber-300 text-[#0c1d5e] font-display font-extrabold text-sm sm:text-base shadow-lg hover:scale-[1.02] active:scale-[0.98] transition-all flex items-center gap-2.5 cursor-pointer whitespace-nowrap shrink-0"
            >
              <Play className="w-4 h-4 fill-current" />
              <span>Buka Menu Utama</span>
            </button>

            <button
              onClick={() => {
                soundEngine.playClick();
                soundEngine.startBgm();
                onExplore(5);
              }}
              className="px-6 py-3.5 rounded-xl bg-white/12 hover:bg-white/20 border border-white/25 text-white font-semibold text-sm sm:text-base transition-colors cursor-pointer whitespace-nowrap shrink-0"
            >
              Mulai Materi Bab 1
            </button>
          </div>
        </motion.div>
      </div>
    </div>
  );
}

/**
 * Slide 3: Home / Menu Utama (Terstruktur per Tahap Belajar agar Mudah Dipahami)
 */
export function HomeSlide({
  onNavigateSlide,
  quizScore,
  practiceCompleted,
  gameScore,
}: {
  onNavigateSlide: (slide: number) => void;
  quizScore: number | null;
  practiceCompleted: boolean;
  gameScore: number;
}) {
  const learningGroups = [
    {
      stage: 'Tahap 1 · Pahami Konsep Dasar',
      accent: 'text-blue-700',
      cards: [
        {
          title: 'Petunjuk Aplikasi',
          desc: 'Penjelasan fungsi setiap menu dan cara belajar.',
          icon: HelpCircle,
          slideId: 4,
          meta: 'Panduan',
          iconCls: 'bg-sky-100 text-sky-700',
        },
        {
          title: 'Materi Bab 01 – 05',
          desc: 'Sistem, aplikasi, coding, OS & keamanan.',
          icon: BookOpen,
          slideId: 5,
          meta: '17 Topik',
          iconCls: 'bg-blue-100 text-blue-700',
        },
        {
          title: 'Video Pembelajaran',
          desc: 'Penjelasan visual cara kerja komponen software.',
          icon: Video,
          slideId: 22,
          meta: '5 Bab',
          iconCls: 'bg-cyan-100 text-cyan-700',
        },
      ],
    },
    {
      stage: 'Tahap 2 · Uji Pemahaman & Evaluasi',
      accent: 'text-emerald-700',
      cards: [
        {
          title: 'Latihan Soal Mandiri',
          desc: 'Latihan tanpa timer lengkap dengan pembahasan.',
          icon: PenTool,
          slideId: 23,
          meta: practiceCompleted ? 'Selesai' : '3 Soal',
          iconCls: 'bg-emerald-100 text-emerald-700',
        },
        {
          title: 'Kuis Berwaktu',
          desc: '5 soal evaluasi resmi untuk meraih sertifikat.',
          icon: Award,
          slideId: 24,
          meta: quizScore !== null ? `Skor ${quizScore}` : 'Berwaktu',
          iconCls: 'bg-amber-100 text-amber-800',
        },
        {
          title: 'Hasil & Sertifikat',
          desc: 'Lihat nilai akhir kuis dan cetak sertifikatmu.',
          icon: CheckCircle2,
          slideId: 25,
          meta: 'Sertifikat',
          iconCls: 'bg-teal-100 text-teal-700',
        },
      ],
    },
    {
      stage: 'Tahap 3 · Bermain & Rangkuman',
      accent: 'text-amber-700',
      cards: [
        {
          title: 'Lari Komponen Software',
          desc: 'Game lari Level 1–3: Sistem, Aplikasi, dan Pemrograman.',
          icon: Gamepad2,
          slideId: 26,
          meta: gameScore > 0 ? `Best ${gameScore}` : 'Level 1–3',
          iconCls: 'bg-amber-400 text-[#0c1d5e]',
        },
        {
          title: 'Kesimpulan Materi',
          desc: 'Rangkuman inti seluruh komponen perangkat lunak.',
          icon: Layers,
          slideId: 27,
          meta: 'Intisari',
          iconCls: 'bg-indigo-100 text-indigo-700',
        },
        {
          title: 'Halaman Penutup',
          desc: 'Penilaian pengalaman belajar & apresiasi.',
          icon: Sparkles,
          slideId: 28,
          meta: 'Selesai',
          iconCls: 'bg-rose-100 text-rose-700',
        },
      ],
    },
  ];

  return (
    <div className="w-full py-7 px-4 sm:px-6">
      <div className="w-full max-w-5xl mx-auto space-y-6">
        {/* Compact Navy Header Strip */}
        <div className="surface-navy text-white p-6 flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div className="space-y-1">
            <h2 className="font-display font-extrabold text-2xl sm:text-3xl tracking-tight">
              Menu Utama Belajar
            </h2>
            <div className="flex flex-wrap items-center gap-2 text-xs text-blue-100 font-mono-num">
              <span>Latihan: {practiceCompleted ? 'Selesai' : 'Belum'}</span>
              <span aria-hidden="true">·</span>
              <span>Kuis: {quizScore !== null ? `${quizScore}/100` : 'Belum'}</span>
              <span aria-hidden="true">·</span>
              <span className="inline-flex items-center gap-1">
                <Trophy className="w-3.5 h-3.5 text-amber-300" />
                Best Game: {gameScore}
              </span>
            </div>
          </div>

          <button
            onClick={() => {
              soundEngine.playClick();
              onNavigateSlide(5);
            }}
            className="px-5 py-3 rounded-xl bg-amber-400 hover:bg-amber-300 text-[#0c1d5e] font-display font-bold text-xs sm:text-sm flex items-center gap-2 transition-colors cursor-pointer whitespace-nowrap shrink-0 self-start md:self-auto"
          >
            <BookOpen className="w-4 h-4" />
            <span>Mulai dari Bab 01</span>
          </button>
        </div>

        {/* 3 Clear Grouped Learning Stages */}
        <div className="space-y-5">
          {learningGroups.map((group) => (
            <section key={group.stage} className="space-y-2.5">
              <h3 className={`text-xs sm:text-sm font-display font-bold ${group.accent}`}>
                {group.stage}
              </h3>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-3.5">
                {group.cards.map((card) => {
                  const Icon = card.icon;
                  return (
                    <button
                      key={card.title}
                      onClick={() => {
                        soundEngine.playClick();
                        onNavigateSlide(card.slideId);
                      }}
                      className="surface-card p-4 text-left hover:border-blue-500 hover:-translate-y-0.5 transition-all cursor-pointer flex flex-col justify-between gap-3 group"
                    >
                      <div className="flex items-start justify-between gap-3">
                        <div
                          className={`w-10 h-10 rounded-xl flex items-center justify-center shrink-0 ${card.iconCls}`}
                        >
                          <Icon className="w-5 h-5" />
                        </div>
                        <span className="text-[11px] font-mono-num font-bold text-slate-500">
                          {card.meta}
                        </span>
                      </div>

                      <div>
                        <div className="font-display font-bold text-base text-slate-900 group-hover:text-blue-700 transition-colors">
                          {card.title}
                        </div>
                        <p className="text-xs text-slate-600 mt-1 leading-relaxed">{card.desc}</p>
                      </div>

                      <div className="pt-2 border-t border-slate-100 flex items-center justify-between text-xs font-bold text-[#0c1d5e]">
                        <span>Buka</span>
                        <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
                      </div>
                    </button>
                  );
                })}
              </div>
            </section>
          ))}
        </div>
      </div>
    </div>
  );
}

/**
 * Slide 4: Petunjuk Aplikasi (Alur Belajar 4 Langkah yang Ringkas)
 */
export function GuideSlide({ onNavigateSlide }: { onNavigateSlide: (slide: number) => void }) {
  const steps = [
    { num: '01', title: 'Pelajari Materi', desc: 'Baca Bab 01–05 dan coba simulasi alur kerja.', slide: 5 },
    { num: '02', title: 'Tonton Video', desc: 'Pahami visualisasi konsep inti di video belajar.', slide: 22 },
    { num: '03', title: 'Latihan & Kuis', desc: 'Uji pemahaman lalu raih sertifikat kelulusan.', slide: 23 },
    { num: '04', title: 'Mainkan Game', desc: 'Lari, lompat rintangan virus & kumpulkan koin software.', slide: 26 },
  ];

  return (
    <div className="w-full py-7 px-4 sm:px-6 flex flex-col justify-center min-h-[calc(100vh-56px)]">
      <div className="w-full max-w-5xl mx-auto space-y-6">
        <div className="flex flex-wrap items-center justify-between gap-4 pb-4 border-b border-blue-200/80">
          <div>
            <div className="text-xs font-semibold text-blue-700">Panduan Singkat</div>
            <h2 className="text-2xl sm:text-3xl font-display font-extrabold text-slate-900">
              Alur Belajar Aplikasi
            </h2>
          </div>

          <button
            onClick={() => {
              soundEngine.playClick();
              onNavigateSlide(5);
            }}
            className="px-5 py-2.5 rounded-xl bg-[#0c1d5e] hover:bg-[#152d85] text-white font-semibold text-xs sm:text-sm flex items-center gap-2 shadow-sm transition-colors cursor-pointer whitespace-nowrap shrink-0"
          >
            <span>Mulai Materi Bab 1</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>

        {/* 4-Step Learning Path */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3.5">
          {steps.map((step) => (
            <button
              key={step.num}
              onClick={() => {
                soundEngine.playClick();
                onNavigateSlide(step.slide);
              }}
              className="surface-card p-5 text-left hover:border-blue-400 transition-all cursor-pointer group flex flex-col justify-between gap-2.5"
            >
              <div className="flex items-center justify-between">
                <span className="font-mono-num text-xs font-extrabold text-amber-600">
                  Langkah {step.num}
                </span>
                <ArrowRight className="w-3.5 h-3.5 text-slate-400 group-hover:text-blue-700 transition-colors" />
              </div>
              <div className="font-display font-bold text-base text-slate-900">{step.title}</div>
              <p className="text-xs text-slate-600 leading-relaxed">{step.desc}</p>
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
