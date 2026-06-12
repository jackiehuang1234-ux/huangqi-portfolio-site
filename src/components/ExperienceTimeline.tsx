const experiences = [
  {
    time: '2020.11 - 2024.8',
    company: '安克创新中国区 / 文案策划经理',
    text: '统筹 Anker、Soundcore 两大品牌的中国区创意策划与内容输出，覆盖 TVC、商详、社交媒体传播全场景',
  },
  {
    time: '2019.4 - 2020.10',
    company: '原象互动 / 高级社交营销策划',
    text: '为品牌设计社交营销全链路策略，从话题策划到电商引流落地，覆盖微博、抖音、小红书多平台。',
  },
  {
    time: '2018.2 - 2019.4',
    company: '华扬联众 / 资深文案',
    text: '负责 OLAY 品牌的推广前策及 Social 推广营销',
  },
  {
    time: '2015.5 - 2018.1',
    company: '时趣互动 / 资深文案',
    text: '从事快消、智能家居等项目的数字营销传播及双微日常运营',
  },
  {
    time: '2014.9 - 2015.4',
    company: '昭阳和牧场广告公司 / 实习文案',
    text: '从事房地产项目的广告传播、创意构想及文案执行',
  },
];

export default function ExperienceTimeline() {
  return (
    <section id="experience" className="py-16 md:py-24">
      <div className="mx-auto max-w-7xl px-5 md:px-8">
        <div className="mb-10 md:mb-12">
          <p className="mb-3 text-sm font-black uppercase text-graphite md:text-base">Experience</p>
          <h2 className="text-3xl font-black leading-tight md:text-5xl">经历时间线</h2>
        </div>
        <div className="relative border-l-2 border-ink pl-5 md:pl-9">
          {experiences.map((item, index) => (
            <article className="relative pb-8 last:pb-0 md:pb-9" key={item.time}>
              <span className="absolute -left-[28px] top-1 h-3.5 w-3.5 rounded-full border border-ink bg-white ring-4 ring-pop/40 md:-left-[44px]" />
              <div className="grid gap-3 border-b-2 border-dashed border-ink/30 pb-7 md:grid-cols-[190px_1fr]">
                <p className="text-xs font-black uppercase tracking-normal text-graphite md:text-sm">{item.time}</p>
                <div>
                  <h3 className="text-lg font-black leading-snug md:text-xl">
                    <span className={index === 0 ? 'highlight-underline' : ''}>{item.company}</span>
                  </h3>
                  <p className="mt-2 max-w-3xl text-sm leading-7 text-graphite md:text-[15px] md:leading-7">{item.text}</p>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
