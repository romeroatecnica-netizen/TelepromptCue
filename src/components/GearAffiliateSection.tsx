import { useState } from 'react';
import { Camera, ExternalLink } from 'lucide-react';
import gearLedKeylightImg from '../assets/images/gear_led_keylight_1796120745116.jpg';
import gearTeleprompterImg from '../assets/images/gear_teleprompter_glass_1796120745698.jpg';
import gearTripodImg from '../assets/images/gear_video_tripod_1796120745908.jpg';
import gearWirelessMicImg from '../assets/images/gear_wireless_mic_1796120744725.jpg';
import type { TranslationDict } from '../i18n/types';
import { buildAmazonEsAffiliateUrl } from '../utils/amazonAffiliate';

interface GearAffiliateSectionProps {
  t: TranslationDict;
}

const THUMB_MAP: Record<TranslationDict['gear']['items'][number]['thumbKey'], string> = {
  mic: gearWirelessMicImg,
  light: gearLedKeylightImg,
  teleprompter: gearTeleprompterImg,
  tripod: gearTripodImg,
};

export function GearAffiliateSection({ t }: GearAffiliateSectionProps) {
  const [failedKeys, setFailedKeys] = useState<Record<string, boolean>>({});

  return (
    <section
      id="gear"
      aria-labelledby="gear-heading"
      className="print:hidden py-10 border-t border-slate-200"
    >
      <div className="mb-6 flex flex-col sm:flex-row sm:items-end justify-between gap-3">
        <div>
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
        <span className="text-xs text-slate-500 whitespace-nowrap">
          {t.gear.priceNote}
        </span>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
        {t.gear.items.map((item) => {
          const affiliateHref = buildAmazonEsAffiliateUrl(item.searchQuery);
          const thumbSrc = THUMB_MAP[item.thumbKey];
          const hasError = Boolean(failedKeys[item.thumbKey]);

          return (
            <article
              key={item.thumbKey}
              className="bg-white border border-slate-200 rounded-xl overflow-hidden flex flex-col justify-between hover:border-slate-300 transition-colors"
            >
              <div>
                <a
                  href={affiliateHref}
                  target="_blank"
                  rel="sponsored nofollow noopener"
                  className="block aspect-[4/3] bg-slate-100 overflow-hidden border-b border-slate-100"
                >
                  {hasError ? (
                    <div className="w-full h-full flex flex-col items-center justify-center gap-2 text-slate-400 bg-slate-100 px-4 text-center">
                      <Camera className="w-7 h-7" aria-hidden="true" />
                      <span className="text-xs font-medium text-slate-500 line-clamp-2">
                        {item.name}
                      </span>
                    </div>
                  ) : (
                    <img
                      src={thumbSrc}
                      alt={item.name}
                      loading="lazy"
                      referrerPolicy="no-referrer"
                      onError={() =>
                        setFailedKeys((prev) => ({ ...prev, [item.thumbKey]: true }))
                      }
                      className="w-full h-full object-cover hover:scale-[1.03] transition-transform duration-200"
                    />
                  )}
                </a>

                <div className="p-4 sm:p-5">
                  <p className="text-xs font-medium text-blue-700 mb-1">
                    {item.category}
                  </p>
                  <h3 className="font-display text-base font-semibold text-slate-900 leading-snug mb-1.5">
                    {item.name}
                  </h3>
                  <p className="text-xs text-slate-600 leading-relaxed">
                    {item.spec}
                  </p>
                </div>
              </div>

              <div className="px-4 sm:px-5 pb-4 sm:pb-5 pt-2 flex items-center justify-between gap-3 border-t border-slate-100">
                <span className="font-mono text-base font-bold text-slate-900 tabular-nums whitespace-nowrap">
                  {item.priceEur}
                </span>

                <a
                  href={affiliateHref}
                  target="_blank"
                  rel="sponsored nofollow noopener"
                  className="h-9 px-3.5 inline-flex items-center gap-1.5 rounded-lg bg-slate-900 hover:bg-blue-700 text-white text-xs font-semibold transition-colors whitespace-nowrap shrink-0"
                >
                  <span>{t.gear.ctaLabel}</span>
                  <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
                </a>
              </div>
            </article>
          );
        })}
      </div>

      <p className="mt-4 text-xs text-slate-500 leading-relaxed">
        {t.gear.disclosure}
      </p>
    </section>
  );
}
