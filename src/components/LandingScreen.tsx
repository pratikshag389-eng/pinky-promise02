import { CoquetteBowSvg, SparkleDoodle, StickerImage, WashiTape } from './Decorations';

interface LandingScreenProps {
  onStart: () => void;
}

export function LandingScreen({ onStart }: LandingScreenProps) {
  return (
    <section className="animate-screen-enter relative w-full max-w-2xl mx-auto px-4 py-6 sm:py-10">
      <div className="relative rounded-[2rem] bg-white/95 border-2 border-[#F8BBD0] shadow-[0_24px_60px_-18px_rgba(255,105,164,0.28)] px-6 py-10 sm:px-12 sm:py-12">
        {/* Washi tape scrapbook corners */}
        <WashiTape
          variant="pink"
          className="absolute -top-3 left-8 -rotate-12"
        />
        <WashiTape
          variant="lavender"
          className="absolute -top-3 right-8 rotate-12"
        />

        {/* Top sticker + handwritten note */}
        <div className="flex flex-col items-center text-center">
          <div className="relative mb-5">
            <div className="animate-gentle-bob">
              <StickerImage
                src="/src/assets/images/coquette_ribbon_bow_1797530455300.jpg"
                alt="Pastel pink satin coquette ribbon bow sticker"
                fallbackLabel="Coquette Bow"
                className="w-28 h-28 sm:w-32 sm:h-32"
              />
            </div>
            <SparkleDoodle className="w-5 h-5 text-[#FF69A4] absolute -top-2 -right-3 opacity-80" />
            <SparkleDoodle className="w-4 h-4 text-[#C4A7E7] absolute bottom-1 -left-4 opacity-90" />
          </div>

          <p className="font-display italic text-base sm:text-lg text-[#D83B7B] mb-2">
            hiii pookieee 💗
          </p>

          <h1 className="font-display font-bold text-4xl sm:text-5xl tracking-tight text-[#3D162B] leading-[1.12] mb-4">
            HEY POOKIE! 🎀
          </h1>

          <p className="text-base sm:text-lg text-[#704159] max-w-md leading-relaxed mb-8">
            Before you continue scrolling through Pinterest and pretending to be
            productive... we need to talk.
          </p>

          {/* Primary CTA */}
          <button
            type="button"
            onClick={onStart}
            className="animate-yes-pulse group relative inline-flex items-center justify-center gap-2.5 rounded-full bg-gradient-to-r from-[#FF69A4] to-[#FF85B8] px-8 py-4 text-base sm:text-lg font-semibold text-white shadow-[0_12px_28px_-6px_rgba(255,105,164,0.55)] transition-transform duration-200 hover:scale-[1.04] active:scale-[0.98] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#FF69A4] whitespace-nowrap cursor-pointer"
          >
            <span>OKAY, TELL ME 💗</span>
          </button>

          {/* Scrapbook margin note */}
          <div className="mt-8 pt-5 border-t border-[#FFD6E7] w-full max-w-sm flex items-center justify-center gap-2 text-xs sm:text-sm text-[#704159]/85">
            <CoquetteBowSvg className="w-6 h-4 shrink-0" />
            <span>Beauty and the Bug · Special Productivity Edition</span>
          </div>
        </div>
      </div>
    </section>
  );
}
