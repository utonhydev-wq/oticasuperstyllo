import { useEffect, useRef, useState, type ChangeEvent } from 'react';
import { SHOWCASE_VIDEOS, buildWhatsAppUrl } from '../data/brand';
import { VideoFallbackArt, WhatsAppIcon } from './BrandIcons';
import { Reveal } from './Reveal';

type PlaybackSpeed = 1 | 2 | 3;
const PLAYBACK_SPEEDS: readonly PlaybackSpeed[] = [1, 2, 3];
const CONTROLS_AUTO_HIDE_MS = 1500;
const IOS_INLINE_ATTRS = { 'webkit-playsinline': 'true' } as Record<string, string>;

interface WebKitVideoElement extends HTMLVideoElement {
  webkitEnterFullscreen?: () => void;
  webkitExitFullscreen?: () => void;
  webkitDisplayingFullscreen?: boolean;
}

interface WebKitDocument extends Document {
  webkitFullscreenElement?: Element | null;
  webkitExitFullscreen?: () => Promise<void> | void;
}

interface WebKitHTMLElement extends HTMLDivElement {
  webkitRequestFullscreen?: () => Promise<void> | void;
}

function formatTime(seconds: number): string {
  if (!Number.isFinite(seconds) || seconds < 0) return '00:00';
  const totalSeconds = Math.floor(seconds);
  const mins = Math.floor(totalSeconds / 60);
  const secs = totalSeconds % 60;
  return `${String(mins).padStart(2, '0')}:${String(secs).padStart(2, '0')}`;
}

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

function FullscreenEnterIcon() {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.85"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      className="w-[18px] h-[18px]"
    >
      <path d="M8 3.75H4.75a1 1 0 0 0-1 1V8" />
      <path d="M16 3.75h3.25a1 1 0 0 1 1 1V8" />
      <path d="M20.25 16v3.25a1 1 0 0 1-1 1H16" />
      <path d="M3.75 16v3.25a1 1 0 0 0 1 1H8" />
    </svg>
  );
}

function FullscreenExitIcon() {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.85"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      className="w-[18px] h-[18px]"
    >
      <path d="M8.5 3.75v3.75a1 1 0 0 1-1 1H3.75" />
      <path d="M15.5 3.75v3.75a1 1 0 0 0 1 1h3.75" />
      <path d="M15.5 20.25V16.5a1 1 0 0 1 1-1h3.75" />
      <path d="M8.5 20.25V16.5a1 1 0 0 0-1-1H3.75" />
    </svg>
  );
}

