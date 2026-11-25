import type { TranslationDict } from '../i18n/types';
import type { PrompterSettings, ScriptItem } from '../types/teleprompter';
import { countWords, estimateDurationSeconds, formatTimeMMSS } from '../utils/teleprompterMath';

interface PrintViewProps {
  script: ScriptItem;
  settings: PrompterSettings;
  t: TranslationDict;
}

export function PrintView({ script, settings, t }: PrintViewProps) {
  const words = countWords(script.body);
  const estSeconds = estimateDurationSeconds(words, settings.wpm);

  return (
    <article className="hidden print:block max-w-3xl mx-auto text-slate-900 bg-white">
      <header className="border-b border-slate-300 pb-4 mb-6">
        <p className="text-xs text-slate-500 mb-1">{t.print.metaLine}</p>
        <h1 className="font-display text-2xl font-bold text-slate-900 mb-2">
          {script.title.trim() || t.workbench.untitled}
        </h1>
        <div className="flex flex-wrap items-center gap-3 text-xs text-slate-600 tabular-nums">
          <span>
            {words} {t.metrics.words}
          </span>
          <span aria-hidden="true">·</span>
          <span>{settings.wpm} WPM</span>
          <span aria-hidden="true">·</span>
          <span>
            {t.metrics.totalDuration}: {formatTimeMMSS(estSeconds)}
          </span>
        </div>
      </header>

      {script.notes.trim() ? (
        <section className="mb-6 p-4 border border-slate-300 rounded-lg bg-slate-50">
          <h2 className="text-xs font-semibold text-slate-700 mb-1.5">
            {t.print.notesHeading}
          </h2>
          <p className="text-sm text-slate-700 whitespace-pre-wrap leading-relaxed">
            {script.notes}
          </p>
        </section>
      ) : null}

      <section className="text-[15pt] leading-[1.7] text-slate-900 whitespace-pre-wrap">
        {script.body}
      </section>
    </article>
  );
}
