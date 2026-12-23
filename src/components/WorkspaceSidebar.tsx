import {
  Award,
  BookOpen,
  CheckCircle2,
  Compass,
  Gamepad2,
  Home,
  Layers,
  PenTool,
  Sparkles,
  Video,
  X,
} from 'lucide-react';
import { soundEngine } from '../utils/sound';

const UNIV_LOGO_URL = '/assets/aistudio/LOGO-UNIV-UNUHA__1__f9667bc4.webp';
const FIP_LOGO_URL = '/assets/aistudio/FAKULTAS-ILMU-PENDIDIKAN-1024x1013_0794e712.png';

interface WorkspaceSidebarProps {
  currentSlide: number;
  onNavigateSlide: (slide: number) => void;
  quizScore: number | null;
  practiceCompleted: boolean;
  gameScore: number;
  mobileOpen: boolean;
  onCloseMobile: () => void;
}

const CHAPTER_ITEMS = [
  { label: '01. Pengertian & Alur', start: 5, end: 7, sub: 'Definisi, Fungsi, Simulasi' },
  { label: '02. Jenis Software', start: 8, end: 10, sub: 'Sistem, Aplikasi, Coding' },
  { label: '03. Komponen Inti', start: 11, end: 14, sub: 'OS, Driver, Utilitas' },
  { label: '04. Cara Kerja Sistem', start: 15, end: 18, sub: 'Booting, Compiler, File' },
  { label: '05. Rawat & Keamanan', start: 19, end: 21, sub: 'Etika & Anti-Malware' },
];

