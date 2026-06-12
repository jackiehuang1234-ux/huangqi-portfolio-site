import ProfileReelCard from './ProfileReelCard';

export default function HeroSection() {
  return (
    <section
      id="hero"
      className="px-4 py-10 md:px-8 md:py-16"
    >
      <div className="window-frame mx-auto max-w-7xl bg-white">
        <div className="window-bar px-4 md:px-6">
          <div className="flex items-center gap-3">
            <span className="h-3 w-3 rounded-full border-2 border-ink bg-[var(--accent-pink)]" />
            <span className="h-3 w-3 rounded-full border-2 border-ink bg-[var(--accent-yellow)]" />
            <span className="h-3 w-3 rounded-full border-2 border-ink bg-[var(--accent-green)]" />
            <span className="ml-3 rounded-full border-2 border-ink px-4 py-1 text-sm font-black">
              Friends of 77
            </span>
          </div>
          <span className="hidden rounded-[6px] border-2 border-ink bg-[var(--accent-lavender)] px-5 py-2 text-sm font-black md:inline-block">
            !dea board
          </span>
        </div>
        <div className="dot-board relative grid min-h-[calc(100vh-170px)] items-center gap-10 overflow-hidden px-5 py-12 md:grid-cols-[1.08fr_0.92fr] md:px-12 md:py-16">
          <span className="accent-tile left-[48%] top-20 hidden h-8 w-24 bg-[var(--accent-cyan)] md:block" />
          <span className="accent-tile bottom-20 left-10 h-8 w-24 bg-[var(--accent-pink)]" />
          <span className="accent-tile right-[12%] top-[18%] hidden h-16 w-16 rotate-3 bg-[var(--accent-lavender)] md:block">
            <span className="grid h-full place-items-center text-4xl font-black">*</span>
          </span>

          <div className="relative z-10">
            <div className="mb-8 inline-flex rotate-[-2deg] items-center gap-3 rounded-[6px] border-2 border-ink bg-white px-4 py-2 font-black sticker-shadow">
              <span>!dea</span>
              <span className="h-2 w-2 rounded-full bg-ink" />
              <span>personal brand site</span>
            </div>
            <h1 className="max-w-4xl text-[clamp(3rem,8vw,4.5rem)] font-extrabold leading-[0.95] tracking-[-0.03em] drop-shadow-[3px_3px_0_rgba(255,255,255,0.95)]">
              黄琦
              <span className="block">/ 77</span>
            </h1>
            <p className="mt-8 text-xl font-bold md:text-3xl">
              创意策划 × 产品营销 × 内容统筹
            </p>
            <p className="mt-6 max-w-2xl text-lg leading-8 text-graphite md:text-xl md:leading-9">
              10 年甲乙方整合营销经验，擅长从产品概念、创意策略、内容表达到执行落地，为品牌和产品找到更有记忆点的表达方式。
            </p>
            <p className="mt-7 inline text-xl font-bold leading-relaxed highlight-underline md:text-2xl">
              用创意为品牌和产品注入灵魂。
            </p>
            <div className="mt-10 flex flex-wrap gap-3">
              <a className="rounded-full border-2 border-ink bg-ink px-6 py-3 font-black text-paper" href="#cases">
                查看能力
              </a>
              <a className="rounded-full border-2 border-ink bg-[var(--accent-yellow)] px-6 py-3 font-black shadow-[3px_3px_0_#111]" href="#cases">
                查看作品
              </a>
              <a className="rounded-full border-2 border-ink bg-white px-6 py-3 font-black" href="#contact">
                联系我
              </a>
            </div>
          </div>
          <ProfileReelCard />
        </div>
      </div>
    </section>
  );
}
