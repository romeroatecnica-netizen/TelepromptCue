import { ExternalLink } from 'lucide-react';
import type { TranslationDict } from '../i18n/types';

interface GearAffiliateSectionProps {
  t: TranslationDict;
}

export function GearAffiliateSection({ t }: GearAffiliateSectionProps) {
  return (
    <section
      aria-labelledby="gear-heading"
      className="print:hidden py-10 border-t border-slate-200"
    >
      <div className="mb-6">
        <h2
          id="gear-heading"
          className="font-display text-xl sm:text-2xl font-bold text-slate-900 tracking-tight"
        >
          {t.gear.heading}
        </h2>
        <p className="mt-1.5 text-sm text-slate-600 max-w-2xl">
          {t.gear.subheading}
        </p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {t.gear.items.map((item) => (
          <div
            key={item.name}
            className="bg-white border border-slate-200 rounded-xl p-5 flex flex-col justify-between gap-4 hover:border-slate-300 transition-colors"
          >
            <div>
              <p className="text-xs font-medium text-blue-700 mb-1.5">
                {item.category}
              </p>
              <h3 className="font-display text-base font-semibold text-slate-900 leading-snug mb-2">
                {item.name}
              </h3>
              <p className="text-xs text-slate-600 leading-relaxed">
                {item.spec}
              </p>
            </div>

            <a
              href={item.url}
              target="_blank"
              rel="sponsored nofollow noopener"
              className="inline-flex items-center gap-1.5 text-xs font-semibold text-slate-900 hover:text-blue-700 transition-colors w-fit"
            >
              <span>{t.gear.ctaLabel}</span>
              <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
            </a>
          </div>
        ))}
      </div>

      <p className="mt-4 text-xs text-slate-500">
        {t.gear.disclosure}
      </p>
    </section>
  );
}
