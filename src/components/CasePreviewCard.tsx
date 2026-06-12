import type { CaseItem } from '../types';

type Props = {
  caseIndex: number;
  caseItem: CaseItem;
  onOpenCase: (caseItem: CaseItem) => void;
};

export default function CasePreviewCard({ caseIndex, caseItem, onOpenCase }: Props) {
  return (
    <button
      className="group/note relative rotate-[-1deg] rounded-[14px] border-2 border-ink bg-white p-3 text-left shadow-[5px_5px_0_#111] transition-[border-color,transform,box-shadow] duration-200 hover:-translate-y-1 hover:rotate-0 hover:border-[var(--accent-yellow)] hover:shadow-[5px_5px_0_#ffc900]"
      onClick={() => onOpenCase(caseItem)}
      type="button"
    >
      <span className="mb-3 inline-block rounded-[5px] border-2 border-ink bg-[var(--accent-yellow)] px-2 py-0.5 text-xs font-black tracking-normal text-ink">
        CASE {String(caseIndex + 1).padStart(2, '0')}
      </span>
      <div className="image-frame image-frame-compact mb-3 overflow-hidden">
        <img
          alt={caseItem.title}
          className="aspect-[4/3] w-full rounded-[3px] object-cover transition-transform duration-300 group-hover/note:scale-[1.035]"
          src={caseItem.cover}
        />
      </div>
      <p className="text-[11px] font-black uppercase text-graphite">{caseItem.subtitle}</p>
      <h4 className="mt-1 text-base font-black leading-tight">{caseItem.title}</h4>
      <p className="mt-2 line-clamp-2 text-xs leading-5 text-graphite md:text-[13px] md:leading-5">{caseItem.description}</p>
      <div className="mt-3 flex flex-wrap gap-1.5">
        {caseItem.tags.slice(0, 2).map((tag) => (
          <span className="rounded-full border border-ink bg-white px-2 py-0.5 text-[11px] font-bold text-graphite" key={tag}>
            {tag}
          </span>
        ))}
      </div>
      <span className="case-view-link mt-4 inline-block text-xs font-black transition-transform duration-200 group-hover/note:translate-x-1 md:text-sm">
        View Case →
      </span>
    </button>
  );
}
