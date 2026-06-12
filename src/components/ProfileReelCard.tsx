import { useEffect, useMemo, useState } from 'react';

const profileCandidates = [
  '/assets/profile/profile-01.jpg',
  '/assets/profile/profile-02.jpg',
  '/assets/profile/profile-03.jpg',
];

export default function ProfileReelCard() {
  const [availablePhotos, setAvailablePhotos] = useState(profileCandidates);
  const [activeIndex, setActiveIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);

  const activePhoto = availablePhotos[activeIndex];
  const total = availablePhotos.length;
  const displayIndex = total > 0 ? activeIndex + 1 : 0;

  const dots = useMemo(() => (total > 0 ? availablePhotos : ['placeholder']), [availablePhotos, total]);

  useEffect(() => {
    if (total <= 1 || isPaused) return;

    const timer = window.setInterval(() => {
      setActiveIndex((current) => (current + 1) % total);
    }, 5600);

    return () => window.clearInterval(timer);
  }, [isPaused, total]);

  useEffect(() => {
    if (activeIndex >= total) {
      setActiveIndex(0);
    }
  }, [activeIndex, total]);

  const removeMissingPhoto = (photo: string) => {
    setAvailablePhotos((current) => current.filter((item) => item !== photo));
  };

  return (
    <div
      className="relative mx-auto w-full max-w-[480px]"
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
    >
      <div className="image-frame image-frame-strong rotate-[0.7deg] bg-white">
        <div className="absolute right-5 top-5 z-10 rotate-3 border-2 border-ink bg-[var(--accent-yellow)] px-3 py-1 text-xs font-black shadow-[2px_2px_0_#111]">
          PROFILE / 77
        </div>

        <div className="relative aspect-[4/5] overflow-hidden rounded-[14px] border-2 border-ink bg-mist">
          {activePhoto ? (
            <img
              alt={`黄琦 / 77 个人照片 ${displayIndex}`}
              className="h-full w-full object-cover"
              onError={() => removeMissingPhoto(activePhoto)}
              src={activePhoto}
            />
          ) : (
            <div className="dot-board relative grid h-full place-items-center overflow-hidden px-8 text-center">
              <span className="accent-tile left-8 top-16 h-16 w-16 rounded-full bg-[var(--accent-lavender)]" />
              <span className="accent-tile right-8 top-28 h-10 w-28 bg-[var(--accent-cyan)]" />
              <span className="accent-tile bottom-24 left-10 h-28 w-24 bg-[var(--accent-pink)]" />
              <span className="accent-tile bottom-20 right-12 h-24 w-28 bg-[var(--accent-yellow)]" />
              <div className="relative z-10 rounded-[18px] border-[3px] border-ink bg-white px-8 py-7 shadow-[7px_7px_0_#111]">
                <p className="text-7xl font-black leading-none">77</p>
                <p className="mt-4 text-sm font-black uppercase text-graphite">
                  profile photo pending
                </p>
                <p className="mt-2 text-sm leading-6 text-graphite">
                  将 profile-01.jpg / 02 / 03 放入 profile 文件夹后自动启用轮播。
                </p>
              </div>
            </div>
            )}
        </div>

        <div className="mt-4 flex items-center justify-between gap-4">
          <p className="text-sm font-black uppercase text-graphite">
            PHOTO {String(displayIndex || 1).padStart(2, '0')} / {String(total || 3).padStart(2, '0')}
          </p>
          <div className="flex gap-2">
            {dots.map((dot, index) => (
              <button
                aria-label={`切换到第 ${index + 1} 张照片`}
                className={`h-3 rounded-full border-2 border-ink transition-all ${
                  index === activeIndex ? 'w-8 bg-[var(--accent-yellow)]' : 'w-3 bg-white'
                }`}
                key={dot}
                onClick={() => setActiveIndex(index)}
                type="button"
              />
            ))}
          </div>
        </div>
      </div>

      <div className="absolute -bottom-5 -left-5 w-28 rotate-[-6deg] rounded-[10px] border-2 border-ink bg-white p-2 shadow-[4px_4px_0_#ffc900] md:w-32">
        <img
          alt="黑色手绘签名贴纸"
          className="w-full rounded-[2px] object-cover opacity-80 mix-blend-multiply"
          src="/assets/profile/hero-doodle.png"
        />
      </div>
    </div>
  );
}
