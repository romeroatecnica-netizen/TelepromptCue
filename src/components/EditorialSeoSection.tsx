import { useState } from 'react';
import { ChevronDown, ShieldCheck } from 'lucide-react';
import type { TranslationDict } from '../i18n/types';

interface EditorialSeoSectionProps {
  t: TranslationDict;
}

export function EditorialSeoSection({ t }: EditorialSeoSectionProps) {
  const [openFaqIndex, setOpenFaqIndex] = useState<number | null>(0);

  return (
    <section
      id="guide"
      aria-labelledby="editorial-heading"
      className="print:hidden py-10 border-t border-slate-200 space-y-10"
    >
      {/* Intro & Local Privacy Notice */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        <div className="lg:col-span-7">
          <h2
            id="editorial-heading"
            className="font-display text-2xl sm:text-3xl font-bold text-slate-900 tracking-tight text-balance"
          >
            {t.editorial.heading}
          </h2>
          <p className="mt-3 text-base text-slate-600 leading-relaxed max-w-[70ch]">
            {t.editorial.intro}
          </p>
        </div>

        <div className="lg:col-span-5 bg-white border border-slate-200 rounded-xl p-5">
          <div className="flex items-start gap-3">
            <ShieldCheck className="w-5 h-5 text-emerald-600 shrink-0 mt-0.5" aria-hidden="true" />
            <div>
              <h3 className="font-display text-sm font-semibold text-slate-900">
                {t.editorial.privacyCalloutTitle}
              </h3>
              <p className="mt-1 text-xs sm:text-sm text-slate-600 leading-relaxed">
                {t.editorial.privacyCalloutText}
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* WPM Pacing Guide Table */}
      <div className="bg-white border border-slate-200 rounded-xl p-6 sm:p-8">
        <h3 className="font-display text-lg sm:text-xl font-bold text-slate-900">
          {t.editorial.wpmTitle}
        </h3>
        <p className="mt-2 text-sm text-slate-600 leading-relaxed max-w-3xl">
          {t.editorial.wpmDesc}
        </p>

        <div className="mt-5 overflow-x-auto">
          <table className="w-full text-start border-collapse text-sm">
            <thead>
              <tr className="border-b border-slate-200 text-xs font-semibold text-slate-500">
                <th className="py-2.5 pe-4 text-start">{t.editorial.wpmTableHeaders[0]}</th>
                <th className="py-2.5 px-4 text-start">{t.editorial.wpmTableHeaders[1]}</th>
                <th className="py-2.5 ps-4 text-start">{t.editorial.wpmTableHeaders[2]}</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {t.editorial.wpmRows.map(([format, speed, feel]) => (
                <tr key={format} className="hover:bg-slate-50/70">
                  <td className="py-3 pe-4 font-medium text-slate-900">{format}</td>
                  <td className="py-3 px-4 font-mono text-xs sm:text-sm font-semibold text-blue-700 tabular-nums whitespace-nowrap">
                    {speed}
                  </td>
                  <td className="py-3 ps-4 text-slate-600">{feel}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Camera Margins & Mirror Calibration */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <article className="bg-white border border-slate-200 rounded-xl p-6">
          <h3 className="font-display text-lg font-bold text-slate-900">
            {t.editorial.marginsTitle}
          </h3>
          <p className="mt-2.5 text-sm text-slate-600 leading-relaxed">
            {t.editorial.marginsDesc}
          </p>
        </article>

        <article className="bg-white border border-slate-200 rounded-xl p-6">
          <h3 className="font-display text-lg font-bold text-slate-900">
            {t.editorial.mirrorTitle}
          </h3>
          <p className="mt-2.5 text-sm text-slate-600 leading-relaxed">
            {t.editorial.mirrorDesc}
          </p>
        </article>
      </div>

      {/* Interactive FAQ Accordion */}
      <div id="faq" className="pt-2">
        <h2 className="font-display text-xl sm:text-2xl font-bold text-slate-900 mb-5">
          {t.editorial.faqHeading}
        </h2>
        <div className="bg-white border border-slate-200 rounded-xl divide-y divide-slate-200">
          {t.editorial.faqs.map((faq, index) => {
            const isOpen = openFaqIndex === index;
            return (
              <div key={faq.q}>
                <button
                  type="button"
                  aria-expanded={isOpen}
                  onClick={() => setOpenFaqIndex(isOpen ? null : index)}
                  className="w-full px-5 sm:px-6 py-4 flex items-center justify-between gap-4 text-start hover:bg-slate-50/70 transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-blue-600"
                >
                  <span className="font-display text-sm sm:text-base font-semibold text-slate-900">
                    {faq.q}
                  </span>
                  <ChevronDown
                    className={`w-4 h-4 text-slate-500 shrink-0 transition-transform duration-200 ${
                      isOpen ? 'rotate-180' : ''
                    }`}
                    aria-hidden="true"
                  />
                </button>
                {isOpen ? (
                  <div className="px-5 sm:px-6 pb-4 text-sm text-slate-600 leading-relaxed">
                    {faq.a}
                  </div>
                ) : null}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
