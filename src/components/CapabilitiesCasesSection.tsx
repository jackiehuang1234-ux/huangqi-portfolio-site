import { capabilities, cases } from '../data/cases';
import type { CaseItem } from '../types';
import CapabilityCard from './CapabilityCard';

type Props = {
  onOpenCase: (caseItem: CaseItem) => void;
};

export default function CapabilitiesCasesSection({ onOpenCase }: Props) {
  return (
    <section id="cases" className="border-y-[3px] border-ink bg-[var(--accent-yellow)] py-14 md:py-20">
      <div className="mx-auto max-w-7xl px-5 md:px-8">
        <div className="window-frame bg-white">
          <div className="window-bar px-4 md:px-6">
            <p className="font-black uppercase">Capabilities & Cases</p>
            <span className="rounded-[6px] border-2 border-ink bg-[var(--accent-lavender)] px-4 py-1 text-sm font-black">
              project notes
            </span>
          </div>
          <div className="dot-board p-5 md:p-7 lg:p-9">
            <div className="mb-10 grid gap-5 md:grid-cols-[0.9fr_1.1fr] md:items-end">
              <div>
                <p className="mb-3 text-sm font-black uppercase text-graphite md:text-base">Creative proof board</p>
                <h2 className="text-3xl font-black leading-tight md:text-5xl">让作品替我说话</h2>
              </div>
              <p className="max-w-xl text-base font-bold leading-7 text-graphite md:justify-self-end md:text-lg md:leading-8">
                从产品概念到内容落地，
                <br />
                每一种能力，都有项目作证。
              </p>
            </div>

            <div className="capability-grid grid gap-6 lg:grid-cols-2">
              {capabilities.map((capability, index) => {
                const capabilityCases = capability.caseSlugs
                  .map((slug) => cases.find((item) => item.slug === slug))
                  .filter(Boolean) as CaseItem[];

                return (
                  <CapabilityCard
                    capability={capability}
                    cases={capabilityCases}
                    index={index}
                    key={capability.id}
                    onOpenCase={onOpenCase}
                  />
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
