import type { PrompterSettings, ScriptItem, TelepromptBackupPayload } from '../types/teleprompter';

export const DEFAULT_SETTINGS: PrompterSettings = {
  wpm: 145,
  fontSize: 44,
  lineHeight: 1.55,
  marginPct: 18,
  eyeLinePct: 28,
  mirrorX: false,
  mirrorY: false,
  countdownSec: 3,
  prompterTheme: 'dark',
  showLensGuide: true,
};

/**
 * Counts words deterministically across Latin, Cyrillic, Arabic, Devanagari, and CJK scripts.
 * For CJK characters without spaces, counts 2 characters as ~1 spoken word unit for pacing accuracy.
 */
export function countWords(text: string): number {
  const trimmed = text.trim();
  if (!trimmed) return 0;

  // Separate CJK ideographs/kana so Japanese/Chinese scripts calculate accurate WPM timing
  const cjkMatches = trimmed.match(/[\u3040-\u30ff\u3400-\u4dbf\u4e00-\u9fff\uf900-\ufaff]/g);
  const cjkCount = cjkMatches ? cjkMatches.length : 0;

  const withoutCjk = trimmed.replace(/[\u3040-\u30ff\u3400-\u4dbf\u4e00-\u9fff\uf900-\ufaff]+/g, ' ').trim();
  const spaceSeparatedCount = withoutCjk ? withoutCjk.split(/\s+/).filter(Boolean).length : 0;

  // Average ~2 CJK characters per spoken word equivalent for WPM speed consistency
  const cjkWordUnits = Math.ceil(cjkCount / 2);
  return spaceSeparatedCount + cjkWordUnits;
}

export function estimateDurationSeconds(wordCount: number, wpm: number): number {
  if (wordCount <= 0 || wpm <= 0) return 0;
  return Math.max(1, Math.round((wordCount / wpm) * 60));
}

export function formatTimeMMSS(totalSeconds: number): string {
  const safe = Math.max(0, Math.round(totalSeconds));
  const mins = Math.floor(safe / 60);
  const secs = safe % 60;
  return `${String(mins).padStart(2, '0')}:${String(secs).padStart(2, '0')}`;
}

export function clamp(value: number, min: number, max: number): number {
  return Math.min(max, Math.max(min, value));
}

export function generateScriptId(): string {
  if (typeof crypto !== 'undefined' && typeof crypto.randomUUID === 'function') {
    return crypto.randomUUID();
  }
  return `script_${Date.now()}_${Math.random().toString(36).slice(2, 8)}`;
}

export function parseBackupJson(raw: string): TelepromptBackupPayload | null {
  try {
    const parsed: unknown = JSON.parse(raw);
    if (!parsed || typeof parsed !== 'object') return null;
    const obj = parsed as Record<string, unknown>;

    if (!Array.isArray(obj.scripts) || obj.scripts.length === 0) {
      return null;
    }

    const validScripts: ScriptItem[] = obj.scripts
      .filter((item): item is Record<string, unknown> => Boolean(item && typeof item === 'object'))
      .map((item) => ({
        id: typeof item.id === 'string' && item.id.trim() ? item.id : generateScriptId(),
        title: typeof item.title === 'string' ? item.title : 'Untitled Script',
        body: typeof item.body === 'string' ? item.body : '',
        notes: typeof item.notes === 'string' ? item.notes : '',
        updatedAt: typeof item.updatedAt === 'string' ? item.updatedAt : new Date().toISOString(),
      }));

    if (validScripts.length === 0) return null;

    const rawSettings = (obj.settings && typeof obj.settings === 'object' ? obj.settings : {}) as Record<
      string,
      unknown
    >;

    const countdownCandidate = Number(rawSettings.countdownSec);
    const countdownSec: 0 | 3 | 5 = countdownCandidate === 0 ? 0 : countdownCandidate === 5 ? 5 : 3;

    const settings: PrompterSettings = {
      wpm: clamp(Number(rawSettings.wpm) || DEFAULT_SETTINGS.wpm, 60, 260),
      fontSize: clamp(Number(rawSettings.fontSize) || DEFAULT_SETTINGS.fontSize, 24, 84),
      lineHeight: clamp(Number(rawSettings.lineHeight) || DEFAULT_SETTINGS.lineHeight, 1.2, 2.2),
      marginPct: clamp(Number(rawSettings.marginPct) || DEFAULT_SETTINGS.marginPct, 10, 40),
      eyeLinePct: clamp(Number(rawSettings.eyeLinePct) || DEFAULT_SETTINGS.eyeLinePct, 15, 45),
      mirrorX: Boolean(rawSettings.mirrorX),
      mirrorY: Boolean(rawSettings.mirrorY),
      countdownSec,
      prompterTheme: rawSettings.prompterTheme === 'light' ? 'light' : 'dark',
      showLensGuide:
        typeof rawSettings.showLensGuide === 'boolean' ? rawSettings.showLensGuide : DEFAULT_SETTINGS.showLensGuide,
    };

    const activeScriptId =
      typeof obj.activeScriptId === 'string' && validScripts.some((s) => s.id === obj.activeScriptId)
        ? obj.activeScriptId
        : validScripts[0].id;

    return {
      app: 'TelepromptCue',
      version: 1,
      exportedAt: typeof obj.exportedAt === 'string' ? obj.exportedAt : new Date().toISOString(),
      activeScriptId,
      settings,
      scripts: validScripts,
    };
  } catch {
    return null;
  }
}
