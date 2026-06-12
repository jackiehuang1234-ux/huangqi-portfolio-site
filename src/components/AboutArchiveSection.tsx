import { useState } from 'react';

const folders = [
  {
    label: 'role_strategy',
    note: '从想法到落地',
    tint: 'folder-yellow',
    position: 'left-[8%] top-[16%] md:left-[18%] md:top-[18%]',
    rotate: '-2deg',
  },
  {
    label: 'field_marketing',
    note: '理解产品，也理解用户',
    tint: 'folder-pink',
    position: 'right-[8%] top-[16%] md:right-[18%] md:top-[19%]',
    rotate: '2deg',
  },
  {
    label: 'brain_system',
    note: '把混乱整理成路径',
    tint: 'folder-blue',
    position: 'left-[5%] top-[45%] md:left-[13%] md:top-[47%]',
    rotate: '1deg',
  },
  {
    label: 'style_clean-playful',
    note: '干净，但有记忆点',
    tint: 'folder-yellow',
    position: 'right-[5%] top-[45%] md:right-[13%] md:top-[48%]',
    rotate: '-1deg',
  },
  {
    label: 'content_planning',
    note: '让内容成为系统',
    tint: 'folder-pink',
    position: 'left-[15%] bottom-[12%] md:left-[24%] md:bottom-[13%]',
    rotate: '-1.5deg',
  },
  {
    label: 'project_logic',
    note: '用复盘优化判断',
    tint: 'folder-blue',
    position: 'right-[15%] bottom-[12%] md:right-[25%] md:bottom-[13%]',
    rotate: '1.5deg',
  },
];

const tags = [
  {
    index: 'TAG 01',
    title: '乐观的悲观主义者',
    text: '在战略上保持警觉，在战术上保持努力。',
  },
  {
    index: 'TAG 02',
    title: '文案策略的表达者',
    text: '不只追求一句漂亮文案，更在意它背后的逻辑、定位和传播结构。',
  },
  {
    index: 'TAG 03',
    title: '在干中思考',
    text: '拒绝空想式创意，习惯在执行中验证判断，在复盘中优化策略。',
  },
];

export default function AboutArchiveSection() {
  return (
    <>
      <ArchiveDesktop />
      <AboutIntro />
    </>
  );
}

