const steps = [
  ['看产品', '理解产品解决什么问题，和竞品有什么不同，真正值得被记住的点是什么。'],
  ['找用户', '理解用户为什么需要它，在什么场景下使用它，真正关心的是参数、情绪，还是结果。'],
  ['定主张', '把产品卖点翻译成一句更容易传播的主张，它要清楚、准确、有画面感，也要能延展成内容。'],
  ['做内容', '根据不同渠道拆解内容，包括 TVC、社媒、详情页、短视频、海报、开屏、脚本等。'],
  ['推落地', '关注执行流程、协作效率、内容标准和最终效果，让想法不只停留在方案里。'],
  ['再优化', '通过数据和项目复盘，持续优化文案、视觉、流程和转化。'],
] as const;

const cardPositions = [
  'lg:left-[2%] lg:top-[6%] lg:rotate-[-1.2deg]',
  'lg:left-[34%] lg:top-[24%] lg:rotate-[1deg]',
  'lg:right-[2%] lg:top-[4%] lg:rotate-[-0.8deg]',
  'lg:right-[4%] lg:bottom-[10%] lg:rotate-[1.1deg]',
  'lg:left-[36%] lg:bottom-[24%] lg:rotate-[-1deg]',
  'lg:left-[4%] lg:bottom-[7%] lg:rotate-[0.8deg]',
] as const;

export default function CreativeSystemSection() {
  return (
    <section id="system" className="workflow-section relative overflow-hidden py-16 md:py-24">
      <div className="mx-auto max-w-7xl px-5 md:px-8">
        <div className="mb-10 max-w-[760px] md:mb-12">
          <p className="mb-3 text-sm font-black uppercase text-graphite md:text-base">Creative Operating System</p>
          <h2 className="text-[clamp(28px,3.5vw,48px)] font-bold leading-tight">我的创意工作系统</h2>
          <p className="mt-5 text-sm leading-7 text-graphite md:text-[17px] md:leading-[1.7]">
            我习惯把创意工作拆成一套可执行的路径：从产品、用户、内容到落地，而不是只停留在灵感层面。
          </p>
        </div>

        <div className="workflow-map relative mx-auto max-w-6xl lg:min-h-[620px]">
          <svg
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 hidden h-full w-full lg:block"
            fill="none"
            preserveAspectRatio="none"
            viewBox="0 0 1000 620"
          >
            <path
              className="workflow-path"
              d="M180 145 C300 90 350 215 455 205 C590 190 640 96 790 130 C900 160 895 335 790 385 C650 452 570 348 455 410 C345 470 286 515 170 490"
            />
            <path className="workflow-path-highlight" d="M455 205 C590 190 640 96 790 130" />
          </svg>
          <div className="workflow-mobile-line lg:hidden" aria-hidden="true" />
          {steps.map(([title, text], index) => (
            <article
              className={`workflow-card relative z-10 mb-5 ml-5 max-w-[360px] rounded-[10px] bg-white p-5 transition-[transform,box-shadow] duration-200 hover:-translate-y-1 md:p-5 lg:absolute lg:mb-0 lg:ml-0 lg:w-[29%] ${cardPositions[index]}`}
              key={title}
            >
              <p className="workflow-number absolute -left-3 -top-3 inline-flex h-8 w-8 items-center justify-center rounded-full border border-ink bg-pop text-sm font-bold md:h-9 md:w-9 md:text-base">
                {index + 1}
              </p>
              <h3 className="text-lg font-bold leading-tight md:text-[22px]">{title}</h3>
              <p className="mt-3 text-sm leading-[1.65] text-graphite md:text-[15px] md:leading-[1.7]">{text}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
