import { useState } from 'react';
import { ConfettiShower } from './ConfettiShower';
import { CoquetteBowSvg, SparkleDoodle, StickerImage, WashiTape } from './Decorations';

interface CelebrationScreenProps {
  noAttempts: number;
  onFinalPromise: () => void;
  onReplay: () => void;
}

export function CelebrationScreen({
  noAttempts,
  onFinalPromise,
  onReplay,
}: CelebrationScreenProps) {
  const [finalAccepted, setFinalAccepted] = useState(false);
  const [burstKey, setBurstKey] = useState(1);

  const handleAccept = () => {
    setFinalAccepted(true);
    setBurstKey((k) => k + 1);
    onFinalPromise();
  };

  const todayFormatted = new Date().toLocaleDateString('en-US', {
    month: 'short',
    day: 'numeric',
    year: 'numeric',
  });

  return (
    <section className="animate-screen-enter relative w-full max-w-2xl mx-auto px-4 py-4 sm:py-8">
      <ConfettiShower burstKey={burstKey} />

      <div className="relative rounded-[2rem] bg-white/95 border-2 border-[#F8BBD0] shadow-[0_24px_60px_-18px_rgba(255,105,164,0.32)] px-5 py-8 sm:px-10 sm:py-10">
        <WashiTape
          variant="pink"
          className="absolute -top-3 left-8 -rotate-12"
        />
        <WashiTape
          variant="lavender"
          className="absolute -top-3 right-8 rotate-12"
        />

        {/* Hero Celebration Header */}
        <div className="flex flex-col items-center text-center mb-7">
          <div className="relative mb-4">
            <div className="animate-gentle-bob">
              <StickerImage
                src="/src/assets/images/pinky_promise_seal_1797530456516.jpg"
                alt="Pinky promise heart wax seal and satin ribbon sticker"
                fallbackLabel="Pinky Promise Seal"
                className="w-24 h-24 sm:w-28 sm:h-28"
              />
            </div>
            <SparkleDoodle className="w-5 h-5 text-[#FF69A4] absolute -top-2 -right-3" />
            <SparkleDoodle className="w-4 h-4 text-[#C4A7E7] absolute bottom-0 -left-3" />
          </div>

          <h2 className="font-display font-bold text-3xl sm:text-4xl text-[#3D162B] leading-tight mb-2.5">
            YAYYYYY! SHE CHOSE PRODUCTIVITY! 💗
          </h2>

          <p className="text-base sm:text-lg text-[#704159] max-w-md">
            Your future self is officially proud of you, pookie.
          </p>
        </div>

        {/* Official Pinky Promise Certificate */}
        <div className="relative rounded-2xl bg-[#FFF8F5] border-2 border-[#F8BBD0] p-6 sm:p-8 shadow-inner mb-7">
          <div className="flex items-center justify-center gap-2 mb-3">
            <CoquetteBowSvg className="w-9 h-6" />
          </div>

          <h3 className="font-display font-bold text-lg sm:text-xl tracking-wide text-center text-[#D83B7B] mb-4">
            OFFICIAL PINKY PROMISE CERTIFICATE
          </h3>

          <p className="text-center text-sm sm:text-base text-[#3D162B] leading-relaxed max-w-lg mx-auto mb-6">
            This certifies that the owner of this device has promised to stop
            procrastinating and attempt to complete their pending assignments.
          </p>

          <div className="pt-4 border-t border-dashed border-[#F8BBD0] flex flex-col sm:flex-row items-center justify-between gap-3 text-xs sm:text-sm text-[#704159]">
            <div className="text-center sm:text-left">
              <span className="block text-[11px] uppercase tracking-wider text-[#704159]/75">
                Signed
              </span>
              <span className="font-display italic font-semibold text-base text-[#3D162B]">
                The Productivity Police 💅
              </span>
            </div>

            <div className="text-center sm:text-right font-mono text-xs tabular-nums text-[#704159]/90">
              <div>{todayFormatted}</div>
              <div>
                {noAttempts === 0
                  ? 'Zero hesitation 🎀'
                  : `After ${noAttempts} sneaky NO ${
                      noAttempts === 1 ? 'attempt' : 'attempts'
                    }`}
              </div>
            </div>
          </div>
        </div>

        {/* Final Action / Reveal */}
        <div className="flex flex-col items-center text-center gap-4">
          {!finalAccepted ? (
            <button
              type="button"
              onClick={handleAccept}
              className="animate-yes-pulse inline-flex items-center justify-center rounded-full bg-gradient-to-r from-[#FF69A4] to-[#FF85B8] px-8 py-4 text-base font-bold text-white shadow-[0_12px_28px_-6px_rgba(255,105,164,0.55)] transition-transform duration-200 hover:scale-[1.04] active:scale-[0.98] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#FF69A4] whitespace-nowrap cursor-pointer"
            >
              OKAY, I&apos;LL TRY MY BEST 🎀
            </button>
          ) : (
            <div className="animate-screen-enter w-full rounded-2xl bg-[#FFD6E7]/45 border border-[#FF69A4]/50 px-5 py-4 text-center">
              <p className="text-sm sm:text-base font-semibold text-[#3D162B] leading-relaxed">
                Good luck, pookie. Your assignments are waiting. No pressure...
                but also YES PRESSURE. 💗
              </p>
            </div>
          )}

          <button
            type="button"
            onClick={onReplay}
            className="text-xs sm:text-sm font-medium text-[#704159] hover:text-[#D83B7B] underline underline-offset-4 transition-colors cursor-pointer py-1 px-2"
          >
            Replay the promise
          </button>
        </div>
      </div>
    </section>
  );
}
