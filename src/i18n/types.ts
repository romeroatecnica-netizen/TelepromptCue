export interface SampleScriptPreset {
  id: string;
  label: string;
  title: string;
  body: string;
  notes: string;
}

export interface TranslationDict {
  seo: {
    title: string;
    description: string;
    schemaFeatures: string[];
    howToTitle: string;
    howToDescription: string;
    howToSteps: Array<{ name: string; text: string }>;
  };
  nav: {
    studio: string;
    library: string;
    guide: string;
    faq: string;
    cleanView: string;
    languageLabel: string;
  };
  hero: {
    h1: string;
    subtitle: string;
    privacyBadge: string;
  };
  metrics: {
    words: string;
    speedWpm: string;
    totalDuration: string;
    remainingTime: string;
    secondsUnit: string;
  };
  controls: {
    play: string;
    pause: string;
    reset: string;
    cleanView: string;
    exitCleanView: string;
    wpmLabel: string;
    wpmDown: string;
    wpmUp: string;
    fontSize: string;
    lineHeight: string;
    cameraMargins: string;
    eyeLine: string;
    mirrorTitle: string;
    mirrorX: string;
    mirrorY: string;
    mirrorBoth: string;
    mirrorOff: string;
    countdown: string;
    countdownOff: string;
    themeLabel: string;
    themeDark: string;
    themeLight: string;
    lensGuide: string;
    lensCueLabel: string;
    countdownStarting: string;
    shortcutsHint: string;
    shortcutPlayPause: string;
    shortcutSpeed: string;
    shortcutReset: string;
    shortcutMirror: string;
    shortcutClean: string;
  };
  workbench: {
    editorHeading: string;
    scriptTitleLabel: string;
    scriptTitlePlaceholder: string;
    scriptBodyLabel: string;
    scriptBodyPlaceholder: string;
    notesLabel: string;
    notesPlaceholder: string;
    samplesLabel: string;
    clearScript: string;
    libraryHeading: string;
    newScript: string;
    duplicateScript: string;
    deleteScript: string;
    searchPlaceholder: string;
    emptyLibrary: string;
    exportJson: string;
    importJson: string;
    copyLink: string;
    copiedLink: string;
    printScript: string;
    importSuccess: string;
    importError: string;
    savedLocally: string;
    untitled: string;
    samples: SampleScriptPreset[];
  };
  print: {
    metaLine: string;
    notesHeading: string;
  };
  ads: {
    label: string;
    slotTopComment: string;
    slotBottomComment: string;
    reservedText: string;
  };
  gear: {
    heading: string;
    subheading: string;
    disclosure: string;
    ctaLabel: string;
    items: Array<{
      category: string;
      name: string;
      spec: string;
      url: string;
    }>;
  };
  editorial: {
    heading: string;
    intro: string;
    privacyCalloutTitle: string;
    privacyCalloutText: string;
    wpmTitle: string;
    wpmDesc: string;
    wpmTableHeaders: [string, string, string];
    wpmRows: Array<[string, string, string]>;
    marginsTitle: string;
    marginsDesc: string;
    mirrorTitle: string;
    mirrorDesc: string;
    faqHeading: string;
    faqs: Array<{ q: string; a: string }>;
  };
  footer: {
    tagline: string;
    privacyNotice: string;
    canonicalLabel: string;
    languagesLabel: string;
  };
}
