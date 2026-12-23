import { useState } from 'react';
import {
  ChevronLeft,
  ChevronRight,
  Maximize2,
  Menu,
  Minimize2,
  Music,
  Volume2,
  VolumeX,
} from 'lucide-react';
import { SLIDES_META } from '../data/curriculum';
import { soundEngine } from '../utils/sound';

const UNIV_LOGO_URL = '/assets/aistudio/LOGO-UNIV-UNUHA__1__f9667bc4.webp';
const FIP_LOGO_URL = '/assets/aistudio/FAKULTAS-ILMU-PENDIDIKAN-1024x1013_0794e712.png';

interface TopBarProps {
  currentSlide: number;
  totalSlides: number;
  onNavigateSlide: (slide: number) => void;
  bgmEnabled: boolean;
  onToggleBgm: () => void;
  sfxEnabled: boolean;
  onToggleSfx: () => void;
  onGoHome: () => void;
  onOpenMobileSidebar?: () => void;
  showSidebarButton?: boolean;
}

export function TopBar({
  currentSlide,
  totalSlides,
  onNavigateSlide,
  bgmEnabled,
  onToggleBgm,
  sfxEnabled,
  onToggleSfx,
  onGoHome,
  onOpenMobileSidebar,
  showSidebarButton = false,
}: TopBarProps) {
  const [isFullscreen, setIsFullscreen] = useState(false);

  const activeMeta = SLIDES_META.find((s) => s.id === currentSlide);

  const toggleFullscreen = () => {
    soundEngine.playClick();
    if (!document.fullscreenElement) {
      document.documentElement.requestFullscreen?.().then(() => setIsFullscreen(true)).catch(() => {});
    } else {
      document.exitFullscreen?.().then(() => setIsFullscreen(false)).catch(() => {});
    }
  };

  return (
    <header className="sticky top-0 z-40 bg-[#0c1d5e] text-white border-b-2 border-amber-400 shadow-md">
      <div className="max-w-[1440px] mx-auto px-3 sm:px-5 h-14 flex items-center justify-between gap-4 sm:gap-8">
        {/* Zone 1: Brand + Dual Logos + Mobile Drawer Toggle */}
        <div className="flex items-center gap-2.5 shrink-0">
          {showSidebarButton && onOpenMobileSidebar && (
            <button
              type="button"
              onClick={() => {
                soundEngine.playClick();
                onOpenMobileSidebar();
              }}
              aria-label="Buka Navigasi"
              className="lg:hidden w-8 h-8 rounded-lg bg-white/10 hover:bg-white/20 text-white flex items-center justify-center cursor-pointer"
            >
              <Menu className="w-4 h-4" />
            </button>
          )}

          <button
            onClick={() => {
              soundEngine.playClick();
              onGoHome();
            }}
            className="flex items-center gap-2 text-white font-display font-extrabold text-base sm:text-lg tracking-tight whitespace-nowrap shrink-0 cursor-pointer hover:text-amber-300 transition-colors"
          >
            <div className="flex items-center gap-1.5">
              <img
                src={UNIV_LOGO_URL}
                alt="UNUHA"
                className="w-7 h-7 rounded-md object-contain bg-white p-0.5"
              />
              <img
                src={FIP_LOGO_URL}
                alt="FIP UNUHA"
                className="w-7 h-7 rounded-md object-contain bg-white p-0.5"
              />
            </div>
            <span>KompuLab</span>
          </button>
        </div>

        {/* Zone 2: Active Module Indicator */}
        {activeMeta && (
          <div className="hidden md:flex items-center gap-2 text-xs text-blue-100 truncate">
            <span className="font-bold text-amber-300 whitespace-nowrap">{activeMeta.title}</span>
            <span aria-hidden="true">·</span>
            <span className="truncate">{activeMeta.sub}</span>
          </div>
        )}

        {/* Zone 3: Audio & Step Arrow Controls */}
        <div className="flex items-center gap-1.5 sm:gap-2 shrink-0">
          <button
            onClick={onToggleBgm}
            aria-label={bgmEnabled ? 'Matikan Musik' : 'Nyalakan Musik'}
            title={bgmEnabled ? 'Musik Latar: Aktif' : 'Musik Latar: Nonaktif'}
            className={`h-8 px-2.5 rounded-lg border text-xs font-semibold flex items-center gap-1.5 transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
              bgmEnabled
                ? 'bg-emerald-500/20 border-emerald-400/50 text-emerald-200'
                : 'bg-white/10 border-white/15 text-blue-200/70'
            }`}
          >
            <Music className="w-3.5 h-3.5" />
            <span className="hidden sm:inline">{bgmEnabled ? 'Musik' : 'Senyap'}</span>
          </button>

          <button
            onClick={() => {
              onToggleSfx();
              if (!sfxEnabled) soundEngine.playClick();
            }}
            aria-label={sfxEnabled ? 'Matikan Efek Suara' : 'Nyalakan Efek Suara'}
            title={sfxEnabled ? 'Efek Suara: Aktif' : 'Efek Suara: Nonaktif'}
            className={`h-8 px-2.5 rounded-lg border text-xs font-semibold flex items-center gap-1.5 transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
              sfxEnabled
                ? 'bg-sky-500/25 border-sky-300/50 text-sky-100'
                : 'bg-white/10 border-white/15 text-blue-200/70'
            }`}
          >
            {sfxEnabled ? <Volume2 className="w-3.5 h-3.5" /> : <VolumeX className="w-3.5 h-3.5" />}
            <span className="hidden sm:inline">SFX</span>
          </button>

          <button
            onClick={toggleFullscreen}
            aria-label="Layar Penuh"
            title="Layar Penuh"
            className="hidden sm:flex h-8 w-8 rounded-lg bg-white/10 hover:bg-white/20 border border-white/15 text-blue-100 items-center justify-center transition-colors shrink-0 cursor-pointer"
          >
            {isFullscreen ? <Minimize2 className="w-4 h-4" /> : <Maximize2 className="w-4 h-4" />}
          </button>

          <div className="flex items-center gap-1 pl-1 border-l border-white/20">
            <button
              onClick={() => {
                if (currentSlide > 1) {
                  soundEngine.playClick();
                  onNavigateSlide(currentSlide - 1);
                }
              }}
              disabled={currentSlide <= 1}
              aria-label="Sebelumnya"
              title="Sebelumnya"
              className="w-8 h-8 rounded-lg bg-white/10 hover:bg-white/20 text-white disabled:opacity-30 disabled:pointer-events-none flex items-center justify-center transition-colors cursor-pointer"
            >
              <ChevronLeft className="w-4 h-4" />
            </button>
            <button
              onClick={() => {
                if (currentSlide < totalSlides) {
                  soundEngine.playClick();
                  onNavigateSlide(currentSlide + 1);
                }
              }}
              disabled={currentSlide >= totalSlides}
              aria-label="Selanjutnya"
              title="Selanjutnya"
              className="w-8 h-8 rounded-lg bg-amber-400 hover:bg-amber-300 text-[#0c1d5e] disabled:opacity-30 disabled:pointer-events-none flex items-center justify-center transition-colors cursor-pointer font-bold shadow-xs"
            >
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>
    </header>
  );
}
