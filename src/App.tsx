import { useCallback, useEffect, useState } from 'react';
import { TopBar } from './components/TopBar';
import { WorkspaceSidebar } from './components/WorkspaceSidebar';
import { CoverSlide, GuideSlide, HomeSlide, WelcomeLandingSlide } from './components/IntroAndHome';
import { MaterialSlides } from './components/MaterialSlides';
import { VideoSlide } from './components/VideoSlide';
import { PracticeSlide, QuizSlide, ResultsSlide } from './components/QuizAndResults';
import { ComponentCatchGame } from './components/ComponentCatchGame';
import { ClosingSlide, SummarySlide } from './components/SummaryAndClosing';
import { soundEngine } from './utils/sound';

const TOTAL_SLIDES = 28;

export default function App() {
  const [currentSlide, setCurrentSlide] = useState(1);
  const [bgmEnabled, setBgmEnabled] = useState(true);
  const [sfxEnabled, setSfxEnabled] = useState(true);
  const [quizScore, setQuizScore] = useState<number | null>(null);
  const [quizAnswers, setQuizAnswers] = useState<Record<number, string>>({});
  const [practiceCompleted, setPracticeCompleted] = useState(false);
  const [gameScore, setGameScore] = useState(0);
  const [mobileSidebarOpen, setMobileSidebarOpen] = useState(false);

  const navigateSlide = useCallback((slide: number) => {
    if (slide >= 1 && slide <= TOTAL_SLIDES) {
      setCurrentSlide(slide);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  }, []);

  const toggleBgm = useCallback(() => {
    const active = soundEngine.toggleBgm();
    setBgmEnabled(active);
  }, []);

  const toggleSfx = useCallback(() => {
    setSfxEnabled((prev) => {
      const next = !prev;
      soundEngine.sfxEnabled = next;
      return next;
    });
  }, []);

  const handleFinishQuiz = (score: number, _total: number, answers: Record<number, string>) => {
    setQuizScore(score);
    setQuizAnswers(answers);
  };

  const resetQuiz = () => {
    setQuizScore(null);
    setQuizAnswers({});
  };

  useEffect(() => {
    const startAudioOnce = () => {
      if (bgmEnabled && !soundEngine.isBgmPlaying) {
        soundEngine.startBgm();
      }
    };
    window.addEventListener('click', startAudioOnce, { once: true });
    window.addEventListener('touchstart', startAudioOnce, { once: true });
    window.addEventListener('keydown', startAudioOnce, { once: true });
    return () => {
      window.removeEventListener('click', startAudioOnce);
      window.removeEventListener('touchstart', startAudioOnce);
      window.removeEventListener('keydown', startAudioOnce);
    };
  }, [bgmEnabled]);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      const tag = (e.target as HTMLElement | null)?.tagName;
      if (tag === 'INPUT' || tag === 'TEXTAREA') return;

      if (e.key === 'ArrowRight' && currentSlide < TOTAL_SLIDES) {
        soundEngine.playClick();
        navigateSlide(currentSlide + 1);
      } else if (e.key === 'ArrowLeft' && currentSlide > 1) {
        soundEngine.playClick();
        navigateSlide(currentSlide - 1);
      } else if (e.key.toLowerCase() === 'h') {
        soundEngine.playClick();
        navigateSlide(3);
      } else if (e.key.toLowerCase() === 'b') {
        toggleBgm();
      } else if (e.key.toLowerCase() === 'm') {
        toggleSfx();
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [currentSlide, navigateSlide, toggleBgm, toggleSfx]);

  const inWorkspace = currentSlide > 1;

  return (
    <div className="min-h-screen bg-[#f4f7fd] text-slate-900 flex flex-col font-body">
      <TopBar
        currentSlide={currentSlide}
        totalSlides={TOTAL_SLIDES}
        onNavigateSlide={navigateSlide}
        bgmEnabled={bgmEnabled}
        onToggleBgm={toggleBgm}
        sfxEnabled={sfxEnabled}
        onToggleSfx={toggleSfx}
        onGoHome={() => navigateSlide(inWorkspace ? 3 : 1)}
        onOpenMobileSidebar={() => setMobileSidebarOpen(true)}
        showSidebarButton={inWorkspace}
      />

      {!inWorkspace ? (
        <main className="flex-1 flex flex-col">
          <WelcomeLandingSlide
            onEnter={() => navigateSlide(2)}
            onGoMenu={() => navigateSlide(3)}
          />
        </main>
      ) : (
        <div className="flex-1 flex max-w-[1440px] w-full mx-auto">
          <WorkspaceSidebar
            currentSlide={currentSlide}
            onNavigateSlide={navigateSlide}
            quizScore={quizScore}
            practiceCompleted={practiceCompleted}
            gameScore={gameScore}
            mobileOpen={mobileSidebarOpen}
            onCloseMobile={() => setMobileSidebarOpen(false)}
          />

          <main className="flex-1 min-w-0 flex flex-col bright-grid-bg">
            {currentSlide === 2 && (
              <CoverSlide onStart={() => navigateSlide(3)} onExplore={navigateSlide} />
            )}
            {currentSlide === 3 && (
              <HomeSlide
                onNavigateSlide={navigateSlide}
                quizScore={quizScore}
                practiceCompleted={practiceCompleted}
                gameScore={gameScore}
              />
            )}
            {currentSlide === 4 && <GuideSlide onNavigateSlide={navigateSlide} />}
            {currentSlide >= 5 && currentSlide <= 21 && (
              <MaterialSlides currentSlide={currentSlide} onNavigateSlide={navigateSlide} />
            )}
            {currentSlide === 22 && <VideoSlide onNavigateSlide={navigateSlide} />}
            {currentSlide === 23 && (
              <PracticeSlide
                onNavigateSlide={navigateSlide}
                onCompletePractice={() => setPracticeCompleted(true)}
              />
            )}
            {currentSlide === 24 && (
              <QuizSlide onNavigateSlide={navigateSlide} onFinishQuiz={handleFinishQuiz} />
            )}
            {currentSlide === 25 && (
              <ResultsSlide
                score={quizScore}
                answers={quizAnswers}
                onNavigateSlide={navigateSlide}
                onRetakeQuiz={resetQuiz}
              />
            )}
            {currentSlide === 26 && (
              <ComponentCatchGame
                onNavigateSlide={navigateSlide}
                gameScore={gameScore}
                onUpdateGameScore={setGameScore}
              />
            )}
            {currentSlide === 27 && <SummarySlide onNavigateSlide={navigateSlide} />}
            {currentSlide === 28 && (
              <ClosingSlide
                onGoHome={() => navigateSlide(3)}
                onRestart={() => {
                  resetQuiz();
                  navigateSlide(1);
                }}
                onViewCertificate={() => navigateSlide(25)}
              />
            )}
          </main>
        </div>
      )}
    </div>
  );
}
