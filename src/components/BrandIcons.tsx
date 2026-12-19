import type { SVGProps } from 'react';

export function WhatsAppIcon({ className = 'w-5 h-5', ...props }: SVGProps<SVGSVGElement>) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="currentColor"
      aria-hidden="true"
      className={className}
      {...props}
    >
      <path d="M12.031 2C6.51 2 2.018 6.492 2.018 12.014c0 1.766.461 3.49 1.337 5.012L2 22l5.106-1.339a9.97 9.97 0 0 0 4.925 1.298h.004c5.52 0 10.013-4.492 10.015-10.013A9.95 9.95 0 0 0 19.12 4.93 9.95 9.95 0 0 0 12.031 2Zm5.829 14.234c-.246.692-1.44 1.324-1.992 1.404-.51.076-1.155.108-1.863-.117-.429-.136-.979-.319-1.682-.622-2.96-1.278-4.892-4.267-5.04-4.464-.148-.197-1.202-1.601-1.202-3.054 0-1.453.76-2.167 1.031-2.463.271-.296.591-.37.788-.37.197 0 .394.002.566.01.182.009.426-.069.666.508.246.591.838 2.044.912 2.192.074.148.123.32.025.517-.099.197-.148.32-.296.493-.148.172-.311.385-.444.517-.148.148-.302.308-.13.604.172.296.766 1.264 1.645 2.048 1.131 1.009 2.084 1.322 2.38 1.47.296.148.468.123.64-.074.172-.197.739-.862.936-1.158.197-.296.394-.246.665-.148.271.099 1.724.813 2.02.961.296.148.493.222.567.345.074.123.074.714-.172 1.406Z" />
    </svg>
  );
}

export function InstagramIcon({ className = 'w-5 h-5', ...props }: SVGProps<SVGSVGElement>) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.75"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      className={className}
      {...props}
    >
      <rect x="2.5" y="2.5" width="19" height="19" rx="5.2" />
      <circle cx="12" cy="12" r="4.2" />
      <circle cx="17.4" cy="6.6" r="1" fill="currentColor" stroke="none" />
    </svg>
  );
}

export function AssistantChatIcon({
  className = 'w-7 h-7 text-[#D9B253] transition-colors duration-200',
  ...props
}: SVGProps<SVGSVGElement>) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.65"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      className={className}
      {...props}
    >
      <path d="M12 2.75C6.89 2.75 2.75 6.66 2.75 11.48c0 1.82.6 3.51 1.62 4.91l-.96 3.86 4.02-.95c1.38.67 2.94 1.05 4.57 1.05 5.11 0 9.25-3.91 9.25-8.87S17.11 2.75 12 2.75Z" />
      <circle cx="9.1" cy="11.5" r="2.15" />
      <circle cx="14.9" cy="11.5" r="2.15" />
      <path d="M11.25 11.4c.4-.45 1.1-.45 1.5 0" />
    </svg>
  );
}

export function GoogleStarIcon({ className = 'w-5 h-5', ...props }: SVGProps<SVGSVGElement>) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.75"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      className={className}
      {...props}
    >
      <path d="M12 3.2 14.7 8.7l6.1.9-4.4 4.3 1 6.1-5.4-2.9-5.4 2.9 1-6.1-4.4-4.3 6.1-.9L12 3.2Z" />
    </svg>
  );
}

export function MoonIcon({ className = 'w-5 h-5', ...props }: SVGProps<SVGSVGElement>) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.75"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      className={className}
      {...props}
    >
      <path d="M20.4 14.8A8.5 8.5 0 1 1 9.2 3.6a6.8 6.8 0 0 0 11.2 11.2Z" />
    </svg>
  );
}

export function SunIcon({ className = 'w-5 h-5', ...props }: SVGProps<SVGSVGElement>) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.75"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      className={className}
      {...props}
    >
      <circle cx="12" cy="12" r="4.2" />
      <path d="M12 2.75v2.1M12 19.15v2.1M4.75 12h-2.1M21.35 12h-2.1M6.4 6.4 4.9 4.9M19.1 19.1l-1.5-1.5M17.6 6.4l1.5-1.5M4.9 19.1l1.5-1.5" />
    </svg>
  );
}