export function WorkspaceSidebar({
  currentSlide,
  onNavigateSlide,
  quizScore,
  practiceCompleted,
  gameScore,
  mobileOpen,
  onCloseMobile,
}: WorkspaceSidebarProps) {
  const go = (slide: number) => {
    soundEngine.playClick();
    onNavigateSlide(slide);
    onCloseMobile();
  };

  const navContent = (
    <div className="flex flex-col h-full bg-white border-r border-blue-200/80 select-none">
      {/* Compact Dual-Logo Module Header */}
      <div className="p-4 border-b border-blue-100 bg-gradient-to-br from-[#0c1d5e] to-[#17328c] text-white">
        <div className="flex items-center justify-between gap-2 mb-2.5">
          <div className="flex items-center gap-2">
            <img
              src={UNIV_LOGO_URL}
              alt="Logo UNUHA"
              className="w-8 h-8 rounded-lg object-contain bg-white p-0.5"
            />
            <img
              src={FIP_LOGO_URL}
              alt="Logo Fakultas Ilmu Pendidikan"
              className="w-8 h-8 rounded-lg object-contain bg-white p-0.5"
            />
          </div>
          <button
            type="button"
            onClick={onCloseMobile}
            aria-label="Tutup Menu Samping"
            className="lg:hidden p-1 rounded-lg text-blue-200 hover:text-white hover:bg-white/10 cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>
        <div className="font-display font-extrabold text-sm text-white leading-tight">
          Komponen Software
        </div>
        <div className="text-[11px] text-amber-300 font-medium mt-0.5">
          Informatika · Kelas 11 SMA
        </div>
      </div>

      {/* Scrollable Organized Workspace Sections */}
      <div className="flex-1 overflow-y-auto p-3 space-y-5">
        {/* Group 1: Pengantar */}
        <div className="space-y-1">
          <div className="px-2.5 text-[11px] font-bold text-slate-400 tracking-wide">
            Pengantar
          </div>
          <button
            type="button"
            onClick={() => go(1)}
            className={`w-full px-3 py-2 rounded-xl text-left text-xs font-semibold flex items-center gap-2.5 transition-colors cursor-pointer ${
              currentSlide === 1
                ? 'bg-[#0c1d5e] text-amber-300'
                : 'text-slate-700 hover:bg-sky-50'
            }`}
          >
            <Sparkles className="w-4 h-4 shrink-0" />
            <span className="truncate">Halaman Pembuka</span>
          </button>
          <button
            type="button"
            onClick={() => go(2)}
            className={`w-full px-3 py-2 rounded-xl text-left text-xs font-semibold flex items-center gap-2.5 transition-colors cursor-pointer ${
              currentSlide === 2
                ? 'bg-[#0c1d5e] text-amber-300'
                : 'text-slate-700 hover:bg-sky-50'
            }`}
          >
            <Layers className="w-4 h-4 shrink-0" />
            <span className="truncate">Sambutan Materi</span>
          </button>
          <button
            type="button"
            onClick={() => go(3)}
            className={`w-full px-3 py-2 rounded-xl text-left text-xs font-semibold flex items-center gap-2.5 transition-colors cursor-pointer ${
              currentSlide === 3
                ? 'bg-[#0c1d5e] text-amber-300'
                : 'text-slate-700 hover:bg-sky-50'
            }`}
          >
            <Home className="w-4 h-4 shrink-0" />
            <span className="truncate">Menu Utama</span>
          </button>
          <button
            type="button"
            onClick={() => go(4)}
            className={`w-full px-3 py-2 rounded-xl text-left text-xs font-semibold flex items-center gap-2.5 transition-colors cursor-pointer ${
              currentSlide === 4
                ? 'bg-[#0c1d5e] text-amber-300'
                : 'text-slate-700 hover:bg-sky-50'
            }`}
          >
            <Compass className="w-4 h-4 shrink-0" />
            <span className="truncate">Petunjuk Aplikasi</span>
          </button>
        </div>

        {/* Group 2: Materi Pembelajaran */}
        <div className="space-y-1">
          <div className="px-2.5 text-[11px] font-bold text-slate-400 tracking-wide flex items-center justify-between">
            <span>Materi Pelajaran</span>
            <BookOpen className="w-3.5 h-3.5 text-blue-600" />
          </div>
          {CHAPTER_ITEMS.map((ch) => {
            const active = currentSlide >= ch.start && currentSlide <= ch.end;
            return (
              <button
                key={ch.label}
                type="button"
                onClick={() => go(ch.start)}
                className={`w-full px-3 py-2 rounded-xl text-left transition-colors cursor-pointer ${
                  active
                    ? 'bg-sky-100/90 text-[#0c1d5e] border border-blue-300'
                    : 'text-slate-700 hover:bg-sky-50 border border-transparent'
                }`}
              >
                <div className="text-xs font-bold truncate">{ch.label}</div>
                <div className="text-[11px] text-slate-500 truncate">{ch.sub}</div>
              </button>
            );
          })}
        </div>

        {/* Group 3: Media, Uji & Game */}
        <div className="space-y-1">
          <div className="px-2.5 text-[11px] font-bold text-slate-400 tracking-wide">
            Media, Evaluasi &amp; Game
          </div>
          <button
            type="button"
            onClick={() => go(22)}
            className={`w-full px-3 py-2 rounded-xl text-left text-xs font-semibold flex items-center gap-2.5 transition-colors cursor-pointer ${
              currentSlide === 22
                ? 'bg-[#0c1d5e] text-amber-300'
                : 'text-slate-700 hover:bg-sky-50'
            }`}
          >
            <Video className="w-4 h-4 shrink-0" />
            <span className="truncate">Video Belajar</span>
          </button>

          <button
            type="button"
            onClick={() => go(23)}
            className={`w-full px-3 py-2 rounded-xl text-left text-xs font-semibold flex items-center justify-between gap-2 transition-colors cursor-pointer ${
              currentSlide === 23
                ? 'bg-[#0c1d5e] text-amber-300'
                : 'text-slate-700 hover:bg-sky-50'
            }`}
          >
            <span className="flex items-center gap-2.5 truncate">
              <PenTool className="w-4 h-4 shrink-0" />
              <span className="truncate">Latihan Soal</span>
            </span>
            {practiceCompleted && (
              <CheckCircle2 className="w-3.5 h-3.5 text-emerald-500 shrink-0" />
            )}
          </button>

          <button
            type="button"
            onClick={() => go(24)}
            className={`w-full px-3 py-2 rounded-xl text-left text-xs font-semibold flex items-center justify-between gap-2 transition-colors cursor-pointer ${
              currentSlide === 24 || currentSlide === 25
                ? 'bg-[#0c1d5e] text-amber-300'
                : 'text-slate-700 hover:bg-sky-50'
            }`}
          >
            <span className="flex items-center gap-2.5 truncate">
              <Award className="w-4 h-4 shrink-0" />
              <span className="truncate">Kuis &amp; Sertifikat</span>
            </span>
            {quizScore !== null && (
              <span className="font-mono-num text-[11px] opacity-90 shrink-0">{quizScore}</span>
            )}
          </button>

          <button
            type="button"
            onClick={() => go(26)}
            className={`w-full px-3 py-2 rounded-xl text-left text-xs font-semibold flex items-center justify-between gap-2 transition-colors cursor-pointer ${
              currentSlide === 26
                ? 'bg-amber-400 text-[#0c1d5e] font-bold'
                : 'text-slate-800 bg-amber-50/70 hover:bg-amber-100/80'
            }`}
          >
            <span className="flex items-center gap-2.5 truncate">
              <Gamepad2 className="w-4 h-4 shrink-0" />
              <span className="truncate">Game Lari &amp; Koin</span>
            </span>
            {gameScore > 0 && (
              <span className="font-mono-num text-[11px] shrink-0">{gameScore}</span>
            )}
          </button>

          <button
            type="button"
            onClick={() => go(27)}
            className={`w-full px-3 py-2 rounded-xl text-left text-xs font-semibold flex items-center gap-2.5 transition-colors cursor-pointer ${
              currentSlide === 27 || currentSlide === 28
                ? 'bg-[#0c1d5e] text-amber-300'
                : 'text-slate-700 hover:bg-sky-50'
            }`}
          >
            <CheckCircle2 className="w-4 h-4 shrink-0" />
            <span className="truncate">Kesimpulan &amp; Penutup</span>
          </button>
        </div>
      </div>

      {/* Author Identity Footer */}
      <div className="p-3.5 border-t border-slate-200 bg-slate-50 text-[11px] text-slate-600 leading-snug">
        <div className="font-bold text-slate-900">Yuliana Afihzoh</div>
        <div className="font-mono-num text-slate-500">NIM: 2483207067 · Prodi PTI</div>
      </div>
    </div>
  );

  return (
    <>
      {/* Persistent Desktop Sidebar Rail */}
      <aside className="hidden lg:block w-64 shrink-0 sticky top-14 h-[calc(100vh-56px)]">
        {navContent}
      </aside>

      {/* Mobile Drawer Overlay */}
      {mobileOpen && (
        <div className="fixed inset-0 z-50 lg:hidden flex">
          <div
            className="fixed inset-0 bg-slate-950/50 backdrop-blur-xs"
            onClick={onCloseMobile}
          />
          <div className="relative z-10 w-72 max-w-[82vw] h-full shadow-2xl">{navContent}</div>
        </div>
      )}
    </>
  );
}