export function VideoShowcase() {
  const videoRefs = useRef<(HTMLVideoElement | null)[]>([]);
  const frameRefs = useRef<(HTMLDivElement | null)[]>([]);
  const hideTimerRef = useRef<number | null>(null);
  const scrubbingRef = useRef(false);

  const [activeIndex, setActiveIndex] = useState<number | null>(null);
  const [controlsVisible, setControlsVisible] = useState(true);
  const [fullscreenIndex, setFullscreenIndex] = useState<number | null>(null);
  const [bufferingMap, setBufferingMap] = useState<Record<string, boolean>>({});
  const [mutedMap, setMutedMap] = useState<Record<string, boolean>>({});
  const [currentTimeMap, setCurrentTimeMap] = useState<Record<string, number>>({});
  const [durationMap, setDurationMap] = useState<Record<string, number>>({});
  const [speedMap, setSpeedMap] = useState<Record<string, PlaybackSpeed>>({});
  const [failedVideos, setFailedVideos] = useState<Record<string, boolean>>({});

  const clearHideTimer = () => {
    if (hideTimerRef.current !== null) {
      window.clearTimeout(hideTimerRef.current);
      hideTimerRef.current = null;
    }
  };

  const scheduleHideControls = () => {
    clearHideTimer();
    setControlsVisible(true);
    if (scrubbingRef.current) return;
    hideTimerRef.current = window.setTimeout(() => {
      setControlsVisible(false);
      hideTimerRef.current = null;
    }, CONTROLS_AUTO_HIDE_MS);
  };

  useEffect(() => {
    return () => {
      if (hideTimerRef.current !== null) {
        window.clearTimeout(hideTimerRef.current);
      }
    };
  }, []);

  // Track standard browser fullscreen exit/change
  useEffect(() => {
    const syncFullscreen = () => {
      const doc = document as WebKitDocument;
      const fsEl = document.fullscreenElement ?? doc.webkitFullscreenElement ?? null;
      if (!fsEl) {
        setFullscreenIndex(null);
        return;
      }
      const matchedIdx = frameRefs.current.findIndex((el) => el === fsEl);
      setFullscreenIndex(matchedIdx >= 0 ? matchedIdx : null);
    };

    document.addEventListener('fullscreenchange', syncFullscreen);
    document.addEventListener('webkitfullscreenchange', syncFullscreen);
    return () => {
      document.removeEventListener('fullscreenchange', syncFullscreen);
      document.removeEventListener('webkitfullscreenchange', syncFullscreen);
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
            const videoEl = videoRefs.current[idx] as WebKitVideoElement | null;
            if (videoEl && !videoEl.paused && !videoEl.webkitDisplayingFullscreen) {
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
      setControlsVisible(true);
      setBufferingMap((prev) => ({ ...prev, [videoId]: false }));
      setActiveIndex((current) => (current === index ? null : current));
      return;
    }

    pauseOtherVideos(index);

    if (videoEl.ended) {
      videoEl.currentTime = 0;
      setCurrentTimeMap((prev) => ({ ...prev, [videoId]: 0 }));
    }

    const activeSpeed = speedMap[videoId] ?? 1;
    videoEl.playbackRate = activeSpeed;

    if (videoEl.readyState < 3) {
      setBufferingMap((prev) => ({ ...prev, [videoId]: true }));
    }

    const playPromise = videoEl.play();
    if (playPromise !== undefined) {
      playPromise
        .then(() => {
          setActiveIndex(index);
          scheduleHideControls();
        })
        .catch(() => {
          clearHideTimer();
          setControlsVisible(true);
          setBufferingMap((prev) => ({ ...prev, [videoId]: false }));
          setActiveIndex((current) => (current === index ? null : current));
        });
    } else {
      setActiveIndex(index);
      scheduleHideControls();
    }
  };

  const handleStageTap = (index: number, videoId: string) => {
    const isThisPlaying = activeIndex === index;
    if (isThisPlaying && !controlsVisible) {
      scheduleHideControls();
      return;
    }
    togglePlay(index, videoId);
  };

  const toggleMute = (index: number, videoId: string) => {
    const videoEl = videoRefs.current[index];
    const nextMuted = !mutedMap[videoId];
    if (videoEl) {
      videoEl.muted = nextMuted;
    }
    setMutedMap((prev) => ({ ...prev, [videoId]: nextMuted }));
    if (activeIndex === index) {
      scheduleHideControls();
    }
  };

  const cycleSpeed = (index: number, videoId: string) => {
    const currentSpeed = speedMap[videoId] ?? 1;
    const currentPos = PLAYBACK_SPEEDS.indexOf(currentSpeed);
    const nextSpeed = PLAYBACK_SPEEDS[(currentPos + 1) % PLAYBACK_SPEEDS.length];
    const videoEl = videoRefs.current[index];
    if (videoEl) {
      videoEl.playbackRate = nextSpeed;
    }
    setSpeedMap((prev) => ({ ...prev, [videoId]: nextSpeed }));
    if (activeIndex === index) {
      scheduleHideControls();
    }
  };

  const toggleFullscreen = (index: number) => {
    const frameEl = frameRefs.current[index] as WebKitHTMLElement | null;
    const videoEl = videoRefs.current[index] as WebKitVideoElement | null;
    const doc = document as WebKitDocument;

    if (activeIndex === index) {
      scheduleHideControls();
    }

    const currentFsEl = document.fullscreenElement ?? doc.webkitFullscreenElement ?? null;
    if (currentFsEl) {
      if (document.exitFullscreen) {
        document.exitFullscreen().catch(() => {});
      } else if (doc.webkitExitFullscreen) {
        doc.webkitExitFullscreen();
      }
      return;
    }

    // Prefer native iOS Safari video fullscreen fallback when container Fullscreen API isn't supported
    if (frameEl && typeof frameEl.requestFullscreen === 'function') {
      frameEl.requestFullscreen().catch(() => {
        if (videoEl && typeof videoEl.webkitEnterFullscreen === 'function') {
          videoEl.webkitEnterFullscreen();
        }
      });
      return;
    }

    if (frameEl && typeof frameEl.webkitRequestFullscreen === 'function') {
      try {
        frameEl.webkitRequestFullscreen();
        return;
      } catch {
        // Fallback below for iOS Safari
      }
    }

    if (videoEl && typeof videoEl.webkitEnterFullscreen === 'function') {
      videoEl.webkitEnterFullscreen();
    }
  };

  const handleSeekStart = () => {
    scrubbingRef.current = true;
    clearHideTimer();
    setControlsVisible(true);
  };

  const handleSeekEnd = (index: number) => {
    scrubbingRef.current = false;
    if (activeIndex === index) {
      scheduleHideControls();
    }
  };

  const handleSeekChange = (
    event: ChangeEvent<HTMLInputElement>,
    index: number,
    videoId: string,
  ) => {
    const nextTime = Number(event.target.value);
    const videoEl = videoRefs.current[index];
    if (videoEl && Number.isFinite(nextTime)) {
      videoEl.currentTime = nextTime;
    }
    setCurrentTimeMap((prev) => ({ ...prev, [videoId]: nextTime }));
  };

  const handleLoadedMetadata = (index: number, videoId: string) => {
    const videoEl = videoRefs.current[index];
    if (!videoEl || !Number.isFinite(videoEl.duration)) return;
    setDurationMap((prev) => ({ ...prev, [videoId]: videoEl.duration }));
    const savedSpeed = speedMap[videoId] ?? 1;
    videoEl.playbackRate = savedSpeed;
  };

  const handleVideoPlay = (playingIndex: number, videoId: string) => {
    pauseOtherVideos(playingIndex);
    const videoEl = videoRefs.current[playingIndex];
    if (videoEl) {
      videoEl.playbackRate = speedMap[videoId] ?? 1;
    }
    setActiveIndex(playingIndex);
    scheduleHideControls();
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
        setControlsVisible(true);
        return null;
      }
      return current;
    });
  };

  const handleVideoEnded = (index: number, videoId: string) => {
    clearHideTimer();
    setControlsVisible(true);
    setBufferingMap((prev) => ({ ...prev, [videoId]: false }));
    setActiveIndex((current) => (current === index ? null : current));
    setCurrentTimeMap((prev) => ({ ...prev, [videoId]: 0 }));
  };

  const handleMouseReveal = (index: number) => {
    if (activeIndex === index) {
      scheduleHideControls();
    }
  };

  const handleMouseLeave = (index: number) => {
    if (activeIndex === index && !scrubbingRef.current) {
      clearHideTimer();
      setControlsVisible(false);
    }
  };

  const handleTimeUpdate = (index: number, videoId: string) => {
    const videoEl = videoRefs.current[index];
    if (!videoEl || !Number.isFinite(videoEl.duration) || videoEl.duration <= 0) return;
    if (!durationMap[videoId]) {
      setDurationMap((prev) => ({ ...prev, [videoId]: videoEl.duration }));
    }
    if (!scrubbingRef.current) {
      setCurrentTimeMap((prev) => ({ ...prev, [videoId]: videoEl.currentTime }));
    }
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
            const showControls = !isPlaying || controlsVisible;
            const isFullscreen = fullscreenIndex === index;
            const isBuffering = Boolean(bufferingMap[video.id]);
            const isMuted = Boolean(mutedMap[video.id]);
            const currentTime = currentTimeMap[video.id] ?? 0;
            const duration = durationMap[video.id] ?? 0;
            const progressRatio = duration > 0 ? Math.min(Math.max(currentTime / duration, 0), 1) : 0;
            const speed = speedMap[video.id] ?? 1;
            const hasFailed = Boolean(failedVideos[video.id]);

            return (
              <Reveal key={video.id} delayMs={index * 38} className="h-full">
                <article
                  className={`h-full rounded-2xl border bg-white dark:bg-[#0D241E] overflow-hidden flex flex-col shadow-[0_4px_20px_-4px_rgba(6,53,44,0.06)] dark:shadow-[0_10px_30px_-8px_rgba(0,0,0,0.45)] hover:-translate-y-0.5 hover:shadow-[0_14px_30px_-10px_rgba(6,53,44,0.12)] dark:hover:shadow-[0_18px_36px_-10px_rgba(0,0,0,0.6)] transition-[transform,border-color,box-shadow,background-color] duration-250 ease-[cubic-bezier(0.22,1,0.36,1)] ${
                    isPlaying
                      ? 'border-[#C9A44C] dark:border-[#D9B253]'
                      : 'border-[#E8E2D5] dark:border-[#1D4238] hover:border-[#C9A44C]/55 dark:hover:border-[#D9B253]/45'
                  }`}
                >
                  {/* Vertical 9:16 Video Frame with Full Custom Inline Player */}
                  <div
                    ref={(el) => {
                      frameRefs.current[index] = el;
                    }}
                    data-video-index={index}
                    className={`relative w-full bg-[#182420] dark:bg-[#071713] overflow-hidden border-b border-[#E8E2D5] dark:border-[#1D4238] select-none shrink-0 ${
                      isFullscreen ? 'h-full flex items-center justify-center bg-black' : 'aspect-[9/16]'
                    }`}
                  >
                    {!hasFailed ? (
                      <div
                        onClick={() => handleStageTap(index, video.id)}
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
                          onLoadedMetadata={() => handleLoadedMetadata(index, video.id)}
                          onPlay={() => handleVideoPlay(index, video.id)}
                          onPlaying={() => handleVideoPlaying(video.id)}
                          onWaiting={() => handleVideoWaiting(video.id)}
                          onCanPlay={() => handleVideoCanPlay(video.id)}
                          onPause={() => handleVideoPause(index, video.id)}
                          onEnded={() => handleVideoEnded(index, video.id)}
                          onTimeUpdate={() => handleTimeUpdate(index, video.id)}
                          onError={() => handleVideoError(video.id)}
                          aria-label={`Vídeo: ${video.title}`}
                          className={`w-full h-full ${isFullscreen ? 'object-contain' : 'object-cover'}`}
                        >
                          Seu navegador não suporta reprodução de vídeo HTML5.
                        </video>

                        {/* Discreet Buffering Spinner (4G/5G immediate feedback, GPU-only) */}
                        {isBuffering && (
                          <div
                            role="status"
                            aria-label="Carregando vídeo"
                            className="pointer-events-none absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 z-30 w-16 h-16 rounded-full bg-black/50 border border-white/25 flex items-center justify-center"
                          >
                            <span className="w-7 h-7 rounded-full border-2 border-white/25 border-t-[#D9B253] animate-video-spinner" />
                          </div>
                        )}

                        {/* Centered 64x64px Play / Pause Button (auto-hides after 1.5s while playing) */}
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
                          className={`absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 z-20 w-16 h-16 rounded-full flex items-center justify-center active:scale-95 transition-[opacity,transform] duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] ${
                            isBuffering
                              ? 'opacity-0 pointer-events-none'
                              : !isPlaying
                                ? 'bg-[#06352C]/85 border border-[#D9B253]/75 text-white shadow-lg opacity-100 pointer-events-auto'
                                : showControls
                                  ? 'bg-black/45 border border-white/30 text-white opacity-90 hover:opacity-100 pointer-events-auto'
                                  : 'bg-black/45 border border-white/30 text-white opacity-0 pointer-events-none'
                          }`}
                        >
                          {isPlaying ? <PauseIcon /> : <PlayIcon />}
                        </button>

                        {/* Top-Right Stacked Circular Controls: Audio (Mute) + Fullscreen (zero backdrop-filter) */}
                        <div
                          onClick={(event) => event.stopPropagation()}
                          className={`absolute top-3 right-3 z-20 flex flex-col gap-2 transition-opacity duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] ${
                            showControls
                              ? 'opacity-100 pointer-events-auto'
                              : 'opacity-0 pointer-events-none'
                          }`}
                        >
                          <button
                            type="button"
                            onClick={() => toggleMute(index, video.id)}
                            aria-label={isMuted ? 'Ativar som do vídeo' : 'Silenciar vídeo'}
                            aria-pressed={isMuted}
                            style={{
                              touchAction: 'manipulation',
                              WebkitTapHighlightColor: 'transparent',
                            }}
                            className="w-10 h-10 rounded-full bg-black/50 border border-white/25 text-white flex items-center justify-center hover:bg-black/70 active:scale-95 transition-[transform,background-color] duration-200 ease-[cubic-bezier(0.22,1,0.36,1)]"
                          >
                            {isMuted ? <VolumeOffIcon /> : <VolumeOnIcon />}
                          </button>

                          <button
                            type="button"
                            onClick={() => toggleFullscreen(index)}
                            aria-label={isFullscreen ? 'Sair da tela cheia' : 'Expandir vídeo em tela cheia'}
                            aria-pressed={isFullscreen}
                            style={{
                              touchAction: 'manipulation',
                              WebkitTapHighlightColor: 'transparent',
                            }}
                            className="w-10 h-10 rounded-full bg-black/50 border border-white/25 text-white flex items-center justify-center hover:bg-black/70 active:scale-95 transition-[transform,background-color] duration-200 ease-[cubic-bezier(0.22,1,0.36,1)]"
                          >
                            {isFullscreen ? <FullscreenExitIcon /> : <FullscreenEnterIcon />}
                          </button>
                        </div>

                        {/* Minimalist Bottom Control Bar: Scrubbable Range + mm:ss / mm:ss + 1x/2x/3x */}
                        <div
                          onClick={(event) => event.stopPropagation()}
                          className={`absolute inset-x-0 bottom-0 z-20 px-3 pt-7 pb-2.5 bg-gradient-to-t from-black/80 via-black/40 to-transparent transition-opacity duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] ${
                            showControls
                              ? 'opacity-100 pointer-events-auto'
                              : 'opacity-0 pointer-events-none'
                          }`}
                        >
                          {/* Scrubbable Progress Bar */}
                          <div className="relative flex items-center h-5">
                            <div
                              aria-hidden="true"
                              className="pointer-events-none absolute inset-x-0 h-1 rounded-full bg-white/30 overflow-hidden"
                            >
                              <div
                                className="h-full w-full origin-left bg-[#D9B253]"
                                style={{ transform: `scaleX(${progressRatio})` }}
                              />
                            </div>
                            <input
                              type="range"
                              min={0}
                              max={duration > 0 ? duration : 100}
                              step={0.1}
                              value={duration > 0 ? currentTime : 0}
                              onPointerDown={handleSeekStart}
                              onPointerUp={() => handleSeekEnd(index)}
                              onMouseDown={handleSeekStart}
                              onMouseUp={() => handleSeekEnd(index)}
                              onTouchStart={handleSeekStart}
                              onTouchEnd={() => handleSeekEnd(index)}
                              onChange={(event) => handleSeekChange(event, index, video.id)}
                              aria-label={`Progresso do vídeo ${video.title}`}
                              className="video-scrubber relative z-10 w-full h-5"
                            />
                          </div>

                          {/* Time Readout (mm:ss / mm:ss) + Playback Speed Toggle (1x / 2x / 3x) */}
                          <div className="mt-0.5 flex items-center justify-between gap-2">
                            <span className="text-[11px] font-medium text-white/95 tabular-nums tracking-tight">
                              {formatTime(currentTime)} / {formatTime(duration)}
                            </span>

                            <button
                              type="button"
                              onClick={() => cycleSpeed(index, video.id)}
                              aria-label={`Velocidade de reprodução ${speed}x. Toque para alternar entre 1x, 2x e 3x`}
                              className="min-w-[36px] h-7 px-2 rounded-lg bg-black/50 border border-white/25 text-[11px] font-semibold text-[#F3DC96] tabular-nums flex items-center justify-center hover:bg-black/70 hover:border-[#D9B253]/70 active:scale-95 transition-[transform,background-color,border-color] duration-200 ease-[cubic-bezier(0.22,1,0.36,1)]"
                            >
                              {speed}x
                            </button>
                          </div>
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
