import { useCallback, useEffect, useRef, useState } from 'react';
import type { CaseItem } from '../types';

type Props = {
  activeCase: CaseItem | null;
  onClose: () => void;
  onSwitch: (direction: 'prev' | 'next') => void;
};

const detailLabels = ['项目背景', '关键挑战', '我的工作', '核心策略', '项目成果'] as const;
const showcaseDetailLabels = ['项目背景', '关键挑战', '我的工作', '核心策略'] as const;

export default function CaseModal({ activeCase, onClose, onSwitch }: Props) {
  const modalRootRef = useRef<HTMLDivElement | null>(null);
  const [imageIndex, setImageIndex] = useState(0);
  const [isImageViewerOpen, setIsImageViewerOpen] = useState(false);
  const [viewerImage, setViewerImage] = useState<string | null>(null);
  const [isLongImageViewer, setIsLongImageViewer] = useState(false);
  const [isClosing, setIsClosing] = useState(false);

  const requestClose = useCallback(() => {
    if (isClosing) return;
    setIsClosing(true);
    document.documentElement.classList.add('case-modal-closing');
    window.setTimeout(() => {
      document.documentElement.classList.remove('case-modal-closing');
      setIsClosing(false);
      onClose();
    }, 240);
  }, [isClosing, onClose]);

  useEffect(() => {
    setImageIndex(0);
    setIsImageViewerOpen(false);
    setViewerImage(null);
    setIsLongImageViewer(false);
    setIsClosing(false);
  }, [activeCase?.slug]);

  useEffect(() => {
    if (!activeCase) return;

    const frame = window.requestAnimationFrame(() => {
      const scrollContainer = modalRootRef.current?.querySelector<HTMLElement>(
        '.case-showcase-modal [class*="overflow-y-auto"]',
      );
      scrollContainer?.scrollTo({ top: 0, left: 0, behavior: 'auto' });
    });

    return () => window.cancelAnimationFrame(frame);
  }, [activeCase?.slug]);

  useEffect(() => {
    if (!activeCase) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') requestClose();
      if (event.key === 'ArrowLeft') onSwitch('prev');
      if (event.key === 'ArrowRight') onSwitch('next');
    };

    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKeyDown);

    return () => {
      document.documentElement.classList.remove('case-modal-closing');
      document.body.style.overflow = '';
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [activeCase, onSwitch, requestClose]);

  useEffect(() => {
    if (!activeCase) return;

    const strips = Array.from(document.querySelectorAll<HTMLElement>('.case-showcase-strip'));
    const cleanups = strips.map((strip) => {
      let isDragging = false;
      let startX = 0;
      let scrollLeft = 0;

      const handlePointerDown = (event: PointerEvent) => {
        if (event.pointerType === 'touch') return;
        isDragging = true;
        startX = event.pageX - strip.offsetLeft;
        scrollLeft = strip.scrollLeft;
        strip.classList.add('is-dragging');
      };
      const handlePointerMove = (event: PointerEvent) => {
        if (!isDragging) return;
        event.preventDefault();
        const x = event.pageX - strip.offsetLeft;
        strip.scrollLeft = scrollLeft - (x - startX);
      };
      const stopDragging = () => {
        isDragging = false;
        strip.classList.remove('is-dragging');
      };

      strip.addEventListener('pointerdown', handlePointerDown);
      strip.addEventListener('pointermove', handlePointerMove);
      strip.addEventListener('pointerup', stopDragging);
      strip.addEventListener('pointerleave', stopDragging);

      return () => {
        strip.removeEventListener('pointerdown', handlePointerDown);
        strip.removeEventListener('pointermove', handlePointerMove);
        strip.removeEventListener('pointerup', stopDragging);
        strip.removeEventListener('pointerleave', stopDragging);
      };
    });

    return () => cleanups.forEach((cleanup) => cleanup());
  }, [activeCase?.slug, isImageViewerOpen]);

  if (!activeCase) return null;

  const currentImage = activeCase.images[imageIndex] ?? activeCase.cover;
  const isFirstShowcaseCase = activeCase.slug === 'anker-anxincharge';

  if (isFirstShowcaseCase) {
    const showcaseImages = activeCase.images.slice(0, 5);

    return (
      <div
        aria-modal="true"
        className="fixed inset-0 z-50 flex items-center justify-center bg-ink/72 p-3 md:p-6"
        onClick={requestClose}
        ref={modalRootRef}
        role="dialog"
      >
        <div
          className="case-showcase-modal soundcore-feiyue-modal relative max-h-[92vh] w-full max-w-7xl overflow-hidden rounded-[10px] border border-ink bg-[#f7f3ea] shadow-[10px_10px_0_#111]"
          onClick={(event) => event.stopPropagation()}
        >
          <div className="flex items-start justify-between gap-4 border-b border-ink bg-white px-4 py-4 md:px-7 md:py-5">
            <div>
              <p className="text-[11px] font-black uppercase tracking-[0.14em] text-graphite md:text-xs">
                {activeCase.capability}
              </p>
              <h2 className="mt-1 text-xl font-black leading-tight md:text-3xl">
                {activeCase.title} - {activeCase.subtitle}
              </h2>
              <p className="mt-2 max-w-2xl text-sm font-semibold leading-6 text-graphite md:text-[15px]">
                {activeCase.description}
              </p>
            </div>
            <button
              aria-label="关闭案例弹窗"
              className="grid h-10 w-10 shrink-0 place-items-center rounded-full border border-ink bg-white text-xl font-black hover:border-pop hover:bg-pop"
              onClick={requestClose}
              type="button"
            >
              ×
            </button>
          </div>

          <div className="max-h-[calc(92vh-104px)] overflow-y-auto px-4 py-5 md:px-7 md:py-7">
            <div className="grid gap-5 lg:grid-cols-[0.9fr_1.1fr] lg:items-start">
              <div className="rounded-[8px] border border-ink/45 bg-white p-4 shadow-[0_12px_24px_rgba(17,17,17,0.08)] md:p-5">
                <p className="mb-4 inline-block rounded-[5px] border border-ink/60 bg-pop px-3 py-1 text-[11px] font-black uppercase shadow-[2px_2px_0_rgba(17,17,17,0.28)]">
                  Project Logic
                </p>
                <div className="grid gap-3">
                  {showcaseDetailLabels.map((label, index) => (
                    <section className="border-t border-dashed border-ink/20 pt-3 first:border-t-0 first:pt-0" key={label}>
                      <div className="mb-1.5 flex items-center gap-2">
                        <span className="grid h-6 w-6 shrink-0 place-items-center rounded-full border border-ink bg-[#f4c84a] text-xs font-black">
                          {index + 1}
                        </span>
                        <h3 className="text-sm font-black md:text-base">{label}</h3>
                      </div>
                      <p className="text-sm leading-7 text-graphite md:text-[15px] md:leading-7">
                        {activeCase.details[label]}
                      </p>
                    </section>
                  ))}
                </div>
              </div>

              <div className="grid gap-5">
                <article className="relative overflow-hidden rounded-[8px] border border-ink bg-white p-5 shadow-[0_14px_28px_rgba(17,17,17,0.1)] md:p-6">
                  <span className="absolute right-5 top-4 text-6xl font-black leading-none text-ink/[0.05] md:text-7xl">
                    TOP1
                  </span>
                  <p className="mb-4 inline-block rounded-[5px] border border-ink/60 bg-pop px-3 py-1 text-[11px] font-black uppercase shadow-[2px_2px_0_rgba(17,17,17,0.28)]">
                    Outcome
                  </p>
                  <h3 className="text-3xl font-black leading-none md:text-5xl">TOP1</h3>
                  <p className="mt-3 inline-block rounded-full border border-ink bg-[#f7f3ea] px-3 py-1 text-sm font-black">
                    安全快充
                  </p>
                  <p className="mt-4 max-w-xl text-base font-black leading-7 md:text-lg md:leading-8">
                    成为用户认知 Anker 的关键标签，成功占领
                    <span className="highlight-underline">“安全快充”</span>
                    赛道心智高地。
                  </p>
                  <p className="mt-4 border-t border-dashed border-ink/20 pt-4 text-sm leading-7 text-graphite md:text-[15px]">
                    {activeCase.details['项目成果']}
                  </p>
                </article>

                <div className="grid grid-cols-2 gap-3">
                  {activeCase.tags.map((tag) => (
                    <span
                      className="rounded-full border border-ink/50 bg-white px-3 py-2 text-center text-xs font-bold text-graphite md:text-sm"
                      key={tag}
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            </div>

            <section className="mt-6 rounded-[8px] border border-ink/45 bg-white p-4 shadow-[0_12px_24px_rgba(17,17,17,0.08)] md:p-5">
              <div className="mb-4 flex flex-wrap items-end justify-between gap-3">
                <div>
                  <p className="text-[11px] font-black uppercase tracking-[0.14em] text-graphite">Visual Showcase</p>
                  <h3 className="text-lg font-black md:text-xl">Visual Showcase / 作品展示</h3>
                  <p className="mt-1 text-xs font-semibold leading-5 text-graphite md:text-[13px]">
                    左右滑动浏览，点击查看完整大图
                  </p>
                </div>
                <span className="rounded-full border border-ink/45 bg-[#f7f3ea] px-3 py-1 text-xs font-bold text-graphite">
                  {showcaseImages.length} curated visuals
                </span>
              </div>

              <div className="case-showcase-strip -mx-1 flex snap-x snap-mandatory gap-4 overflow-x-auto px-1 pb-3">
                {showcaseImages.map((image, index) => (
                  <button
                    className={`case-showcase-image group relative min-w-[82vw] max-w-[340px] snap-center overflow-hidden rounded-[8px] border border-ink/55 bg-[#f7f3ea] p-3 text-left shadow-[0_10px_24px_rgba(17,17,17,0.08)] transition-[transform,border-color,box-shadow] hover:-translate-y-1 hover:border-pop hover:shadow-[0_14px_28px_rgba(17,17,17,0.12)] md:min-w-0 md:max-w-none ${
                      index === 0 ? 'md:w-[460px]' : 'md:w-[340px]'
                    }`}
                    key={image}
                    onClick={() => {
                      setImageIndex(index);
                      setViewerImage(image);
                      setIsImageViewerOpen(true);
                    }}
                    type="button"
                  >
                    <span className="absolute left-4 top-4 z-10 rounded-[4px] border border-ink bg-pop px-2 py-0.5 text-[10px] font-black">
                      VISUAL {String(index + 1).padStart(2, '0')}
                    </span>
                    <span className="absolute bottom-4 right-4 z-10 hidden rounded-full border border-ink/55 bg-white/90 px-3 py-1 text-xs font-black text-graphite opacity-0 transition-opacity group-hover:opacity-100 md:block">
                      View full image →
                    </span>
                    <span className="grid h-[360px] place-items-center rounded-[4px] border border-ink/15 bg-white md:h-[420px]">
                    <img
                      alt={`${activeCase.title} 精选视觉 ${index + 1}`}
                      className="max-h-full w-full rounded-[3px] object-contain"
                      src={image}
                    />
                    </span>
                  </button>
                ))}
              </div>
            </section>

            <div className="mt-6 flex gap-3">
              <button
                className="rounded-full border border-ink bg-white px-4 py-2.5 text-sm font-black hover:border-pop md:px-5 md:py-3"
                onClick={() => onSwitch('prev')}
                type="button"
              >
                上一个
              </button>
              <button
                className="rounded-full border border-ink bg-pop px-4 py-2.5 text-sm font-black shadow-[3px_3px_0_#111] md:px-5 md:py-3"
                onClick={() => onSwitch('next')}
                type="button"
              >
                下一个
              </button>
            </div>
          </div>

          {isImageViewerOpen && (
            <div
              className="absolute inset-0 z-20 flex items-center justify-center bg-ink/78 p-4"
              onClick={() => {
                setIsImageViewerOpen(false);
                setIsLongImageViewer(false);
              }}
            >
              <div
                className={`image-frame max-h-[86vh] bg-white ${isLongImageViewer ? 'w-[min(900px,92vw)] overflow-y-auto' : 'max-w-5xl'}`}
                onClick={(event) => event.stopPropagation()}
              >
                <button
                  className="absolute right-4 top-4 z-10 grid h-9 w-9 place-items-center rounded-full border border-ink bg-white text-lg font-black hover:bg-pop"
                  onClick={() => {
                    setIsImageViewerOpen(false);
                    setIsLongImageViewer(false);
                  }}
                  type="button"
                >
                  ×
                </button>
                <img
                  alt={`${activeCase.title} 放大视觉 ${imageIndex + 1}`}
                  className="max-h-[78vh] w-full rounded-[3px] object-contain"
                  src={viewerImage ?? activeCase.images[imageIndex] ?? activeCase.cover}
                />
              </div>
            </div>
          )}
        </div>
      </div>
    );
  }

  if (activeCase.slug === 'soundcore-feiyue') {
    const showcaseImages = activeCase.images.slice(0, 3);

    return (
      <div
        aria-modal="true"
        className="fixed inset-0 z-50 flex items-center justify-center bg-ink/72 p-3 md:p-6"
        onClick={requestClose}
        ref={modalRootRef}
        role="dialog"
      >
        <div
          className="case-showcase-modal relative max-h-[92vh] w-full max-w-7xl overflow-hidden rounded-[10px] border border-ink bg-[#f7f3ea] shadow-[10px_10px_0_#111]"
          onClick={(event) => event.stopPropagation()}
        >
          <div className="flex items-start justify-between gap-4 border-b border-ink bg-white px-4 py-3 md:px-7 md:py-4">
            <div>
              <p className="text-[11px] font-black uppercase tracking-[0.14em] text-graphite md:text-xs">
                {activeCase.capability}
              </p>
              <h2 className="mt-1 text-lg font-black leading-tight md:text-2xl">
                {activeCase.title} - {activeCase.subtitle}
              </h2>
              <p className="mt-1.5 max-w-2xl text-sm font-semibold leading-6 text-graphite">
                从不入耳耳机的独特形态中，提炼出兼具识别度与传播感的专属概念——
                <span className="highlight-underline">「飞跃线」</span>。
              </p>
            </div>
            <button
              aria-label="关闭案例弹窗"
              className="grid h-10 w-10 shrink-0 place-items-center rounded-full border border-ink bg-white text-xl font-black hover:border-pop hover:bg-pop"
              onClick={requestClose}
              type="button"
            >
              ×
            </button>
          </div>

          <div className="grid max-h-[calc(92vh-104px)] overflow-y-auto lg:grid-cols-[45fr_55fr]">
            <div className="border-b border-ink/25 bg-white p-4 md:p-6 lg:border-b-0 lg:border-r">
              <p className="mb-4 inline-block rounded-[5px] border border-ink/60 bg-pop px-3 py-1 text-[11px] font-black uppercase shadow-[2px_2px_0_rgba(17,17,17,0.28)]">
                从产品概念到视觉符号
              </p>
              <p className="mb-5 rounded-[8px] border border-ink/35 bg-[#f7f3ea] px-4 py-3 text-base font-black leading-7 md:text-lg md:leading-8">
                从不入耳耳机的独特形态中，提炼出兼具识别度与传播感的专属概念——
                <span className="highlight-underline">「飞跃线」</span>。
              </p>

              <section className="border-t border-dashed border-ink/20 pt-4">
                <h3 className="mb-2 text-sm font-black md:text-base">项目背景</h3>
                <p className="text-sm leading-7 text-graphite md:text-[15px]">
                  新品传播需要建立更鲜明的记忆点，让用户快速理解产品特点和使用场景。
                </p>
              </section>

              <section className="mt-5 rounded-[8px] border border-ink/40 bg-[#f7f3ea] p-4">
                <p className="mb-3 text-[11px] font-black uppercase tracking-[0.14em] text-graphite">
                  Concept Source
                </p>
                <div className="grid gap-4">
                  <article>
                    <div className="mb-2 flex items-center gap-2">
                      <span className="grid h-6 w-6 shrink-0 place-items-center rounded-full border border-ink bg-pop text-xs font-black">
                        1
                      </span>
                      <h4 className="text-sm font-black md:text-base">从产品形态找到专属概念</h4>
                    </div>
                    <p className="text-sm leading-7 text-graphite md:text-[15px]">
                      为快速切入不入耳耳机市场并构建差异化竞争壁垒，核心策略聚焦产品形态的独特性——从可拆卸后挂的
                      <span className="highlight-underline">半弧形曲线造型</span>
                      中，提炼出专属创意概念
                      <span className="highlight-underline">“飞跃线”</span>
                      ，以视觉化符号强化产品辨识度，打破市场同质化认知。
                    </p>
                  </article>

                  <article className="border-t border-dashed border-ink/20 pt-4">
                    <div className="mb-2 flex items-center gap-2">
                      <span className="grid h-6 w-6 shrink-0 place-items-center rounded-full border border-ink bg-pop text-xs font-black">
                        2
                      </span>
                      <h4 className="text-sm font-black md:text-base">从使用场景延展为传播符号</h4>
                    </div>
                    <p className="text-sm leading-7 text-graphite md:text-[15px]">
                      结合目标人群画像与竞品对标调研，明确不入耳耳机的核心使用场景为
                      <span className="highlight-underline">运动场景</span>
                      ；而“飞跃线”概念不仅契合运动人群追求活力、突破的精神需求，更能延伸为贯穿产品设计、传播视觉的统一符号，实现
                      <span className="highlight-underline">“产品功能 - 用户情感 - 品牌记忆”</span>
                      的深度绑定。
                    </p>
                  </article>
                </div>
              </section>

              <section className="mt-5 grid gap-4 md:grid-cols-2">
                <div className="rounded-[8px] border border-ink/35 bg-white p-4">
                  <h3 className="mb-3 text-sm font-black md:text-base">我的工作</h3>
                  <ul className="space-y-2 text-sm leading-6 text-graphite md:text-[15px]">
                    <li>参与产品概念提炼</li>
                    <li>梳理传播主题与视觉表达方向</li>
                    <li>推动“飞跃线”从命名概念延展为视觉语言</li>
                    <li>协同视觉内容落地，建立统一传播符号</li>
                  </ul>
                </div>
                <div className="rounded-[8px] border border-ink/35 bg-white p-4">
                  <h3 className="mb-3 text-sm font-black md:text-base">核心策略</h3>
                  <p className="text-sm leading-7 text-graphite md:text-[15px]">
                    不是单纯强调耳机参数，而是把产品形态特征转译成可传播、可识别、可延展的品牌符号，让“飞跃线”同时承担产品识别、场景联想与品牌记忆的作用。
                  </p>
                </div>
              </section>
            </div>

            <div className="bg-[#f7f3ea] p-4 md:p-5">
              <section className="rounded-[8px] border border-ink/45 bg-white p-3 shadow-[0_12px_24px_rgba(17,17,17,0.08)] md:p-4">
                <div className="mb-3 flex flex-wrap items-end justify-between gap-3">
                  <div>
                    <p className="text-[11px] font-black uppercase tracking-[0.14em] text-graphite">Visual Showcase</p>
                    <h3 className="text-lg font-black md:text-xl">案例图片展示</h3>
                    <p className="mt-1 text-xs font-semibold leading-5 text-graphite md:text-[13px]">点击查看大图</p>
                  </div>
                </div>

                <div className="case-showcase-strip -mx-1 flex snap-x snap-mandatory gap-4 overflow-x-auto px-1 pb-3 lg:grid lg:grid-cols-3 lg:overflow-visible lg:pb-0">
                  {showcaseImages.map((image, index) => (
                    <button
                      className="case-showcase-image group relative min-w-[82vw] max-w-[340px] snap-center overflow-hidden rounded-[8px] border border-ink/55 bg-[#f7f3ea] p-2 text-left shadow-[0_10px_24px_rgba(17,17,17,0.08)] transition-[transform,border-color,box-shadow] hover:-translate-y-1 hover:border-pop hover:shadow-[0_14px_28px_rgba(17,17,17,0.12)] md:min-w-[260px] md:max-w-[320px] lg:min-w-0 lg:max-w-none"
                      key={image}
                      onClick={() => {
                        setImageIndex(index);
                        setViewerImage(image);
                        setIsImageViewerOpen(true);
                      }}
                      type="button"
                    >
                      <span className="absolute left-3 top-3 z-10 rounded-[4px] border border-ink bg-pop px-2 py-0.5 text-[10px] font-black">
                        VISUAL {String(index + 1).padStart(2, '0')}
                      </span>
                      <span className="absolute bottom-3 right-3 z-10 hidden bg-white/90 px-2 py-1 text-[11px] font-black text-graphite opacity-0 transition-opacity group-hover:opacity-100 md:block">
                        View full image →
                      </span>
                      <span className="grid h-[240px] place-items-center rounded-[4px] border border-ink/15 bg-white md:h-[280px] lg:h-[320px]">
                        <img
                          alt={`${activeCase.title} 视觉展示 ${index + 1}`}
                          className="max-h-full w-full rounded-[3px] object-contain"
                          src={image}
                        />
                      </span>
                    </button>
                  ))}
                </div>
              </section>

              <div className="mt-5 flex gap-3">
                <button
                  className="rounded-full border border-ink bg-white px-4 py-2.5 text-sm font-black hover:border-pop md:px-5 md:py-3"
                  onClick={() => onSwitch('prev')}
                  type="button"
                >
                  上一个
                </button>
                <button
                  className="rounded-full border border-ink bg-pop px-4 py-2.5 text-sm font-black shadow-[3px_3px_0_#111] md:px-5 md:py-3"
                  onClick={() => onSwitch('next')}
                  type="button"
                >
                  下一个
                </button>
              </div>
            </div>
          </div>

          {isImageViewerOpen && (
            <div
              className="absolute inset-0 z-20 flex items-center justify-center bg-ink/78 p-4"
              onClick={() => setIsImageViewerOpen(false)}
            >
              <div className="image-frame max-h-[86vh] max-w-5xl bg-white" onClick={(event) => event.stopPropagation()}>
                <button
                  className="absolute right-4 top-4 z-10 grid h-9 w-9 place-items-center rounded-full border border-ink bg-white text-lg font-black hover:bg-pop"
                  onClick={() => setIsImageViewerOpen(false)}
                  type="button"
                >
                  ×
                </button>
                <img
                  alt={`${activeCase.title} 放大视觉 ${imageIndex + 1}`}
                  className="max-h-[78vh] w-full rounded-[3px] object-contain"
                  src={viewerImage ?? activeCase.images[imageIndex] ?? activeCase.cover}
                />
              </div>
            </div>
          )}
        </div>
      </div>
    );
  }

  if (activeCase.slug === 'soundcore-liangbo') {
    const basePath = '/assets/cases/soundcore-liangbo';
    const tvcScenes = [
      `${basePath}/tvc-scene-01.png`,
      `${basePath}/tvc-scene-02.png`,
      `${basePath}/tvc-scene-03.png`,
      `${basePath}/tvc-scene-04.png`,
      `${basePath}/tvc-scene-05.png`,
    ];
    const resultItems = [
      {
        title: '梁博为 soundcore 改编品牌推广曲',
        text: '当月 QQ 音乐巅峰人气榜 TOP7',
        image: `${basePath}/result-music-01.png`,
      },
      {
        title: '50+ 音乐类 KOL 种草转化',
        text: '以音乐人语境延展品牌可信度',
        image: `${basePath}/result-KOL.png`,
      },
      {
        title: '三个创意大奖',
        text: '金瞳奖 *2 + 虎啸奖 *1',
        image: `${basePath}/result-awards-01.png`,
      },
      {
        title: '内部高层点赞',
        text: 'CEO 及中国区负责人认可',
        image: `${basePath}/result-internal.png`,
      },
    ];
    const metrics = [
      ['1.4亿+', '视频总曝光'],
      ['3000套', '声阔 × 梁博代言款售罄'],
      ['TOP 3', '上市首周销量'],
      ['NO.1', '中国音频品牌潜力用户增速排名'],
    ];
    const openVisual = (image: string, isLongImage = false) => {
      setViewerImage(image);
      setIsLongImageViewer(isLongImage);
      setIsImageViewerOpen(true);
    };

    return (
      <div
        aria-modal="true"
        className="fixed inset-0 z-50 flex items-center justify-center bg-ink/72 p-3 md:p-6"
        onClick={requestClose}
        ref={modalRootRef}
        role="dialog"
      >
        <div
          className="case-showcase-modal relative max-h-[92vh] w-full max-w-7xl overflow-hidden rounded-[10px] border border-ink bg-[#f7f3ea] shadow-[10px_10px_0_#111]"
          onClick={(event) => event.stopPropagation()}
        >
          <div className="flex items-start justify-between gap-4 border-b border-ink bg-white px-4 py-4 md:px-7 md:py-5">
            <div>
              <p className="text-[11px] font-black uppercase tracking-[0.14em] text-graphite md:text-xs">
                02.1 SHOWCASE · {activeCase.capability}
              </p>
              <h2 className="mt-1 text-xl font-black leading-tight md:text-3xl">
                soundcore × 梁博 品牌代言 campaign
              </h2>
              <p className="mt-2 max-w-3xl text-sm font-semibold leading-6 text-graphite md:text-[15px]">
                soundcore 首次进入中国市场，需要快速建立“专业音频品牌”的高端认知，并通过梁博的音乐人气质建立品牌信任感与精神共鸣。
              </p>
            </div>
            <button
              aria-label="关闭案例弹窗"
              className="grid h-10 w-10 shrink-0 place-items-center rounded-full border border-ink bg-white text-xl font-black hover:border-pop hover:bg-pop"
              onClick={requestClose}
              type="button"
            >
              ×
            </button>
          </div>

          <div className="max-h-[calc(92vh-108px)] overflow-y-auto px-4 py-5 md:px-7 md:py-7">
            <section className="grid gap-5 lg:grid-cols-[0.9fr_1.1fr]">
              <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-1">
                <article className="rounded-[8px] border border-ink/45 bg-white p-4 shadow-[0_12px_24px_rgba(17,17,17,0.08)] md:p-5">
                  <p className="mb-3 inline-block rounded-[5px] border border-ink/60 bg-pop px-3 py-1 text-[11px] font-black uppercase shadow-[2px_2px_0_rgba(17,17,17,0.28)]">
                    项目背景
                  </p>
                  <p className="text-sm leading-7 text-graphite md:text-[15px]">
                    soundcore 首次进入中国市场，需要快速建立“专业音频品牌”的高端认知，突围国际巨头林立的音频红海市场。
                  </p>
                </article>
                <article className="rounded-[8px] border border-ink/45 bg-white p-4 shadow-[0_12px_24px_rgba(17,17,17,0.08)] md:p-5">
                  <p className="mb-3 inline-block rounded-[5px] border border-ink/60 bg-[#f7f3ea] px-3 py-1 text-[11px] font-black uppercase">
                    关键工作
                  </p>
                  <p className="text-sm leading-7 text-graphite md:text-[15px]">
                    全程主导创意概念提炼、脚本策划、TVC 文案撰写及传播内容落地。
                  </p>
                </article>
              </div>

              <button
                className="group relative overflow-hidden rounded-[8px] border border-ink/45 bg-white p-3 shadow-[0_12px_24px_rgba(17,17,17,0.08)] transition-transform hover:-translate-y-1"
                onClick={() => openVisual(`${basePath}/hero.png`)}
                type="button"
              >
                <span className="absolute left-4 top-4 z-10 rounded-[4px] border border-ink bg-pop px-2 py-0.5 text-[10px] font-black">
                  HERO
                </span>
                <img
                  alt="soundcore × 梁博 案例主视觉"
                  className="max-h-[360px] w-full rounded-[4px] object-contain"
                  src={`${basePath}/hero.png`}
                />
              </button>
            </section>

            <section className="mt-6 rounded-[8px] border border-ink/45 bg-white p-4 shadow-[0_12px_24px_rgba(17,17,17,0.08)] md:p-5">
              <div className="mb-4">
                <p className="text-[11px] font-black uppercase tracking-[0.14em] text-graphite">Core Creative</p>
                <h3 className="text-lg font-black md:text-xl">核心创意与 TVC 表达</h3>
              </div>
              <p className="max-w-5xl rounded-[8px] border border-ink/35 bg-[#f7f3ea] px-4 py-3 text-sm font-semibold leading-7 text-graphite md:text-[15px]">
                梁博以“城市观察者”身份，在城市天台、黑胶咖啡厅、森林等不同场景行走观察，从各种声音中找到喧嚣与安静的自洽点；文案以第一口吻呈现，增强代入感与共鸣感，同时自然融入声阔降噪舱五合一多场景双馈降噪卖点，传递“把选择权还给耳朵，让用户在每个场景都能专注所爱、听想听的”核心信息。
              </p>

              <div className="mt-5 grid gap-5 lg:grid-cols-[1.05fr_0.95fr]">
                <div className="overflow-hidden rounded-[8px] border border-ink/45 bg-[#f7f3ea] p-3 shadow-[0_10px_20px_rgba(17,17,17,0.08)]">
                  <div className="mb-3 flex items-center justify-between gap-3">
                    <p className="rounded-[5px] border border-ink/60 bg-pop px-3 py-1 text-[11px] font-black uppercase">
                      TVC / Brand Film
                    </p>
                    <a
                      className="text-xs font-black text-graphite underline decoration-[var(--accent-yellow)] decoration-2 underline-offset-4"
                      href="https://weibo.com/1821135665/Kh4mn8idg?pagetype=profilefeed"
                      rel="noreferrer"
                      target="_blank"
                    >
                      观看原始发布链接 →
                    </a>
                  </div>
                  <div className="rounded-[6px] border border-ink/20 bg-white p-2">
                    <video
                      className="aspect-video w-full rounded-[4px] bg-ink object-contain"
                      controls
                      playsInline
                      poster={`${basePath}/tvc-poster.png`}
                      preload="metadata"
                    >
                      <source src={`${basePath}/tvc.mp4`} type="video/mp4" />
                    </video>
                  </div>
                </div>

                <div>
                  <p className="mb-3 text-xs font-semibold text-graphite">TVC 场景截图，点击查看大图</p>
                  <div className="case-showcase-strip flex snap-x snap-mandatory gap-3 overflow-x-auto pb-3 lg:grid lg:grid-cols-2 lg:overflow-visible lg:pb-0">
                    {tvcScenes.map((image, index) => (
                      <button
                        className={`group relative min-w-[76vw] snap-center rounded-[8px] border border-ink/45 bg-[#f7f3ea] p-2 shadow-[0_10px_20px_rgba(17,17,17,0.08)] transition-transform hover:-translate-y-1 lg:min-w-0 ${
                          index === 0 ? 'lg:col-span-2' : ''
                        }`}
                        key={image}
                        onClick={() => openVisual(image)}
                        type="button"
                      >
                        <span className="absolute left-3 top-3 z-10 rounded-[4px] border border-ink bg-pop px-2 py-0.5 text-[10px] font-black">
                          TVC {String(index + 1).padStart(2, '0')}
                        </span>
                        <img
                          alt={`soundcore 梁博 TVC 场景 ${index + 1}`}
                          className="h-[190px] w-full rounded-[4px] object-contain md:h-[220px] lg:h-[150px]"
                          src={image}
                        />
                      </button>
                    ))}
                  </div>
                </div>
              </div>
            </section>

            <section className="mt-6 rounded-[8px] border border-ink/45 bg-white p-4 shadow-[0_12px_24px_rgba(17,17,17,0.08)] md:p-5">
              <p className="text-[11px] font-black uppercase tracking-[0.14em] text-graphite">Campaign Result</p>
              <h3 className="text-lg font-black md:text-xl">传播成果展示</h3>
              <div className="mt-4 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
                {metrics.map(([number, label]) => (
                  <article className="rounded-[8px] border border-ink/45 bg-[#f7f3ea] p-4" key={label}>
                    <p className="text-2xl font-black leading-none md:text-3xl">
                      <span className="highlight-underline">{number}</span>
                    </p>
                    <p className="mt-3 text-xs font-bold leading-5 text-graphite md:text-sm">{label}</p>
                  </article>
                ))}
              </div>
            </section>

            <section className="mt-6 rounded-[8px] border border-ink/45 bg-white p-4 shadow-[0_12px_24px_rgba(17,17,17,0.08)] md:p-5">
              <p className="text-[11px] font-black uppercase tracking-[0.14em] text-graphite">More Proof</p>
              <h3 className="text-lg font-black md:text-xl">其他项目成果展示</h3>
              <div className="mt-4 grid gap-4 md:grid-cols-2 lg:grid-cols-4">
                {resultItems.map((item) => (
                  <article className="rounded-[8px] border border-ink/45 bg-[#f7f3ea] p-3" key={item.title}>
                    <button className="block w-full" onClick={() => openVisual(item.image)} type="button">
                      <img alt={item.title} className="h-[190px] w-full rounded-[4px] bg-white object-contain" src={item.image} />
                    </button>
                    <h4 className="mt-3 text-sm font-black leading-snug">{item.title}</h4>
                    <p className="mt-1 text-xs font-semibold leading-5 text-graphite">{item.text}</p>
                  </article>
                ))}
              </div>
            </section>

            <div className="mt-6 flex gap-3">
              <button
                className="rounded-full border border-ink bg-white px-4 py-2.5 text-sm font-black hover:border-pop md:px-5 md:py-3"
                onClick={() => onSwitch('prev')}
                type="button"
              >
                上一个
              </button>
              <button
                className="rounded-full border border-ink bg-pop px-4 py-2.5 text-sm font-black shadow-[3px_3px_0_#111] md:px-5 md:py-3"
                onClick={() => onSwitch('next')}
                type="button"
              >
                下一个
              </button>
            </div>
          </div>

          {isImageViewerOpen && (
            <div
              className="absolute inset-0 z-20 flex items-center justify-center bg-ink/78 p-4"
              onClick={() => setIsImageViewerOpen(false)}
            >
              <div className="image-frame max-h-[86vh] max-w-5xl bg-white" onClick={(event) => event.stopPropagation()}>
                <button
                  className="absolute right-4 top-4 z-10 grid h-9 w-9 place-items-center rounded-full border border-ink bg-white text-lg font-black hover:bg-pop"
                  onClick={() => setIsImageViewerOpen(false)}
                  type="button"
                >
                  ×
                </button>
                <img
                  alt={`${activeCase.title} 放大视觉`}
                  className={`w-full rounded-[3px] object-contain ${isLongImageViewer ? 'h-auto max-h-none' : 'max-h-[78vh]'}`}
                  src={viewerImage ?? activeCase.cover}
                />
              </div>
            </div>
          )}
        </div>
      </div>
    );
  }

  if (activeCase.slug === 'anker-new-year-film') {
    const videoPath = '/assets/cases/anker-new-year/new-year-film.mp4';
    const posterPath = '/assets/cases/anker-new-year-film/cover.png';
    const results = [
      ['10万+', '视频总曝光'],
      ['1000+', '走心评价'],
      ['+18%', '新年期间充电器品类销量同比提升'],
    ];

    return (
      <div
        aria-modal="true"
        className="fixed inset-0 z-50 flex items-center justify-center bg-ink/72 p-3 md:p-6"
        onClick={requestClose}
        ref={modalRootRef}
        role="dialog"
      >
        <div
          className="case-showcase-modal relative max-h-[92vh] w-full max-w-6xl overflow-hidden rounded-[10px] border border-ink bg-[#f7f3ea] shadow-[10px_10px_0_#111]"
          onClick={(event) => event.stopPropagation()}
        >
          <div className="flex items-start justify-between gap-4 border-b border-ink bg-white px-4 py-4 md:px-7 md:py-5">
            <div>
              <p className="text-[11px] font-black uppercase tracking-[0.14em] text-graphite md:text-xs">
                02.2 SHOWCASE · Creative Strategy / 创意策划
              </p>
              <h2 className="mt-1 text-xl font-black leading-tight md:text-3xl">
                Anker 2024 新年小成本情感片
              </h2>
              <p className="mt-2 inline-block rounded-full border border-ink/50 bg-pop px-3 py-1 text-xs font-black md:text-sm">
                #充电器一拔，再见又是新一年#
              </p>
            </div>
            <button
              aria-label="关闭案例弹窗"
              className="grid h-10 w-10 shrink-0 place-items-center rounded-full border border-ink bg-white text-xl font-black hover:border-pop hover:bg-pop"
              onClick={requestClose}
              type="button"
            >
              ×
            </button>
          </div>

          <div className="max-h-[calc(92vh-108px)] overflow-y-auto px-4 py-5 md:px-7 md:py-7">
            <section className="grid gap-5 lg:grid-cols-[1.05fr_0.95fr]">
              <div className="rounded-[8px] border border-ink/45 bg-white p-4 shadow-[0_12px_24px_rgba(17,17,17,0.08)] md:p-5">
                <p className="mb-4 inline-block rounded-[5px] border border-ink/60 bg-pop px-3 py-1 text-[11px] font-black uppercase shadow-[2px_2px_0_rgba(17,17,17,0.28)]">
                  项目背景
                </p>
                <div className="grid gap-4">
                  {[
                    ['项目背景', '春节节点是品牌与用户建立情感连接的重要场景，但项目预算有限，需要用轻量方式完成有温度的内容表达。'],
                    ['关键挑战', '如何在小成本条件下，完成一个不生硬、不说教，同时能服务品牌表达的情感短片。'],
                    ['我的工作', '参与创意构思、脚本方向、TVC 文案和内容落地，围绕春节返乡、陪伴和新年期待提炼内容主题。'],
                    ['核心策略', '不强行植入产品，而是先建立真实情绪，再让品牌自然出现在用户的生活场景中。'],
                  ].map(([title, text]) => (
                    <article className="border-t border-dashed border-ink/20 pt-3 first:border-t-0 first:pt-0" key={title}>
                      <h3 className="mb-1.5 text-sm font-black md:text-base">{title}</h3>
                      <p className="text-sm leading-7 text-graphite md:text-[15px]">{text}</p>
                    </article>
                  ))}
                </div>
              </div>

              <div className="grid gap-5">
                <article className="rounded-[8px] border border-ink/45 bg-white p-4 shadow-[0_12px_24px_rgba(17,17,17,0.08)] md:p-5">
                  <p className="mb-3 text-[11px] font-black uppercase tracking-[0.14em] text-graphite">Insight</p>
                  <h3 className="text-lg font-black md:text-xl">核心洞察</h3>
                  <p className="mt-3 text-sm font-semibold leading-7 text-graphite md:text-[15px]">
                    洞察“新年离家时拔充电器”的真实生活场景，提炼话题
                    <span className="highlight-underline"> #充电器一拔，再见又是新一年# </span>
                    ，将“充电器”与
                    <span className="highlight-underline">亲情</span>
                    /
                    <span className="highlight-underline">离别</span>
                    /
                    <span className="highlight-underline">重逢</span>
                    绑定。
                  </p>
                </article>

                <article className="rounded-[8px] border border-ink/45 bg-white p-4 shadow-[0_12px_24px_rgba(17,17,17,0.08)] md:p-5">
                  <div className="mb-3 flex flex-wrap items-center gap-2">
                    <p className="text-[11px] font-black uppercase tracking-[0.14em] text-graphite">Key Work</p>
                    <span className="rounded-full border border-ink bg-pop px-3 py-1 text-xs font-black">
                      总成本 &lt; 5 万
                    </span>
                  </div>
                  <h3 className="text-lg font-black md:text-xl">关键工作</h3>
                  <p className="mt-3 text-sm leading-7 text-graphite md:text-[15px]">
                    创意概念提炼、脚本策划、TVC 文案撰写。
                  </p>
                </article>
              </div>
            </section>

            <section className="mt-6 rounded-[8px] border border-ink/45 bg-white p-4 shadow-[0_12px_24px_rgba(17,17,17,0.08)] md:p-5">
              <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
                <div>
                  <p className="text-[11px] font-black uppercase tracking-[0.14em] text-graphite">Brand Film</p>
                  <h3 className="text-lg font-black md:text-xl">新年小成本情感片 / Brand Film</h3>
                </div>
                <a
                  className="text-xs font-black text-graphite underline decoration-[var(--accent-yellow)] decoration-2 underline-offset-4"
                  href="https://m.weibo.cn/status/4996941979846697"
                  rel="noreferrer"
                  target="_blank"
                >
                  观看原始发布链接 →
                </a>
              </div>
              <div className="rounded-[8px] border border-ink/30 bg-[#f7f3ea] p-3">
                <video
                  className="aspect-video w-full rounded-[4px] bg-ink object-contain"
                  controls
                  playsInline
                  poster={posterPath}
                  preload="metadata"
                >
                  <source src={videoPath} type="video/mp4" />
                </video>
              </div>
            </section>

            <section className="mt-6 rounded-[8px] border border-ink/45 bg-white p-4 shadow-[0_12px_24px_rgba(17,17,17,0.08)] md:p-5">
              <p className="text-[11px] font-black uppercase tracking-[0.14em] text-graphite">Campaign Result</p>
              <h3 className="text-lg font-black md:text-xl">传播结果</h3>
              <div className="mt-4 grid gap-3 md:grid-cols-3">
                {results.map(([number, label]) => (
                  <article className="rounded-[8px] border border-ink/45 bg-[#f7f3ea] p-4" key={label}>
                    <p className="text-2xl font-black leading-none md:text-3xl">
                      <span className="highlight-underline">{number}</span>
                    </p>
                    <p className="mt-3 text-xs font-bold leading-5 text-graphite md:text-sm">{label}</p>
                  </article>
                ))}
              </div>
            </section>

            <div className="mt-6 flex gap-3">
              <button
                className="rounded-full border border-ink bg-white px-4 py-2.5 text-sm font-black hover:border-pop md:px-5 md:py-3"
                onClick={() => onSwitch('prev')}
                type="button"
              >
                上一个
              </button>
              <button
                className="rounded-full border border-ink bg-pop px-4 py-2.5 text-sm font-black shadow-[3px_3px_0_#111] md:px-5 md:py-3"
                onClick={() => onSwitch('next')}
                type="button"
              >
                下一个
              </button>
            </div>
          </div>
        </div>
      </div>
    );
  }

  if (activeCase.slug === 'anker-wanghedi') {
    const basePath = '/assets/cases/anker-wanghedi';
    const brandPath = `${basePath}/brand-film`;
    const openingPath = `${basePath}/opening-screen`;
    const idVideoPath = `${basePath}/id-video`;
    const productPagePath = `${basePath}/product-page`;
    const openVisual = (image: string, isLongImage = false) => {
      setViewerImage(image);
      setIsLongImageViewer(isLongImage);
      setIsImageViewerOpen(true);
    };
    const overviewItems = [
      {
        title: '品牌大片 + 产品片',
        text: '1 条品牌大片 + 2 条产品片',
        note: '参与品牌片与产品片内容方向梳理，推动主张、脚本和视觉表达统一。',
        image: `${brandPath}/wanghedi-kv.png`,
      },
      {
        title: '微博 / 抖音开屏',
        text: '1 条 5s 微博开屏',
        note: '拆解开屏案例，提炼可执行 Learning，推动开屏内容适配短时间高注意力场景。',
        image: `${openingPath}/opening-analysis.png`,
      },
      {
        title: 'ID 视频',
        text: '3 个 ID 视频',
        note: '参与 ID 视频脚本与创意方向梳理，完成多方向内容提报。',
        image: `${idVideoPath}/id-video-overview.png`,
      },
      {
        title: '商品详情页',
        text: '2 条商品详情页',
        note: '统一代言人传播主张与商品页卖点表达。',
        image: `${productPagePath}/product-page-long-01.png`,
      },
    ];
    const contentLines = [
      {
        title: '品牌大片 + 产品片',
        text: '围绕“满电生活用安克”的传播主张，参与品牌片与产品片内容方向梳理，推动主张、脚本和视觉表达统一。',
        images: [
          `${brandPath}/wanghedi-kv.png`,
          `${brandPath}/overview.png`,
          `${brandPath}/brand-film-script-01.png`,
          `${brandPath}/brand-film-script-02.png`,
        ],
        kind: 'brand',
      },
      {
        title: '微博 / 抖音开屏',
        text: '参与开屏内容方向拆解，复盘开屏案例，提炼可执行 Learning，推动开屏内容更适合短时间、高注意力场景。',
        images: [`${openingPath}/opening-analysis.png`, `${openingPath}/opening-script.png`],
        kind: 'wide',
      },
      {
        title: 'ID 视频',
        text: '围绕代言人内容资产，参与 ID 视频脚本与创意方向梳理，完成多个创意方向提报。',
        images: [
          `${idVideoPath}/id-video-overview.png`,
          `${idVideoPath}/id-video-script-02.png`,
        ],
        kind: 'wide',
      },
      {
        title: '商品详情页',
        text: '参与详情页内容结构梳理，将代言人传播主张与产品卖点结合，统一商品页表达。',
        images: [`${productPagePath}/product-page-long-01.png`, `${productPagePath}/product-page-long-02.png`],
        kind: 'long',
      },
    ];

    return (
      <div
        aria-modal="true"
        className="fixed inset-0 z-50 flex items-center justify-center bg-ink/72 p-3 md:p-6"
        onClick={requestClose}
        ref={modalRootRef}
        role="dialog"
      >
        <div
          className="case-showcase-modal relative max-h-[92vh] w-full max-w-7xl overflow-hidden rounded-[10px] border border-ink bg-[#f7f3ea] shadow-[10px_10px_0_#111]"
          onClick={(event) => event.stopPropagation()}
        >
          <div className="flex items-start justify-between gap-4 border-b border-ink bg-white px-4 py-4 md:px-7 md:py-5">
            <div>
              <p className="text-[11px] font-black uppercase tracking-[0.14em] text-graphite md:text-xs">
                03 SHOWCASE · Content System / 内容统筹
              </p>
              <h2 className="mt-1 text-xl font-black leading-tight md:text-3xl">
                Anker × 王鹤棣《满电生活用安克》品牌代言
              </h2>
              <p className="mt-2 max-w-3xl text-sm font-semibold leading-6 text-graphite md:text-[15px]">
                统筹品牌片、社媒、ID 视频、详情页等多条内容线。
              </p>
            </div>
            <button
              aria-label="关闭案例弹窗"
              className="grid h-10 w-10 shrink-0 place-items-center rounded-full border border-ink bg-white text-xl font-black hover:border-pop hover:bg-pop"
              onClick={requestClose}
              type="button"
            >
              ×
            </button>
          </div>

          <div className="max-h-[calc(92vh-108px)] overflow-y-auto px-4 py-5 md:px-7 md:py-7">
            <section className="grid gap-5 lg:grid-cols-[0.92fr_1.08fr]">
              <div className="rounded-[8px] border border-ink/45 bg-white p-4 shadow-[0_12px_24px_rgba(17,17,17,0.08)] md:p-5">
                <p className="mb-4 inline-block rounded-[5px] border border-ink/60 bg-pop px-3 py-1 text-[11px] font-black uppercase shadow-[2px_2px_0_rgba(17,17,17,0.28)]">
                  项目背景
                </p>
                <div className="grid gap-4">
                  {[
                    ['项目背景', '品牌代言项目涉及品牌片、社媒物料、ID 视频、详情页和传播内容等多条内容线，需要统一主张、内容表达和执行标准。'],
                    ['关键挑战', '如何在多内容、多渠道、多团队协作中，保持品牌表达统一，同时保证内容按时高质量落地。'],
                    ['我的工作', '参与全渠道内容统筹，包括传播主张、微博开屏内容、ID 视频脚本、详情页内容和 TVC 文案等。'],
                    ['核心策略', '围绕“满电生活用安克”的统一传播主张，将品牌表达拆解到不同内容场景中，保证每条内容线既服务渠道需求，也统一传递品牌记忆点。'],
                  ].map(([title, text]) => (
                    <article className="border-t border-dashed border-ink/20 pt-3 first:border-t-0 first:pt-0" key={title}>
                      <h3 className="mb-1.5 text-sm font-black md:text-base">{title}</h3>
                      <p className="text-sm leading-7 text-graphite md:text-[15px]">{text}</p>
                    </article>
                  ))}
                </div>
              </div>

              <section className="rounded-[8px] border border-ink/45 bg-white p-4 shadow-[0_12px_24px_rgba(17,17,17,0.08)] md:p-5">
                <p className="text-[11px] font-black uppercase tracking-[0.14em] text-graphite">Content System Map</p>
                <h3 className="text-lg font-black md:text-xl">内容系统统筹总览</h3>
                <div className="mt-4 grid gap-3 sm:grid-cols-2">
                  {overviewItems.map((item, index) => (
                    <article className="rounded-[8px] border border-ink/40 bg-[#f7f3ea] p-3" key={item.title}>
                      <div className="mb-3 flex items-center gap-2">
                        <span className="grid h-7 w-7 shrink-0 place-items-center rounded-full border border-ink bg-pop text-xs font-black">
                          {index + 1}
                        </span>
                        <h4 className="text-sm font-black">{item.title}</h4>
                      </div>
                      <button className="block w-full" onClick={() => openVisual(item.image)} type="button">
                        <img alt={item.title} className="h-[120px] w-full rounded-[4px] bg-white object-contain" src={item.image} />
                      </button>
                      <p className="mt-3 text-sm font-black leading-6">{item.text}</p>
                      <p className="mt-1 text-xs font-semibold leading-5 text-graphite">{item.note}</p>
                    </article>
                  ))}
                </div>
              </section>
            </section>

            <section className="mt-6 rounded-[8px] border border-ink/45 bg-white p-4 shadow-[0_12px_24px_rgba(17,17,17,0.08)] md:p-5">
              <div className="mb-5 flex flex-wrap items-end justify-between gap-3">
                <div>
                  <p className="text-[11px] font-black uppercase tracking-[0.14em] text-graphite">Grouped Showcase</p>
                  <h3 className="text-lg font-black md:text-xl">四条内容线分组展示</h3>
                </div>
                <p className="text-xs font-semibold text-graphite">左右滑动浏览，点击查看大图</p>
              </div>

              <div className="grid gap-5">
                {contentLines.map((line, lineIndex) => (
                  <article className="rounded-[8px] border border-ink/35 bg-[#f7f3ea] p-4" key={line.title}>
                    <div className="mb-4 flex items-start gap-3">
                      <span className="grid h-7 w-7 shrink-0 place-items-center rounded-full border border-ink bg-pop text-xs font-black">
                        {lineIndex + 1}
                      </span>
                      <div>
                        <h4 className="text-base font-black md:text-lg">{line.title}</h4>
                        <p className="mt-1 max-w-4xl text-sm leading-7 text-graphite md:text-[15px]">{line.text}</p>
                      </div>
                    </div>

                    {line.kind === 'brand' && (
                      <div className="mb-4 rounded-[8px] border border-ink/45 bg-white p-3 shadow-[0_10px_20px_rgba(17,17,17,0.08)]">
                        <div className="mb-3 flex flex-wrap items-center justify-between gap-3">
                          <p className="rounded-[5px] border border-ink/60 bg-pop px-3 py-1 text-[11px] font-black uppercase">
                            TVC / Brand Film
                          </p>
                          <a
                            className="text-xs font-black text-graphite underline decoration-[var(--accent-yellow)] decoration-2 underline-offset-4"
                            href="https://weibo.com/3205351981/Mj51hCQeq?pagetype=profilefeed"
                            rel="noreferrer"
                            target="_blank"
                          >
                            查看原始发布 →
                          </a>
                        </div>
                        <video
                          className="aspect-video w-full rounded-[4px] bg-ink object-contain"
                          controls
                          playsInline
                          preload="metadata"
                        >
                          <source src={`${brandPath}/tvc.mp4`} type="video/mp4" />
                        </video>
                      </div>
                    )}

                    <div
                      className={`case-showcase-strip flex snap-x snap-mandatory gap-4 overflow-x-auto pb-3 ${
                        line.kind === 'long'
                          ? 'lg:pb-2'
                          : line.kind === 'brand'
                            ? 'lg:grid lg:grid-cols-4 lg:overflow-visible lg:pb-0'
                            : 'lg:grid lg:grid-cols-3 lg:overflow-visible lg:pb-0'
                      }`}
                    >
                      {line.images.map((image, index) => (
                        <button
                          className={`group relative snap-center rounded-[8px] border border-ink/45 bg-white p-2 shadow-[0_10px_20px_rgba(17,17,17,0.08)] transition-transform hover:-translate-y-1 ${
                            line.kind === 'long'
                              ? 'long-page-card'
                              : 'min-w-[84vw] max-w-[360px] md:min-w-[360px] lg:min-w-0 lg:max-w-none'
                          }`}
                          key={image}
                          onClick={() => openVisual(image, line.kind === 'long')}
                          type="button"
                        >
                          <span className="absolute left-3 top-3 z-10 rounded-[4px] border border-ink bg-pop px-2 py-0.5 text-[10px] font-black">
                            {line.kind === 'long' ? 'DETAIL PAGE' : 'VISUAL'} {String(index + 1).padStart(2, '0')}
                          </span>
                          <span className="absolute bottom-3 right-3 z-10 hidden bg-white/90 px-2 py-1 text-[11px] font-black text-graphite opacity-0 transition-opacity group-hover:opacity-100 md:block">
                            View full image →
                          </span>
                          {line.kind === 'long' && (
                            <span className="absolute bottom-3 left-3 z-10 rounded-full border border-ink bg-white/90 px-3 py-1 text-[11px] font-black text-graphite">
                              点击查看完整详情页
                            </span>
                          )}
                          <span
                            className={`block overflow-hidden rounded-[4px] border border-ink/15 bg-white ${
                              line.kind === 'long'
                                ? 'h-[420px] md:h-[460px]'
                                : line.kind === 'wide'
                                  ? 'h-[220px] md:h-[280px]'
                                  : line.kind === 'brand'
                                    ? 'h-[240px] md:h-[300px]'
                                    : 'h-[260px] md:h-[320px]'
                            }`}
                          >
                            <img
                              alt={`${line.title} 展示 ${index + 1}`}
                              className={`h-full w-full ${line.kind === 'long' ? 'object-cover object-top' : 'object-contain'}`}
                              src={image}
                            />
                          </span>
                        </button>
                      ))}
                    </div>
                  </article>
                ))}
              </div>
            </section>

            <div className="mt-6 flex gap-3">
              <button
                className="rounded-full border border-ink bg-white px-4 py-2.5 text-sm font-black hover:border-pop md:px-5 md:py-3"
                onClick={() => onSwitch('prev')}
                type="button"
              >
                上一个
              </button>
              <button
                className="rounded-full border border-ink bg-pop px-4 py-2.5 text-sm font-black shadow-[3px_3px_0_#111] md:px-5 md:py-3"
                onClick={() => onSwitch('next')}
                type="button"
              >
                下一个
              </button>
            </div>
          </div>

          {isImageViewerOpen && (
            <div
              className="absolute inset-0 z-20 flex items-center justify-center bg-ink/78 p-4"
              onClick={() => setIsImageViewerOpen(false)}
            >
              <div
                className={`image-frame bg-white ${isLongImageViewer ? 'full-page-image-viewer' : 'max-h-[86vh] max-w-5xl'}`}
                onClick={(event) => event.stopPropagation()}
              >
                <button
                  className="absolute right-4 top-4 z-10 grid h-9 w-9 place-items-center rounded-full border border-ink bg-white text-lg font-black hover:bg-pop"
                  onClick={() => setIsImageViewerOpen(false)}
                  type="button"
                >
                  ×
                </button>
                <img
                  alt={`${activeCase.title} 放大视觉`}
                  className={isLongImageViewer ? 'full-page-image rounded-[3px]' : 'max-h-[78vh] w-full rounded-[3px] object-contain'}
                  src={viewerImage ?? activeCase.cover}
                />
              </div>
            </div>
          )}
        </div>
      </div>
    );
  }

  if (activeCase.slug === 'anker-detail-optimization') {
    const basePath = '/assets/cases/anker-detail-optimization';
    const openVisual = (image: string, isLongImage = false) => {
      setViewerImage(image);
      setIsLongImageViewer(isLongImage);
      setIsImageViewerOpen(true);
    };
    const overviewItems = [
      {
        title: '梳理沟通框架',
        text: '分产品系列对详情页框架逻辑进行梳理，在常规日常执行中复用，统一沟通逻辑，减少重复人力工作。',
        image: `${basePath}/image-01.png`,
      },
      {
        title: '电商详情页',
        text: '文字表达更直白简短，视觉表达更直接简约，强化 benefit。',
        image: `${basePath}/image-04.png`,
      },
      {
        title: '主图',
        text: '根据 TA 关心的卖点调整展示内容，并简化文案内容。',
        image: `${basePath}/image-07.png`,
      },
      {
        title: '主图视频',
        text: '复用抖音投流视频，完整覆盖所有核心 SKU。',
        image: `${basePath}/image-06.png`,
      },
    ];
    const valueTags = ['提升核心转化率', '节约重复沟通成本', '建立可复用 SOP'];

    return (
      <div
        aria-modal="true"
        className="fixed inset-0 z-50 flex items-center justify-center bg-ink/72 p-3 md:p-6"
        onClick={requestClose}
        ref={modalRootRef}
        role="dialog"
      >
        <div
          className="case-showcase-modal relative max-h-[92vh] w-full max-w-7xl overflow-hidden rounded-[10px] border border-ink bg-[#f7f3ea] shadow-[10px_10px_0_#111]"
          onClick={(event) => event.stopPropagation()}
        >
          <div className="flex items-start justify-between gap-4 border-b border-ink bg-white px-4 py-4 md:px-7 md:py-5">
            <div>
              <p className="text-[11px] font-black uppercase tracking-[0.14em] text-graphite md:text-xs">
                04 SHOWCASE · SOP Optimization / 流程优化
              </p>
              <h2 className="mt-1 text-xl font-black leading-tight md:text-3xl">Anker 详情页转化率提升项目</h2>
              <p className="mt-2 max-w-4xl text-sm font-semibold leading-6 text-graphite md:text-[15px]">
                通过建立详情页专项 SOP 标准流程，优化沟通逻辑、商详页内容、主图展示和主图视频，提升商品页核心转化率，并减少重复沟通和人力成本。
              </p>
            </div>
            <button
              aria-label="关闭案例弹窗"
              className="grid h-10 w-10 shrink-0 place-items-center rounded-full border border-ink bg-white text-xl font-black hover:border-pop hover:bg-pop"
              onClick={requestClose}
              type="button"
            >
              ×
            </button>
          </div>

          <div className="max-h-[calc(92vh-118px)] overflow-y-auto px-4 py-5 md:px-7 md:py-7">
            <section className="rounded-[8px] border border-ink/45 bg-white p-4 shadow-[0_12px_24px_rgba(17,17,17,0.08)] md:grid md:grid-cols-[160px_1fr] md:p-0">
              <div className="flex min-h-[96px] items-center justify-center border-b border-ink/35 bg-pop px-4 py-3 text-center md:min-h-full md:border-b-0 md:border-r md:px-5">
                <p className="text-base font-black tracking-[0.06em] md:text-xl">关键工作</p>
              </div>
              <p className="p-4 text-sm font-semibold leading-7 text-graphite md:p-6 md:text-[15px] md:leading-8">
                Anker 新品及系列划分庞杂，日常占比最高的是新品详情页工作。我将其体系化，建立了专项
                <span className="highlight-underline font-black text-ink"> SOP 标准流程</span>
                ，通过重塑沟通逻辑、推动视觉焕新、优化主图视频三大板块，精准提升商详页的核心转化率，在保障效果的同时实现大幅节约人力及重复成本。
              </p>
            </section>

            <section className="mt-6 rounded-[8px] border border-ink/45 bg-white p-4 shadow-[0_12px_24px_rgba(17,17,17,0.08)] md:p-5">
              <div className="mb-5 flex flex-wrap items-end justify-between gap-3">
                <div>
                  <p className="text-[11px] font-black uppercase tracking-[0.14em] text-graphite">SOP Module Map</p>
                  <h3 className="text-lg font-black md:text-xl">四个优化模块总览</h3>
                </div>
                <p className="text-xs font-semibold text-graphite">从高频执行到可复用流程</p>
              </div>
              <div className="grid gap-3 md:grid-cols-2 xl:grid-cols-4">
                {overviewItems.map((item, index) => (
                  <article className="rounded-[8px] border border-ink/40 bg-[#f7f3ea] p-3" key={item.title}>
                    <div className="mb-3 flex items-center gap-2">
                      <span className="grid h-7 w-7 shrink-0 place-items-center rounded-full border border-ink bg-pop text-xs font-black">
                        {index + 1}
                      </span>
                      <h4 className="text-sm font-black">{item.title}</h4>
                    </div>
                    <button
                      className="block w-full rounded-[5px] border border-ink/20 bg-white p-2"
                      onClick={() => openVisual(item.image, item.title === '电商详情页')}
                      type="button"
                    >
                      <img alt={item.title} className="h-[130px] w-full rounded-[3px] object-contain" src={item.image} />
                    </button>
                    <p className="mt-3 text-xs font-semibold leading-5 text-graphite">{item.text}</p>
                  </article>
                ))}
              </div>
            </section>

            <section className="mt-6 rounded-[8px] border border-ink/45 bg-white p-4 shadow-[0_12px_24px_rgba(17,17,17,0.08)] md:p-5">
              <div className="mb-4 flex items-start gap-3">
                <span className="grid h-8 w-8 shrink-0 place-items-center rounded-full border border-ink bg-pop text-sm font-black">
                  1
                </span>
                <div>
                  <h3 className="text-lg font-black md:text-xl">梳理沟通框架</h3>
                  <p className="mt-1 max-w-4xl text-sm leading-7 text-graphite md:text-[15px]">
                    分产品系列对详情页框架逻辑进行梳理，在常规日常执行中复用，统一沟通逻辑，减少重复人力工作。
                  </p>
                </div>
              </div>
              <button
                className="group relative block w-full rounded-[8px] border border-ink/40 bg-[#f7f3ea] p-3 shadow-[0_10px_20px_rgba(17,17,17,0.08)] transition-transform hover:-translate-y-1"
                onClick={() => openVisual(`${basePath}/image-01.png`)}
                type="button"
              >
                <span className="absolute left-4 top-4 z-10 rounded-[4px] border border-ink bg-pop px-2 py-0.5 text-[10px] font-black">
                  FRAMEWORK
                </span>
                <span className="block h-[300px] overflow-hidden rounded-[4px] border border-ink/15 bg-white md:h-[460px]">
                  <img
                    alt="梳理沟通框架"
                    className="h-full w-full object-contain"
                    src={`${basePath}/image-01.png`}
                  />
                </span>
              </button>
            </section>

            <section className="mt-6 rounded-[8px] border border-ink/45 bg-white p-4 shadow-[0_12px_24px_rgba(17,17,17,0.08)] md:p-5">
              <div className="mb-4 flex items-start gap-3">
                <span className="grid h-8 w-8 shrink-0 place-items-center rounded-full border border-ink bg-pop text-sm font-black">
                  2
                </span>
                <div>
                  <h3 className="text-lg font-black md:text-xl">电商详情页</h3>
                  <p className="mt-1 max-w-4xl text-sm leading-7 text-graphite md:text-[15px]">
                    文字表达更直白简短，视觉表达更直接简约，强化 benefit。
                  </p>
                </div>
              </div>
              <div className="case-showcase-strip flex snap-x snap-mandatory gap-4 overflow-x-auto pb-3 lg:grid lg:grid-cols-[1fr_auto_1fr] lg:items-center lg:overflow-visible lg:pb-0">
                {[
                  ['BEFORE', `${basePath}/image-04.png`],
                  ['AFTER', `${basePath}/image-05.png`],
                ].map(([label, image], index) => (
                  <button
                    className="long-page-card group relative snap-center rounded-[8px] border border-ink/45 bg-[#f7f3ea] p-2 shadow-[0_10px_20px_rgba(17,17,17,0.08)] transition-transform hover:-translate-y-1 lg:w-full lg:max-w-none"
                    key={label}
                    onClick={() => openVisual(image, true)}
                    type="button"
                  >
                    <span className="absolute left-3 top-3 z-10 rounded-[4px] border border-ink bg-pop px-2 py-0.5 text-[10px] font-black">
                      {label}
                    </span>
                    <span className="absolute bottom-3 left-3 z-10 rounded-full border border-ink bg-white/90 px-3 py-1 text-[11px] font-black text-graphite">
                      点击查看完整详情页
                    </span>
                    <span className="block h-[380px] overflow-hidden rounded-[4px] border border-ink/15 bg-white md:h-[460px]">
                      <img
                        alt={`电商详情页 ${label}`}
                        className="h-full w-full object-cover object-top"
                        src={image}
                      />
                    </span>
                    {index === 0 && (
                      <span className="hidden lg:absolute lg:-right-[38px] lg:top-1/2 lg:z-10 lg:grid lg:h-10 lg:w-10 lg:-translate-y-1/2 lg:place-items-center lg:rounded-full lg:border lg:border-ink lg:bg-white lg:text-xs lg:font-black">
                        VS
                      </span>
                    )}
                  </button>
                ))}
              </div>
            </section>

            <section className="mt-6 rounded-[8px] border border-ink/45 bg-white p-4 shadow-[0_12px_24px_rgba(17,17,17,0.08)] md:p-5">
              <div className="mb-4 flex items-start gap-3">
                <span className="grid h-8 w-8 shrink-0 place-items-center rounded-full border border-ink bg-pop text-sm font-black">
                  3
                </span>
                <div>
                  <h3 className="text-lg font-black md:text-xl">主图</h3>
                  <p className="mt-1 max-w-4xl text-sm leading-7 text-graphite md:text-[15px]">
                    根据 TA 关心的卖点调整展示内容，并简化文案内容。
                  </p>
                </div>
              </div>
              <div className="grid gap-4 md:grid-cols-[1fr_auto_1fr] md:items-center">
                {[
                  ['BEFORE', `${basePath}/image-07.png`],
                  ['AFTER', `${basePath}/image-08.png`],
                ].map(([label, image], index) => (
                  <button
                    className="group relative rounded-[8px] border border-ink/45 bg-[#f7f3ea] p-3 shadow-[0_10px_20px_rgba(17,17,17,0.08)] transition-transform hover:-translate-y-1"
                    key={label}
                    onClick={() => openVisual(image)}
                    type="button"
                  >
                    <span className="absolute left-4 top-4 z-10 rounded-[4px] border border-ink bg-pop px-2 py-0.5 text-[10px] font-black">
                      {label}
                    </span>
                    <span className="block h-[210px] overflow-hidden rounded-[4px] border border-ink/15 bg-white md:h-[250px]">
                      <img alt={`主图 ${label}`} className="h-full w-full object-contain" src={image} />
                    </span>
                    {index === 0 && <span className="hidden text-sm font-black md:block">→</span>}
                  </button>
                ))}
              </div>
            </section>

            <section className="mt-6 rounded-[8px] border border-ink/45 bg-white p-4 shadow-[0_12px_24px_rgba(17,17,17,0.08)] md:p-5">
              <div className="mb-4 flex items-start gap-3">
                <span className="grid h-8 w-8 shrink-0 place-items-center rounded-full border border-ink bg-pop text-sm font-black">
                  4
                </span>
                <div>
                  <h3 className="text-lg font-black md:text-xl">主图视频</h3>
                  <p className="mt-1 max-w-4xl text-sm leading-7 text-graphite md:text-[15px]">
                    复用抖音投流视频，完整覆盖所有核心 SKU。
                  </p>
                </div>
              </div>
              <button
                className="group relative block w-full rounded-[8px] border border-ink/40 bg-[#f7f3ea] p-3 shadow-[0_10px_20px_rgba(17,17,17,0.08)] transition-transform hover:-translate-y-1"
                onClick={() => openVisual(`${basePath}/image-06.png`)}
                type="button"
              >
                <span className="absolute left-4 top-4 z-10 rounded-[4px] border border-ink bg-pop px-2 py-0.5 text-[10px] font-black">
                  SKU COVERAGE
                </span>
                <span className="absolute bottom-4 right-4 z-10 bg-white/90 px-2 py-1 text-[11px] font-black text-graphite opacity-0 transition-opacity group-hover:opacity-100 md:block">
                  View full image →
                </span>
                <span className="block h-[260px] overflow-hidden rounded-[4px] border border-ink/15 bg-white md:h-[360px]">
                  <img alt="主图视频 SKU 覆盖" className="h-full w-full object-contain" src={`${basePath}/image-06.png`} />
                </span>
              </button>
            </section>

            <section className="mt-6 rounded-[8px] border border-ink/45 bg-white p-4 shadow-[0_12px_24px_rgba(17,17,17,0.08)] md:p-5">
              <p className="text-[11px] font-black uppercase tracking-[0.14em] text-graphite">Project Value</p>
              <h3 className="text-lg font-black md:text-xl">项目价值</h3>
              <p className="mt-3 max-w-5xl text-sm font-semibold leading-7 text-graphite md:text-[15px] md:leading-8">
                通过将详情页高频工作流程 SOP 化，减少了重复沟通和重复生产成本，也让商详页内容从“单次执行”变成可复用、可迭代的标准体系。项目最终围绕沟通框架、详情页表达、主图展示和主图视频四个环节，提升了商品页内容效率与核心转化率。
              </p>
              <div className="mt-5 grid gap-3 md:grid-cols-3">
                {valueTags.map((tag) => (
                  <p
                    className="rounded-[8px] border border-ink/45 bg-[#f7f3ea] px-4 py-4 text-sm font-black shadow-[3px_3px_0_rgba(17,17,17,0.16)]"
                    key={tag}
                  >
                    <span className="highlight-underline">{tag}</span>
                  </p>
                ))}
              </div>
            </section>

            <div className="mt-6 flex gap-3">
              <button
                className="rounded-full border border-ink bg-white px-4 py-2.5 text-sm font-black hover:border-pop md:px-5 md:py-3"
                onClick={() => onSwitch('prev')}
                type="button"
              >
                上一个
              </button>
              <button
                className="rounded-full border border-ink bg-pop px-4 py-2.5 text-sm font-black shadow-[3px_3px_0_#111] md:px-5 md:py-3"
                onClick={() => onSwitch('next')}
                type="button"
              >
                下一个
              </button>
            </div>
          </div>

          {isImageViewerOpen && (
            <div
              className="absolute inset-0 z-20 flex items-center justify-center bg-ink/78 p-4"
              onClick={() => {
                setIsImageViewerOpen(false);
                setIsLongImageViewer(false);
              }}
            >
              <div
                className={`image-frame bg-white ${isLongImageViewer ? 'full-page-image-viewer' : 'max-h-[86vh] max-w-5xl'}`}
                onClick={(event) => event.stopPropagation()}
              >
                <button
                  className="absolute right-4 top-4 z-10 grid h-9 w-9 place-items-center rounded-full border border-ink bg-white text-lg font-black hover:bg-pop"
                  onClick={() => {
                    setIsImageViewerOpen(false);
                    setIsLongImageViewer(false);
                  }}
                  type="button"
                >
                  ×
                </button>
                <img
                  alt={`${activeCase.title} 放大视觉`}
                  className={isLongImageViewer ? 'full-page-image rounded-[3px]' : 'max-h-[78vh] w-full rounded-[3px] object-contain'}
                  src={viewerImage ?? activeCase.cover}
                />
              </div>
            </div>
          )}
        </div>
      </div>
    );
  }

  const fallbackCase = activeCase as CaseItem;

  return (
    <div
      aria-modal="true"
      className="fixed inset-0 z-50 flex items-center justify-center bg-ink/72 p-3 md:p-6"
      onClick={requestClose}
      ref={modalRootRef}
      role="dialog"
    >
      <div
        className="max-h-[92vh] w-full max-w-7xl overflow-hidden rounded-[8px] border border-ink bg-paper shadow-[10px_10px_0_#111]"
        onClick={(event) => event.stopPropagation()}
      >
        <div className="flex items-center justify-between border-b border-ink bg-white px-4 py-3 md:px-6">
          <div>
            <p className="text-xs font-black text-graphite md:text-sm">{fallbackCase.capability}</p>
            <h2 className="text-xl font-black leading-tight md:text-3xl">{fallbackCase.title}</h2>
          </div>
          <button
            aria-label="关闭案例弹窗"
            className="grid h-10 w-10 place-items-center rounded-full border border-ink bg-white text-xl font-black hover:border-pop hover:bg-pop md:h-11 md:w-11 md:text-2xl"
            onClick={requestClose}
            type="button"
          >
            ×
          </button>
        </div>

        <div className="grid max-h-[calc(92vh-92px)] overflow-y-auto lg:grid-cols-[0.92fr_1.08fr]">
          <div className="relative border-b border-ink bg-white p-5 md:p-8 lg:border-b-0 lg:border-r">
            <span className="absolute right-7 top-7 hidden text-7xl font-black leading-none text-ink/[0.04] md:block">
              case
            </span>
            <p className="mb-4 inline-block rotate-[-1deg] border border-ink/60 bg-paper px-3 py-1 text-xs font-black shadow-[3px_3px_0_#ffd73d] md:text-sm">
              {fallbackCase.subtitle}
            </p>
            <p className="mb-6 text-base font-black leading-7 md:text-lg md:leading-8">
              <span className="highlight-underline">{fallbackCase.description}</span>
            </p>

            <div className="space-y-4 border-l border-dashed border-ink/25 pl-4 md:pl-5">
              {detailLabels.map((label) => (
                <section key={label}>
                  <h3 className="mb-2 text-base font-black md:text-lg">
                    <span className="highlight-underline">{label}</span>
                  </h3>
                  <p className="text-sm leading-7 text-graphite md:text-[15px] md:leading-7">{fallbackCase.details[label]}</p>
                </section>
              ))}
            </div>

            <div className="mt-8 flex flex-wrap gap-2">
              {fallbackCase.tags.map((tag) => (
                <span className="rounded-full border border-ink/60 bg-paper px-3 py-1 text-xs font-bold text-graphite md:text-sm" key={tag}>
                  {tag}
                </span>
              ))}
            </div>

            <div className="mt-8 flex gap-3">
              <button
                className="rounded-full border border-ink bg-white px-4 py-2.5 text-sm font-black hover:border-pop md:px-5 md:py-3 md:text-base"
                onClick={() => onSwitch('prev')}
                type="button"
              >
                上一个
              </button>
              <button
                className="rounded-full border border-ink bg-pop px-4 py-2.5 text-sm font-black shadow-[3px_3px_0_#111] md:px-5 md:py-3 md:text-base"
                onClick={() => onSwitch('next')}
                type="button"
              >
                下一个
              </button>
            </div>
          </div>

          <div className="bg-paper p-5 md:p-8">
            <div className="image-frame relative rotate-[0.4deg]">
              <span className="absolute left-4 top-4 z-10 border border-ink bg-pop px-3 py-1 text-xs font-black">
                image {String(imageIndex + 1).padStart(2, '0')}
              </span>
              <img
                alt={`${fallbackCase.title} 图片展示 ${imageIndex + 1}`}
                className="max-h-[58vh] w-full rounded-[3px] object-contain"
                src={currentImage}
              />
            </div>

            {fallbackCase.images.length > 1 && (
              <div className="mt-4 grid grid-cols-3 gap-3">
                {fallbackCase.images.map((image, index) => (
                  <button
                    className={`rounded-[4px] border p-1 transition-colors ${
                      image === currentImage ? 'border-pop bg-pop/25' : 'border-ink/25 bg-white'
                    }`}
                    key={image}
                    onClick={() => setImageIndex(index)}
                    type="button"
                  >
                    <img alt="" className="aspect-video w-full object-cover" src={image} />
                  </button>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
