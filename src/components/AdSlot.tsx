import type { TranslationDict } from '../i18n/types';

interface AdSlotProps {
  placement: 'top' | 'bottom';
  t: TranslationDict;
}

export function AdSlot({ placement, t }: AdSlotProps) {
  const commentText = placement === 'top' ? t.ads.slotTopComment : t.ads.slotBottomComment;

  return (
    <aside
      aria-label={t.ads.label}
      data-ad-placement={`medianet-${placement}`}
      className="print:hidden my-8"
    >
      {/* Media.net Ad Slot: Replace inner placeholder with your Media.net <div id="medianet-..."> script container */}
      <div
        className="w-full min-h-[100px] sm:min-h-[112px] bg-white border border-dashed border-slate-300 rounded-xl flex flex-col items-center justify-center px-4 py-3 text-center"
        data-comment={commentText}
      >
        <span className="text-[11px] font-medium tracking-wide text-slate-400 mb-1">
          {t.ads.label}
        </span>
        <p className="text-xs text-slate-500 max-w-xl">
          {t.ads.reservedText}
        </p>
      </div>
    </aside>
  );
}
