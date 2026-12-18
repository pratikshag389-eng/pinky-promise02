import { useEffect, useState } from 'react';
import { RotateCcw, X } from 'lucide-react';
import { CoquetteBowSvg, SparkleDoodle, WashiTape } from './Decorations';
import { playDodgeSound, playPopSound } from '../utils/sound';

type DetectorOptionId = 'delulu' | 'scrolling' | 'left_chat';

interface DetectorOption {
  id: DetectorOptionId;
  label: string;
  response: string;
  meterScale: number;
  meterPercentLabel: string;
  meterTag: string;
  barGradient: string;
  badgeEmoji: string;
}

const DETECTOR_OPTIONS: DetectorOption[] = [
  {
    id: 'delulu',
    label: 'Extremely productive (delulu edition) 💅',
    response: 'The confidence is LOUD. The evidence is missing. 🎀',
    meterScale: 0.96,
    meterPercentLabel: '96% Delulu',
    meterTag: 'Evidence found: 4%',
    barGradient: 'from-[#FF69A4] via-[#FF85B8] to-[#C4A7E7]',
    badgeEmoji: '💅',
  },
  {
    id: 'scrolling',
    label: 'I tried... does scrolling count? 😭',
    response: "At least you're self-aware, pookie.",
    meterScale: 0.36,
    meterPercentLabel: '36% Effort',
    meterTag: 'Thumb cardio: Gold medal',
    barGradient: 'from-[#F8BBD0] to-[#FF69A4]',
    badgeEmoji: '😭',
  },
  {
    id: 'left_chat',
    label: 'Productivity left the chat 💀',
    response: 'Girl, even your assignments have filed a missing person report.',
    meterScale: 0.06,
    meterPercentLabel: '6% Online',
    meterTag: 'Emergency matcha needed',
    barGradient: 'from-[#E8DDF8] to-[#F8BBD0]',
    badgeEmoji: '💀',
  },
];

interface ProcrastinationDetectorProps {
  isOpen: boolean;
  soundEnabled: boolean;
  onClose: () => void;
}

