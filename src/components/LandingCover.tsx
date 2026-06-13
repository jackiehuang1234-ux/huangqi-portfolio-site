import { useCallback, useEffect, useRef, useState } from 'react';
import { motion } from 'framer-motion';
import { landingVideo } from '../config/landing';

type MediaState = 'video' | 'placeholder';

type Props = {
  onComplete: () => void;
};

const HOLD_DURATION_MS = 2500;
const FALLBACK_EXIT_MS = 5000;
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
  const previousScrollStylesRef = useRef({
    bodyOverflow: '',
    bodyOverscroll: '',
    htmlOverflow: '',
    htmlOverscroll: '',
  });

  const queueTimer = (callback: () => void, delay: number) => {
    const timer = window.setTimeout(callback, delay);
    timersRef.current.push(timer);
    return timer;
  };

  const clearTimers = () => {
    timersRef.current.forEach((timer) => window.clearTimeout(timer));
    timersRef.current = [];
  };

  const restorePageScroll = () => {
    const previous = previousScrollStylesRef.current;
    document.body.style.overflow = previous.bodyOverflow || '';
    document.body.style.overscrollBehavior = previous.bodyOverscroll || '';
    document.documentElement.style.overflow = previous.htmlOverflow || '';
    document.documentElement.style.overscrollBehavior = previous.htmlOverscroll || '';
  };

  const exitLanding = () => {
    if (isExitingRef.current) return;
    isExitingRef.current = true;
    clearTimers();
    setIsHolding(false);
    setIsExiting(true);

    queueTimer(() => {
      restorePageScroll();
      window.scrollTo({ top: 0, left: 0, behavior: 'auto' });
      onComplete();
    }, EXIT_DURATION_MS);
  };

  useEffect(() => {
    const previousOverflow = document.body.style.overflow;
    const previousOverscroll = document.body.style.overscrollBehavior;
    const previousHtmlOverflow = document.documentElement.style.overflow;
    const previousHtmlOverscroll = document.documentElement.style.overscrollBehavior;
    previousScrollStylesRef.current = {
      bodyOverflow: previousOverflow,
      bodyOverscroll: previousOverscroll,
      htmlOverflow: previousHtmlOverflow,
      htmlOverscroll: previousHtmlOverscroll,
    };
    window.scrollTo({ top: 0, left: 0, behavior: 'auto' });
    document.body.style.overflow = 'hidden';
    document.body.style.overscrollBehavior = 'none';
    document.documentElement.style.overflow = 'hidden';
    document.documentElement.style.overscrollBehavior = 'none';
    queueTimer(exitLanding, FALLBACK_EXIT_MS);

    return () => {
      clearTimers();
      restorePageScroll();
    };
  }, []);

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
    exitLanding();
  };

  const handleVideoStalled = () => {
    if (isExitingRef.current) return;
    queueTimer(exitLanding, 1000);
  };

  return (
    <motion.section
      animate={{ opacity: isExiting ? 0.98 : 1, y: isExiting ? '-100%' : 0 }}
      className="fixed inset-0 z-[100] grid h-[100svh] min-h-[100svh] place-items-center overflow-hidden bg-[#faf9f4] px-5 py-6 text-ink"
      onPointerDown={attemptVideoPlayback}
      transition={{ duration: EXIT_DURATION_SECONDS, ease: EXIT_EASE }}
    >
      <motion.div
        animate={{ opacity: 1, y: 0 }}
        className="landing-intro-stage relative grid h-full w-full place-items-center overflow-hidden"
        initial={{ opacity: 0, y: 16 }}
        transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
      >
        <motion.div
          animate={{ opacity: 1, scale: 1, y: 0 }}
          className="landing-video-card relative z-10 mx-auto grid place-items-center"
          initial={{ opacity: 0, scale: 0.985, y: 14 }}
          onClick={attemptVideoPlayback}
          transition={{ delay: 0.16, duration: 0.72, ease: [0.22, 1, 0.36, 1] }}
        >
          <div className="landing-intro-video-frame relative aspect-[9/16] w-[min(68vw,330px)] overflow-hidden bg-[#faf9f4] sm:w-[min(58vw,370px)] md:w-[clamp(360px,28vw,430px)]">
            {mediaState === 'video' && (
              <video
                autoPlay
                className={`h-full w-full object-contain transition-opacity duration-200 ${
                  isVideoPlaying ? 'opacity-100' : 'opacity-0'
                }`}
                muted
                onAbort={exitLanding}
                onCanPlay={attemptVideoPlayback}
                onEnded={handleVideoEnded}
                onError={exitLanding}
                onPlaying={revealVideoAfterMotionStarts}
                onStalled={handleVideoStalled}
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
        </motion.div>
        <button
          className="absolute bottom-5 right-5 z-20 border-b border-ink/10 bg-transparent px-0 py-0.5 text-[10px] font-medium lowercase tracking-[0.08em] text-ink/40 transition-colors hover:border-ink/30 hover:text-ink/65 md:bottom-8 md:right-9"
          onClick={exitLanding}
          type="button"
        >
          skip
        </button>
      </motion.div>
    </motion.section>
  );
}

function LandingVideoPlaceholder() {
  return (
    <div className="h-full w-full bg-[#faf9f4]" />
  );
}
