import React, { useState } from 'react';
import { ChevronDown } from 'lucide-react';
import type { EditorialTranslation } from '../data/editorialI18n';

interface EditorialSeoSectionProps {
  editorial: EditorialTranslation;
}

export const EditorialSeoSection: React.FC<EditorialSeoSectionProps> = ({ editorial }) => {
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  return (
    <section
      id="editorial-guide"
      className="no-print mx-auto my-10 w-full max-w-6xl px-4 sm:px-6"
    >
      <div className="rounded-2xl border border-slate-200 bg-white p-6 sm:p-10">
        <div className="max-w-3xl">
          <h2
            className="font-display text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl"
            style={{ textWrap: 'balance' }}
          >
            {editorial.guideHeading}
          </h2>
          <p className="mt-2 text-base leading-relaxed text-slate-600">{editorial.guideLead}</p>
        </div>

        {/* Practical Guide Sections */}
        <div className="mt-8 grid grid-cols-1 gap-8 md:grid-cols-2">
          {editorial.sections.map((sec) => (
            <article key={sec.title} className="border-t border-slate-100 pt-5">
              <h3 className="font-display text-base font-bold text-slate-900">{sec.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-slate-600">{sec.body}</p>
            </article>
          ))}
        </div>

        {/* Interactive FAQ Accordion */}
        <div id="faq-section" className="mt-10 border-t border-slate-200 pt-8">
          <h2 className="font-display text-xl font-bold tracking-tight text-slate-900 sm:text-2xl">
            {editorial.faqHeading}
          </h2>
          <div className="mt-4 divide-y divide-slate-200 rounded-xl border border-slate-200 bg-[#F8FAFC]">
            {editorial.faqs.map((faq, idx) => {
              const isOpen = openFaq === idx;
              return (
                <div key={faq.question}>
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    onClick={() => setOpenFaq(isOpen ? null : idx)}
                    className="flex w-full items-center justify-between gap-4 px-5 py-4 text-start text-sm font-semibold text-slate-900 transition-colors hover:text-[#1E40AF]"
                  >
                    <span>{faq.question}</span>
                    <ChevronDown
                      className={`h-4 w-4 shrink-0 text-slate-500 transition-transform duration-150 ${
                        isOpen ? 'rotate-180' : ''
                      }`}
                      aria-hidden="true"
                    />
                  </button>
                  {isOpen && (
                    <div className="px-5 pb-4 text-sm leading-relaxed text-slate-600">
                      {faq.answer}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>

        {/* Transparent Client-Side Architecture Notice */}
        <div className="mt-8 rounded-xl border border-slate-200 bg-[#F8FAFC] px-5 py-4 text-xs leading-relaxed text-slate-600">
          {editorial.transparentNotice}
        </div>
      </div>
    </section>
  );
};