export function ProcrastinationDetector({
  isOpen,
  soundEnabled,
  onClose,
}: ProcrastinationDetectorProps) {
  const [selectedId, setSelectedId] = useState<DetectorOptionId | null>(null);
  const [reactKey, setReactKey] = useState(0);

  useEffect(() => {
    if (!isOpen) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const selectedOption =
    DETECTOR_OPTIONS.find((opt) => opt.id === selectedId) ?? null;

  const handleSelect = (option: DetectorOption) => {
    setSelectedId(option.id);
    setReactKey((k) => k + 1);
    if (option.id === 'left_chat') {
      playDodgeSound(soundEnabled, 3);
    } else {
      playPopSound(soundEnabled);
    }
  };

  const handleTryAgain = () => {
    playPopSound(soundEnabled);
    setSelectedId(null);
  };

  const meterScale = selectedOption ? selectedOption.meterScale : 0.08;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#3D162B]/30 backdrop-blur-[3px]"
      onClick={(e) => {
        if (e.target === e.currentTarget) {
          onClose();
        }
      }}
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="procrastination-detector-title"
        className="animate-screen-enter relative w-full max-w-lg rounded-[2rem] bg-[#FFF8F5] border-2 border-[#F8BBD0] shadow-[0_28px_70px_-16px_rgba(255,105,164,0.45)] px-6 py-7 sm:px-8 sm:py-8"
      >
        <WashiTape
          variant="pink"
          className="absolute -top-3 left-8 -rotate-12"
        />
        <WashiTape
          variant="lavender"
          className="absolute -top-3 right-14 rotate-12"
        />

        {/* Close Button */}
        <button
          type="button"
          onClick={onClose}
          aria-label="Close Procrastination Detector"
          className="absolute top-4 right-4 inline-flex items-center justify-center w-9 h-9 rounded-full bg-white border border-[#F8BBD0] text-[#704159] hover:bg-[#FFD6E7] hover:text-[#3D162B] transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#FF69A4]"
        >
          <X className="w-4 h-4" />
        </button>

        {/* Header */}
        <div className="flex flex-col items-center text-center mb-5 pr-4 pl-4">
          <div className="relative flex items-center gap-2 text-xs font-semibold tracking-wide text-[#D83B7B] mb-2">
            <CoquetteBowSvg className="w-6 h-4 shrink-0" />
            <span>THE PROCRASTINATION DETECTOR 💀🎀</span>
            <SparkleDoodle className="w-4 h-4 text-[#FF69A4]" />
          </div>

          <h2
            id="procrastination-detector-title"
            className="font-display font-bold text-2xl sm:text-[1.75rem] text-[#3D162B] leading-snug"
          >
            Pookie, how productive have you actually been today?
          </h2>
        </div>

        {/* Animated Productivity Meter */}
        <div className="rounded-2xl bg-white border border-[#FFD6E7] p-4 mb-5 shadow-xs">
          <div className="flex items-center justify-between gap-2 text-xs font-medium text-[#704159] mb-2">
            <span className="font-semibold text-[#3D162B]">
              Official Productivity Meter
            </span>
            <span className="font-mono tabular-nums text-[#D83B7B] font-semibold">
              {selectedOption
                ? `${selectedOption.meterPercentLabel} · ${selectedOption.meterTag}`
                : 'Awaiting confession...'}
            </span>
          </div>

          <div
            className="relative h-5 w-full rounded-full bg-[#FFD6E7]/50 border border-[#F8BBD0]/80 overflow-hidden"
            role="progressbar"
            aria-valuenow={Math.round(meterScale * 100)}
            aria-valuemin={0}
            aria-valuemax={100}
            aria-label="Productivity meter"
          >
            <div
              className={`h-full w-full origin-left rounded-full bg-gradient-to-r ${
                selectedOption
                  ? selectedOption.barGradient
                  : 'from-[#F8BBD0] to-[#E8DDF8]'
              } transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)]`}
              style={{
                transform: `scaleX(${meterScale})`,
              }}
            />
          </div>

          <div className="flex justify-between text-[11px] text-[#704159]/80 mt-1.5 font-medium">
            <span>Nap queen 🎀</span>
            <span>Suspiciously locked in ✨</span>
          </div>
        </div>

        {/* Options or Funny Verdict */}
        {!selectedOption ? (
          <div className="flex flex-col gap-3">
            {DETECTOR_OPTIONS.map((option) => (
              <button
                key={option.id}
                type="button"
                onClick={() => handleSelect(option)}
                className="group w-full text-left rounded-2xl bg-white hover:bg-[#FFD6E7]/55 border-2 border-[#F8BBD0] hover:border-[#FF69A4] px-4 py-3.5 text-sm sm:text-base font-semibold text-[#3D162B] shadow-xs transition-all duration-150 hover:-translate-y-0.5 active:translate-y-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#FF69A4] flex items-center justify-between gap-3 cursor-pointer"
              >
                <span>{option.label}</span>
                <SparkleDoodle className="w-4 h-4 text-[#FF69A4] opacity-0 group-hover:opacity-100 transition-opacity shrink-0" />
              </button>
            ))}
          </div>
        ) : (
          <div
            key={reactKey}
            className="animate-screen-enter rounded-2xl bg-white border-2 border-[#FF69A4]/60 p-5 text-center shadow-sm"
          >
            <div className="inline-flex items-center justify-center w-12 h-12 rounded-full bg-[#FFD6E7]/70 text-2xl mb-3">
              {selectedOption.badgeEmoji}
            </div>
            <p className="text-xs font-medium text-[#704159] mb-1">
              You picked: {selectedOption.label}
            </p>
            <p className="font-display font-bold text-lg sm:text-xl text-[#D83B7B] leading-snug mb-5">
              &ldquo;{selectedOption.response}&rdquo;
            </p>

            <div className="flex flex-wrap items-center justify-center gap-3">
              <button
                type="button"
                onClick={handleTryAgain}
                className="inline-flex items-center justify-center gap-2 rounded-full bg-gradient-to-r from-[#FF69A4] to-[#FF85B8] px-6 py-2.5 text-sm font-bold text-white shadow-[0_10px_22px_-6px_rgba(255,105,164,0.55)] transition-transform duration-150 hover:scale-[1.03] active:scale-[0.98] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#FF69A4] cursor-pointer whitespace-nowrap"
              >
                <RotateCcw className="w-4 h-4" />
                <span>Try Again</span>
              </button>

              <button
                type="button"
                onClick={onClose}
                className="inline-flex items-center justify-center rounded-full bg-[#E8DDF8] hover:bg-[#FFD6E7] border border-[#D6C3F0] px-5 py-2.5 text-sm font-semibold text-[#3D162B] transition-colors cursor-pointer whitespace-nowrap"
              >
                Back to Pinky Promise 🎀
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
