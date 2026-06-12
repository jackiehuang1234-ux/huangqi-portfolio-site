import { useCallback, useEffect, useRef, useState } from 'react';
import { motion } from 'framer-motion';
import { landingVideo } from '../config/landing';

type MediaState = 'video' | 'placeholder';

type Props = {
  onComplete: () => void;
};

const HOLD_DURATION_MS = 2500;
const EXIT_DURATION_MS = 1050;
const EXIT_DURATION_SECONDS = EXIT_DURATION_MS / 1000;
const EXIT_EASE = [0.76, 0, 0.24, 1] as const;

export default function LandingCover({ onComplete }: Props) {
  const [mediaState, setMediaState] = useState<MediaState>('video');
  const [isVideoPlaying, setIsVideoPlaying] = useState(false);
  const [isHolding, setIsHolding] = useState(false);
  const [isExiting, setIsExiting] = useState(false);
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const isExitingRef = useRef(false);
  const timersRef = useRef<number[]>([]);

  const queueTimer = (callback: () => void, delay: number) => {
    const timer = window.setTimeout(callback, delay);
    timersRef.current.push(timer);
    return timer;
  };

  const clearTimers = () => {
    timersRef.current.forEach((timer) => window.clearTimeout(timer));
    timersRef.current = [];
  };

  useEffect(() => {
    const previousOverflow = document.body.style.overflow;
    const previousOverscroll = document.body.style.overscrollBehavior;
    const previousHtmlOverflow = document.documentElement.style.overflow;
    const previousHtmlOverscroll = document.documentElement.style.overscrollBehavior;
    window.scrollTo({ top: 0, left: 0, behavior: 'auto' });
    document.body.style.overflow = 'hidden';
    document.body.style.overscrollBehavior = 'none';
    document.documentElement.style.overflow = 'hidden';
    document.documentElement.style.overscrollBehavior = 'none';

    return () => {
      clearTimers();
      document.body.style.overflow = previousOverflow;
      document.body.style.overscrollBehavior = previousOverscroll;
      document.documentElement.style.overflow = previousHtmlOverflow;
      document.documentElement.style.overscrollBehavior = previousHtmlOverscroll;
    };
  }, []);

  const exitLanding = () => {
    if (isExitingRef.current) return;
    isExitingRef.current = true;
    setIsHolding(false);
    setIsExiting(true);

    queueTimer(() => {
      window.scrollTo({ top: 0, left: 0, behavior: 'auto' });
      onComplete();
    }, EXIT_DURATION_MS);
  };

  const attemptVideoPlayback = useCallback(() => {
    const video = videoRef.current;
    if (!video || mediaState !== 'video') return;

    video.defaultMuted = true;
    video.muted = true;
    video.playsInline = true;

    const playPromise = video.play();
    if (playPromise !== undefined) {
      playPromise.catch(() => {
        // Mobile browsers may still block autoplay; keep the video area blank until playback starts.
      });
    }
  }, [mediaState]);

  useEffect(() => {
    attemptVideoPlayback();
  }, [attemptVideoPlayback]);

  const revealVideoAfterMotionStarts = () => {
    const video = videoRef.current;
    if (!video) return;
    if (!video.paused && video.currentTime > 0.08) {
      setIsVideoPlaying(true);
    }
  };

  const handleVideoEnded = () => {
    if (isExitingRef.current || isHolding) return;
    setIsHolding(true);
    queueTimer(exitLanding, HOLD_DURATION_MS);
  };

  return (
    <motion.section
      animate={{ opacity: isExiting ? 0.98 : 1, y: isExiting ? '-100%' : 0 }}
      className="fixed inset-0 z-[100] h-[100dvh] overflow-hidden bg-ink px-4 py-4 text-paper md:px-6 md:py-6"
      onPointerDown={attemptVideoPlayback}
      transition={{ duration: EXIT_DURATION_SECONDS, ease: EXIT_EASE }}
    >
      <motion.div
        animate={{ opacity: 1, y: 0 }}
        className="window-frame mx-auto flex h-[calc(100dvh-32px)] max-w-7xl flex-col bg-white text-ink md:h-[calc(100dvh-48px)]"
        initial={{ opacity: 0, y: 16 }}
        transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
      >
        <div className="window-bar px-4 md:px-6">
          <div className="flex items-center gap-3">
            <span className="h-3 w-3 rounded-full border-2 border-ink bg-[var(--accent-pink)]" />
            <span className="h-3 w-3 rounded-full border-2 border-ink bg-[var(--accent-yellow)]" />
            <span className="h-3 w-3 rounded-full border-2 border-ink bg-[var(--accent-green)]" />
            <span className="ml-2 rounded-full border-2 border-ink px-4 py-1 text-sm font-black">
              PERSONAL ARCHIVE
            </span>
          </div>
        </div>

        <div className="landing-cover-body dot-board relative grid min-h-0 flex-1 items-center gap-4 overflow-hidden px-5 py-4 md:grid-cols-[0.9fr_1.1fr] md:gap-8 md:px-12 md:py-8 lg:px-16">
          <span className="accent-tile left-[44%] top-[16%] hidden h-8 w-24 bg-[var(--accent-cyan)] md:block" />
          <span className="accent-tile bottom-[14%] left-8 h-8 w-24 bg-[var(--accent-pink)]" />

          <div className="relative z-20 max-w-xl">
            <motion.div
              animate={{ opacity: 1, y: 0 }}
              className="mb-4 flex items-center gap-3 md:mb-5"
              initial={{ opacity: 0, y: 10 }}
              transition={{ delay: 0.08, duration: 0.5 }}
            >
              <span className="h-1.5 w-10 rounded-full bg-[var(--accent-yellow)]" />
              <span className="text-[10px] font-black uppercase tracking-[0.16em] text-graphite md:text-xs">
                Personal File
              </span>
            </motion.div>
            <motion.h1
              animate={{ opacity: 1, y: 0 }}
              className="whitespace-nowrap text-[clamp(1.75rem,4vw,3.625rem)] font-extrabold leading-none tracking-[-0.03em]"
              initial={{ opacity: 0, y: 12 }}
              transition={{ delay: 0.12, duration: 0.55 }}
            >
              HUANG QI / 77
            </motion.h1>
            <motion.p
              animate={{ opacity: 1, y: 0 }}
              className="mt-4 max-w-lg text-[clamp(1rem,1.8vw,1.625rem)] font-bold leading-tight text-ink md:mt-5"
              initial={{ opacity: 0, y: 16 }}
              transition={{ delay: 0.2, duration: 0.62 }}
            >
              Personal Portfolio / 简历作品集
            </motion.p>
            <motion.div
              animate={{ opacity: 1, y: 0 }}
              className="mt-4 flex max-w-lg flex-wrap gap-2 md:gap-2.5"
              initial={{ opacity: 0, y: 12 }}
              transition={{ delay: 0.3, duration: 0.58 }}
            >
              {['Creative Strategy', 'Product Marketing', 'Content System'].map((label) => (
                <span
                  className="rounded-full border border-ink bg-white/85 px-3 py-1.5 text-[11px] font-semibold text-graphite md:text-[13px]"
                  key={label}
                >
                  {label}
                </span>
              ))}
            </motion.div>
            <motion.p
              animate={{ opacity: 1, y: 0 }}
              className="landing-description mt-5 max-w-[420px] text-xs font-semibold leading-6 text-graphite md:text-sm md:leading-6"
              initial={{ opacity: 0, y: 12 }}
              transition={{ delay: 0.34, duration: 0.55 }}
            >
              A portfolio of ideas, stories and systems.
            </motion.p>
            <motion.button
              animate={{ opacity: 1, y: 0 }}
              className="landing-enter-button mt-7 rounded-full border-2 border-ink bg-[var(--accent-yellow)] px-6 py-2.5 text-sm font-black text-ink shadow-[4px_4px_0_#111] transition-transform hover:-translate-y-1 md:mt-8 md:px-7 md:text-[15px]"
              initial={{ opacity: 0, y: 12 }}
              onClick={exitLanding}
              transition={{ delay: 0.38, duration: 0.55 }}
              type="button"
            >
              Enter Portfolio →
            </motion.button>
          </div>

          <motion.div
            animate={{ opacity: 1, scale: 1, y: 0 }}
            className="landing-video-card relative z-10 mx-auto flex min-h-0 w-full max-w-[300px] justify-center sm:max-w-[340px] md:max-w-none"
            initial={{ opacity: 0, scale: 0.98, y: 18 }}
            onClick={attemptVideoPlayback}
            transition={{ delay: 0.18, duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
          >
            <div className="image-frame rotate-[0.6deg] bg-white p-3 shadow-[10px_10px_0_#111]">
              <div className="absolute right-5 top-5 z-20 rotate-3 rounded-[6px] border-2 border-ink bg-[var(--accent-yellow)] px-3 py-1 text-xs font-black shadow-[2px_2px_0_#111]">
                !dea reel
              </div>
              <div className="relative aspect-[9/16] h-[min(42dvh,360px)] overflow-hidden rounded-[16px] border-2 border-ink bg-white sm:h-[min(56dvh,520px)] md:h-[min(76dvh,760px)]">
                {mediaState === 'video' && (
                  <video
                    autoPlay
                    className={`h-full w-full object-contain transition-opacity duration-200 ${
                      isVideoPlaying ? 'opacity-100' : 'opacity-0'
                    }`}
                    muted
                    onCanPlay={attemptVideoPlayback}
                    onEnded={handleVideoEnded}
                    onError={() => setMediaState('placeholder')}
                    onPlaying={revealVideoAfterMotionStarts}
                    onTimeUpdate={revealVideoAfterMotionStarts}
                    playsInline
                    preload="auto"
                    ref={videoRef}
                  >
                    <source src={landingVideo.video} type="video/mp4" />
                  </video>
                )}
                {mediaState === 'placeholder' && <LandingVideoPlaceholder />}
              </div>
              <div className="mt-4 flex items-center justify-between gap-4">
                <button
                  className="ml-auto rounded-full border-2 border-ink bg-white px-4 py-2 text-xs font-black transition-colors hover:bg-[var(--accent-yellow)]"
                  onClick={exitLanding}
                  type="button"
                >
                  Skip Intro
                </button>
              </div>
            </div>
          </motion.div>
        </div>
      </motion.div>
    </motion.section>
  );
}

function LandingVideoPlaceholder() {
  return (
    <div className="dot-board relative h-full w-full overflow-hidden">
      <span className="accent-tile left-[18%] top-[16%] h-14 w-14 rotate-3 bg-[var(--accent-lavender)]">
        <span className="grid h-full place-items-center text-3xl font-black">*</span>
      </span>
      <span className="accent-tile right-[16%] top-[34%] h-8 w-24 bg-[var(--accent-cyan)]" />
      <span className="accent-tile bottom-[20%] left-[18%] h-28 w-24 bg-[var(--accent-pink)]" />
      <span className="accent-tile bottom-[18%] right-[18%] h-24 w-28 bg-[var(--accent-yellow)]" />
      <div className="absolute inset-x-8 top-1/2 -translate-y-1/2 rounded-[22px] border-[3px] border-ink bg-white px-6 py-7 text-center shadow-[8px_8px_0_#111]">
        <p className="text-4xl font-black">MP4</p>
        <p className="mt-3 text-sm font-bold leading-6 text-graphite">
          Drop landing-cover.mp4 into public/assets/landing
        </p>
      </div>
    </div>
  );
}
