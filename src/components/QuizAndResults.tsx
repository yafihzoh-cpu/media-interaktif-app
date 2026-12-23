import { useEffect, useState } from 'react';
import { motion } from 'motion/react';
import {
  ArrowRight,
  Award,
  Calendar,
  CheckCircle2,
  Clock,
  Gamepad2,
  HelpCircle,
  Printer,
  RotateCcw,
  User,
  XCircle,
} from 'lucide-react';
import { PRACTICE_QUESTIONS, QUIZ_QUESTIONS } from '../data/curriculum';
import { soundEngine } from '../utils/sound';
import { ConfettiBurst } from './ConfettiBurst';

export function PracticeSlide({
  onNavigateSlide,
  onCompletePractice,
}: {
  onNavigateSlide: (slide: number) => void;
  onCompletePractice: () => void;
}) {
  const [index, setIndex] = useState(0);
  const [selected, setSelected] = useState<string | null>(null);
  const [showHint, setShowHint] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  const q = PRACTICE_QUESTIONS[index];

  const handleSelect = (key: string) => {
    if (submitted) return;
    setSelected(key);
    setSubmitted(true);
    if (key === q.correctAnswer) {
      soundEngine.playCorrect();
    } else {
      soundEngine.playWrong();
    }
  };

  const handleNext = () => {
    soundEngine.playClick();
    if (index < PRACTICE_QUESTIONS.length - 1) {
      setIndex((i) => i + 1);
      setSelected(null);
      setSubmitted(false);
      setShowHint(false);
    } else {
      onCompletePractice();
      onNavigateSlide(24);
    }
  };

  return (
    <div className="w-full min-h-[calc(100vh-58px)] py-8 px-4 bright-grid-bg flex flex-col justify-center">
      <div className="w-full max-w-4xl mx-auto space-y-5">
        <div className="flex items-center justify-between pb-3 border-b border-blue-200/80">
          <div>
            <span className="text-xs font-semibold text-emerald-700">
              Bab 6.1 · Evaluasi Mandiri
            </span>
            <h2 className="text-2xl sm:text-3xl font-display font-extrabold text-slate-900">
              Latihan Soal Komponen Software
            </h2>
          </div>
          <div className="text-xs sm:text-sm font-mono-num font-bold text-[#0c1d5e]">
            Soal {index + 1} / {PRACTICE_QUESTIONS.length}
          </div>
        </div>

        <motion.div
          key={q.id}
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          className="surface-elevated p-6 sm:p-8"
        >
          <div className="flex items-center justify-between mb-5">
            <span className="text-xs font-semibold text-slate-500">Tanpa Batas Waktu</span>
            <button
              onClick={() => {
                soundEngine.playClick();
                setShowHint((h) => !h);
              }}
              className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-amber-50 hover:bg-amber-100 border border-amber-300 text-amber-900 text-xs font-semibold transition-colors cursor-pointer whitespace-nowrap"
            >
              <HelpCircle className="w-4 h-4" />
              <span>{showHint ? 'Tutup Petunjuk' : 'Lihat Petunjuk'}</span>
            </button>
          </div>

          {showHint && (
            <div className="mb-5 p-3.5 rounded-xl bg-amber-50 border border-amber-300 text-amber-950 text-xs sm:text-sm">
              <strong>Petunjuk:</strong> {q.hint}
            </div>
          )}

          <div className="text-base sm:text-lg font-semibold text-slate-900 mb-6 leading-relaxed">
            <span className="text-blue-700 font-mono-num mr-2">{q.id}.</span>
            {q.question}
          </div>

          <div className="space-y-3">
            {q.options.map((opt) => {
              const isSelected = selected === opt.key;
              const isCorrect = opt.key === q.correctAnswer;
              let cardStyle =
                'bg-slate-50 hover:bg-sky-50 border-slate-200 hover:border-blue-400 text-slate-800';
              if (submitted) {
                if (isCorrect) {
                  cardStyle = 'bg-emerald-50 border-emerald-500 text-emerald-950 shadow-sm';
                } else if (isSelected) {
                  cardStyle = 'bg-rose-50 border-rose-400 text-rose-950';
                } else {
                  cardStyle = 'bg-slate-50 border-slate-200 text-slate-400 opacity-70';
                }
              }

              return (
                <button
                  key={opt.key}
                  onClick={() => handleSelect(opt.key)}
                  disabled={submitted}
                  className={`w-full p-4 rounded-xl border-2 text-left text-xs sm:text-sm transition-all flex items-center justify-between cursor-pointer ${cardStyle}`}
                >
                  <div className="flex items-center gap-3">
                    <span className="w-8 h-8 rounded-lg bg-white border border-blue-200 flex items-center justify-center font-display font-bold text-[#0c1d5e] shrink-0">
                      {opt.key}
                    </span>
                    <span className="font-medium">{opt.text}</span>
                  </div>
                  {submitted && (
                    <div className="shrink-0 ml-3 flex items-center gap-1.5 text-xs font-bold">
                      {isCorrect && (
                        <>
                          <CheckCircle2 className="w-5 h-5 text-emerald-600" />
                          <span className="text-emerald-700 hidden sm:inline">Benar</span>
                        </>
                      )}
                      {isSelected && !isCorrect && (
                        <>
                          <XCircle className="w-5 h-5 text-rose-600" />
                          <span className="text-rose-700 hidden sm:inline">Kurang Tepat</span>
                        </>
                      )}
                    </div>
                  )}
                </button>
              );
            })}
          </div>

          {submitted && (
            <motion.div
              initial={{ opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              className="mt-6 pt-5 border-t border-slate-200 flex flex-col sm:flex-row sm:items-center justify-between gap-4"
            >
              <div className="p-3.5 rounded-xl bg-sky-50 border border-blue-200 text-xs sm:text-sm text-slate-700 flex-1">
                <strong className="text-[#0c1d5e]">Pembahasan:</strong> {q.explanation}
              </div>
              <button
                onClick={handleNext}
                className="px-5 py-3 rounded-xl bg-[#0c1d5e] hover:bg-[#152d85] text-white font-semibold text-xs sm:text-sm flex items-center justify-center gap-2 shrink-0 cursor-pointer whitespace-nowrap"
              >
                <span>
                  {index < PRACTICE_QUESTIONS.length - 1 ? 'Soal Berikutnya' : 'Lanjut ke Kuis Utama'}
                </span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </motion.div>
          )}
        </motion.div>
      </div>
    </div>
  );
}

export function QuizSlide({
  onNavigateSlide,
  onFinishQuiz,
}: {
  onNavigateSlide: (slide: number) => void;
  onFinishQuiz: (score: number, total: number, answers: Record<number, string>) => void;
}) {
  const [index, setIndex] = useState(0);
  const [answers, setAnswers] = useState<Record<number, string>>({});
  const [picked, setPicked] = useState<string | null>(null);
  const [checked, setChecked] = useState(false);
  const [secondsLeft, setSecondsLeft] = useState(30);

  const q = QUIZ_QUESTIONS[index];
  const isWrongAnswer = checked && picked !== q.correctAnswer;

  const handlePickOption = (key: string) => {
    if (checked) return;
    soundEngine.stopQuizTension();
    setPicked(key);
    setChecked(true);
    setAnswers((prev) => ({ ...prev, [q.id]: key }));
    if (key === q.correctAnswer) {
      soundEngine.playCorrect();
    } else {
      soundEngine.playWrong();
    }
  };

  const handleNext = () => {
    soundEngine.playClick();
    if (index < QUIZ_QUESTIONS.length - 1) {
      setIndex((i) => i + 1);
      setPicked(null);
      setChecked(false);
      setSecondsLeft(30);
    } else {
      let correctCount = 0;
      QUIZ_QUESTIONS.forEach((item) => {
        if (answers[item.id] === item.correctAnswer) correctCount += 1;
      });
      const finalScore = Math.round((correctCount / QUIZ_QUESTIONS.length) * 100);
      if (finalScore >= 80) {
        soundEngine.playLevelUp();
      } else {
        soundEngine.playCorrect();
      }
      onFinishQuiz(finalScore, QUIZ_QUESTIONS.length, answers);
      onNavigateSlide(25);
    }
  };

  useEffect(() => {
    soundEngine.setQuizMode(true);
    return () => {
      soundEngine.setQuizMode(false);
    };
  }, []);

  useEffect(() => {
    if (checked) return;
    const timer = window.setInterval(() => {
      setSecondsLeft((prev) => Math.max(0, prev - 1));
    }, 1000);
    return () => clearInterval(timer);
  }, [checked]);

  useEffect(() => {
    if (checked) return;
    soundEngine.setQuizUrgency(secondsLeft <= 10);
    if (secondsLeft === 0) {
      soundEngine.stopQuizTension();
      soundEngine.playWrong();
      setPicked('NONE');
      setChecked(true);
      setAnswers((prev) => ({ ...prev, [q.id]: 'NONE' }));
      return;
    }
    if (secondsLeft <= 30 && secondsLeft >= 1) {
      soundEngine.playCountdownTick(secondsLeft);
    }
  }, [checked, q.id, secondsLeft]);

  return (
    <div className="w-full min-h-[calc(100vh-58px)] py-8 px-4 bright-grid-bg flex flex-col justify-center">
      <div className="w-full max-w-4xl mx-auto space-y-5">
        <div className="flex flex-wrap items-center justify-between gap-3 pb-3 border-b border-blue-200/80">
          <div>
            <span className="text-xs font-semibold text-amber-700">
              Bab 6.2 · Evaluasi Berwaktu
            </span>
            <h2 className="text-2xl sm:text-3xl font-display font-extrabold text-slate-900">
              Kuis Komponen Software
            </h2>
          </div>

          <div className="flex items-center gap-4 font-mono-num text-xs sm:text-sm font-bold">
            <div
              className={`flex items-center gap-1.5 px-2.5 py-1 rounded-lg transition-colors ${
                secondsLeft <= 5 && !checked
                  ? 'bg-rose-100 text-rose-700 animate-pulse'
                  : secondsLeft <= 10 && !checked
                    ? 'bg-amber-100 text-rose-600'
                    : 'text-slate-700'
              }`}
            >
              <Clock className="w-4 h-4" />
              <span>{secondsLeft}s</span>
            </div>
            <div className="text-[#0c1d5e]">
              Soal {index + 1} / {QUIZ_QUESTIONS.length}
            </div>
          </div>
        </div>

        <motion.div
          key={q.id}
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          className="surface-elevated p-6 sm:p-8"
        >
          <div className="flex items-center justify-between mb-5">
            <span className="text-xs font-medium text-slate-500">
              Pilih jawaban paling tepat sebelum waktu habis
            </span>
            <div className="flex items-center gap-1.5">
              {QUIZ_QUESTIONS.map((item, idx) => (
                <span
                  key={item.id}
                  className={`h-2 rounded-full transition-all ${
                    idx === index
                      ? 'w-7 bg-[#0c1d5e]'
                      : idx < index
                        ? 'w-3 bg-emerald-500'
                        : 'w-3 bg-slate-200'
                  }`}
                />
              ))}
            </div>
          </div>

          <div className="text-base sm:text-xl font-semibold text-slate-900 mb-6 leading-relaxed">
            <span className="text-blue-700 font-mono-num mr-2">{q.id}.</span>
            {q.question}
          </div>

          <div className="space-y-3">
            {q.options.map((opt) => {
              const isSelected = picked === opt.key;
              const isCorrect = opt.key === q.correctAnswer;

              let rowCls =
                'bg-slate-50 hover:bg-sky-50 border-slate-200 hover:border-blue-400 text-slate-800';
              let badgeCls = 'bg-white border border-blue-200 text-[#0c1d5e]';

              if (checked) {
                if (isCorrect) {
                  rowCls = 'bg-emerald-50 border-emerald-500 text-emerald-950 shadow-sm';
                  badgeCls = 'bg-emerald-600 text-white border-emerald-600';
                } else if (isSelected) {
                  rowCls = 'bg-rose-50 border-rose-500 text-rose-950 shadow-sm';
                  badgeCls = 'bg-rose-600 text-white border-rose-600';
                } else {
                  rowCls = 'bg-slate-50 border-slate-200 text-slate-400 opacity-65';
                }
              }

              return (
                <button
                  key={opt.key}
                  onClick={() => handlePickOption(opt.key)}
                  disabled={checked}
                  className={`w-full p-4 rounded-xl border-2 text-left text-xs sm:text-sm transition-all flex items-center justify-between cursor-pointer disabled:cursor-default ${rowCls}`}
                >
                  <div className="flex items-center gap-3">
                    <span
                      className={`w-8 h-8 rounded-lg flex items-center justify-center font-display font-bold shrink-0 ${badgeCls}`}
                    >
                      {opt.key}
                    </span>
                    <span className="font-medium">{opt.text}</span>
                  </div>

                  {checked && isCorrect && (
                    <span className="shrink-0 ml-3 flex items-center gap-1.5 text-xs font-bold text-emerald-700">
                      <CheckCircle2 className="w-5 h-5 text-emerald-600" />
                      <span className="hidden sm:inline">Jawaban Benar</span>
                    </span>
                  )}

                  {checked && isSelected && !isCorrect && (
                    <span className="shrink-0 ml-3 flex items-center gap-1.5 text-xs font-bold text-rose-700">
                      <XCircle className="w-5 h-5 text-rose-600" />
                      <span className="hidden sm:inline">Salah</span>
                    </span>
                  )}
                </button>
              );
            })}
          </div>

          {checked && (
            <motion.div
              initial={{ opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              className={`mt-5 p-4 rounded-xl border-2 text-xs sm:text-sm flex items-start gap-3 ${
                isWrongAnswer
                  ? 'bg-rose-50 border-rose-300 text-rose-950'
                  : 'bg-emerald-50 border-emerald-300 text-emerald-950'
              }`}
            >
              {isWrongAnswer ? (
                <XCircle className="w-5 h-5 text-rose-600 shrink-0 mt-0.5" />
              ) : (
                <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0 mt-0.5" />
              )}
              <div className="space-y-1">
                <div className="font-display font-bold">
                  {picked === 'NONE'
                    ? `Peringatan: Waktu Habis! Jawaban yang benar adalah ${q.correctAnswer}.`
                    : isWrongAnswer
                      ? `Peringatan: Jawabanmu Salah! Jawaban yang benar adalah ${q.correctAnswer}.`
                      : 'Benar! Jawabanmu tepat.'}
                </div>
                <p className="text-xs text-slate-700 leading-relaxed">{q.explanation}</p>
              </div>
            </motion.div>
          )}

          <div className="mt-6 pt-4 border-t border-slate-200 flex flex-wrap items-center justify-between gap-3">
            <span className="text-xs text-slate-500">
              {checked ? 'Klik tombol lanjut untuk meneruskan' : 'Pilih langsung salah satu jawaban'}
            </span>
            <button
              onClick={handleNext}
              disabled={!checked}
              className="px-6 py-3 rounded-xl bg-amber-400 hover:bg-amber-300 text-[#0c1d5e] font-display font-bold text-xs sm:text-sm flex items-center gap-2 disabled:opacity-40 disabled:pointer-events-none transition-colors cursor-pointer whitespace-nowrap"
            >
              <span>
                {index < QUIZ_QUESTIONS.length - 1 ? 'Soal Berikutnya' : 'Selesaikan Kuis'}
              </span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </motion.div>
      </div>
    </div>
  );
}

export function ResultsSlide({
  score,
  answers,
  onNavigateSlide,
  onRetakeQuiz,
}: {
  score: number | null;
  answers: Record<number, string>;
  onNavigateSlide: (slide: number) => void;
  onRetakeQuiz: () => void;
}) {
  const [studentName, setStudentName] = useState('Siswa Kelas 11');
  const [showCert, setShowCert] = useState(false);
  const [confettiCount, setConfettiCount] = useState(() => (score !== null && score >= 80 ? 1 : 0));

  const finalScore = score === null ? 100 : score;

  let predicate = 'Sangat Memuaskan';
  let badgeLabel = 'Arsitek Software';
  let predicateTone = 'text-emerald-700';
  if (finalScore < 60) {
    predicate = 'Perlu Belajar Lagi';
    badgeLabel = 'Explorer Software';
    predicateTone = 'text-amber-700';
  } else if (finalScore < 80) {
    predicate = 'Baik';
    badgeLabel = 'Developer Muda';
    predicateTone = 'text-blue-700';
  }

  return (
    <div className="w-full min-h-[calc(100vh-58px)] py-8 px-4 bright-grid-bg flex flex-col justify-center">
      <ConfettiBurst trigger={confettiCount} />

      <div className="w-full max-w-4xl mx-auto space-y-5">
        <div className="flex flex-wrap items-center justify-between gap-3 pb-3 border-b border-blue-200/80">
          <div>
            <span className="text-xs font-semibold text-blue-700">
              Bab 6.3 · Scorecard &amp; Sertifikat
            </span>
            <h2 className="text-2xl sm:text-3xl font-display font-extrabold text-slate-900">
              Hasil Belajar
            </h2>
          </div>

          <button
            onClick={() => {
              soundEngine.playClick();
              onNavigateSlide(26);
            }}
            className="flex items-center gap-2 px-4 py-2 rounded-xl bg-amber-400 hover:bg-amber-300 text-[#0c1d5e] font-display font-bold text-xs sm:text-sm transition-colors cursor-pointer whitespace-nowrap"
          >
            <Gamepad2 className="w-4 h-4" />
            <span>Mainkan Game</span>
          </button>
        </div>

        <div className="surface-elevated p-6 sm:p-8 space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-6 items-center pb-6 border-b border-slate-200">
            <div className="md:col-span-5 p-6 rounded-2xl bg-[#0c1d5e] text-white text-center border border-amber-400/50">
              <div className="text-xs font-bold text-amber-300 mb-1">Nilai Akhir Kuis</div>
              <div className="text-5xl sm:text-6xl font-display font-black font-mono-num text-white">
                {finalScore}
              </div>
              <div className="text-xs text-blue-200 mt-1">Skala 100 Poin · {badgeLabel}</div>
            </div>

            <div className="md:col-span-7 space-y-3">
              <div className="text-xs font-semibold text-slate-500">Status Kelulusan</div>
              <h3 className={`text-2xl font-display font-extrabold ${predicateTone}`}>{predicate}</h3>
              <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                {finalScore >= 80
                  ? 'Selamat! Kamu sudah menguasai arsitektur software sistem, driver, aplikasi, bahasa pemrograman, dan keamanan digital.'
                  : 'Kerja bagus! Kamu sudah memahami sebagian besar materi. Kamu dapat mengulang materi atau latihan soal untuk meraih nilai 100.'}
              </p>

              <div className="pt-2 flex flex-col sm:flex-row items-stretch sm:items-center gap-2">
                <div className="relative flex-1">
                  <User className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
                  <input
                    type="text"
                    value={studentName}
                    onChange={(e) => setStudentName(e.target.value)}
                    placeholder="Ketik Nama Lengkap untuk Sertifikat"
                    className="w-full bg-slate-50 border border-slate-300 rounded-xl pl-9 pr-3 py-2.5 text-xs sm:text-sm text-slate-900 focus:border-blue-600 outline-none"
                  />
                </div>
                <button
                  onClick={() => {
                    soundEngine.playClick();
                    setShowCert((prev) => {
                      if (!prev) setConfettiCount((c) => c + 1);
                      return !prev;
                    });
                  }}
                  className="px-4 py-2.5 rounded-xl bg-[#0c1d5e] hover:bg-[#152d85] text-white font-semibold text-xs sm:text-sm flex items-center justify-center gap-1.5 transition-colors cursor-pointer shrink-0 whitespace-nowrap"
                >
                  <Award className="w-4 h-4 text-amber-300" />
                  <span>{showCert ? 'Sembunyikan' : 'Buka Sertifikat'}</span>
                </button>
              </div>
            </div>
          </div>

          {showCert && (
            <motion.div
              initial={{ opacity: 0, scale: 0.96 }}
              animate={{ opacity: 1, scale: 1 }}
              className="p-6 sm:p-8 rounded-2xl bg-gradient-to-br from-sky-50 via-white to-amber-50 border-2 border-[#0c1d5e] text-center space-y-3 shadow-lg"
            >
              <div className="w-12 h-12 rounded-xl bg-[#0c1d5e] text-amber-300 flex items-center justify-center mx-auto">
                <Award className="w-7 h-7" />
              </div>
              <h4 className="font-display font-extrabold text-xl sm:text-2xl text-[#0c1d5e] tracking-wide">
                Sertifikat Kelulusan
              </h4>
              <p className="text-xs text-slate-500">Diberikan kepada:</p>
              <div className="text-2xl sm:text-3xl font-display font-bold text-[#0c1d5e] underline decoration-amber-400 underline-offset-8">
                {studentName || 'Peserta Didik'}
              </div>
              <p className="text-xs sm:text-sm text-slate-700 max-w-lg mx-auto leading-relaxed pt-2">
                Telah berhasil menyelesaikan rangkaian materi &amp; kuis evaluasi dalam modul{' '}
                <strong>"Pengenalan Komponen Software"</strong> dengan nilai{' '}
                <strong className="font-mono-num">{finalScore}/100</strong>.
              </p>
              <div className="pt-4 border-t border-slate-200 flex flex-wrap items-center justify-between gap-2 text-xs text-slate-500">
                <div className="flex items-center gap-1.5">
                  <Calendar className="w-3.5 h-3.5" />
                  <span>Informatika Kelas 11 SMA · KompuLab</span>
                </div>
                <button
                  onClick={() => {
                    soundEngine.playClick();
                    window.print();
                  }}
                  className="no-print px-3.5 py-1.5 rounded-lg bg-white hover:bg-sky-50 border border-slate-300 text-slate-800 font-semibold flex items-center gap-1.5 cursor-pointer"
                >
                  <Printer className="w-3.5 h-3.5" />
                  <span>Cetak / Unduh</span>
                </button>
              </div>
            </motion.div>
          )}

          <div>
            <h4 className="font-display font-bold text-sm text-slate-900 mb-3">
              Pembahasan &amp; Kunci Jawaban Kuis (5 Soal)
            </h4>
            <div className="space-y-2.5">
              {QUIZ_QUESTIONS.map((item) => {
                const userAnswer = answers[item.id];
                const isCorrect = userAnswer === item.correctAnswer;
                return (
                  <div
                    key={item.id}
                    className="p-3.5 rounded-xl bg-slate-50 border border-slate-200 text-xs space-y-1.5"
                  >
                    <div className="flex items-start justify-between gap-2">
                      <span className="font-semibold text-slate-900">
                        {item.id}. {item.question}
                      </span>
                      {userAnswer && (
                        <span
                          className={`font-semibold shrink-0 flex items-center gap-1 ${
                            isCorrect ? 'text-emerald-600' : 'text-rose-600'
                          }`}
                        >
                          {isCorrect ? (
                            <>
                              <CheckCircle2 className="w-3.5 h-3.5" />
                              <span>Benar</span>
                            </>
                          ) : (
                            <>
                              <XCircle className="w-3.5 h-3.5" />
                              <span>Salah ({userAnswer})</span>
                            </>
                          )}
                        </span>
                      )}
                    </div>
                    <div className="text-slate-600">
                      <strong className="text-blue-800">Kunci {item.correctAnswer}:</strong>{' '}
                      {item.explanation}
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          <div className="pt-4 border-t border-slate-200 flex flex-wrap items-center justify-between gap-3">
            <button
              onClick={() => {
                soundEngine.playClick();
                onRetakeQuiz();
                onNavigateSlide(24);
              }}
              className="flex items-center gap-2 px-4 py-2.5 rounded-xl bg-slate-100 hover:bg-slate-200 border border-slate-200 text-slate-700 text-xs font-semibold cursor-pointer whitespace-nowrap"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              <span>Ulangi Kuis</span>
            </button>

            <button
              onClick={() => {
                soundEngine.playClick();
                onNavigateSlide(26);
              }}
              className="flex items-center gap-2 px-5 py-2.5 rounded-xl bg-amber-400 hover:bg-amber-300 text-[#0c1d5e] font-display font-bold text-xs sm:text-sm shadow-sm cursor-pointer whitespace-nowrap"
            >
              <span>Lanjut ke Game Edukasi</span>
              <Gamepad2 className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
