import { useState } from 'react';
import { ArrowRight } from 'lucide-react';
import { WORK_ITEMS } from '../data/homepageData';

type WorkFilter = 'all' | 'completed' | 'concept';

const FILTER_OPTIONS: { id: WorkFilter; label: string }[] = [
  { id: 'all', label: 'All Work' },
  { id: 'completed', label: 'Completed Work' },
  { id: 'concept', label: 'Concepts & Prototypes' },
];

export function FeaturedWorkSection() {
  const [filter, setFilter] = useState<WorkFilter>('all');
  const [failedImages, setFailedImages] = useState<Record<string, boolean>>({});

  const visibleItems =
    filter === 'all'
      ? WORK_ITEMS
      : WORK_ITEMS.filter((item) => item.filterGroup === filter);

  const handleImageError = (id: string) => {
    setFailedImages((prev) => ({ ...prev, [id]: true }));
  };

  return (
    <section
      id="work"
      aria-labelledby="work-heading"
      className="relative w-full bg-[#0B1220] border-t border-[#26354B] py-20 sm:py-24 lg:py-32 scroll-mt-[68px]"
    >
      <div className="vx-container">
        <div className="flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-[680px]">
            <p className="text-[13px] font-medium text-[#75A7FF]">Featured Work &amp; Capabilities</p>
            <h2
              id="work-heading"
              className="mt-3 font-display text-[28px] font-semibold leading-[1.15] tracking-[-0.02em] text-[#F8FAFC] sm:text-[38px] lg:text-[44px] vx-balance"
            >
              Ideas Into Intelligent Outcomes.
            </h2>
            <p className="mt-4 text-[16px] leading-[1.65] text-[#A7B3C7]">
              Selected completed engagements alongside clearly labeled internal concepts and
              architectural prototypes.
            </p>
          </div>

          <div
            role="tablist"
            aria-label="Filter featured work"
            className="inline-flex flex-wrap items-center gap-1 rounded-[12px] border border-[#26354B] bg-[#101A2B] p-1 w-fit"
          >
            {FILTER_OPTIONS.map((option) => {
              const active = filter === option.id;
              return (
                <button
                  key={option.id}
                  role="tab"
                  type="button"
                  aria-selected={active}
                  onClick={() => setFilter(option.id)}
                  className={`rounded-[8px] px-3.5 py-2 text-[13px] font-medium transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer ${
                    active
                      ? 'bg-[#3478F6] text-white'
                      : 'text-[#A7B3C7] hover:text-[#F8FAFC]'
                  }`}
                >
                  {option.label}
                </button>
              );
            })}
          </div>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-7 md:grid-cols-2 lg:grid-cols-3">
          {visibleItems.map((item) => {
            const isCompleted = item.status === 'Completed Work';
            const imgFailed = failedImages[item.id];

            return (
              <article
                key={item.id}
                className="group flex flex-col overflow-hidden rounded-[16px] border border-[#26354B] bg-[#101A2B] transition-colors duration-200 hover:border-[#75A7FF]/50"
              >
                <div className="relative aspect-[4/3] w-full overflow-hidden border-b border-[#26354B] bg-[#17243A]">
                  {!imgFailed ? (
                    <img
                      src={item.imageSrc}
                      alt={item.imageAlt}
                      referrerPolicy="no-referrer"
                      onError={() => handleImageError(item.id)}
                      className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
                    />
                  ) : (
                    <div
                      className="h-full w-full"
                      style={{
                        background:
                          'radial-gradient(circle at 65% 30%, rgba(52,120,246,0.18), transparent 60%), linear-gradient(145deg, #101A2B, #17243A)',
                      }}
                    />
                  )}
                </div>

                <div className="flex flex-1 flex-col justify-between p-6">
                  <div>
                    <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1 text-[12px]">
                      <span className={isCompleted ? 'font-medium text-[#75A7FF]' : 'font-medium text-[#A7B3C7]'}>
                        {item.status}
                      </span>
                      <span aria-hidden="true" className="text-[#26354B]">·</span>
                      <span className="text-[#A7B3C7]">{item.category}</span>
                    </div>

                    <h3 className="mt-3 font-display text-[20px] font-semibold leading-[1.28] tracking-[-0.01em] text-[#F8FAFC]">
                      {item.title}
                    </h3>
                    <p className="mt-2.5 text-[14px] leading-[1.62] text-[#A7B3C7]">
                      {item.description}
                    </p>
                  </div>

                  <p className="mt-5 border-t border-[#26354B] pt-4 text-[13px] text-[#F8FAFC]/85">
                    {item.outcome}
                  </p>
                </div>
              </article>
            );
          })}
        </div>

        <div className="mt-12 flex justify-start">
          <button
            type="button"
            onClick={() => {
              setFilter('all');
              document.getElementById('work')?.scrollIntoView({ behavior: 'smooth' });
            }}
            className="inline-flex items-center gap-2 rounded-[12px] border border-[#26354B] bg-[#101A2B] px-6 py-3 text-[14px] font-medium text-[#F8FAFC] transition-colors duration-150 hover:border-[#75A7FF]/60 hover:bg-[#17243A] whitespace-nowrap shrink-0 cursor-pointer"
          >
            <span>Explore Our Work</span>
            <ArrowRight className="h-4 w-4 text-[#75A7FF]" aria-hidden="true" />
          </button>
        </div>
      </div>
    </section>
  );
}
