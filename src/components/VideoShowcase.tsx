import { useEffect, useRef, useState } from 'react';
import { SHOWCASE_VIDEOS, buildWhatsAppUrl } from '../data/brand';
import { VideoFallbackArt, WhatsAppIcon } from './BrandIcons';
import { Reveal } from './Reveal';

function PlayIcon() {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="currentColor"
      aria-hidden="true"
      className="w-7 h-7 translate-x-[2px]"
    >
      <path d="M7.5 5.25c0-.98 1.08-1.58 1.91-1.06l10.22 6.45a1.25 1.25 0 0 1 0 2.12L9.41 19.21c-.83.52-1.91-.08-1.91-1.06V5.25Z" />
    </svg>
  );
}

function PauseIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" className="w-7 h-7">
      <rect x="6.5" y="5" width="4" height="14" rx="1.25" />
      <rect x="13.5" y="5" width="4" height="14" rx="1.25" />
    </svg>
  );
}

function VolumeOnIcon() {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.85"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      className="w-5 h-5"
    >
      <path d="M11 5.5 6.5 9H3.5v6h3L11 18.5V5.5Z" />
      <path d="M15.2 8.8a4.5 4.5 0 0 1 0 6.4" />
      <path d="M18 6a8.5 8.5 0 0 1 0 12" />
    </svg>
  );
}

function VolumeOffIcon() {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.85"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      className="w-5 h-5"
    >
      <path d="M11 5.5 6.5 9H3.5v6h3L11 18.5V5.5Z" />
      <path d="m16 9.5 5 5" />
      <path d="m21 9.5-5 5" />
    </svg>
  );
}

const IOS_INLINE_ATTRS = { 'webkit-playsinline': 'true' } as Record<string, string>;
const PAUSE_AUTO_HIDE_MS = 2500;

