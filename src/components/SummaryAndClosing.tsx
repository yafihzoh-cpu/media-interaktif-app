import { useState } from 'react';
import { motion } from 'motion/react';
import {
  AppWindow,
  ArrowRight,
  Award,
  Check,
  Code2,
  Home,
  RotateCcw,
  Share2,
  ShieldCheck,
  Star,
} from 'lucide-react';
import { soundEngine } from '../utils/sound';
import { ConfettiBurst } from './ConfettiBurst';

export function SummarySlide({ onNavigateSlide }: { onNavigateSlide: (slide: number) => void }) {
  return (
    <div className="w-full min-h-[calc(100vh-58px)] py-8 px-4 bright-grid-bg flex flex-col justify-center">
      <div className="w-full max-w-4xl mx-auto space-y-5">
        <div className="flex items-center justify-between pb-3 border-b border-blue-200/80">
          <div>
            <span className="text-xs font-semibold text-blue-700">Bab 07 · Intisari Materi</span>
            <h2 className="text-2xl sm:text-3xl font-display font-extrabold text-slate-900">
              Kesimpulan
            </h2>
          </div>
          <button
            onClick={() => {
              soundEngine.playClick();
              onNavigateSlide(28);
            }}
            className="flex items-center gap-2 px-4 py-2 rounded-xl bg-[#0c1d5e] hover:bg-[#152d85] text-white font-semibold text-xs sm:text-sm cursor-pointer whitespace-nowrap"
          >
            <span>Penutup</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          className="surface-elevated p-6 sm:p-8 space-y-5"
        >
          <p className="p-4 rounded-xl bg-sky-50 border border-blue-200 text-sm sm:text-base text-slate-700 leading-relaxed">
            <strong className="text-[#0c1d5e]">Perangkat Lunak (Software)</strong> adalah kumpulan
            instruksi digital yang menggerakkan <strong className="text-slate-900">hardware</strong>{' '}
            (komponen fisik seperti CPU, RAM, penyimpanan, dan monitor) agar komputer dapat bekerja.
            Komponen software terbagi menjadi tiga kelompok utama:{' '}
            <strong className="text-slate-900">
              Software Sistem, Software Aplikasi, dan Software Pemrograman
            </strong>
            .
          </p>

          <div className="py-3 px-4 rounded-xl bg-[#0c1d5e] text-center font-mono-num font-bold text-amber-300 text-xs sm:text-sm">
            Kode / Perintah → Compiler / Interpreter → Kernel OS &amp; Driver → Output &amp; File
            System
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
            <div className="p-4 rounded-xl bg-sky-50 border border-sky-200">
              <div className="flex items-center gap-2 font-display font-bold text-xs text-sky-900 mb-1">
                <AppWindow className="w-4 h-4 text-sky-700" />
                <span>1. Sistem &amp; Aplikasi</span>
              </div>
              <p className="text-xs text-slate-600 leading-relaxed">
                Kernel OS, Driver, dan UEFI mengelola mesin, sementara aplikasi membantu
                produktivitas dan kreasi.
              </p>
            </div>

            <div className="p-4 rounded-xl bg-amber-50 border border-amber-200">
              <div className="flex items-center gap-2 font-display font-bold text-xs text-amber-900 mb-1">
                <Code2 className="w-4 h-4 text-amber-700" />
                <span>2. Pemrograman</span>
              </div>
              <p className="text-xs text-slate-600 leading-relaxed">
                IDE, Compiler, Interpreter, dan Debugger digunakan untuk menulis, menerjemahkan,
                serta menguji kode program.
              </p>
            </div>

            <div className="p-4 rounded-xl bg-emerald-50 border border-emerald-200">
              <div className="flex items-center gap-2 font-display font-bold text-xs text-emerald-900 mb-1">
                <ShieldCheck className="w-4 h-4 text-emerald-700" />
                <span>3. Rawat &amp; Keamanan</span>
              </div>
              <p className="text-xs text-slate-600 leading-relaxed">
                Rutin update sistem, unduh dari sumber resmi, aktifkan 2FA, dan lakukan backup cloud
                berkala.
              </p>
            </div>
          </div>

          <div className="pt-4 border-t border-slate-200 flex items-center justify-end">
            <button
              onClick={() => {
                soundEngine.playClick();
                onNavigateSlide(28);
              }}
              className="flex items-center gap-2 px-5 py-2.5 rounded-xl bg-amber-400 hover:bg-amber-300 text-[#0c1d5e] font-display font-bold text-xs sm:text-sm cursor-pointer whitespace-nowrap"
            >
              <span>Halaman Penutup</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </motion.div>
      </div>
    </div>
  );
}

