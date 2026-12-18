import { useState } from 'react';
import { Volume2, VolumeX } from 'lucide-react';
import { CelebrationScreen } from './components/CelebrationScreen';
import { CursorSparkles } from './components/CursorSparkles';
import { CoquetteBowSvg, FloatingBackdrop } from './components/Decorations';
import { LandingScreen } from './components/LandingScreen';
import { ProcrastinationDetector } from './components/ProcrastinationDetector';
import { QuestionScreen } from './components/QuestionScreen';
import {
  playCelebrationChime,
  playDodgeSound,
  playPopSound,
} from './utils/sound';

type ScreenStage = 'LANDING' | 'QUESTION' | 'CELEBRATION';

export default function App() {
  const [stage, setStage] = useState<ScreenStage>('LANDING');
  const [noAttempts, setNoAttempts] = useState(0);
  const [soundEnabled, setSoundEnabled] = useState(false);
  const [detectorOpen, setDetectorOpen] = useState(false);

  const handleToggleSound = () => {
    const next = !soundEnabled;
    setSoundEnabled(next);
    if (next) {
      playPopSound(true);
    }
  };

  const handleStart = () => {
    playPopSound(soundEnabled);
    setStage('QUESTION');
  };

  const handleNoAttempt = (nextAttempt: number) => {
    setNoAttempts(nextAttempt);
    playDodgeSound(soundEnabled, nextAttempt);
  };

  const handleYesClick = () => {
    playCelebrationChime(soundEnabled);
    setStage('CELEBRATION');
  };

  const handleFinalPromise = () => {
    playCelebrationChime(soundEnabled);
  };

  const handleReplay = () => {
    playPopSound(soundEnabled);
    setNoAttempts(0);
    setStage('LANDING');
  };

  const handleOpenDetector = () => {
    playPopSound(soundEnabled);
    setDetectorOpen(true);
  };

  // Background hearts gently speed up as ragebait chaos escalates
  const backdropSpeed =
    stage === 'QUESTION' ? Math.min(1 + noAttempts * 0.16, 2.8) : 1;

  return (
    <div className="scrapbook-bg min-h-screen flex flex-col justify-between relative selection:bg-[#FFD6E7] selection:text-[#3D162B]">
      <FloatingBackdrop speedMultiplier={backdropSpeed} />
      <CursorSparkles />

      {/* Clean single-row top bar */}
      <header className="relative z-20 w-full max-w-5xl mx-auto px-5 py-4 flex items-center justify-between gap-4">
        <button
          type="button"
          onClick={handleReplay}
          className="font-display font-bold text-lg sm:text-xl tracking-tight text-[#3D162B] hover:text-[#D83B7B] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
        >
          The Pinky Promise 🎀
        </button>

        <nav className="hidden sm:flex items-center gap-6 text-xs font-medium text-[#704159]">
          <span className={stage === 'LANDING' ? 'text-[#D83B7B] font-semibold' : ''}>
            01. The Talk
          </span>
          <span aria-hidden="true">·</span>
          <span className={stage === 'QUESTION' ? 'text-[#D83B7B] font-semibold' : ''}>
            02. The Promise
          </span>
          <span aria-hidden="true">·</span>
          <span className={stage === 'CELEBRATION' ? 'text-[#D83B7B] font-semibold' : ''}>
            03. Certificate
          </span>
        </nav>

        <button
          type="button"
          onClick={handleToggleSound}
          aria-pressed={soundEnabled}
          aria-label={soundEnabled ? 'Mute sound effects' : 'Enable sound effects'}
          className="inline-flex items-center gap-1.5 rounded-full bg-white/85 border border-[#F8BBD0] px-3.5 py-1.5 text-xs font-medium text-[#3D162B] hover:bg-[#FFD6E7]/60 transition-colors whitespace-nowrap shrink-0 cursor-pointer shadow-xs"
        >
          {soundEnabled ? (
            <Volume2 className="w-3.5 h-3.5 text-[#FF69A4]" />
          ) : (
            <VolumeX className="w-3.5 h-3.5 text-[#704159]" />
          )}
          <span>{soundEnabled ? 'Sound On' : 'Sound Off'}</span>
        </button>
      </header>

      {/* Main Centered Experience */}
      <main className="relative z-10 flex-1 flex items-center justify-center py-2">
        {stage === 'LANDING' && <LandingScreen onStart={handleStart} />}
        {stage === 'QUESTION' && (
          <QuestionScreen
            noAttempts={noAttempts}
            onNoAttempt={handleNoAttempt}
            onYesClick={handleYesClick}
          />
        )}
        {stage === 'CELEBRATION' && (
          <CelebrationScreen
            noAttempts={noAttempts}
            onFinalPromise={handleFinalPromise}
            onReplay={handleReplay}
          />
        )}
      </main>

      {/* Floating Procrastination Detector Button */}
      <button
        type="button"
        onClick={handleOpenDetector}
        className="fixed bottom-4 right-4 sm:bottom-6 sm:right-6 z-30 inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-[#FF69A4] to-[#FF85B8] border-2 border-white px-4 py-2.5 sm:px-5 sm:py-3 text-xs sm:text-sm font-bold text-white shadow-[0_12px_28px_-6px_rgba(255,105,164,0.6)] transition-transform duration-200 hover:scale-[1.05] active:scale-[0.97] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#FF69A4] whitespace-nowrap cursor-pointer"
      >
        <CoquetteBowSvg className="w-5 h-3.5 shrink-0" />
        <span>Check my productivity 💗</span>
      </button>

      {/* The Procrastination Detector Popup */}
      <ProcrastinationDetector
        isOpen={detectorOpen}
        soundEnabled={soundEnabled}
        onClose={() => setDetectorOpen(false)}
      />

      {/* Quiet Humorous Footer */}
      <footer className="relative z-10 w-full px-4 pt-5 pb-16 sm:pb-6 text-center text-xs sm:text-sm text-[#704159]/85">
        Made with love, glitter and academic pressure.
      </footer>
    </div>
  );
}
