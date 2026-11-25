import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import {
  Crosshair,
  FlipHorizontal,
  FlipVertical,
  Maximize2,
  Minimize2,
  Minus,
  Moon,
  Pause,
  Play,
  Plus,
  RotateCcw,
  Sun,
} from 'lucide-react';
import type { TranslationDict } from '../i18n/types';
import type { PrompterSettings, ScriptItem } from '../types/teleprompter';
import {
  clamp,
  countWords,
  estimateDurationSeconds,
  formatTimeMMSS,
} from '../utils/teleprompterMath';

interface TeleprompterStageProps {
  script: ScriptItem;
  settings: PrompterSettings;
  onUpdateSettings: (patch: Partial<PrompterSettings>) => void;
  isCleanView: boolean;
  onToggleCleanView: (next: boolean) => void;
  t: TranslationDict;
}

export function TeleprompterStage({
  script,
  settings,
  onUpdateSettings,
  isCleanView,
  onToggleCleanView,
  t,
}: TeleprompterStageProps) {
  const [isPlaying, setIsPlaying] = useState(false);
  const [countdownRemaining, setCountdownRemaining] = useState<number | null>(null);
  const [progress, setProgress] = useState(0);

  const stageWrapperRef = useRef<HTMLDivElement | null>(null);
  const scrollContainerRef = useRef<HTMLDivElement | null>(null);
  const scrollPosRef = useRef(0);
  const isProgrammaticScrollRef = useRef(false);
  const rafIdRef = useRef<number | null>(null);
  const lastFrameTimeRef = useRef<number | null>(null);
  const countdownTimerRef = useRef<number | null>(null);

  const wordCount = useMemo(() => countWords(script.body), [script.body]);
  const totalSeconds = useMemo(
    () => estimateDurationSeconds(wordCount, settings.wpm),
    [wordCount, settings.wpm],
  );
  const remainingSeconds = useMemo(
    () => Math.max(0, Math.round(totalSeconds * (1 - progress))),
    [totalSeconds, progress],
  );

  const clearCountdown = useCallback(() => {
    if (countdownTimerRef.current !== null) {
      window.clearInterval(countdownTimerRef.current);
      countdownTimerRef.current = null;
    }
    setCountdownRemaining(null);
  }, []);

  const stopPlayback = useCallback(() => {
    clearCountdown();
    setIsPlaying(false);
    if (rafIdRef.current !== null) {
      cancelAnimationFrame(rafIdRef.current);
      rafIdRef.current = null;
    }
    lastFrameTimeRef.current = null;
  }, [clearCountdown]);

  const handleReset = useCallback(() => {
    stopPlayback();
    const el = scrollContainerRef.current;
    scrollPosRef.current = 0;
    setProgress(0);
    if (el) {
      isProgrammaticScrollRef.current = true;
      el.scrollTop = 0;
    }
  }, [stopPlayback]);

  // Reset scroll cleanly when switching to a different script ID
  useEffect(() => {
    handleReset();
  }, [script.id, handleReset]);

  const handlePlayPause = useCallback(() => {
    if (isPlaying || countdownRemaining !== null) {
      stopPlayback();
      return;
    }

    const el = scrollContainerRef.current;
    if (el) {
      const maxScroll = Math.max(0, el.scrollHeight - el.clientHeight);
      if (maxScroll > 0 && el.scrollTop >= maxScroll - 2) {
        scrollPosRef.current = 0;
        isProgrammaticScrollRef.current = true;
        el.scrollTop = 0;
        setProgress(0);
      } else {
        scrollPosRef.current = el.scrollTop;
      }
    }

    if (settings.countdownSec > 0) {
      let remaining = settings.countdownSec;
      setCountdownRemaining(remaining);
      countdownTimerRef.current = window.setInterval(() => {
        remaining -= 1;
        if (remaining <= 0) {
          clearCountdown();
          setIsPlaying(true);
        } else {
          setCountdownRemaining(remaining);
        }
      }, 1000);
    } else {
      setIsPlaying(true);
    }
  }, [isPlaying, countdownRemaining, stopPlayback, settings.countdownSec, clearCountdown]);

  // requestAnimationFrame smooth subpixel scrolling loop
  useEffect(() => {
    if (!isPlaying) {
      if (rafIdRef.current !== null) {
        cancelAnimationFrame(rafIdRef.current);
        rafIdRef.current = null;
      }
      lastFrameTimeRef.current = null;
      return;
    }

    const step = (timestamp: number) => {
      if (lastFrameTimeRef.current === null) {
        lastFrameTimeRef.current = timestamp;
      }
      const deltaSec = Math.min(0.1, (timestamp - lastFrameTimeRef.current) / 1000);
      lastFrameTimeRef.current = timestamp;

      const el = scrollContainerRef.current;
      if (el) {
        const maxScroll = Math.max(0, el.scrollHeight - el.clientHeight);
        if (maxScroll <= 0) {
          setIsPlaying(false);
          return;
        }
        const durationSec = Math.max(1, (Math.max(1, wordCount) / settings.wpm) * 60);
        const pxPerSec = maxScroll / durationSec;
        const nextPos = Math.min(maxScroll, scrollPosRef.current + pxPerSec * deltaSec);
        scrollPosRef.current = nextPos;
        isProgrammaticScrollRef.current = true;
        el.scrollTop = nextPos;
        setProgress(nextPos / maxScroll);

        if (nextPos >= maxScroll - 0.5) {
          setIsPlaying(false);
          setProgress(1);
          return;
        }
      }

      rafIdRef.current = requestAnimationFrame(step);
    };

    rafIdRef.current = requestAnimationFrame(step);

    return () => {
      if (rafIdRef.current !== null) {
        cancelAnimationFrame(rafIdRef.current);
        rafIdRef.current = null;
      }
      lastFrameTimeRef.current = null;
    };
  }, [isPlaying, settings.wpm, wordCount]);

  // Cleanup interval on unmount
  useEffect(() => {
    return () => {
      clearCountdown();
    };
  }, [clearCountdown]);

  const enterCleanView = useCallback(() => {
    onToggleCleanView(true);
    try {
      if (stageWrapperRef.current && document.fullscreenElement !== stageWrapperRef.current) {
        stageWrapperRef.current.requestFullscreen?.().catch(() => {
          // Graceful fallback: fixed inset-0 overlay remains active in sandboxed iframes
        });
      }
    } catch {
      // Ignore fullscreen denial in restricted contexts
    }
  }, [onToggleCleanView]);

  const exitCleanView = useCallback(() => {
    onToggleCleanView(false);
    try {
      if (document.fullscreenElement) {
        document.exitFullscreen?.().catch(() => {});
      }
    } catch {
      // Ignore
    }
  }, [onToggleCleanView]);

  useEffect(() => {
    const onFullscreenChange = () => {
      if (!document.fullscreenElement && isCleanView) {
        // Keep clean view user-controlled or allow Esc to close
      }
    };
    document.addEventListener('fullscreenchange', onFullscreenChange);
    return () => document.removeEventListener('fullscreenchange', onFullscreenChange);
  }, [isCleanView]);

  // Keyboard shortcuts
  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      const target = event.target as HTMLElement | null;
      const isEditingText =
        target &&
        (target.tagName === 'INPUT' ||
          target.tagName === 'TEXTAREA' ||
          target.tagName === 'SELECT' ||
          target.isContentEditable);

      if (event.key === 'Escape' && isCleanView) {
        event.preventDefault();
        exitCleanView();
        return;
      }

      if (isEditingText) return;

      if (event.code === 'Space') {
        event.preventDefault();
        handlePlayPause();
      } else if (event.key === 'ArrowUp') {
        event.preventDefault();
        onUpdateSettings({ wpm: clamp(settings.wpm + 10, 60, 260) });
      } else if (event.key === 'ArrowDown') {
        event.preventDefault();
        onUpdateSettings({ wpm: clamp(settings.wpm - 10, 60, 260) });
      } else if (event.key === 'Home' || event.key === 'r' || event.key === 'R') {
        event.preventDefault();
        handleReset();
      } else if (event.key === 'm' || event.key === 'M') {
        event.preventDefault();
        onUpdateSettings({ mirrorX: !settings.mirrorX });
      } else if (event.key === 'f' || event.key === 'F') {
        event.preventDefault();
        if (isCleanView) {
          exitCleanView();
        } else {
          enterCleanView();
        }
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [
    isCleanView,
    exitCleanView,
    enterCleanView,
    handlePlayPause,
    handleReset,
    onUpdateSettings,
    settings.wpm,
    settings.mirrorX,
  ]);

  const handleManualScroll = () => {
    const el = scrollContainerRef.current;
    if (!el) return;
    if (isProgrammaticScrollRef.current) {
      isProgrammaticScrollRef.current = false;
      return;
    }
    const maxScroll = Math.max(0, el.scrollHeight - el.clientHeight);
    scrollPosRef.current = el.scrollTop;
    setProgress(maxScroll > 0 ? el.scrollTop / maxScroll : 0);
  };

  const handleScrub = (nextProgress: number) => {
    const el = scrollContainerRef.current;
    if (!el) return;
    const maxScroll = Math.max(0, el.scrollHeight - el.clientHeight);
    const targetTop = maxScroll * nextProgress;
    scrollPosRef.current = targetTop;
    isProgrammaticScrollRef.current = true;
    el.scrollTop = targetTop;
    setProgress(nextProgress);
  };

  const isDarkStage = settings.prompterTheme === 'dark';
  const mirrorTransform = `scale(${settings.mirrorX ? -1 : 1}, ${settings.mirrorY ? -1 : 1})`;

  const mirrorPreset: 'off' | 'x' | 'y' | 'both' =
    settings.mirrorX && settings.mirrorY
      ? 'both'
      : settings.mirrorX
        ? 'x'
        : settings.mirrorY
          ? 'y'
          : 'off';

  const setMirrorPreset = (mode: 'off' | 'x' | 'y' | 'both') => {
    if (mode === 'off') onUpdateSettings({ mirrorX: false, mirrorY: false });
    if (mode === 'x') onUpdateSettings({ mirrorX: true, mirrorY: false });
    if (mode === 'y') onUpdateSettings({ mirrorX: false, mirrorY: true });
    if (mode === 'both') onUpdateSettings({ mirrorX: true, mirrorY: true });
  };

  return (
    <section
      id="studio"
      ref={stageWrapperRef}
      aria-label={t.nav.studio}
      className={
        isCleanView
          ? `fixed inset-0 z-50 flex flex-col ${
              isDarkStage ? 'bg-[#090D16] text-[#F8FAFC]' : 'bg-white text-[#0F172A]'
            }`
          : 'print:hidden space-y-4'
      }
    >
      {/* Telemetry Strip (Normal View) */}
      {!isCleanView ? (
        <div className="bg-white border border-slate-200 rounded-xl px-4 sm:px-6 py-3.5 grid grid-cols-2 lg:grid-cols-4 gap-4 divide-y sm:divide-y-0 lg:divide-x divide-slate-100">
          <div className="flex flex-col">
            <span className="text-xs font-medium text-slate-500">{t.metrics.words}</span>
            <span className="mt-0.5 font-mono text-xl sm:text-2xl font-semibold text-slate-900 tabular-nums">
              {wordCount}
            </span>
          </div>

          <div className="flex flex-col lg:ps-5">
            <span className="text-xs font-medium text-slate-500">{t.metrics.speedWpm}</span>
            <span className="mt-0.5 font-mono text-xl sm:text-2xl font-semibold text-blue-700 tabular-nums">
              {settings.wpm} <span className="text-xs font-medium text-slate-500">WPM</span>
            </span>
          </div>

          <div className="flex flex-col pt-3 sm:pt-0 lg:ps-5">
            <span className="text-xs font-medium text-slate-500">{t.metrics.totalDuration}</span>
            <span className="mt-0.5 font-mono text-xl sm:text-2xl font-semibold text-slate-900 tabular-nums">
              {formatTimeMMSS(totalSeconds)}{' '}
              <span className="text-xs font-normal text-slate-500">
                ({totalSeconds}
                {t.metrics.secondsUnit})
              </span>
            </span>
          </div>

          <div className="flex flex-col pt-3 sm:pt-0 lg:ps-5">
            <span className="text-xs font-medium text-slate-500">{t.metrics.remainingTime}</span>
            <span
              className={`mt-0.5 font-mono text-xl sm:text-2xl font-semibold tabular-nums ${
                isPlaying || countdownRemaining !== null ? 'text-amber-600' : 'text-slate-900'
              }`}
            >
              {formatTimeMMSS(remainingSeconds)}
            </span>
          </div>
        </div>
      ) : null}

      {/* Teleprompter Reading Stage */}
      <div
        className={`relative overflow-hidden ${
          isCleanView
            ? 'flex-1 w-full'
            : 'h-[420px] sm:h-[490px] lg:h-[520px] rounded-xl border border-slate-200'
        } ${isDarkStage ? 'bg-[#090D16] text-[#F8FAFC]' : 'bg-white text-[#0F172A]'}`}
      >
        {/* Mirrored Reading Viewport */}
        <div
          className="w-full h-full relative"
          style={{ transform: mirrorTransform, transformOrigin: 'center center' }}
        >
          {/* Camera Eye-Line Guide Overlay */}
          {settings.showLensGuide ? (
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-x-0 z-10 flex items-center justify-between px-3 sm:px-5"
              style={{ top: `${settings.eyeLinePct}%`, transform: 'translateY(-50%)' }}
            >
              <div className="flex items-center gap-1.5">
                <span className="w-2.5 h-2.5 border-t-2 border-s-2 border-amber-500 rotate-[-45deg]" />
                <span className="w-3 h-0.5 bg-amber-500/80" />
              </div>
              <div
                className={`flex-1 mx-2 border-t border-dashed ${
                  isDarkStage ? 'border-amber-400/35' : 'border-amber-600/35'
                }`}
              />
              <div className="flex items-center gap-1.5">
                <span className="w-3 h-0.5 bg-amber-500/80" />
                <span className="w-2.5 h-2.5 border-t-2 border-e-2 border-amber-500 rotate-[45deg]" />
              </div>
            </div>
          ) : null}

          {/* Camera Lens Top Center Marker */}
          {settings.showLensGuide ? (
            <div
              aria-hidden="true"
              className="pointer-events-none absolute top-2 inset-x-0 z-10 flex justify-center"
            >
              <div
                className={`inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded text-[11px] font-medium ${
                  isDarkStage
                    ? 'bg-slate-900/80 text-amber-400 border border-amber-500/30'
                    : 'bg-slate-100/90 text-amber-700 border border-amber-600/30'
                }`}
              >
                <Crosshair className="w-3 h-3" />
                <span>{t.controls.lensCueLabel}</span>
              </div>
            </div>
          ) : null}

          {/* Scrollable Text Area */}
          <div
            ref={scrollContainerRef}
            onScroll={handleManualScroll}
            className="prompter-scroll w-full h-full overflow-y-auto focus:outline-none"
            tabIndex={0}
            aria-label={t.workbench.scriptBodyLabel}
          >
            <div
              style={{
                paddingLeft: `${settings.marginPct}%`,
                paddingRight: `${settings.marginPct}%`,
                paddingTop: `${settings.eyeLinePct}%`,
                paddingBottom: '72%',
              }}
            >
              <div
                className={`whitespace-pre-wrap break-words font-display font-semibold tracking-[0.005em] ${
                  isDarkStage ? 'text-[#F8FAFC]' : 'text-[#0F172A]'
                }`}
                style={{
                  fontSize: `${settings.fontSize}px`,
                  lineHeight: settings.lineHeight,
                }}
              >
                {script.body.trim() ? script.body : t.workbench.scriptBodyPlaceholder}
              </div>
            </div>
          </div>
        </div>

        {/* Countdown Overlay (kept unmirrored for clean operator reading) */}
        {countdownRemaining !== null ? (
          <div className="absolute inset-0 z-20 bg-slate-950/75 backdrop-blur-[2px] flex flex-col items-center justify-center text-white">
            <p className="text-sm font-medium text-slate-300 mb-2">
              {t.controls.countdownStarting}
            </p>
            <span className="font-mono text-7xl sm:text-8xl font-bold text-amber-400 tabular-nums">
              {countdownRemaining}
            </span>
          </div>
        ) : null}

        {/* Active Mirror Mode Indicator inside Stage corner (non-intrusive text) */}
        {(settings.mirrorX || settings.mirrorY) && !isCleanView ? (
          <div
            className={`pointer-events-none absolute bottom-3 end-3 z-10 text-[11px] font-mono px-2 py-0.5 rounded border ${
              isDarkStage
                ? 'bg-slate-900/85 border-amber-500/40 text-amber-300'
                : 'bg-amber-50 border-amber-300 text-amber-800'
            }`}
          >
            {settings.mirrorX && settings.mirrorY
              ? t.controls.mirrorBoth
              : settings.mirrorX
                ? t.controls.mirrorX
                : t.controls.mirrorY}
          </div>
        ) : null}
      </div>

      {/* Progress Scrub Bar (Normal View) */}
      {!isCleanView ? (
        <div className="flex items-center gap-3 px-1">
          <input
            type="range"
            min={0}
            max={1000}
            value={Math.round(progress * 1000)}
            onChange={(e) => handleScrub(Number(e.target.value) / 1000)}
            aria-label="Scroll progress"
            className="w-full h-1.5 bg-slate-200 rounded-lg appearance-none cursor-pointer accent-blue-600"
          />
          <span className="font-mono text-xs text-slate-500 tabular-nums w-12 text-end">
            {Math.round(progress * 100)}%
          </span>
        </div>
      ) : null}

      {/* Clean View Floating Control Bar */}
      {isCleanView ? (
        <div
          className={`border-t px-4 sm:px-6 py-3 flex flex-wrap items-center justify-between gap-3 ${
            isDarkStage
              ? 'bg-slate-950/95 border-slate-800 text-slate-100'
              : 'bg-slate-50/95 border-slate-200 text-slate-900'
          }`}
        >
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={handlePlayPause}
              className={`h-10 px-4 inline-flex items-center gap-2 rounded-lg text-sm font-semibold transition-colors cursor-pointer ${
                isPlaying || countdownRemaining !== null
                  ? 'bg-amber-600 hover:bg-amber-700 text-white'
                  : 'bg-blue-600 hover:bg-blue-700 text-white'
              }`}
            >
              {isPlaying || countdownRemaining !== null ? (
                <>
                  <Pause className="w-4 h-4" />
                  <span>{t.controls.pause}</span>
                </>
              ) : (
                <>
                  <Play className="w-4 h-4" />
                  <span>{t.controls.play}</span>
                </>
              )}
            </button>

            <button
              type="button"
              onClick={handleReset}
              className={`h-10 px-3 inline-flex items-center gap-1.5 rounded-lg text-sm font-medium border transition-colors cursor-pointer ${
                isDarkStage
                  ? 'border-slate-700 hover:bg-slate-800 text-slate-200'
                  : 'border-slate-300 hover:bg-slate-200/70 text-slate-800'
              }`}
            >
              <RotateCcw className="w-4 h-4" />
              <span className="hidden sm:inline">{t.controls.reset}</span>
            </button>
          </div>

          <div className="flex flex-wrap items-center gap-3 sm:gap-5">
            <div className="flex items-center gap-1.5">
              <button
                type="button"
                onClick={() => onUpdateSettings({ wpm: clamp(settings.wpm - 10, 60, 260) })}
                className={`h-9 px-2.5 rounded-md text-xs font-mono font-semibold border cursor-pointer ${
                  isDarkStage
                    ? 'border-slate-700 hover:bg-slate-800'
                    : 'border-slate-300 hover:bg-slate-200/70'
                }`}
              >
                -10
              </button>
              <span className="font-mono text-sm font-semibold tabular-nums min-w-[74px] text-center">
                {settings.wpm} WPM
              </span>
              <button
                type="button"
                onClick={() => onUpdateSettings({ wpm: clamp(settings.wpm + 10, 60, 260) })}
                className={`h-9 px-2.5 rounded-md text-xs font-mono font-semibold border cursor-pointer ${
                  isDarkStage
                    ? 'border-slate-700 hover:bg-slate-800'
                    : 'border-slate-300 hover:bg-slate-200/70'
                }`}
              >
                +10
              </button>
            </div>

            <span className="font-mono text-sm font-semibold tabular-nums text-amber-500">
              {formatTimeMMSS(remainingSeconds)}
            </span>

            <button
              type="button"
              onClick={() => onUpdateSettings({ mirrorX: !settings.mirrorX })}
              className={`h-9 px-3 inline-flex items-center gap-1.5 rounded-lg text-xs font-semibold border cursor-pointer ${
                settings.mirrorX
                  ? 'bg-amber-600 border-amber-600 text-white'
                  : isDarkStage
                    ? 'border-slate-700 text-slate-200 hover:bg-slate-800'
                    : 'border-slate-300 text-slate-800 hover:bg-slate-200/70'
              }`}
            >
              <FlipHorizontal className="w-3.5 h-3.5" />
              <span>{t.controls.mirrorX}</span>
            </button>

            <button
              type="button"
              onClick={exitCleanView}
              className={`h-9 px-3.5 inline-flex items-center gap-1.5 rounded-lg text-xs font-semibold border cursor-pointer ${
                isDarkStage
                  ? 'border-slate-700 bg-slate-900 hover:bg-slate-800 text-white'
                  : 'border-slate-300 bg-white hover:bg-slate-100 text-slate-900'
              }`}
            >
              <Minimize2 className="w-3.5 h-3.5" />
              <span>{t.controls.exitCleanView}</span>
            </button>
          </div>
        </div>
      ) : (
        /* Normal Studio Controls Deck */
        <div className="bg-white border border-slate-200 rounded-xl p-4 sm:p-6 space-y-5">
          {/* Row 1: Primary Playback + WPM Slider + Clean View */}
          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 pb-5 border-b border-slate-100">
            <div className="flex flex-wrap items-center gap-2.5">
              <button
                type="button"
                onClick={handlePlayPause}
                className={`h-11 px-5 inline-flex items-center justify-center gap-2 rounded-lg text-sm font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600 ${
                  isPlaying || countdownRemaining !== null
                    ? 'bg-amber-600 hover:bg-amber-700 text-white'
                    : 'bg-blue-600 hover:bg-blue-700 text-white'
                }`}
              >
                {isPlaying || countdownRemaining !== null ? (
                  <>
                    <Pause className="w-4 h-4" aria-hidden="true" />
                    <span>{t.controls.pause}</span>
                  </>
                ) : (
                  <>
                    <Play className="w-4 h-4" aria-hidden="true" />
                    <span>{t.controls.play}</span>
                  </>
                )}
              </button>

              <button
                type="button"
                onClick={handleReset}
                className="h-11 px-4 inline-flex items-center gap-2 rounded-lg text-sm font-medium text-slate-700 bg-slate-100 hover:bg-slate-200 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
              >
                <RotateCcw className="w-4 h-4" aria-hidden="true" />
                <span>{t.controls.reset}</span>
              </button>

              <button
                type="button"
                onClick={enterCleanView}
                className="h-11 px-4 inline-flex items-center gap-2 rounded-lg text-sm font-medium text-slate-800 border border-slate-200 hover:bg-slate-50 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
              >
                <Maximize2 className="w-4 h-4" aria-hidden="true" />
                <span>{t.controls.cleanView}</span>
              </button>
            </div>

            {/* WPM Speed Control */}
            <div className="flex flex-col sm:flex-row sm:items-center gap-3 flex-1 lg:max-w-md">
              <div className="flex items-center justify-between sm:justify-start gap-2">
                <label
                  htmlFor="wpm-range"
                  className="text-xs font-semibold text-slate-700 whitespace-nowrap"
                >
                  {t.controls.wpmLabel}
                </label>
                <span className="font-mono text-sm font-bold text-blue-700 tabular-nums">
                  {settings.wpm}
                </span>
              </div>

              <div className="flex items-center gap-2 flex-1">
                <button
                  type="button"
                  onClick={() => onUpdateSettings({ wpm: clamp(settings.wpm - 10, 60, 260) })}
                  aria-label={t.controls.wpmDown}
                  className="h-9 px-2.5 inline-flex items-center gap-1 rounded-lg border border-slate-200 text-xs font-mono font-semibold text-slate-700 hover:bg-slate-50 shrink-0 cursor-pointer"
                >
                  <Minus className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>10</span>
                </button>
                <input
                  id="wpm-range"
                  type="range"
                  min={60}
                  max={260}
                  step={5}
                  value={settings.wpm}
                  onChange={(e) => onUpdateSettings({ wpm: Number(e.target.value) })}
                  className="w-full h-2 bg-slate-200 rounded-lg appearance-none cursor-pointer accent-blue-600"
                />
                <button
                  type="button"
                  onClick={() => onUpdateSettings({ wpm: clamp(settings.wpm + 10, 60, 260) })}
                  aria-label={t.controls.wpmUp}
                  className="h-9 px-2.5 inline-flex items-center gap-1 rounded-lg border border-slate-200 text-xs font-mono font-semibold text-slate-700 hover:bg-slate-50 shrink-0 cursor-pointer"
                >
                  <Plus className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>10</span>
                </button>
              </div>
            </div>
          </div>

          {/* Row 2: Typography & Camera Margins */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            <div className="space-y-2">
              <div className="flex items-center justify-between text-xs">
                <label htmlFor="font-size-range" className="font-semibold text-slate-700">
                  {t.controls.fontSize}
                </label>
                <span className="font-mono font-semibold text-slate-900 tabular-nums">
                  {settings.fontSize}px
                </span>
              </div>
              <input
                id="font-size-range"
                type="range"
                min={24}
                max={84}
                step={2}
                value={settings.fontSize}
                onChange={(e) => onUpdateSettings({ fontSize: Number(e.target.value) })}
                className="w-full h-2 bg-slate-200 rounded-lg appearance-none cursor-pointer accent-blue-600"
              />
            </div>

            <div className="space-y-2">
              <div className="flex items-center justify-between text-xs">
                <label htmlFor="line-height-range" className="font-semibold text-slate-700">
                  {t.controls.lineHeight}
                </label>
                <span className="font-mono font-semibold text-slate-900 tabular-nums">
                  {settings.lineHeight.toFixed(2)}
                </span>
              </div>
              <input
                id="line-height-range"
                type="range"
                min={1.2}
                max={2.2}
                step={0.05}
                value={settings.lineHeight}
                onChange={(e) => onUpdateSettings({ lineHeight: Number(e.target.value) })}
                className="w-full h-2 bg-slate-200 rounded-lg appearance-none cursor-pointer accent-blue-600"
              />
            </div>

            <div className="space-y-2">
              <div className="flex items-center justify-between text-xs">
                <label htmlFor="camera-margin-range" className="font-semibold text-slate-700">
                  {t.controls.cameraMargins}
                </label>
                <span className="font-mono font-semibold text-slate-900 tabular-nums">
                  {settings.marginPct}%
                </span>
              </div>
              <input
                id="camera-margin-range"
                type="range"
                min={10}
                max={40}
                step={2}
                value={settings.marginPct}
                onChange={(e) => onUpdateSettings({ marginPct: Number(e.target.value) })}
                className="w-full h-2 bg-slate-200 rounded-lg appearance-none cursor-pointer accent-blue-600"
              />
            </div>

            <div className="space-y-2">
              <div className="flex items-center justify-between text-xs">
                <label htmlFor="eye-line-range" className="font-semibold text-slate-700">
                  {t.controls.eyeLine}
                </label>
                <span className="font-mono font-semibold text-slate-900 tabular-nums">
                  {settings.eyeLinePct}%
                </span>
              </div>
              <input
                id="eye-line-range"
                type="range"
                min={15}
                max={45}
                step={1}
                value={settings.eyeLinePct}
                onChange={(e) => onUpdateSettings({ eyeLinePct: Number(e.target.value) })}
                className="w-full h-2 bg-slate-200 rounded-lg appearance-none cursor-pointer accent-blue-600"
              />
            </div>
          </div>

          {/* Row 3: Mirror Mode, Countdown, Theme & Lens Guide */}
          <div className="pt-4 border-t border-slate-100 flex flex-wrap items-center justify-between gap-4">
            {/* Mirror Mode Segmented Control */}
            <div className="flex flex-wrap items-center gap-2">
              <span className="text-xs font-semibold text-slate-700 me-1">
                {t.controls.mirrorTitle}:
              </span>
              <div className="inline-flex items-center p-1 bg-slate-100 rounded-lg gap-1">
                {(
                  [
                    { key: 'off', label: t.controls.mirrorOff, icon: null },
                    { key: 'x', label: t.controls.mirrorX, icon: FlipHorizontal },
                    { key: 'y', label: t.controls.mirrorY, icon: FlipVertical },
                    { key: 'both', label: t.controls.mirrorBoth, icon: null },
                  ] as const
                ).map((option) => {
                  const Icon = option.icon;
                  const active = mirrorPreset === option.key;
                  return (
                    <button
                      key={option.key}
                      type="button"
                      onClick={() => setMirrorPreset(option.key)}
                      className={`h-8 px-2.5 inline-flex items-center gap-1 rounded-md text-xs font-medium transition-colors whitespace-nowrap cursor-pointer ${
                        active
                          ? option.key === 'off'
                            ? 'bg-white text-slate-900 shadow-xs'
                            : 'bg-amber-600 text-white shadow-xs'
                          : 'text-slate-600 hover:text-slate-900'
                      }`}
                    >
                      {Icon ? <Icon className="w-3.5 h-3.5" aria-hidden="true" /> : null}
                      <span>{option.label}</span>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Countdown, Theme & Lens Guide */}
            <div className="flex flex-wrap items-center gap-3">
              <div className="flex items-center gap-1.5">
                <span className="text-xs font-semibold text-slate-700">
                  {t.controls.countdown}:
                </span>
                <div className="inline-flex items-center p-1 bg-slate-100 rounded-lg gap-1">
                  {([0, 3, 5] as const).map((sec) => (
                    <button
                      key={sec}
                      type="button"
                      onClick={() => onUpdateSettings({ countdownSec: sec })}
                      className={`h-8 px-2.5 rounded-md text-xs font-mono font-medium transition-colors cursor-pointer ${
                        settings.countdownSec === sec
                          ? 'bg-white text-slate-900 shadow-xs'
                          : 'text-slate-600 hover:text-slate-900'
                      }`}
                    >
                      {sec === 0 ? t.controls.countdownOff : `${sec}s`}
                    </button>
                  ))}
                </div>
              </div>

              <div className="inline-flex items-center p-1 bg-slate-100 rounded-lg gap-1">
                <button
                  type="button"
                  onClick={() => onUpdateSettings({ prompterTheme: 'dark' })}
                  className={`h-8 px-2.5 inline-flex items-center gap-1.5 rounded-md text-xs font-medium transition-colors whitespace-nowrap cursor-pointer ${
                    settings.prompterTheme === 'dark'
                      ? 'bg-slate-900 text-white shadow-xs'
                      : 'text-slate-600 hover:text-slate-900'
                  }`}
                >
                  <Moon className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>{t.controls.themeDark}</span>
                </button>
                <button
                  type="button"
                  onClick={() => onUpdateSettings({ prompterTheme: 'light' })}
                  className={`h-8 px-2.5 inline-flex items-center gap-1.5 rounded-md text-xs font-medium transition-colors whitespace-nowrap cursor-pointer ${
                    settings.prompterTheme === 'light'
                      ? 'bg-white text-slate-900 shadow-xs'
                      : 'text-slate-600 hover:text-slate-900'
                  }`}
                >
                  <Sun className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>{t.controls.themeLight}</span>
                </button>
              </div>

              <button
                type="button"
                aria-pressed={settings.showLensGuide}
                onClick={() => onUpdateSettings({ showLensGuide: !settings.showLensGuide })}
                className={`h-9 px-3 inline-flex items-center gap-1.5 rounded-lg text-xs font-medium border transition-colors whitespace-nowrap cursor-pointer ${
                  settings.showLensGuide
                    ? 'bg-blue-50 border-blue-200 text-blue-800'
                    : 'bg-white border-slate-200 text-slate-600 hover:text-slate-900'
                }`}
              >
                <Crosshair className="w-3.5 h-3.5" aria-hidden="true" />
                <span>{t.controls.lensGuide}</span>
              </button>
            </div>
          </div>

          {/* Keyboard Shortcuts Strip */}
          <div className="pt-3 border-t border-slate-100 flex flex-wrap items-center gap-x-4 gap-y-1.5 text-xs text-slate-500">
            <span className="font-semibold text-slate-700">{t.controls.shortcutsHint}:</span>
            <span>{t.controls.shortcutPlayPause}</span>
            <span aria-hidden="true">·</span>
            <span>{t.controls.shortcutSpeed}</span>
            <span aria-hidden="true">·</span>
            <span>{t.controls.shortcutReset}</span>
            <span aria-hidden="true">·</span>
            <span>{t.controls.shortcutMirror}</span>
            <span aria-hidden="true">·</span>
            <span>{t.controls.shortcutClean}</span>
          </div>
        </div>
      )}
    </section>
  );
}
