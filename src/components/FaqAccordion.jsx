import { useState } from 'react';
import { ChevronDown } from 'lucide-react';

export function FaqAccordion({ title, subtitle, items }) {
  const [openIndex, setOpenIndex] = useState(0);

  if (!items || items.length === 0) return null;

  return (
    <section
      data-aos="fade-up"
      className="rounded-2xl border border-navy-900/15 bg-white p-6 shadow-xs sm:p-8"
    >
      {title && (
        <div className="mb-6">
          <h2 className="font-heading text-2xl font-bold text-navy-900">
            {title}
          </h2>
          {subtitle && (
            <p className="mt-1.5 text-sm text-navy-900/75">{subtitle}</p>
          )}
        </div>
      )}

      <div className="divide-y divide-slate-200">
        {items.map((item, idx) => {
          const isOpen = openIndex === idx;
          return (
            <div key={item.q} className="py-4 first:pt-0 last:pb-0">
              <button
                type="button"
                aria-expanded={isOpen}
                onClick={() => setOpenIndex(isOpen ? -1 : idx)}
                className="flex w-full items-center justify-between gap-4 text-left"
              >
                <span className="text-sm font-semibold text-navy-900 sm:text-base">
                  {item.q}
                </span>
                <ChevronDown
                  className={`h-4 w-4 shrink-0 text-saffron-600 transition-transform duration-200 ${
                    isOpen ? 'rotate-180' : ''
                  }`}
                  aria-hidden="true"
                />
              </button>
              {isOpen && (
                <p className="mt-2.5 pr-6 text-sm leading-relaxed text-navy-900/75">
                  {item.a}
                </p>
              )}
            </div>
          );
        })}
      </div>
    </section>
  );
}
