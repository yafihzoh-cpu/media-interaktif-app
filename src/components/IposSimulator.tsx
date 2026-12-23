import { useEffect, useRef, useState } from 'react';
import { motion } from 'motion/react';
import { CheckCircle2, Code2, Cpu, HardDrive, Layers, Play, RotateCcw } from 'lucide-react';
import { soundEngine } from '../utils/sound';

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
    desc: 'Pengguna menekan tombol di aplikasi atau menjalankan baris kode program sumber.',
    icon: Code2,
    activeCard: 'bg-sky-50 border-blue-500 shadow-md',
    iconBg: 'bg-blue-600 text-white',
  },
  {
    id: 2,
    title: '2. TRANSLASI',
    role: 'Compiler / Interpreter',
    desc: 'Kode sumber atau perintah UI diterjemahkan ke instruksi mesin biner & panggilan API.',
    icon: Layers,
    activeCard: 'bg-amber-50 border-amber-500 shadow-md',
    iconBg: 'bg-amber-500 text-[#0c1d5e]',
  },
  {
    id: 3,
    title: '3. KERNEL & DRIVER',
    role: 'Eksekusi Sistem Operasi',
    desc: 'Kernel OS mengalokasikan RAM, menjadwalkan CPU, dan memanggil Device Driver.',
    icon: Cpu,
    activeCard: 'bg-cyan-50 border-cyan-500 shadow-md',
    iconBg: 'bg-[#0c1d5e] text-white',
  },
  {
    id: 4,
    title: '4. HASIL & SIMPAN',
    role: 'Output & File System',
    desc: 'Hasil tampil di GUI layar dan berkas ditulis aman oleh File System ke SSD atau Cloud.',
    icon: HardDrive,
    activeCard: 'bg-emerald-50 border-emerald-500 shadow-md',
    iconBg: 'bg-emerald-600 text-white',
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
      }, 850),
      window.setTimeout(() => {
        soundEngine.playCorrect();
        setStage(3);
      }, 1700),
      window.setTimeout(() => {
        soundEngine.playCorrect();
        setStage(4);
        setRunning(false);
      }, 2550)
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
            Alur Eksekusi: Aplikasi → Translasi → Kernel &amp; Driver → Output &amp; Simpan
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

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
        {STAGES.map((item) => {
          const isCurrent = stage === item.id;
          const isDone = stage > item.id || stage === 4;
          const Icon = item.icon;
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
              className={`p-4 rounded-xl border-2 text-left transition-all cursor-pointer flex flex-col justify-between ${
                isCurrent
                  ? item.activeCard
                  : isDone
                    ? 'bg-emerald-50/50 border-emerald-300 text-slate-800'
                    : 'bg-white border-slate-200 text-slate-500 hover:border-blue-300'
              }`}
            >
              <div>
                <div className="flex items-center justify-between mb-3">
                  <span className="text-xs font-mono-num font-bold text-slate-800">{item.title}</span>
                  {isDone && <CheckCircle2 className="w-4 h-4 text-emerald-600" />}
                </div>
                <div
                  className={`w-11 h-11 rounded-xl flex items-center justify-center mb-3 shadow-xs ${item.iconBg}`}
                >
                  <Icon className="w-5 h-5" />
                </div>
                <div className="text-xs font-bold text-slate-900 mb-1">{item.role}</div>
                <p className="text-xs text-slate-600 leading-relaxed">{item.desc}</p>
              </div>
              {isCurrent && (
                <div className="mt-3 pt-2 border-t border-slate-200 text-[11px] font-semibold text-blue-700">
                  Lapisan aktif sedang bekerja
                </div>
              )}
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
          {stage === 0 && 'Klik "Jalankan Simulasi" untuk melihat alur eksekusi'}
          {stage === 1 && 'Tahap 1: Aplikasi menerima aksi pengguna'}
          {stage === 2 && 'Tahap 2: Compiler/Interpreter & API menerjemahkan instruksi'}
          {stage === 3 && 'Tahap 3: Kernel OS & Driver mengendalikan CPU/RAM'}
          {stage === 4 && 'Tahap 4: Hasil tampil di GUI & disimpan oleh File System'}
        </div>
      </div>
    </div>
  );
}
