import React from 'react';
import { ArrowUpRight, ShoppingBag } from 'lucide-react';
import { buildAmazonEsAffiliateUrl } from '../config/site';
import type { AffiliateProductCopy } from '../data/i18n';

interface AffiliateShelfProps {
  heading: string;
  subheading: string;
  disclosure: string;
  products: AffiliateProductCopy[];
}

export const AffiliateShelf: React.FC<AffiliateShelfProps> = ({
  heading,
  subheading,
  disclosure,
  products,
}) => {
  return (
    <section
      id="word-gear"
      className="no-print mx-auto my-10 w-full max-w-6xl px-4 sm:px-6"
    >
      <div className="rounded-2xl border border-stone-200 bg-white p-6 shadow-xs sm:p-8">
        <div className="flex flex-col justify-between gap-3 border-b border-stone-100 pb-5 sm:flex-row sm:items-end">
          <div className="max-w-2xl">
            <h2 className="font-display text-xl font-bold tracking-tight text-slate-900 sm:text-2xl">
              {heading}
            </h2>
            <p className="mt-1.5 text-sm leading-relaxed text-slate-600">{subheading}</p>
          </div>
          <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-slate-500">
            <ShoppingBag className="h-3.5 w-3.5 text-[#EA580C]" aria-hidden="true" />
            Amazon.es
          </span>
        </div>

        <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {products.map((item) => {
            const href = buildAmazonEsAffiliateUrl(item.amazonQuery);
            return (
              <a
                key={item.title}
                href={href}
                target="_blank"
                rel="sponsored nofollow noopener"
                className="group flex flex-col justify-between rounded-xl border border-stone-200 bg-[#FAF8F5] p-5 transition-colors hover:border-[#2563EB]/40 hover:bg-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2563EB]"
              >
                <div>
                  {item.kicker && (
                    <div className="text-[11px] font-bold text-[#EA580C]">
                      {item.kicker}
                    </div>
                  )}
                  <h3 className="font-display mt-1 text-base font-bold text-slate-900 group-hover:text-[#2563EB]">
                    {item.title}
                  </h3>
                  <p className="mt-1.5 text-xs leading-relaxed text-slate-600">
                    {item.subtitle}
                  </p>
                </div>

                <div className="mt-5 flex items-center justify-between border-t border-slate-200/70 pt-3.5">
                  <span className="inline-flex items-center gap-1.5 text-xs font-bold text-slate-900 group-hover:text-[#2563EB]">
                    {item.cta}
                    <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </span>
                  <span className="text-[11px] font-medium text-slate-400">amazon.es</span>
                </div>
              </a>
            );
          })}
        </div>

        <p className="mt-5 border-t border-slate-100 pt-4 text-xs text-slate-500">
          {disclosure}
        </p>
      </div>
    </section>
  );
};
