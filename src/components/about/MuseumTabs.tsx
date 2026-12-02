import { useRef, type RefObject } from 'react';
import { MUSEUM_TABS, type MuseumStat, type MuseumTabId } from '../../data/about';
import { useCountUp } from '../../hooks/useCountUp';

function StatIcon({ icon }: { icon: MuseumStat['icon'] }) {
  switch (icon) {
    case 'alert':
      return (
        <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" className="h-full w-full">
          <path d="M1 21h22L12 2 1 21zm12-3h-2v-2h2v2zm0-4h-2v-4h2v4z" />
        </svg>
      );
    case 'pin':
      return (
        <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" className="h-full w-full">
          <path d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7zm0 9.5c-1.38 0-2.5-1.12-2.5-2.5s1.12-2.5 2.5-2.5 2.5 1.12 2.5 2.5-1.12 2.5-2.5 2.5z" />
        </svg>
      );
    case 'clock':
      return (
        <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" className="h-full w-full">
          <path d="M13 3c-4.97 0-9 4.03-9 9H1l3.89 3.89.07.14L9 12H6c0-3.87 3.13-7 7-7s7 3.13 7 7-3.13 7-7 7c-1.93 0-3.68-.79-4.94-2.06l-1.42 1.42C8.27 19.99 10.51 21 13 21c4.97 0 9-4.03 9-9s-4.03-9-9-9zm-1 5v5l4.28 2.54.72-1.21-3.5-2.08V8H12z" />
        </svg>
      );
    case 'star':
      return (
        <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" className="h-full w-full">
          <path d="M12 17.27L18.18 21l-1.64-7.03L22 9.24l-7.19-.61L12 2 9.19 8.63 2 9.24l5.46 4.73L5.82 21z" />
        </svg>
      );
    case 'exhibit':
      return (
        <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" className="h-full w-full">
          <path d="M4 6H2v14c0 1.1.9 2 2 2h14v-2H4V6zm16-4H8c-1.1 0-2 .9-2 2v12c0 1.1.9 2 2 2h12c1.1 0 2-.9 2-2V4c0-1.1-.9-2-2-2zm-1 9H9V9h10v2zm-4 4H9v-2h6v2zm4-8H9V5h10v2z" />
        </svg>
      );
    case 'info':
      return (
        <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" className="h-full w-full">
          <path d="M11 15h2v2h-2zm0-8h2v6h-2zm.99-5C6.47 2 2 6.48 2 12s4.47 10 9.99 10C17.52 22 22 17.52 22 12S17.52 2 11.99 2zM12 20c-4.42 0-8-3.58-8-8s3.58-8 8-8 8 3.58 8 8-3.58 8-8 8z" />
        </svg>
      );
  }
}

function StatItemCard({
  stat,
  statsRef,
  activeTab,
}: {
  stat: MuseumStat;
  statsRef: RefObject<HTMLDivElement | null>;
  activeTab: MuseumTabId;
}) {
  const valueText = useCountUp(statsRef, {
    target: stat.target,
    plus: stat.plus,
    durationMs: 1000,
    easeOut: true,
    resetKey: activeTab,
  });

  return (
    <div className="flex min-h-[10rem] min-w-[15rem] flex-col items-center justify-center rounded-lg bg-white/80 p-6 text-center shadow-[0_2px_6px_rgba(0,0,0,0.05)] max-[600px]:min-h-[8.5rem] max-[600px]:w-full max-[600px]:min-w-0 max-[600px]:max-w-[300px] max-[600px]:p-4">
      <div className="mb-3 h-10 w-10 text-bronze max-[600px]:h-8 max-[600px]:w-8">
        <StatIcon icon={stat.icon} />
      </div>
      <div className="mb-1.5 font-playfair text-[2.5rem] font-bold text-[#5a3921] max-[480px]:text-[2rem]">
        {valueText}
      </div>
      <div className="text-[0.9rem] text-[#666] max-[480px]:text-xs">{stat.label}</div>
    </div>
  );
}

interface MuseumTabsProps {
  activeTab: MuseumTabId;
  onChangeTab: (tab: MuseumTabId) => void;
}

export function MuseumTabs({ activeTab, onChangeTab }: MuseumTabsProps) {
  const statsRef = useRef<HTMLDivElement>(null);
  const currentTab = MUSEUM_TABS.find((t) => t.id === activeTab) || MUSEUM_TABS[0];

  return (
    <section className="w-full">
      <div className="mx-auto w-full max-w-[100rem] px-3 pt-[350px] max-[600px]:pt-[160px] max-[480px]:w-full">
        <h1 className="relative z-[1] mb-8 text-center font-playfair text-[4rem] font-bold text-maroon max-[650px]:text-[2.25rem]">
          About Our Museums
        </h1>

        <div
          role="tablist"
          aria-label="Museum selection"
          className="relative z-[1] flex flex-wrap justify-center gap-3 sm:gap-4"
        >
          {MUSEUM_TABS.map((tab) => {
            const isActive = tab.id === activeTab;
            return (
              <button
                key={tab.id}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => onChangeTab(tab.id)}
                className={`inline-flex min-h-[44px] cursor-pointer items-center justify-center rounded-[30px] border px-5 py-2.5 text-center font-medium transition-all duration-300 max-[480px]:text-sm ${
                  isActive
                    ? 'border-bronze bg-bronze text-white shadow-[0_4px_8px_rgba(0,0,0,0.2)]'
                    : 'border-[#c0a58e] bg-white/75 text-[#5a3921] hover:bg-white hover:shadow-[0_4px_8px_rgba(0,0,0,0.1)]'
                }`}
              >
                {tab.tabLabel}
              </button>
            );
          })}
        </div>

        <div className="relative z-[1] mt-8 p-8 max-[600px]:mt-6 max-[600px]:p-0">
          <div role="tabpanel" className="block">
            <div className="mx-auto mb-8 box-border w-[90%] rounded-lg bg-white p-4 text-center text-[1.1rem] leading-[1.8] text-[#555] shadow-[0_4px_6px_rgba(0,0,0,0.05)] max-[600px]:w-[95%]">
              <p className="max-[480px]:text-sm max-[480px]:leading-relaxed">
                {currentTab.description}
              </p>
            </div>

            <div
              ref={statsRef}
              className="mt-8 flex flex-row flex-wrap items-center justify-center gap-6 max-[600px]:gap-4"
            >
              {currentTab.stats.map((stat) => (
                <StatItemCard
                  key={`${currentTab.id}-${stat.label}`}
                  stat={stat}
                  statsRef={statsRef}
                  activeTab={activeTab}
                />
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
