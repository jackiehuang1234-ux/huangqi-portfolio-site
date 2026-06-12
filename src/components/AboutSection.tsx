const tags = [
  {
    title: '乐观的悲观主义者',
    text: '在战略上保持警觉，在战术上保持努力。',
  },
  {
    title: '文案策略的表达者',
    text: '不只追求一句漂亮文案，更在意它背后的逻辑、定位和传播结构。',
  },
  {
    title: '在干中思考',
    text: '拒绝空想式创意，习惯在执行中验证判断，在复盘中优化策略。',
  },
];

export default function AboutSection() {
  return (
    <section id="about" className="border-y-[3px] border-ink bg-white py-20 md:py-28">
      <div className="mx-auto max-w-7xl px-5 md:px-8">
        <div className="mb-12 flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div>
            <p className="mb-3 font-black uppercase text-graphite">About</p>
            <h2 className="text-5xl font-black leading-none md:text-7xl">关于我</h2>
          </div>
          <p className="max-w-md rounded-r-[18px] border-l-[6px] border-[var(--accent-yellow)] bg-paper px-5 py-4 text-lg leading-8 text-graphite">
            在品牌、内容和产品之间工作，把想法变成能被用户理解、被团队执行、被渠道传播的内容系统。
          </p>
        </div>

        <div className="grid gap-6 lg:grid-cols-[1.1fr_0.9fr]">
          <article className="relative rounded-[24px] border-[3px] border-ink bg-paper p-7 shadow-[9px_9px_0_#111] md:p-10">
            <span className="absolute right-6 top-5 rotate-3 rounded-[5px] border-2 border-ink bg-[var(--accent-yellow)] px-3 py-1 text-xs font-black">
              note
            </span>
            <p className="text-2xl font-black leading-relaxed md:text-4xl md:leading-snug">
              我是黄琦，也叫 77。
            </p>
            <p className="mt-6 text-lg leading-9 text-graphite">
              我长期在品牌、内容和产品之间工作，既做过广告公司的创意文案，也在消费电子品牌内部负责产品营销、内容策划和项目统筹。
            </p>
            <p className="mt-5 text-lg leading-9 text-graphite">
              相比只提出一个好点子，我更在意：这个点子能不能被用户理解、被团队执行、被渠道传播，并最终为产品带来真实价值。
            </p>
          </article>
          <div className="grid gap-5">
            {tags.map((tag, index) => (
              <article
                className="relative rounded-[18px] border-2 border-ink bg-white p-6 shadow-[5px_5px_0_#111]"
                key={tag.title}
                style={{ transform: `rotate(${index === 1 ? 1.5 : -1.2}deg)` }}
              >
                <span className="absolute right-5 top-0 h-6 w-12 -translate-y-1/2 rotate-2 border-2 border-ink bg-[var(--accent-yellow)]" />
                <div className="mb-3 inline-block rounded-[5px] border-2 border-ink bg-paper px-3 py-1 text-sm font-black text-graphite">
                  TAG 0{index + 1}
                </div>
                <h3 className="text-2xl font-black">{tag.title}</h3>
                <p className="mt-3 leading-7 text-graphite">{tag.text}</p>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
