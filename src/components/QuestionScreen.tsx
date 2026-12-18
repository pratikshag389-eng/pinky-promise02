import { useCallback, useEffect, useRef, useState } from 'react';
import { CoquetteBowSvg, SparkleDoodle, StickerImage, WashiTape } from './Decorations';

interface QuestionScreenProps {
  noAttempts: number;
  onNoAttempt: (nextAttempt: number) => void;
  onYesClick: () => void;
}

interface BurstHeart {
  id: number;
  x: number;
  y: number;
  tx: string;
  ty: string;
  tr: string;
}

const FUNNY_MESSAGES = [
  'Oopsie! Wrong choice pookie 💗',
  'You really thought? 😭',
  'The audacity to click NO.',
  'Nope, not today bestie.',
  'Girl, your assignments are crying.',
  'That button has commitment issues.',
  'Try again, delulu queen.',
  "I'm protecting your academic future 🎀",
  'girlie, be so fr right now.',
  'that’s suspicious behaviour 👀',
  'the audacityyy 💅',
  "I'm literally begging you 🎀",
];

const ESCALATION_MESSAGES: Array<{ minAttempt: number; text: string }> = [
  { minAttempt: 11, text: 'At this point, just say YES 😭' },
  { minAttempt: 8, text: 'Even your laptop is disappointed.' },
  { minAttempt: 6, text: 'Your assignment submission date is approaching.' },
  { minAttempt: 4, text: 'POOKIE, THIS IS GETTING EMBARRASSING.' },
];