export function HomeVisitIcon({ className = 'w-5 h-5', ...props }: SVGProps<SVGSVGElement>) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.55"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      className={className}
      {...props}
    >
      <path d="M3.25 10.75 12 3.5l8.75 7.25" />
      <path d="M5.75 9.25V19a1.5 1.5 0 0 0 1.5 1.5h9.5a1.5 1.5 0 0 0 1.5-1.5V9.25" />
      <path d="M9.75 20.5v-5.75a1.25 1.25 0 0 1 1.25-1.25h2a1.25 1.25 0 0 1 1.25 1.25v5.75" />
    </svg>
  );
}

export function OpticalBlueprintArt({ className = '' }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 420 420"
      fill="none"
      aria-hidden="true"
      className={className}
    >
      {/* Subtle concentric optical calibration rings */}
      <circle
        cx="210"
        cy="196"
        r="172"
        className="stroke-[#B8923A] dark:stroke-[#D9B253]"
        strokeOpacity="0.24"
        strokeWidth="1"
      />
      <circle
        cx="210"
        cy="196"
        r="142"
        className="stroke-[#06352C] dark:stroke-[#B6C7C0]"
        strokeOpacity="0.16"
        strokeWidth="1"
        strokeDasharray="3 6"
      />
      <circle
        cx="210"
        cy="196"
        r="108"
        className="stroke-[#B8923A] dark:stroke-[#D9B253]"
        strokeOpacity="0.3"
        strokeWidth="1"
      />

      {/* Precision crosshair axes */}
      <line x1="210" y1="14" x2="210" y2="56" className="stroke-[#B8923A] dark:stroke-[#D9B253]" strokeOpacity="0.45" strokeWidth="1" />
      <line x1="210" y1="336" x2="210" y2="378" className="stroke-[#B8923A] dark:stroke-[#D9B253]" strokeOpacity="0.45" strokeWidth="1" />
      <line x1="28" y1="196" x2="70" y2="196" className="stroke-[#B8923A] dark:stroke-[#D9B253]" strokeOpacity="0.45" strokeWidth="1" />
      <line x1="350" y1="196" x2="392" y2="196" className="stroke-[#B8923A] dark:stroke-[#D9B253]" strokeOpacity="0.45" strokeWidth="1" />

      {/* Minimalist editorial eyeglasses line-art below emblem */}
      <g
        className="stroke-[#06352C] dark:stroke-[#D9B253]"
        strokeOpacity="0.34"
        strokeWidth="1.25"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <path d="M88 332 C88 314, 108 304, 134 304 C160 304, 178 314, 178 332 C178 352, 160 364, 134 364 C108 364, 88 352, 88 332 Z" />
        <path d="M242 332 C242 314, 260 304, 286 304 C312 304, 332 314, 332 332 C332 352, 312 364, 286 364 C260 364, 242 352, 242 332 Z" />
        <path d="M178 326 C188 318, 232 318, 242 326" />
        <path d="M88 326 L64 322" />
        <path d="M332 326 L356 322" />
      </g>
    </svg>
  );
}

