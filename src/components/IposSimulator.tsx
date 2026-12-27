import { useEffect, useRef, useState } from 'react';
import { motion } from 'motion/react';
import { CheckCircle2, Play, RotateCcw } from 'lucide-react';
import { soundEngine } from '../utils/sound';
import { VISUAL_ASSETS } from '../data/visualAssets';

const SAMPLE_PAYLOADS = [
  'Jalankan Script Python ("print(85+90)")',
  'Buka Dokumen ("Laporan_Informatika.docx")',
  'Export Desain Poster Figma (PNG)',
  'Putar Video Pembelajaran (1080p)',
];

const STAGES = [
  {
    id: 1,
    title: '1. KODE / AKSI',
    role: 'Perintah Aplikasi',
    desc: 'Pengguna menekan tombol di aplikasi atau menjalankan baris kode sumber program.',
    example: 'Contoh: Menulis kode atau klik tombol Export.',
    img: VISUAL_ASSETS.ide,
    activeCard: 'bg-sky-50 border-blue-500 shadow-md ring-2 ring-blue-200',
  },
  {
    id: 2,
    title: '2. TRANSLASI',
    role: 'Compiler / Interpreter',
    desc: 'Kode sumber atau perintah UI diterjemahkan ke instruksi mesin biner (0 & 1) dan panggilan API.',
    example: 'Contoh: Interpreter Python / Compiler GCC bekerja.',
    img: VISUAL_ASSETS.compiler,
    activeCard: 'bg-amber-50 border-amber-500 shadow-md ring-2 ring-amber-200',
  },
  {
    id: 3,
    title: '3. KERNEL & DRIVER',
    role: 'Eksekusi Sistem Operasi',
    desc: 'Kernel OS mengalokasikan RAM, menjadwalkan CPU, dan memanggil Device Driver hardware.',
    example: 'Contoh: Kernel kirim sinyal ke CPU, RAM & GPU.',
    img: VISUAL_ASSETS.kernel,
    activeCard: 'bg-cyan-50 border-cyan-500 shadow-md ring-2 ring-cyan-200',
  },
  {
    id: 4,
    title: '4. HASIL & SIMPAN',
    role: 'Output & File System',
    desc: 'Hasil tampil visual di layar GUI dan berkas ditulis aman oleh File System ke SSD atau Cloud.',
    example: 'Contoh: Angka 175 muncul / file .docx tersimpan.',
    img: VISUAL_ASSETS.guiDesktop,
    activeCard: 'bg-emerald-50 border-emerald-500 shadow-md ring-2 ring-emerald-200',
  },
];