export function QuestionScreen({
  noAttempts,
  onNoAttempt,
  onYesClick,
}: QuestionScreenProps) {
  const arenaRef = useRef<HTMLDivElement | null>(null);
  const yesBtnRef = useRef<HTMLButtonElement | null>(null);
  const noBtnRef = useRef<HTMLButtonElement | null>(null);

  const [hasDodged, setHasDodged] = useState(false);
  const [noPos, setNoPos] = useState<{ x: number; y: number }>({ x: 0, y: 0 });
  const [isCardReacting, setIsCardReacting] = useState(false);
  const [burstHearts, setBurstHearts] = useState<BurstHeart[]>([]);
  const lastDodgeTimeRef = useRef(0);
  const reactTimeoutRef = useRef<number | null>(null);
  const heartIdRef = useRef(1);

  const spawnBurstHearts = useCallback((originX: number, originY: number) => {
    const newHearts: BurstHeart[] = Array.from({ length: 5 }, (_, idx) => {
      const id = heartIdRef.current++;
      const angle = (-Math.PI / 2) + (idx - 2) * 0.55;
      const dist = 34 + (idx % 2) * 22;
      return {
        id,
        x: originX,
        y: originY,
        tx: `${Math.round(Math.cos(angle) * dist)}px`,
        ty: `${Math.round(Math.sin(angle) * dist - 14)}px`,
        tr: `${(idx - 2) * 14}deg`,
      };
    });

    setBurstHearts((prev) => [...prev.slice(-15), ...newHearts]);
    window.setTimeout(() => {
      const ids = new Set(newHearts.map((h) => h.id));
      setBurstHearts((prev) => prev.filter((h) => !ids.has(h.id)));
    }, 760);
  }, []);

  const dodgeNoButton = useCallback(
    (pointerClientX?: number, pointerClientY?: number) => {
      const now = performance.now();
      if (now - lastDodgeTimeRef.current < 150) return;
      lastDodgeTimeRef.current = now;

      const arena = arenaRef.current;
      const yesBtn = yesBtnRef.current;
      const noBtn = noBtnRef.current;
      if (!arena || !yesBtn || !noBtn) return;

      const arenaRect = arena.getBoundingClientRect();
      const yesRect = yesBtn.getBoundingClientRect();
      const noRect = noBtn.getBoundingClientRect();

      const padding = 12;
      const maxX = Math.max(padding, arenaRect.width - noRect.width - padding);
      const maxY = Math.max(padding, arenaRect.height - noRect.height - padding);

      // Origin for burst hearts relative to arena
      const oldCenterX = noRect.left - arenaRect.left + noRect.width / 2;
      const oldCenterY = noRect.top - arenaRect.top + noRect.height / 2;
      spawnBurstHearts(oldCenterX, oldCenterY);

      // YES bounding box relative to arena (with generous safety margin)
      const yesMargin = 14;
      const centeredYesLeft = (arenaRect.width - yesRect.width) / 2 - yesMargin;
      const centeredYesRight = (arenaRect.width + yesRect.width) / 2 + yesMargin;
      const yesBox = {
        left: hasDodged
          ? yesRect.left - arenaRect.left - yesMargin
          : Math.min(yesRect.left - arenaRect.left - yesMargin, centeredYesLeft),
        right: hasDodged
          ? yesRect.right - arenaRect.left + yesMargin
          : Math.max(yesRect.right - arenaRect.left + yesMargin, centeredYesRight),
        top: yesRect.top - arenaRect.top - yesMargin,
        bottom: yesRect.bottom - arenaRect.top + yesMargin,
      };

      const ptrX =
        pointerClientX !== undefined
          ? pointerClientX - arenaRect.left
          : oldCenterX;
      const ptrY =
        pointerClientY !== undefined
          ? pointerClientY - arenaRect.top
          : oldCenterY;

      let bestCandidate: { x: number; y: number } | null = null;
      let fallbackCandidate: { x: number; y: number; score: number } | null = null;

      for (let i = 0; i < 50; i++) {
        const cx = padding + Math.random() * (maxX - padding);
        const cy = padding + Math.random() * (maxY - padding);

        const overlapsYes =
          cx < yesBox.right &&
          cx + noRect.width > yesBox.left &&
          cy < yesBox.bottom &&
          cy + noRect.height > yesBox.top;

        const centerX = cx + noRect.width / 2;
        const centerY = cy + noRect.height / 2;
        const distFromPointer = Math.hypot(centerX - ptrX, centerY - ptrY);
        const distFromOld = Math.hypot(centerX - oldCenterX, centerY - oldCenterY);

        if (!overlapsYes && distFromPointer > 95 && distFromOld > 75) {
          bestCandidate = { x: cx, y: cy };
          break;
        }

        if (!overlapsYes) {
          const score = distFromPointer + distFromOld * 0.6;
          if (!fallbackCandidate || score > fallbackCandidate.score) {
            fallbackCandidate = { x: cx, y: cy, score };
          }
        }
      }

      if (!bestCandidate && fallbackCandidate) {
        bestCandidate = { x: fallbackCandidate.x, y: fallbackCandidate.y };
      }

      // Deterministic corner fallback if arena is very tight
      if (!bestCandidate) {
        const corners = [
          { x: padding, y: padding },
          { x: maxX, y: padding },
          { x: padding, y: maxY },
          { x: maxX, y: maxY },
        ];
        bestCandidate = corners.reduce((furthest, corner) => {
          const dCorner = Math.hypot(corner.x - ptrX, corner.y - ptrY);
          const dFurthest = Math.hypot(furthest.x - ptrX, furthest.y - ptrY);
          return dCorner > dFurthest ? corner : furthest;
        }, corners[0]);
      }

      setHasDodged(true);
      setNoPos(bestCandidate);

      if (reactTimeoutRef.current !== null) {
        window.clearTimeout(reactTimeoutRef.current);
      }
      setIsCardReacting(false);
      window.requestAnimationFrame(() => {
        setIsCardReacting(true);
      });
      reactTimeoutRef.current = window.setTimeout(() => {
        setIsCardReacting(false);
      }, 340);

      onNoAttempt(noAttempts + 1);
    },
    [hasDodged, noAttempts, onNoAttempt, spawnBurstHearts]
  );

  useEffect(() => {
    return () => {
      if (reactTimeoutRef.current !== null) {
        window.clearTimeout(reactTimeoutRef.current);
      }
    };
  }, []);

  // Keep NO button clamped if viewport resizes after dodging
  useEffect(() => {
    if (!hasDodged) return;
    const handleResize = () => {
      const arena = arenaRef.current;
      const noBtn = noBtnRef.current;
      if (!arena || !noBtn) return;
      const arenaRect = arena.getBoundingClientRect();
      const noRect = noBtn.getBoundingClientRect();
      const padding = 12;
      const maxX = Math.max(padding, arenaRect.width - noRect.width - padding);
      const maxY = Math.max(padding, arenaRect.height - noRect.height - padding);
      setNoPos((prev) => ({
        x: Math.min(Math.max(padding, prev.x), maxX),
        y: Math.min(Math.max(padding, prev.y), maxY),
      }));
    };
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, [hasDodged]);

  // Proximity detector inside the arena on desktop mouse move
  const handleArenaPointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (e.pointerType !== 'mouse') return;
    const noBtn = noBtnRef.current;
    if (!noBtn) return;
    const noRect = noBtn.getBoundingClientRect();
    const centerX = noRect.left + noRect.width / 2;
    const centerY = noRect.top + noRect.height / 2;
    const dist = Math.hypot(e.clientX - centerX, e.clientY - centerY);

    const triggerRadius = Math.min(72 + noAttempts * 2, 96);
    if (dist < triggerRadius) {
      dodgeNoButton(e.clientX, e.clientY);
    }
  };

  // Pick funny message or escalating drama message
  const activeEscalation = ESCALATION_MESSAGES.find(
    (item) => noAttempts >= item.minAttempt
  );
  const funnyLine =
    noAttempts === 0
      ? 'Choose carefully, pookie. No wrong answers... well, actually one.'
      : activeEscalation && noAttempts % 2 === 0
      ? activeEscalation.text
      : FUNNY_MESSAGES[(noAttempts - 1) % FUNNY_MESSAGES.length];

  const yesScale = Math.min(1 + noAttempts * 0.035, 1.3);

  const eyebrowCopy =
    noAttempts === 0
      ? 'bestie, choose wisely'
      : noAttempts < 4
      ? 'excuse me???'
      : noAttempts < 8
      ? 'not you again 😭'
      : "I'm literally begging you 🎀";

  return (
    <section className="animate-screen-enter relative w-full max-w-2xl mx-auto px-4 py-4 sm:py-8">
      <div
        className={`${
          isCardReacting ? 'animate-card-react' : ''
        } relative rounded-[2rem] bg-white/95 border-2 border-[#F8BBD0] shadow-[0_24px_60px_-18px_rgba(255,105,164,0.3)] px-5 py-7 sm:px-10 sm:py-9`}
      >
        <WashiTape
          variant="lavender"
          className="absolute -top-3 left-8 -rotate-6"
        />
        <WashiTape
          variant="pink"
          className="absolute -top-3 right-10 rotate-6"
        />

        {/* Animated escalating warning sticker */}
        {noAttempts >= 4 && (
          <div
            key={`sticker-${Math.floor(noAttempts / 3)}`}
            className="animate-stamp-pop absolute -top-4 -right-2 sm:right-4 z-20 rounded-xl bg-[#FFD6E7] border-2 border-[#FF69A4] px-3 py-1.5 shadow-md pointer-events-none select-none"
          >
            <p className="text-[11px] sm:text-xs font-bold tracking-wide text-[#3D162B] whitespace-nowrap">
              {noAttempts >= 8
                ? 'ACADEMIC EMERGENCY 🚨'
                : 'SUSPICIOUS BEHAVIOUR 💅'}
            </p>
          </div>
        )}

        {/* Safe upper content zone (never covered by NO button) */}
        <div className="flex flex-col items-center text-center">
          <div className="flex items-center gap-2 text-xs sm:text-sm font-medium text-[#D83B7B] mb-2">
            <CoquetteBowSvg className="w-6 h-4 shrink-0" />
            <span>{eyebrowCopy}</span>
          </div>

          <h2 className="font-display font-bold text-2xl sm:text-4xl text-[#3D162B] leading-tight mb-3">
            One tiny little question...
          </h2>

          <p className="text-base sm:text-xl font-medium text-[#3D162B]/90 max-w-lg leading-relaxed mb-5">
            Will you promise to stop procrastinating and FINALLY complete your
            pending assignments today?
          </p>

          {/* Dynamic reaction strip & sad laptop sticker */}
          <div className="w-full min-h-[76px] flex flex-col sm:flex-row items-center justify-center gap-3 mb-5 px-3 py-2.5 rounded-2xl bg-[#FFF8F5] border border-[#FFD6E7]">
            {noAttempts >= 2 && (
              <StickerImage
                src="/src/assets/images/sad_assignment_laptop_1797530454075.jpg"
                alt="Cute sad pastel pink laptop waiting for assignments"
                fallbackLabel="Sad Laptop"
                className="w-14 h-14 sm:w-16 sm:h-16 shrink-0"
              />
            )}
            <div className="flex flex-col items-center sm:items-start text-center sm:text-left">
              <p
                aria-live="polite"
                className="text-sm sm:text-base font-semibold text-[#D83B7B] leading-snug"
              >
                {funnyLine}
              </p>
              {noAttempts > 0 && (
                <p className="mt-1 font-mono text-xs font-semibold text-[#704159] tabular-nums">
                  NO attempts: {noAttempts} 💀
                </p>
              )}
            </div>
          </div>
        </div>

        {/* Dedicated interactive arena inside the card */}
        <div
          ref={arenaRef}
          onPointerMove={handleArenaPointerMove}
          className="relative w-full h-[250px] sm:h-[270px] rounded-2xl bg-[#FFF8F5]/95 border border-dashed border-[#F8BBD0] overflow-hidden flex items-center justify-center p-4"
        >
          {/* Decorative corner sparkles inside arena */}
          <SparkleDoodle className="w-4 h-4 text-[#F8BBD0] absolute top-3 left-3 pointer-events-none" />
          <SparkleDoodle className="w-4 h-4 text-[#E8DDF8] absolute bottom-3 right-3 pointer-events-none" />

          {/* Burst hearts spawned from failed NO attempts */}
          {burstHearts.map((heart) => (
            <span
              key={heart.id}
              aria-hidden="true"
              className="animate-burst-heart absolute pointer-events-none text-[#FF69A4] z-20"
              style={
                {
                  left: heart.x,
                  top: heart.y,
                  '--tx': heart.tx,
                  '--ty': heart.ty,
                  '--tr': heart.tr,
                } as React.CSSProperties
              }
            >
              💗
            </span>
          ))}

          {/* Layout wrapper: centered side-by-side initially; YES stays anchored safely when NO roams */}
          <div className="flex flex-wrap items-center justify-center gap-4 sm:gap-6 z-10">
            <button
              ref={yesBtnRef}
              type="button"
              onClick={onYesClick}
              style={{
                transform: `scale(${yesScale})`,
              }}
              className="animate-yes-pulse inline-flex items-center justify-center rounded-full bg-gradient-to-r from-[#FF69A4] to-[#FF85B8] px-7 py-3.5 text-sm sm:text-base font-bold text-white shadow-[0_12px_26px_-6px_rgba(255,105,164,0.55)] transition-transform duration-200 hover:brightness-105 active:scale-95 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#FF69A4] whitespace-nowrap cursor-pointer z-10"
            >
              YES, MY QUEEN 💗
            </button>

            {!hasDodged && (
              <button
                ref={noBtnRef}
                type="button"
                onMouseEnter={(e) => dodgeNoButton(e.clientX, e.clientY)}
                onPointerDown={(e) => {
                  e.preventDefault();
                  dodgeNoButton(e.clientX, e.clientY);
                }}
                onClick={(e) => {
                  e.preventDefault();
                  dodgeNoButton(e.clientX, e.clientY);
                }}
                className="inline-flex items-center justify-center rounded-full bg-[#E8DDF8] hover:bg-[#FFD6E7] border-2 border-[#D6C3F0] px-6 py-3.5 text-sm sm:text-base font-semibold text-[#3D162B] shadow-sm transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#D83B7B] whitespace-nowrap cursor-pointer select-none"
              >
                NO, I&apos;M LAZY 😭
              </button>
            )}
          </div>

          {/* Floating evasive NO button once first dodge triggers */}
          {hasDodged && (
            <button
              ref={noBtnRef}
              type="button"
              onMouseEnter={(e) => dodgeNoButton(e.clientX, e.clientY)}
              onPointerDown={(e) => {
                e.preventDefault();
                dodgeNoButton(e.clientX, e.clientY);
              }}
              onClick={(e) => {
                e.preventDefault();
                dodgeNoButton(e.clientX, e.clientY);
              }}
              style={{
                transform: `translate3d(${noPos.x}px, ${noPos.y}px, 0)`,
                transition: 'transform 220ms cubic-bezier(0.22, 1, 0.36, 1)',
              }}
              className="absolute top-0 left-0 z-20 inline-flex items-center justify-center rounded-full bg-[#E8DDF8] border-2 border-[#D6C3F0] px-5 py-3 text-xs sm:text-sm font-semibold text-[#3D162B] shadow-md focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#D83B7B] whitespace-nowrap cursor-pointer select-none"
            >
              <span key={noAttempts} className="animate-no-wiggle inline-block">
                NO, I&apos;M LAZY 😭
              </span>
            </button>
          )}
        </div>
      </div>
    </section>
  );
}
