import { useState } from 'react';
import { ArrowRight, ExternalLink, Play, Video } from 'lucide-react';
import { VIDEO_CHAPTERS } from '../data/curriculum';
import { soundEngine } from '../utils/sound';

export function VideoSlide({ onNavigateSlide }: { onNavigateSlide: (slide: number) => void }) {
  const [activeChapter, setActiveChapter] = useState(0);
  const [loaded, setLoaded] = useState(true);

  return (
    <div className="w-full min-h-[calc(100vh-58px)] py-6 px-4 bright-grid-bg flex flex-col justify-center">
      <div className="w-full max-w-5xl mx-auto space-y-5">
        <div className="flex flex-wrap items-center justify-between gap-3 pb-3 border-b border-blue-200/80">
          <div>
            <div className="text-xs font-semibold text-blue-700">Media Audio Visual</div>
            <h2 className="text-2xl sm:text-3xl font-display font-extrabold text-slate-900">
              Video Pembelajaran Komponen Software
            </h2>
          </div>

          <div className="flex items-center gap-2 shrink-0">
            <a
              href="https://youtu.be/j3VO0ANqDls?si=ejcwmwtPj1gEYrGu"
              target="_blank"
              rel="noopener noreferrer"
              className="hidden sm:flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-white hover:bg-sky-50 border border-blue-200 text-slate-700 text-xs font-semibold transition-colors whitespace-nowrap"
            >
              <span>Buka YouTube</span>
              <ExternalLink className="w-3.5 h-3.5" />
            </a>
            <button
              onClick={() => {
                soundEngine.playClick();
                onNavigateSlide(23);
              }}
              className="flex items-center gap-2 px-4 py-2 rounded-xl bg-[#0c1d5e] hover:bg-[#152d85] text-white text-xs sm:text-sm font-semibold transition-colors cursor-pointer whitespace-nowrap"
            >
              <span>Lanjut Latihan</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>

        <div className="surface-elevated p-4 sm:p-6 space-y-5">
          <div className="w-full aspect-video rounded-xl bg-slate-900 border border-blue-200 overflow-hidden shadow-inner">
            {loaded ? (
              <iframe
                className="w-full h-full border-0"
                src="https://www.youtube-nocookie.com/embed/j3VO0ANqDls?si=ejcwmwtPj1gEYrGu&rel=0&modestbranding=1&enablejsapi=1"
                title="Video Pembelajaran Komponen Software"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                referrerPolicy="strict-origin-when-cross-origin"
                allowFullScreen
              />
            ) : (
              <div className="w-full h-full flex flex-col items-center justify-center p-6 text-center text-white">
                <Video className="w-10 h-10 text-amber-300 mb-3" />
                <h3 className="font-display font-bold text-lg mb-2">Video Pembelajaran Interaktif</h3>
                <p className="text-xs text-slate-300 max-w-md mb-4">
                  Materi sistem komputer serta cara kerja perangkat lunak sistem, aplikasi, dan
                  pemrograman.
                </p>
                <button
                  onClick={() => setLoaded(true)}
                  className="px-5 py-2.5 rounded-xl bg-amber-400 hover:bg-amber-300 text-[#0c1d5e] font-bold text-xs flex items-center gap-2 cursor-pointer"
                >
                  <Play className="w-4 h-4 fill-current" />
                  <span>Muat Pemutar Video</span>
                </button>
              </div>
            )}
          </div>

          <div className="grid grid-cols-1 md:grid-cols-12 gap-4 pt-2 border-t border-slate-200 items-stretch">
            <div className="md:col-span-7 space-y-2">
              <div className="text-xs font-bold text-slate-700">Daftar Bab Pembahasan Video:</div>
              <div className="space-y-1.5">
                {VIDEO_CHAPTERS.map((ch, idx) => (
                  <button
                    key={ch.title}
                    onClick={() => {
                      soundEngine.playClick();
                      setActiveChapter(idx);
                    }}
                    className={`w-full p-2.5 rounded-xl text-left text-xs transition-all flex items-center justify-between cursor-pointer border ${
                      activeChapter === idx
                        ? 'bg-[#0c1d5e] border-[#0c1d5e] text-white font-semibold'
                        : 'bg-slate-50 border-slate-200 text-slate-700 hover:border-blue-300'
                    }`}
                  >
                    <span className="truncate">{ch.title}</span>
                    <span
                      className={`font-mono-num text-[11px] px-2 py-0.5 rounded shrink-0 ml-2 ${
                        activeChapter === idx
                          ? 'bg-amber-400 text-[#0c1d5e] font-bold'
                          : 'bg-white border border-slate-200 text-slate-600'
                      }`}
                    >
                      {ch.time}
                    </span>
                  </button>
                ))}
              </div>
            </div>

            <div className="md:col-span-5 p-5 rounded-xl bg-sky-50/80 border border-blue-200 flex flex-col justify-center">
              <div className="text-xs font-bold text-blue-800 mb-1.5">Rangkuman Bab Terpilih</div>
              <p className="text-xs sm:text-sm text-slate-700 leading-relaxed">
                {VIDEO_CHAPTERS[activeChapter].desc}
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