export function SoftwareFlowSimulator() {
  const [stage, setStage] = useState(0);
  const [payload, setPayload] = useState(SAMPLE_PAYLOADS[0]);
  const [running, setRunning] = useState(false);
  const timersRef = useRef<number[]>([]);

  useEffect(() => {
    return () => {
      timersRef.current.forEach((id) => clearTimeout(id));
    };
  }, []);

  const clearTimers = () => {
    timersRef.current.forEach((id) => clearTimeout(id));
    timersRef.current = [];
  };

  const runSimulation = () => {
    clearTimers();
    soundEngine.playClick();
    setRunning(true);
    setStage(1);

    timersRef.current.push(
      window.setTimeout(() => {
        soundEngine.playBeep();
        setStage(2);
      }, 950),
      window.setTimeout(() => {
        soundEngine.playCorrect();
        setStage(3);
      }, 1900),
      window.setTimeout(() => {
        soundEngine.playCorrect();
        setStage(4);
        setRunning(false);
      }, 2850)
    );
  };

  const resetSimulation = () => {
    clearTimers();
    soundEngine.playClick();
    setRunning(false);
    setStage(0);
  };

  return (
    <div className="surface-card p-5 sm:p-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-5 pb-4 border-b border-blue-100">
        <div>
          <span className="text-xs font-bold text-blue-700">Simulasi Interaktif Software</span>
          <h4 className="text-base sm:text-lg font-display font-bold text-slate-900 mt-0.5">
            Alur Eksekusi: Kode → Translasi → Kernel &amp; Driver → Hasil &amp; Simpan
          </h4>
        </div>

        <div className="flex items-center gap-2 shrink-0">
          <button
            onClick={runSimulation}
            disabled={running}
            className="flex items-center gap-2 px-4 py-2 rounded-xl bg-[#0c1d5e] hover:bg-[#152d85] text-white font-semibold text-xs sm:text-sm shadow-sm disabled:opacity-50 transition-colors cursor-pointer whitespace-nowrap"
          >
            <Play className="w-3.5 h-3.5 fill-current text-amber-300" />
            <span>{running ? 'Menjalankan...' : 'Jalankan Simulasi'}</span>
          </button>
          <button
            onClick={resetSimulation}
            title="Reset Simulasi"
            aria-label="Reset Simulasi"
            className="p-2 rounded-xl bg-slate-100 hover:bg-slate-200 border border-slate-200 text-slate-600 transition-colors cursor-pointer"
          >
            <RotateCcw className="w-4 h-4" />
          </button>
        </div>
      </div>

      <div className="mb-5 flex flex-wrap items-center gap-2 text-xs">
        <span className="text-slate-500 font-semibold">Pilih Tugas Software:</span>
        {SAMPLE_PAYLOADS.map((item) => (
          <button
            key={item}
            onClick={() => {
              clearTimers();
              soundEngine.playClick();
              setRunning(false);
              setPayload(item);
              setStage(0);
            }}
            className={`px-3 py-1.5 rounded-lg border text-xs font-medium transition-colors cursor-pointer ${
              payload === item
                ? 'bg-[#0c1d5e] text-white border-[#0c1d5e] font-semibold'
                : 'bg-slate-50 text-slate-700 border-slate-200 hover:border-blue-400'
            }`}
          >
            {item}
          </button>
        ))}
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3.5">
        {STAGES.map((item) => {
          const isCurrent = stage === item.id;
          const isDone = stage > item.id || stage === 4;
          return (
            <motion.button
              key={item.id}
              type="button"
              animate={isCurrent ? { scale: 1.02 } : { scale: 1 }}
              transition={{ duration: 0.2 }}
              onClick={() => {
                clearTimers();
                soundEngine.playClick();
                setRunning(false);
                setStage(item.id);
              }}
              className={`group rounded-xl border-2 text-left transition-all cursor-pointer flex flex-col overflow-hidden ${
                isCurrent
                  ? item.activeCard
                  : isDone
                    ? 'bg-emerald-50/40 border-emerald-300 text-slate-800'
                    : 'bg-white border-slate-200 text-slate-600 hover:border-blue-300'
              }`}
            >
              <div className="aspect-[4/3] w-full bg-slate-100 overflow-hidden relative border-b border-slate-100">
                <img
                  src={item.img}
                  alt={item.title}
                  loading="lazy"
                  className={`w-full h-full object-cover transition-transform duration-300 group-hover:scale-105 ${
                    stage > 0 && !isCurrent && !isDone ? 'opacity-70 grayscale-[20%]' : 'opacity-100'
                  }`}
                />
                {isDone && (
                  <div className="absolute top-2 right-2 w-6 h-6 rounded-full bg-emerald-600 text-white flex items-center justify-center shadow-sm">
                    <CheckCircle2 className="w-4 h-4" />
                  </div>
                )}
              </div>

              <div className="p-3.5 flex-1 flex flex-col justify-between gap-2">
                <div>
                  <div className="text-[11px] font-mono-num font-bold text-blue-700">
                    {item.title}
                  </div>
                  <div className="text-sm font-display font-bold text-slate-900 mt-0.5">
                    {item.role}
                  </div>
                  <p className="text-xs text-slate-600 leading-relaxed mt-1">{item.desc}</p>
                </div>
                <div className="pt-2 border-t border-slate-200/70 text-[11px] text-slate-500 font-medium">
                  {isCurrent ? (
                    <span className="text-blue-700 font-bold">Sedang diproses di tahap ini</span>
                  ) : (
                    item.example
                  )}
                </div>
              </div>
            </motion.button>
          );
        })}
      </div>

      <div className="mt-5 p-3.5 rounded-xl bg-sky-50 border border-blue-200 flex flex-wrap items-center justify-between gap-2 text-xs">
        <div className="flex items-center gap-2 min-w-0">
          <span className="font-semibold text-blue-800">Instruksi Aktif:</span>
          <span className="font-mono-num font-semibold text-slate-900 truncate">"{payload}"</span>
        </div>
        <div className="text-blue-800 font-semibold">
          {stage === 0 && 'Klik "Jalankan Simulasi" atau pilih kartu tahap di atas'}
          {stage === 1 && 'Tahap 1: Aplikasi menerima aksi pengguna / membaca kode sumber'}
          {stage === 2 && 'Tahap 2: Compiler/Interpreter & API menerjemahkan instruksi ke biner'}
          {stage === 3 && 'Tahap 3: Kernel OS & Driver mengendalikan CPU, RAM, dan perangkat keras'}
          {stage === 4 && 'Tahap 4: Hasil tampil di GUI layar & disimpan oleh File System ke SSD'}
        </div>
      </div>
    </div>
  );
}
