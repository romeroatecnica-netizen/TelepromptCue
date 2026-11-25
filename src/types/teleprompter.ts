export type PrompterTheme = 'dark' | 'light';

export interface PrompterSettings {
  wpm: number;
  fontSize: number;
  lineHeight: number;
  marginPct: number;
  eyeLinePct: number;
  mirrorX: boolean;
  mirrorY: boolean;
  countdownSec: 0 | 3 | 5;
  prompterTheme: PrompterTheme;
  showLensGuide: boolean;
}

export interface ScriptItem {
  id: string;
  title: string;
  body: string;
  notes: string;
  updatedAt: string;
}

export interface TelepromptBackupPayload {
  app: 'TelepromptCue';
  version: 1;
  exportedAt: string;
  activeScriptId: string;
  settings: PrompterSettings;
  scripts: ScriptItem[];
}
