import { useState } from 'react';

export function CoquetteBowSvg({ className = 'w-12 h-8' }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 120 76"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      <path
        d="M57 36C44 18 16 8 10 25C5 39 29 48 55 39Z"
        fill="#FFD6E7"
        stroke="#FF69A4"
        strokeWidth="2.5"
        strokeLinejoin="round"
      />
      <path
        d="M63 36C76 18 104 8 110 25C115 39 91 48 65 39Z"
        fill="#FFD6E7"
        stroke="#FF69A4"
        strokeWidth="2.5"
        strokeLinejoin="round"
      />
      <path
        d="M54 41C44 53 31 64 21 69C27 61 32 52 46 39"
        fill="#F8BBD0"
        stroke="#FF69A4"
        strokeWidth="2.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M66 41C76 53 89 64 99 69C93 61 88 52 74 39"
        fill="#F8BBD0"
        stroke="#FF69A4"
        strokeWidth="2.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <rect
        x="51"
        y="29"
        width="18"
        height="15"
        rx="7.5"
        fill="#FF69A4"
        stroke="#D83B7B"
        strokeWidth="2"
      />
    </svg>
  );
}

export function SparkleDoodle({ className = 'w-5 h-5' }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      <path
        d="M12 2L14.2 9.8L22 12L14.2 14.2L12 22L9.8 14.2L2 12L9.8 9.8L12 2Z"
        fill="currentColor"
      />
    </svg>
  );
}

export function WashiTape({
  className = '',
  variant = 'pink',
}: {
  className?: string;
  variant?: 'pink' | 'lavender';
}) {
  const bg =
    variant === 'pink'
      ? 'bg-[#FFD6E7]/85 border-[#F8BBD0]'
      : 'bg-[#E8DDF8]/85 border-[#D6C3F0]';
  return (
    <div
      aria-hidden="true"
      className={`h-6 w-20 border ${bg} shadow-xs backdrop-blur-[1px] pointer-events-none ${className}`}
      style={{
        clipPath:
          'polygon(4% 0%, 96% 2%, 100% 25%, 97% 52%, 100% 80%, 95% 100%, 3% 98%, 0% 74%, 4% 45%, 0% 18%)',
      }}
    />
  );
}

interface StickerImageProps {
  src: string;
  alt: string;
  fallbackLabel: string;
  className?: string;
}

export function StickerImage({
  src,
  alt,
  fallbackLabel,
  className = 'w-28 h-28',
}: StickerImageProps) {
  const [failed, setFailed] = useState(false);

  if (failed) {
    return (
      <div
        className={`flex flex-col items-center justify-center rounded-2xl bg-[#FFF8F5] border-2 border-[#F8BBD0] p-3 text-center shadow-sm ${className}`}
      >
        <CoquetteBowSvg className="w-12 h-8 mb-1" />
        <span className="text-xs font-medium text-[#704159]">{fallbackLabel}</span>
      </div>
    );
  }

  return (
    <div
      className={`relative rounded-2xl bg-[#FFF8F5] p-1.5 border border-[#F8BBD0]/70 shadow-sm ${className}`}
    >
      <img
        src={src}
        alt={alt}
        referrerPolicy="no-referrer"
        onError={() => setFailed(true)}
        className="w-full h-full object-contain rounded-xl mix-blend-multiply select-none pointer-events-none"
      />
    </div>
  );
}

const FLOATING_ITEMS = [
  { id: 1, left: '6%', delay: '0s', baseDuration: 15, size: 18, type: 'heart', drift: '20px', rot: '18deg' },
  { id: 2, left: '14%', delay: '3s', baseDuration: 18, size: 14, type: 'sparkle', drift: '-16px', rot: '-24deg' },
  { id: 3, left: '24%', delay: '7s', baseDuration: 14, size: 16, type: 'heart', drift: '22px', rot: '12deg' },
  { id: 4, left: '36%', delay: '1.5s', baseDuration: 19, size: 15, type: 'bow', drift: '-18px', rot: '-14deg' },
  { id: 5, left: '52%', delay: '5s', baseDuration: 16, size: 13, type: 'sparkle', drift: '14px', rot: '30deg' },
  { id: 6, left: '67%', delay: '2s', baseDuration: 17, size: 18, type: 'heart', drift: '-20px', rot: '-20deg' },
  { id: 7, left: '78%', delay: '8s', baseDuration: 13.5, size: 15, type: 'heart', drift: '16px', rot: '15deg' },
  { id: 8, left: '88%', delay: '4s', baseDuration: 16.5, size: 16, type: 'bow', drift: '-14px', rot: '-18deg' },
  { id: 9, left: '94%', delay: '6s', baseDuration: 14.5, size: 13, type: 'sparkle', drift: '-22px', rot: '22deg' },
];

export function FloatingBackdrop({ speedMultiplier = 1 }: { speedMultiplier?: number }) {
  return (
    <div
      aria-hidden="true"
      className="fixed inset-0 overflow-hidden pointer-events-none z-0"
    >
      {FLOATING_ITEMS.map((item) => {
        const durationSec = Math.max(4.5, item.baseDuration / speedMultiplier);
        return (
          <div
            key={item.id}
            className="animate-float-up absolute bottom-[-40px] text-[#FF69A4]/45"
            style={
              {
                left: item.left,
                animationDelay: item.delay,
                '--duration': `${durationSec}s`,
                '--drift-x': item.drift,
                '--rot': item.rot,
              } as React.CSSProperties
            }
          >
            {item.type === 'heart' && (
              <svg width={item.size} height={item.size} viewBox="0 0 24 24" fill="currentColor">
                <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z" />
              </svg>
            )}
            {item.type === 'sparkle' && (
              <SparkleDoodle className="w-4 h-4 text-[#F8BBD0]" />
            )}
            {item.type === 'bow' && (
              <CoquetteBowSvg className="w-7 h-5 opacity-75" />
            )}
          </div>
        );
      })}
    </div>
  );
}
