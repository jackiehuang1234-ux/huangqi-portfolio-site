import type { capabilities } from '../data/cases';
import type { CaseItem } from '../types';
import CasePreviewCard from './CasePreviewCard';

type Capability = (typeof capabilities)[number];

type Props = {
  capability: Capability;
  cases: CaseItem[];
  index: number;
  onOpenCase: (caseItem: CaseItem) => void;
};

export default function CapabilityCard({ capability, cases, index, onOpenCase }: Props) {
  const number = String(index + 1).padStart(2, '0');

  return (
    <article className="group relative min-h-[360px] overflow-hidden rounded-[20px] border-[3px] border-ink bg-white p-5 shadow-[8px_8px_0_#111] transition-[border-color,transform,box-shadow] duration-200 hover:-translate-y-1 hover:border-[var(--accent-yellow)] hover:shadow-[12px_12px_0_#111] md:p-7 lg:min-h-[410px]">
      <span className="pointer-events-none absolute right-5 top-3 text-[4.5rem] font-bold leading-none text-ink/[0.06] transition-colors duration-200 group-hover:text-[var(--accent-yellow)] md:right-7 md:text-[5.75rem]">
        {number}
      </span>
      <div className="relative">
        <p className="mb-5 inline-block rounded-[6px] border-2 border-ink bg-white px-3 py-1 text-xs font-black text-graphite transition-colors duration-200 group-hover:bg-[var(--accent-yellow)] group-hover:text-ink md:text-sm">
          CAPABILITY {number}
        </p>
        <h3 className="max-w-sm text-[22px] font-bold leading-tight md:text-[34px]">
          {capability.title}
        </h3>
        <p className="mt-2 text-base font-bold text-graphite md:text-lg">{capability.zh}</p>
      </div>

      <p className="relative mt-6 max-w-xl text-[15px] font-semibold leading-7 md:text-base md:leading-8">{capability.headline}</p>
      <div className="relative mt-5 flex flex-wrap gap-2">
        {capability.keywords.map((keyword) => (
          <span
            className="rounded-full border-2 border-ink bg-white px-2.5 py-1 text-xs font-bold text-graphite transition-colors duration-200 group-hover:border-[var(--accent-yellow)] md:text-sm"
            key={keyword}
          >
            {keyword}
          </span>
        ))}
      </div>

      <div className="relative mt-6 grid gap-4 md:pointer-events-none md:absolute md:inset-x-6 md:bottom-6 md:mt-0 md:grid-cols-2 md:translate-y-3 md:opacity-0 md:transition-all md:duration-200 md:group-hover:pointer-events-auto md:group-hover:translate-y-0 md:group-hover:opacity-100">
        {cases.map((caseItem, caseIndex) => (
          <CasePreviewCard
            caseIndex={caseIndex}
            caseItem={caseItem}
            key={caseItem.slug}
            onOpenCase={onOpenCase}
          />
        ))}
      </div>
    </article>
  );
}