export function ClosingSlide({
  onGoHome,
  onRestart,
  onViewCertificate,
}: {
  onGoHome: () => void;
  onRestart: () => void;
  onViewCertificate: () => void;
}) {
  const [rating, setRating] = useState(5);
  const [rated, setRated] = useState(false);
  const [copied, setCopied] = useState(false);
  const [confettiTrigger, setConfettiTrigger] = useState(0);

  const handleRate = (val: number) => {
    soundEngine.playCorrect();
    setRating(val);
    setRated(true);
    setConfettiTrigger((c) => c + 1);
  };

  return (
    <div className="w-full min-h-[calc(100vh-58px)] py-8 px-4 bright-grid-bg flex flex-col justify-center">
      <ConfettiBurst trigger={confettiTrigger} />

      <div className="w-full max-w-4xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          className="surface-navy text-white p-8 sm:p-12 text-center flex flex-col items-center"
        >
          <span className="text-xs font-bold text-amber-300 mb-2">
            Modul Pembelajaran Selesai
          </span>

          <h2 className="text-4xl sm:text-5xl font-display font-black tracking-tight">
            Terima Kasih!
          </h2>

          <p className="mt-3 text-base sm:text-lg text-blue-100 max-w-lg">
            Selamat telah menuntaskan seluruh materi, kuis, dan game interaktif Komponen Software.
          </p>

          <div className="mt-7 p-5 rounded-2xl bg-white/10 border border-white/20 flex flex-col items-center max-w-md w-full">
            <span className="text-xs font-semibold text-blue-100 mb-2">
              Bagaimana pengalaman belajarmu?
            </span>
            <div className="flex items-center gap-2">
              {[1, 2, 3, 4, 5].map((star) => (
                <button
                  key={star}
                  onClick={() => handleRate(star)}
                  title={`${star} Bintang`}
                  className="p-1 hover:scale-125 transition-transform cursor-pointer"
                >
                  <Star
                    className={`w-7 h-7 ${
                      star <= rating ? 'fill-amber-400 text-amber-400' : 'text-blue-200/40'
                    }`}
                  />
                </button>
              ))}
            </div>
            {rated && (
              <span className="text-xs font-semibold text-amber-300 mt-2 flex items-center gap-1">
                <Check className="w-3.5 h-3.5" />
                <span>Terima kasih atas penilaianmu!</span>
              </span>
            )}
          </div>

          <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
            <button
              onClick={() => {
                soundEngine.playClick();
                onGoHome();
              }}
              className="px-6 py-3 rounded-xl bg-amber-400 hover:bg-amber-300 text-[#0c1d5e] font-display font-bold text-xs sm:text-sm flex items-center gap-2 shadow-sm cursor-pointer whitespace-nowrap"
            >
              <Home className="w-4 h-4" />
              <span>Menu Utama</span>
            </button>

            <button
              onClick={() => {
                soundEngine.playClick();
                onViewCertificate();
              }}
              className="px-5 py-3 rounded-xl bg-white/15 hover:bg-white/25 border border-white/25 text-white font-semibold text-xs sm:text-sm flex items-center gap-2 cursor-pointer whitespace-nowrap"
            >
              <Award className="w-4 h-4 text-amber-300" />
              <span>Lihat Sertifikat</span>
            </button>

            <button
              onClick={() => {
                soundEngine.playClick();
                onRestart();
              }}
              className="px-5 py-3 rounded-xl bg-white/10 hover:bg-white/20 border border-white/20 text-blue-100 font-semibold text-xs sm:text-sm flex items-center gap-2 cursor-pointer whitespace-nowrap"
            >
              <RotateCcw className="w-4 h-4" />
              <span>Ulangi dari Awal</span>
            </button>

            <button
              onClick={() => {
                soundEngine.playClick();
                if (navigator.clipboard) {
                  navigator.clipboard.writeText(window.location.href).catch(() => {});
                  setCopied(true);
                  setTimeout(() => setCopied(false), 2200);
                }
              }}
              title="Salin Tautan"
              aria-label="Salin Tautan"
              className="p-3 rounded-xl bg-white/10 hover:bg-white/20 border border-white/20 text-blue-100 cursor-pointer"
            >
              <Share2 className="w-4 h-4" />
            </button>
          </div>

          {copied && (
            <div className="mt-3 text-xs font-semibold text-amber-300">
              Tautan aplikasi berhasil disalin!
            </div>
          )}
        </motion.div>
      </div>
    </div>
  );
}
