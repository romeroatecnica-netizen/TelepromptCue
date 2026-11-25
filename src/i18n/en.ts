import type { TranslationDict } from './types';

export const en: TranslationDict = {
  seo: {
    title: 'TelepromptCue — Web Teleprompter with WPM Speed Control, Camera Margins & Mirror Mode',
    description:
      'Free 100% client-side online teleprompter with WPM speed control, automatic video duration calculator, camera eye-line margins, and mirror mode for beam-splitter glass.',
    schemaFeatures: [
      'Real-time Words Per Minute (WPM) smooth requestAnimationFrame scrolling',
      'Automatic total video duration and remaining reading time in MM:SS',
      'Camera eye-line margins (10% to 40%) and lens alignment guide',
      'Horizontal, vertical, and combined mirror mode for beam-splitter glass',
      'Local browser script library with JSON export/import and clean paper print view',
    ],
    howToTitle: 'How to Use TelepromptCue for Camera-Ready Video Recording',
    howToDescription:
      'Set up your script, calibrate WPM pacing, center camera margins, and enable beam-splitter mirror mode in four steps.',
    howToSteps: [
      {
        name: 'Paste or load your video script',
        text: 'Write or paste your script in the editor, or load a YouTube, Reels, or Product Demo template. Word count updates automatically.',
      },
      {
        name: 'Set your WPM speaking speed',
        text: 'Choose 120–160 WPM for tutorials and YouTube videos, and verify the estimated MM:SS duration before recording.',
      },
      {
        name: 'Adjust camera eye-line margins',
        text: 'Increase horizontal margins (20%–35%) to keep text centered directly behind your camera lens and minimize side-to-side eye movement.',
      },
      {
        name: 'Enable mirror mode and press Space',
        text: 'Turn on Flip X for standard 45-degree beam-splitter teleprompter glass, switch to Clean View, and press Space to start after the countdown.',
      },
    ],
  },
  nav: {
    studio: 'Prompter',
    library: 'Scripts',
    guide: 'Creator Guide',
    faq: 'FAQ',
    cleanView: 'Clean View',
    languageLabel: 'Language',
  },
  hero: {
    h1: 'Web Teleprompter with WPM Speed Control, Camera Margins & Mirror Mode',
    subtitle:
      'Smooth 60fps reading for YouTube creators, studio shoots, and beam-splitter glass—with real-time MM:SS duration math and 100% local privacy.',
    privacyBadge:
      '100% client-side web teleprompter. Scripts, speed settings, and saved notes stay locally in your browser with no server uploads or AI API calls.',
  },
  metrics: {
    words: 'Words',
    speedWpm: 'Speed',
    totalDuration: 'Est. Video Length',
    remainingTime: 'Remaining',
    secondsUnit: 's',
  },
  controls: {
    play: 'Play',
    pause: 'Pause',
    reset: 'Reset',
    cleanView: 'Clean View',
    exitCleanView: 'Exit Clean View (Esc)',
    wpmLabel: 'Reading Pace (WPM)',
    wpmDown: '-10 WPM',
    wpmUp: '+10 WPM',
    fontSize: 'Font Size',
    lineHeight: 'Line Height',
    cameraMargins: 'Camera Margins',
    eyeLine: 'Eye-Line Cue',
    mirrorTitle: 'Beam-Splitter Mirror',
    mirrorX: 'Flip X',
    mirrorY: 'Flip Y',
    mirrorBoth: 'Flip X+Y',
    mirrorOff: 'Normal',
    countdown: 'Countdown',
    countdownOff: 'Off',
    themeLabel: 'Stage',
    themeDark: 'Studio Dark',
    themeLight: 'Daylight',
    lensGuide: 'Lens Guide',
    lensCueLabel: 'Camera Lens Line',
    countdownStarting: 'Recording starts in',
    shortcutsHint: 'Shortcuts',
    shortcutPlayPause: 'Space: Play/Pause',
    shortcutSpeed: 'Up/Down: ±10 WPM',
    shortcutReset: 'Home / R: Top',
    shortcutMirror: 'M: Mirror X',
    shortcutClean: 'F / Esc: Clean View',
  },
  workbench: {
    editorHeading: 'Script Editor & Production Notes',
    scriptTitleLabel: 'Script Title',
    scriptTitlePlaceholder: 'e.g., Product Launch Intro — Take 2',
    scriptBodyLabel: 'Teleprompter Script',
    scriptBodyPlaceholder: 'Paste or write your script here. Word count and MM:SS video duration update instantaneously...',
    notesLabel: 'Shot & Delivery Notes (Local Only)',
    notesPlaceholder: 'Camera focal length (35mm), mic gain, pause cues, B-roll reminders...',
    samplesLabel: 'Sample Scripts',
    clearScript: 'Clear',
    libraryHeading: 'Local Script Library',
    newScript: 'New Script',
    duplicateScript: 'Duplicate',
    deleteScript: 'Delete',
    searchPlaceholder: 'Filter saved scripts...',
    emptyLibrary: 'No matching scripts in local storage. Create a new script or load a template.',
    exportJson: 'Export JSON',
    importJson: 'Import JSON',
    copyLink: 'Copy Link',
    copiedLink: 'Link Copied',
    printScript: 'Print Script',
    importSuccess: 'Imported backup into local storage.',
    importError: 'Invalid JSON backup file. Please choose a TelepromptCue export.',
    savedLocally: 'Saved locally in browser',
    untitled: 'Untitled Script',
    samples: [
      {
        id: 'sample-youtube',
        label: 'YouTube Tutorial',
        title: 'YouTube Studio Setup & Lighting Walkthrough',
        notes: '35mm lens at f/2.0 · Eye-line aligned at 28% · Pause 1s before section 2.',
        body: `Welcome back to the channel. Today we are breaking down a repeatable three-step workflow to record sharper talking-head videos without memorizing a single paragraph.

First, let's talk about speaking pace. Most creators read way too fast when they put a script in front of the lens. Setting your teleprompter between 135 and 155 words per minute gives your delivery natural breathing room, clear articulation, and zero rush.

Second, narrow your horizontal reading margins. When text stretches across an entire 27-inch monitor, your pupils visibly dart left and right on camera. By squeezing the column width to the center 50 percent right behind your beam-splitter glass, your gaze stays locked directly onto the lens.

Finally, test a two-sentence rehearsal take before hitting record on the full video. Watch the timer, adjust your speed by ten words per minute if needed, and keep your posture relaxed. Let's jump straight into the camera rig breakdown.`,
      },
      {
        id: 'sample-shorts',
        label: 'Shorts / Reels Hook',
        title: '30-Second Vertical Hook — Camera Confidence',
        notes: '9:16 vertical frame · Fast 165 WPM delivery · High energy.',
        body: `Stop staring away from your lens when you film short-form video. Here is the one adjustment that makes every take look unscripted.

Instead of reading wide lines across your laptop screen, pull your margins inward until every line holds four to six words. Place your script directly beneath the webcam or inside a beam-splitter rig, drop your pace to 155 words per minute, and smile before the countdown hits zero.

Save this workflow for your next shoot and record your cleanest take in one pass.`,
      },
      {
        id: 'sample-demo',
        label: 'Product Demo',
        title: 'SaaS Product Demo & Onboarding Script',
        notes: 'Screen capture + picture-in-picture · 140 WPM steady pace.',
        body: `In the next ninety seconds, I will show you how our workflow cuts weekly production prep in half.

Starting on the main dashboard, notice how every project metric updates live without manual spreadsheets. When you load a template, all timeline durations recalculate automatically so your team never misses a deadline.

Next, open the export panel in the upper corner. With a single click, you can archive a full JSON backup locally or print a clean cue sheet for studio talent. No cloud lock-in, no account friction, and full privacy from start to finish. Try the workspace now with your own data.`,
      },
    ],
  },
  print: {
    metaLine: 'Printed from TelepromptCue',
    notesHeading: 'Production Notes',
  },
  ads: {
    label: 'Advertisement',
    slotTopComment: 'Media.net Ad Slot — Mid Workspace Leaderboard (728x90 / Responsive)',
    slotBottomComment: 'Media.net Ad Slot — Bottom Editorial Leaderboard (728x90 / Responsive)',
    reservedText: 'Ad container reserved (Media.net responsive placement · zero layout shift)',
  },
  gear: {
    heading: 'Recommended Creator Teleprompter & Studio Gear',
    subheading: 'Practical hardware pairings for beam-splitter reading, eye-line framing, and clean studio audio.',
    disclosure: 'Affiliate disclosure: Links below carry sponsored/nofollow attributes and may earn a small commission at no extra cost to you.',
    ctaLabel: 'Check specs & availability',
    items: [
      {
        category: 'Beam-Splitter Rig',
        name: '12-Inch Beam-Splitter Glass Teleprompter',
        spec: '70/30 optical glass · Fits tablets & DSLR/mirrorless lenses',
        url: 'https://www.amazon.com/s?k=beam+splitter+glass+teleprompter+12+inch',
      },
      {
        category: 'Support & Mount',
        name: 'Heavy-Duty Fluid Head Studio Tripod & Desk Arm',
        spec: 'Zero-wobble load capacity for camera + prompter hood',
        url: 'https://www.amazon.com/s?k=heavy+duty+video+tripod+fluid+head',
      },
      {
        category: 'Key Lighting',
        name: 'Bi-Color COB LED Key Light + Softbox',
        spec: 'CRI 96+ · 2700K–6500K stepless dimming without glass glare',
        url: 'https://www.amazon.com/s?k=bi+color+cob+led+video+key+light+softbox',
      },
      {
        category: 'Studio Audio',
        name: 'Wireless Lavalier & USB-C Broadcast Mic',
        spec: 'Low-profile collar clip or desk boom outside lens frame',
        url: 'https://www.amazon.com/s?k=wireless+lavalier+microphone+usb+c+creator',
      },
    ],
  },
  editorial: {
    heading: 'How to Dial In WPM Speed, Camera Margins & Mirror Mode',
    intro:
      'Reading naturally on camera is a mechanical skill as much as a performance one. Calibrating your word-per-minute pace, text column width, and optical mirror orientation eliminates robotic eye movement and saves hours of retakes.',
    privacyCalloutTitle: 'Private, Deterministic, Zero-Upload Architecture',
    privacyCalloutText:
      '100% client-side web teleprompter. Scripts, speed settings, and saved notes stay locally in your browser with no server uploads or AI API calls.',
    wpmTitle: '1. Choosing the Right WPM Speed for Your Video Format',
    wpmDesc:
      'Human conversational speech averages 130–160 words per minute. Setting your teleprompter too fast forces monotone rushing; setting it too slow creates awkward pauses. Use these production benchmarks as starting points:',
    wpmTableHeaders: ['Video Format', 'Recommended WPM', 'Delivery Feel'],
    wpmRows: [
      ['Educational Tutorials & Tech Explainers', '125 – 145 WPM', 'Clear articulation with space for screen demos'],
      ['YouTube Essays & Conversational Talking Head', '140 – 160 WPM', 'Natural energetic cadence with micro-pauses'],
      ['Broadcast News & Corporate Keynotes', '155 – 175 WPM', 'Crisp, authoritative pace for tight runtimes'],
      ['Short-Form Hooks (Reels / TikTok / Shorts)', '160 – 185 WPM', 'High momentum for 30–60 second retention'],
      ['Voiceover & Documentary Narration', '110 – 130 WPM', 'Measured, resonant pacing with dramatic weight'],
    ],
    marginsTitle: '2. Camera Eye-Line Margins & Focal Distance',
    marginsDesc:
      'The giveaway of an amateur teleprompter setup is horizontal pupil scanning ("ping-pong eyes"). If your text spans 100% of a wide laptop screen, your eyes sweep visibly across the frame. Keep horizontal margins between 20% and 35% per side so each line holds 5 to 8 words centered directly over or behind the lens axis. Position the Eye-Line Cue bar at 22%–32% from the top of the screen and step your camera at least 1.2 meters (4 ft) back with a 35mm–50mm lens to flatten angular eye deflection.',
    mirrorTitle: '3. Beam-Splitter Glass & Mirror Mode Calibration',
    mirrorDesc:
      'Physical studio teleprompters place a 70/30 semi-silvered beam-splitter mirror at a 45-degree angle in front of your camera lens, reflecting a tablet or monitor laying flat below it. Because the glass reflects the screen upside-down or laterally inverted depending on your monitor orientation, enable Flip X (Horizontal Mirror) for standard bottom-tray setups, or Flip X + Y if your display is mounted upside-down overhead. Studio Dark (#090D16) prevents gray backlight haze on the glass.',
    faqHeading: 'Frequently Asked Questions',
    faqs: [
      {
        q: 'How accurate is the estimated video duration in TelepromptCue?',
        a: 'Duration is calculated deterministically by dividing your live word count by your target WPM setting (words / WPM × 60 seconds). The scroll engine uses requestAnimationFrame synchronized to the exact scrollable text distance so remaining MM:SS time tracks your real progress line by line.',
      },
      {
        q: 'Which mirror option should I use for a 45-degree beam-splitter teleprompter?',
        a: 'For most tablet or monitor trays sitting flat below a 45-degree beam-splitter glass, enable Flip X (Horizontal Mirror). If you also mount your screen inverted or shoot through an overhead rig, toggle Flip Y or Flip X+Y until the reflected text reads naturally left-to-right.',
      },
      {
        q: 'Are my scripts or confidential notes uploaded to any server?',
        a: 'No. TelepromptCue runs 100% client-side in your browser. Your scripts, WPM settings, and production notes are saved strictly in your browser localStorage, with optional local JSON export and paper print.',
      },
      {
        q: 'What keyboard shortcuts work during recording?',
        a: 'When your cursor is outside the text editor, press Space to Play/Pause, Arrow Up or Arrow Down to adjust speed by ±10 WPM, Home or R to jump back to the top, M to toggle Horizontal Mirror (Flip X), F to enter Clean Reading View, and Escape to exit.',
      },
      {
        q: 'How do I stop my eyes from looking like I am reading?',
        a: 'Increase Camera Margins to 22%–32% so text lines remain narrow and centered behind the lens, set the Eye-Line Cue near the top third (around 25%–30%), and move your camera slightly farther back while raising Font Size for effortless peripheral reading.',
      },
    ],
  },
  footer: {
    tagline: 'Precision browser teleprompter for video creators and studio shoots.',
    privacyNotice:
      '100% client-side web teleprompter. Scripts, speed settings, and saved notes stay locally in your browser with no server uploads or AI API calls.',
    canonicalLabel: 'Canonical URL',
    languagesLabel: 'Available Languages',
  },
};