export function ServiceLineArt({
  type,
  className = 'w-14 h-9',
}: {
  type: 'prescription' | 'sunglasses' | 'contacts' | 'consultation';
  className?: string;
}) {
  if (type === 'prescription') {
    return (
      <svg viewBox="0 0 88 44" fill="none" aria-hidden="true" className={className}>
        <rect
          x="8"
          y="10"
          width="28"
          height="24"
          rx="9"
          className="stroke-[#06352C] dark:stroke-[#B6C7C0]"
          strokeWidth="1.4"
        />
        <rect
          x="52"
          y="10"
          width="28"
          height="24"
          rx="9"
          className="stroke-[#06352C] dark:stroke-[#B6C7C0]"
          strokeWidth="1.4"
        />
        <path d="M36 20C39 17.5 49 17.5 52 20" className="stroke-[#B8923A] dark:stroke-[#D9B253]" strokeWidth="1.4" strokeLinecap="round" />
        <path d="M8 18H2M80 18H86" className="stroke-[#06352C] dark:stroke-[#B6C7C0]" strokeWidth="1.4" strokeLinecap="round" />
        <path d="M15 16L21 16" className="stroke-[#B8923A] dark:stroke-[#D9B253]" strokeWidth="1.1" strokeLinecap="round" strokeOpacity="0.85" />
        <path d="M59 16L65 16" className="stroke-[#B8923A] dark:stroke-[#D9B253]" strokeWidth="1.1" strokeLinecap="round" strokeOpacity="0.85" />
      </svg>
    );
  }

  if (type === 'sunglasses') {
    return (
      <svg viewBox="0 0 88 44" fill="none" aria-hidden="true" className={className}>
        <path
          d="M7 13H37V23C37 29.6 31.6 35 25 35H19C12.4 35 7 29.6 7 23V13Z"
          className="stroke-[#06352C] dark:stroke-[#B6C7C0] fill-[#06352C]/[0.06] dark:fill-[#B6C7C0]/[0.08]"
          strokeWidth="1.4"
        />
        <path
          d="M51 13H81V23C81 29.6 75.6 35 69 35H63C56.4 35 51 29.6 51 23V13Z"
          className="stroke-[#06352C] dark:stroke-[#B6C7C0] fill-[#06352C]/[0.06] dark:fill-[#B6C7C0]/[0.08]"
          strokeWidth="1.4"
        />
        <path d="M37 16H51" className="stroke-[#B8923A] dark:stroke-[#D9B253]" strokeWidth="1.5" strokeLinecap="round" />
        <path d="M7 14H2M81 14H86" className="stroke-[#06352C] dark:stroke-[#B6C7C0]" strokeWidth="1.4" strokeLinecap="round" />
        <path d="M14 27L28 17M58 27L72 17" className="stroke-[#B8923A] dark:stroke-[#D9B253]" strokeWidth="1.1" strokeLinecap="round" />
      </svg>
    );
  }

  if (type === 'contacts') {
    return (
      <svg viewBox="0 0 88 44" fill="none" aria-hidden="true" className={className}>
        <circle cx="30" cy="22" r="13" className="stroke-[#06352C] dark:stroke-[#B6C7C0]" strokeWidth="1.4" />
        <path d="M23 22A7 7 0 0 1 30 15" className="stroke-[#B8923A] dark:stroke-[#D9B253]" strokeWidth="1.4" strokeLinecap="round" />
        <circle cx="58" cy="22" r="13" className="stroke-[#06352C] dark:stroke-[#B6C7C0]" strokeWidth="1.4" strokeDasharray="2.5 3.5" />
        <circle cx="58" cy="22" r="5" className="stroke-[#B8923A] dark:stroke-[#D9B253]" strokeWidth="1.3" />
      </svg>
    );
  }

  return (
    <svg viewBox="0 0 88 44" fill="none" aria-hidden="true" className={className}>
      <path
        d="M12 22C20 11 32 7 44 7C56 7 68 11 76 22C68 33 56 37 44 37C32 37 20 33 12 22Z"
        className="stroke-[#06352C] dark:stroke-[#B6C7C0]"
        strokeWidth="1.4"
      />
      <circle cx="44" cy="22" r="8.5" className="stroke-[#B8923A] dark:stroke-[#D9B253]" strokeWidth="1.4" />
      <circle cx="44" cy="22" r="3" className="fill-[#06352C] dark:fill-[#D9B253]" />
      <path d="M44 2V5M44 39V42M4 22H8M80 22H84" className="stroke-[#B8923A] dark:stroke-[#D9B253]" strokeWidth="1.2" strokeLinecap="round" />
    </svg>
  );
}

export function VideoFallbackArt({ className = 'w-24 h-14' }: { className?: string }) {
  return (
    <svg viewBox="0 0 120 60" fill="none" aria-hidden="true" className={className}>
      <path
        d="M12 30 C12 18, 26 12, 40 12 C52 12, 56 20, 56 30 C56 42, 46 48, 34 48 C20 48, 12 41, 12 30 Z"
        className="stroke-[#06352C] dark:stroke-[#B6C7C0]"
        strokeWidth="1.5"
      />
      <path
        d="M64 30 C64 20, 68 12, 80 12 C94 12, 108 18, 108 30 C108 41, 100 48, 86 48 C74 48, 64 42, 64 30 Z"
        className="stroke-[#06352C] dark:stroke-[#B6C7C0]"
        strokeWidth="1.5"
      />
      <path d="M56 26 C58 23, 62 23, 64 26" className="stroke-[#B8923A] dark:stroke-[#D9B253]" strokeWidth="1.6" strokeLinecap="round" />
      <path d="M12 25 L4 23 M108 25 L116 23" className="stroke-[#B8923A] dark:stroke-[#D9B253]" strokeWidth="1.4" strokeLinecap="round" />
    </svg>
  );
}