function ArchiveDesktop() {
  const [imageReady, setImageReady] = useState(true);

  return (
    <section id="about" className="px-3 py-3 md:px-8 md:py-10">
      <div className="mx-auto max-w-7xl overflow-hidden rounded-[14px] border border-ink/20 bg-[#f2efe7] shadow-[0_12px_28px_rgba(17,17,17,0.08)]">
        <div className="flex min-h-[46px] items-center justify-between border-b border-ink/20 bg-[#e7e4dc] px-4 md:min-h-[56px] md:px-6">
          <div className="flex items-center gap-3">
            <div className="flex gap-1.5">
              <span className="h-2 w-2 rounded-full bg-ink/55 md:h-2.5 md:w-2.5" />
              <span className="h-2 w-2 rounded-full bg-ink/55 md:h-2.5 md:w-2.5" />
              <span className="h-2 w-2 rounded-full bg-ink/55 md:h-2.5 md:w-2.5" />
            </div>
            <div className="ml-1">
              <h1 className="text-base font-black leading-none md:text-[17px]">about_me.new_file</h1>
              <p className="mt-1 text-[11px] font-semibold text-graphite md:text-[12px]">personal archive / 2026</p>
            </div>
          </div>

          <div className="hidden items-center gap-4 text-sm font-black text-ink/35 md:flex">
            <span>⌕</span>
            <span>↻</span>
          </div>
        </div>

        <div className="archive-stage relative h-[calc(100svh-70px)] min-h-[380px] bg-[#f2efe7] px-4 py-4 md:h-[calc(100vh-112px)] md:min-h-[560px] md:px-10 md:py-8">
          <div className="relative mx-auto h-full max-w-5xl">
            <ProfileFile imageReady={imageReady} setImageReady={setImageReady} />

            <div className="absolute inset-0">
              {folders.map((folder) => (
                <FolderIcon folder={folder} key={folder.label} />
              ))}
            </div>

            <p className="absolute bottom-2 left-1/2 z-10 -translate-x-1/2 whitespace-nowrap text-[11px] font-semibold text-ink/55 md:bottom-4 md:text-xs">
              <span className="highlight-underline">scroll to read profile ↓</span>
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}

type ProfileFileProps = {
  imageReady: boolean;
  setImageReady: (ready: boolean) => void;
};

function ProfileFile({ imageReady, setImageReady }: ProfileFileProps) {
  return (
    <article className="archive-profile absolute left-1/2 top-1/2 mx-auto -translate-x-1/2 -translate-y-1/2">
      <div className="bg-white p-2 shadow-[0_8px_18px_rgba(17,17,17,0.12)]">
        {imageReady ? (
          <img
            alt="黄琦 / 77 个人档案照"
            className="w-full object-contain"
            onError={() => setImageReady(false)}
            src="/assets/about/profile-archive-portrait.png"
          />
        ) : (
          <div className="grid aspect-[4/5] place-items-center bg-white text-center">
            <div>
              <p className="text-5xl font-black text-ink/10">77</p>
              <p className="mt-3 text-xs font-black text-graphite">profile image pending</p>
            </div>
          </div>
        )}
      </div>
      <p className="archive-nameplate mx-auto mt-2 w-max rounded-[7px] bg-[var(--accent-yellow)] px-3 py-1.5 font-semibold shadow-[3px_3px_0_rgba(17,17,17,0.24)] md:mt-3">
        黄琦 / 77
      </p>
    </article>
  );
}

type Folder = (typeof folders)[number];

function FolderIcon({ folder }: { folder: Folder }) {
  return (
    <button
      className={`archive-folder group absolute block cursor-pointer text-center transition-transform duration-200 hover:-translate-y-1.5 hover:rotate-1 ${folder.position}`}
      style={{ transform: `rotate(${folder.rotate})` }}
      type="button"
    >
      <span className="block transition group-hover:-translate-y-0.5">
        <span aria-hidden="true" className={`folder-mask mx-auto block ${folder.tint}`} />
      </span>
      <span className="relative left-1/2 mt-1 block w-max -translate-x-1/2 whitespace-nowrap text-[8.5px] font-semibold leading-none text-ink md:text-[10.5px]">
        {folder.label}
      </span>
      <span className="archive-folder-note pointer-events-none absolute left-1/2 top-full mt-4 hidden w-max -translate-x-1/2 rounded-[6px] border border-ink/50 bg-white/95 px-2 py-1 text-[10px] font-semibold text-graphite opacity-0 shadow-[3px_3px_0_rgba(255,201,0,0.55)] transition md:block">
        {folder.note}
      </span>
    </button>
  );
}

function AboutIntro() {
  return (
    <section className="about-workspace relative overflow-hidden border-y-[3px] border-ink px-5 py-14 md:px-8 md:py-20">
      <div className="pointer-events-none absolute left-[8%] top-10 hidden h-28 w-44 rotate-[-7deg] border border-ink/10 bg-white/60 shadow-[0_18px_35px_rgba(17,17,17,0.08)] md:block" />
      <div className="pointer-events-none absolute right-[12%] top-16 hidden h-24 w-24 rotate-6 border border-ink/15 bg-[#f4c84a]/70 shadow-[0_14px_24px_rgba(17,17,17,0.1)] md:block" />
      <div className="pointer-events-none absolute bottom-12 right-[22%] hidden h-32 w-52 rotate-3 border border-ink/10 bg-white/55 shadow-[0_18px_35px_rgba(17,17,17,0.08)] md:block" />

      <div className="relative z-10 mx-auto grid max-w-6xl gap-7 lg:grid-cols-[1.22fr_0.78fr] lg:items-center lg:gap-8">
        <article className="about-window about-main-window lg:translate-y-3">
          <div className="about-window-bar">
            <div className="flex items-center gap-2">
              <span className="h-2.5 w-2.5 rounded-full bg-ink/45" />
              <span className="h-2.5 w-2.5 rounded-full bg-ink/30" />
              <span className="h-2.5 w-2.5 rounded-full bg-ink/20" />
            </div>
            <span className="text-[11px] font-semibold uppercase tracking-[0.18em] text-ink/45">profile.note</span>
          </div>
          <div className="p-5 md:p-8 lg:p-9">
            <span className="mb-5 inline-block rounded-[5px] border border-ink/60 bg-[var(--accent-yellow)] px-3 py-1 text-[11px] font-black uppercase shadow-[2px_2px_0_rgba(17,17,17,0.45)]">
              About Me
            </span>
            <h2 className="text-xl font-black leading-tight md:text-3xl">我是黄琦，也叫 77。</h2>
            <p className="mt-5 max-w-2xl text-[13px] font-medium leading-7 text-graphite md:text-[15px] md:leading-8">
              我长期在品牌、内容和产品之间工作，既做过广告公司的创意文案，也在消费电子品牌内部负责产品营销、内容策划和项目统筹。
            </p>
            <p className="mt-3 max-w-2xl text-[13px] font-medium leading-7 text-graphite md:text-[15px] md:leading-8">
              相比只提出一个好点子，我更在意：这个点子能不能被用户理解、被团队执行、被渠道传播，并最终为产品带来真实价值。
            </p>
          </div>
        </article>

        <div className="grid gap-4 md:gap-5 lg:gap-6">
          {tags.map((tag, index) => (
            <article
              className={`about-window about-message-window ${
                index === 0 ? 'lg:-ml-3 lg:mr-8' : index === 1 ? 'lg:ml-8 lg:-mr-2' : 'lg:ml-1 lg:mr-5'
              }`}
              key={tag.index}
            >
              <div className="about-window-bar min-h-[34px] px-3">
                <span className="message-icon" aria-hidden="true">
                  <span />
                  <span />
                  <span />
                </span>
                <span className="text-[10px] font-semibold uppercase tracking-[0.16em] text-ink/35">message</span>
              </div>
              <div className="p-4 md:p-5">
                <h3 className="text-[15px] font-black leading-snug md:text-base">{tag.title}</h3>
                <p className="mt-2 text-xs font-medium leading-6 text-graphite md:text-[13px] md:leading-6">{tag.text}</p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