export function VideoShowcase() {
  const videoRefs = useRef<(HTMLVideoElement | null)[]>([]);
  const frameRefs = useRef<(HTMLDivElement | null)[]>([]);
  const hideTimerRef = useRef<number | null>(null);
  const [activeIndex, setActiveIndex] = useState<number | null>(null);
  const [showPauseButton, setShowPauseButton] = useState(false);
  const [bufferingMap, setBufferingMap] = useState<Record<string, boolean>>({});
  const [mutedMap, setMutedMap] = useState<Record<string, boolean>>({});
  const [progressMap, setProgressMap] = useState<Record<string, number>>({});
  const [failedVideos, setFailedVideos] = useState<Record<string, boolean>>({});

  const clearHideTimer = () => {
    if (hideTimerRef.current !== null) {
      window.clearTimeout(hideTimerRef.current);
      hideTimerRef.current = null;
    }
  };

  const scheduleHidePause = () => {
    clearHideTimer();
    setShowPauseButton(true);
    hideTimerRef.current = window.setTimeout(() => {
      setShowPauseButton(false);
      hideTimerRef.current = null;
    }, PAUSE_AUTO_HIDE_MS);
  };

  useEffect(() => {
    return () => {
      if (hideTimerRef.current !== null) {
        window.clearTimeout(hideTimerRef.current);
      }
    };
  }, []);

  // Auto-pause any playing video when scrolled out of viewport (threshold 0.2)
  useEffect(() => {
    if (typeof IntersectionObserver === 'undefined') return;

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (!entry.isIntersecting) {
            const idxAttr = entry.target.getAttribute('data-video-index');
            if (idxAttr === null) continue;
            const idx = Number(idxAttr);
            const videoEl = videoRefs.current[idx];
            if (videoEl && !videoEl.paused) {
              videoEl.pause();
            }
          }
        }
      },
      { threshold: 0.2 },
    );

    frameRefs.current.forEach((frameEl) => {
      if (frameEl) observer.observe(frameEl);
    });

    return () => observer.disconnect();
  }, []);

  const pauseOtherVideos = (keepIndex: number) => {
    videoRefs.current.forEach((videoEl, idx) => {
      if (idx !== keepIndex && videoEl && !videoEl.paused) {
        videoEl.pause();
      }
    });
  };

  const togglePlay = (index: number, videoId: string) => {
    const videoEl = videoRefs.current[index];
    if (!videoEl) return;

    if (!videoEl.paused && !videoEl.ended) {
      videoEl.pause();
      clearHideTimer();
      setShowPauseButton(false);
      setBufferingMap((prev) => ({ ...prev, [videoId]: false }));
      setActiveIndex((current) => (current === index ? null : current));
      return;
    }

    pauseOtherVideos(index);

    if (videoEl.ended) {
      videoEl.currentTime = 0;
      setProgressMap((prev) => ({ ...prev, [videoId]: 0 }));
    }

    if (videoEl.readyState < 3) {
      setBufferingMap((prev) => ({ ...prev, [videoId]: true }));
    }

    const playPromise = videoEl.play();
    if (playPromise !== undefined) {
      playPromise
        .then(() => {
          setActiveIndex(index);
          scheduleHidePause();
        })
        .catch(() => {
          clearHideTimer();
          setShowPauseButton(false);
          setBufferingMap((prev) => ({ ...prev, [videoId]: false }));
          setActiveIndex((current) => (current === index ? null : current));
        });
    } else {
      setActiveIndex(index);
      scheduleHidePause();
    }
  };

  const toggleMute = (index: number, videoId: string) => {
    const videoEl = videoRefs.current[index];
    const nextMuted = !mutedMap[videoId];
    if (videoEl) {
      videoEl.muted = nextMuted;
    }
    setMutedMap((prev) => ({ ...prev, [videoId]: nextMuted }));
  };

  const handleVideoPlay = (playingIndex: number) => {
    pauseOtherVideos(playingIndex);
    setActiveIndex(playingIndex);
    scheduleHidePause();
  };

  const handleVideoPlaying = (videoId: string) => {
    setBufferingMap((prev) => (prev[videoId] ? { ...prev, [videoId]: false } : prev));
  };

  const handleVideoWaiting = (videoId: string) => {
    setBufferingMap((prev) => ({ ...prev, [videoId]: true }));
  };

  const handleVideoCanPlay = (videoId: string) => {
    setBufferingMap((prev) => (prev[videoId] ? { ...prev, [videoId]: false } : prev));
  };

  const handleVideoPause = (index: number, videoId: string) => {
    setBufferingMap((prev) => (prev[videoId] ? { ...prev, [videoId]: false } : prev));
    setActiveIndex((current) => {
      if (current === index) {
        clearHideTimer();
        setShowPauseButton(false);
        return null;
      }
      return current;
    });
  };

  const handleVideoEnded = (index: number, videoId: string) => {
    clearHideTimer();
    setShowPauseButton(false);
    setBufferingMap((prev) => ({ ...prev, [videoId]: false }));
    setActiveIndex((current) => (current === index ? null : current));
    setProgressMap((prev) => ({ ...prev, [videoId]: 0 }));
  };

  const handleMouseReveal = (index: number) => {
    if (activeIndex === index) {
      scheduleHidePause();
    }
  };

  const handleMouseLeave = (index: number) => {
    if (activeIndex === index) {
      clearHideTimer();
      setShowPauseButton(false);
    }
  };

  const handleTimeUpdate = (index: number, videoId: string) => {
    const videoEl = videoRefs.current[index];
    if (!videoEl || !videoEl.duration || Number.isNaN(videoEl.duration)) return;
    const ratio = Math.min(Math.max(videoEl.currentTime / videoEl.duration, 0), 1);
    setProgressMap((prev) => ({ ...prev, [videoId]: ratio }));
  };

  const handleVideoError = (id: string) => {
    setBufferingMap((prev) => ({ ...prev, [id]: false }));
    setFailedVideos((prev) => ({ ...prev, [id]: true }));
  };

  return (
    <section
      id="vitrine"
      aria-labelledby="vitrine-titulo"
      className="py-16 sm:py-22 lg:py-26 bg-[#F4F0E7]/75 dark:bg-[#091D18] border-y border-[#E8E2D5] dark:border-[#1D4238]"
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <Reveal className="flex flex-col md:flex-row md:items-end md:justify-between gap-4">
          <div className="max-w-[58ch]">
            <h2
              id="vitrine-titulo"
              className="font-serif text-[clamp(2rem,3.6vw,3.05rem)] font-semibold leading-[1.08] tracking-[-0.02em] text-[#06352C] dark:text-[#F5F1E8]"
            >
              Vitrine real em vídeo
            </h2>
            <p className="mt-3.5 text-[0.98rem] sm:text-[1.05rem] leading-relaxed text-[#4B5B55] dark:text-[#B6C7C0]">
              Conheça de perto o acabamento, as cores e a leveza das nossas armações na loja em
              Cavaleiro.
            </p>
          </div>

          <p className="text-xs sm:text-sm text-[#4B5B55] dark:text-[#B6C7C0] md:text-right">
            Toque em qualquer vídeo para assistir · Somente um reproduz por vez
          </p>
        </Reveal>

        {/* Responsive Grid: centered max-w-[340px] on mobile, 2 cols on tablet, 3 cols on desktop */}
        <div className="mt-10 sm:mt-12 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 lg:gap-7 max-w-[340px] md:max-w-none mx-auto items-stretch">
          {SHOWCASE_VIDEOS.map((video, index) => {
            const isPlaying = activeIndex === index;
            const isPauseVisible = isPlaying && showPauseButton;
            const isBuffering = Boolean(bufferingMap[video.id]);
            const isMuted = Boolean(mutedMap[video.id]);
            const progress = progressMap[video.id] ?? 0;
            const hasFailed = Boolean(failedVideos[video.id]);

            return (
              <Reveal key={video.id} delayMs={index * 45} className="h-full">
                <article
                  className={`h-full rounded-2xl border bg-white dark:bg-[#0D241E] overflow-hidden flex flex-col shadow-[0_4px_20px_-4px_rgba(6,53,44,0.06)] dark:shadow-[0_10px_30px_-8px_rgba(0,0,0,0.45)] hover:-translate-y-1 hover:shadow-[0_14px_30px_-10px_rgba(6,53,44,0.12)] dark:hover:shadow-[0_18px_36px_-10px_rgba(0,0,0,0.6)] transition-[transform,border-color,box-shadow,background-color] duration-250 ease-[cubic-bezier(0.22,1,0.36,1)] ${
                    isPlaying
                      ? 'border-[#C9A44C] dark:border-[#D9B253]'
                      : 'border-[#E8E2D5] dark:border-[#1D4238] hover:border-[#C9A44C]/55 dark:hover:border-[#D9B253]/45'
                  }`}
                >
                  {/* Vertical 9:16 Video Frame with Custom Mobile & iOS Inline Player */}
                  <div
                    ref={(el) => {
                      frameRefs.current[index] = el;
                    }}
                    data-video-index={index}
                    className="relative aspect-[9/16] w-full bg-[#182420] dark:bg-[#071713] overflow-hidden border-b border-[#E8E2D5] dark:border-[#1D4238] select-none shrink-0"
                  >
                    {!hasFailed ? (
                      <div
                        onClick={() => togglePlay(index, video.id)}
                        onMouseEnter={() => handleMouseReveal(index)}
                        onMouseMove={() => handleMouseReveal(index)}
                        onMouseLeave={() => handleMouseLeave(index)}
                        className="relative w-full h-full cursor-pointer"
                        style={{
                          touchAction: 'manipulation',
                          WebkitTapHighlightColor: 'transparent',
                        }}
                      >
                        <video
                          ref={(el) => {
                            videoRefs.current[index] = el;
                          }}
                          src={`${video.src}#t=0.001`}
                          preload="metadata"
                          playsInline
                          disablePictureInPicture
                          muted={isMuted}
                          {...IOS_INLINE_ATTRS}
                          onPlay={() => handleVideoPlay(index)}
                          onPlaying={() => handleVideoPlaying(video.id)}
                          onWaiting={() => handleVideoWaiting(video.id)}
                          onCanPlay={() => handleVideoCanPlay(video.id)}
                          onPause={() => handleVideoPause(index, video.id)}
                          onEnded={() => handleVideoEnded(index, video.id)}
                          onTimeUpdate={() => handleTimeUpdate(index, video.id)}
                          onError={() => handleVideoError(video.id)}
                          aria-label={`Vídeo: ${video.title}`}
                          className="w-full h-full object-cover"
                        >
                          Seu navegador não suporta reprodução de vídeo HTML5.
                        </video>

                        {/* Discreet Buffering Spinner (4G/5G immediate feedback, GPU-only) */}
                        {isBuffering && (
                          <div
                            role="status"
                            aria-label="Carregando vídeo"
                            className="pointer-events-none absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 z-20 w-16 h-16 rounded-full bg-black/45 border border-white/25 flex items-center justify-center"
                          >
                            <span className="w-7 h-7 rounded-full border-2 border-white/25 border-t-[#E2A417] animate-video-spinner" />
                          </div>
                        )}

                        {/* Centered 64x64px Play (always visible when paused) / Pause (auto-hides after 2.5s) */}
                        <button
                          type="button"
                          onClick={(event) => {
                            event.stopPropagation();
                            togglePlay(index, video.id);
                          }}
                          aria-label={isPlaying ? 'Pausar vídeo' : 'Reproduzir vídeo'}
                          aria-pressed={isPlaying}
                          style={{
                            touchAction: 'manipulation',
                            WebkitTapHighlightColor: 'transparent',
                          }}
                          className={`absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 z-10 w-16 h-16 rounded-full flex items-center justify-center active:scale-95 transition-[opacity,transform] duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] ${
                            isBuffering
                              ? 'opacity-0 pointer-events-none'
                              : !isPlaying
                                ? 'bg-[#06352C]/80 border border-[#E2A417]/70 text-white shadow-lg opacity-100 pointer-events-auto'
                                : isPauseVisible
                                  ? 'bg-black/40 border border-white/30 text-white opacity-80 hover:opacity-100 pointer-events-auto'
                                  : 'bg-black/40 border border-white/30 text-white opacity-0 pointer-events-none'
                          }`}
                        >
                          {isPlaying ? <PauseIcon /> : <PlayIcon />}
                        </button>

                        {/* Top-Right 44x44px Discreet Audio Mute / Unmute Button (zero backdrop-filter) */}
                        <button
                          type="button"
                          onClick={(event) => {
                            event.stopPropagation();
                            toggleMute(index, video.id);
                          }}
                          aria-label={isMuted ? 'Ativar som do vídeo' : 'Silenciar vídeo'}
                          aria-pressed={isMuted}
                          style={{
                            touchAction: 'manipulation',
                            WebkitTapHighlightColor: 'transparent',
                          }}
                          className="absolute top-3 right-3 z-10 w-11 h-11 rounded-full bg-black/40 border border-white/25 text-white flex items-center justify-center active:scale-95 transition-[transform,opacity] duration-220 ease-[cubic-bezier(0.22,1,0.36,1)] opacity-85 hover:opacity-100"
                        >
                          {isMuted ? <VolumeOffIcon /> : <VolumeOnIcon />}
                        </button>

                        {/* Ultra-thin 3px Gold Progress Bar along Bottom Edge */}
                        <div
                          aria-hidden="true"
                          className="pointer-events-none absolute bottom-0 left-0 right-0 h-[3px] bg-black/25 z-10 overflow-hidden"
                        >
                          <div
                            className="h-full w-full origin-left bg-[#E2A417]"
                            style={{ transform: `scaleX(${progress})` }}
                          />
                        </div>
                      </div>
                    ) : (
                      <div className="w-full h-full bg-[#FAF8F4] dark:bg-[#0D241E] p-6 flex flex-col items-center justify-center text-center relative overflow-hidden">
                        <div
                          aria-hidden="true"
                          className="pointer-events-none absolute inset-4 rounded-xl border border-[#E8E2D5] dark:border-[#1D4238]"
                        />
                        <VideoFallbackArt className="w-24 h-14 mb-4" />
                        <p className="font-serif text-xl font-semibold text-[#06352C] dark:text-[#F5F1E8]">
                          {video.title}
                        </p>
                        <p className="mt-2 text-xs leading-relaxed text-[#4B5B55] dark:text-[#B6C7C0] max-w-[24ch]">
                          Vídeo demonstrativo indisponível no momento. Solicite fotos e vídeos reais
                          deste modelo pelo nosso WhatsApp.
                        </p>
                      </div>
                    )}
                  </div>

                  {/* Editorial Caption & Conversion CTA */}
                  <div className="p-5 sm:p-6 flex flex-col flex-1 justify-between">
                    <div>
                      <p className="text-xs font-medium text-[#B8923A] dark:text-[#D9B253]">
                        {video.frameDetail}
                      </p>
                      <h3 className="mt-1.5 font-serif text-[1.45rem] font-semibold leading-[1.15] tracking-[-0.02em] text-[#06352C] dark:text-[#F5F1E8]">
                        {video.title}
                      </h3>
                      <p className="mt-2.5 text-[0.9rem] leading-relaxed text-[#4B5B55] dark:text-[#B6C7C0]">
                        {video.description}
                      </p>
                    </div>

                    <div className="mt-5 pt-4 border-t border-[#E8E2D5]/80 dark:border-[#1D4238]">
                      <a
                        href={buildWhatsAppUrl(video.whatsappMessage)}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="cta-shimmer flex items-center justify-center gap-2.5 w-full px-5 py-3.5 rounded-xl bg-[#06352C] dark:bg-[#145943] border border-[#C9A44C]/35 dark:border-[#D9B253]/40 text-[#FAF8F4] text-sm font-semibold text-center leading-snug box-border overflow-hidden hover:bg-[#0B4A3E] dark:hover:bg-[#196E53] active:scale-[0.98] transition-[transform,background-color] duration-220 ease-[cubic-bezier(0.22,1,0.36,1)] min-h-[48px]"
                      >
                        <WhatsAppIcon className="w-4 h-4 shrink-0 relative z-10" />
                        <span className="relative z-10">{video.ctaLabel}</span>
                      </a>
                    </div>
                  </div>
                </article>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
