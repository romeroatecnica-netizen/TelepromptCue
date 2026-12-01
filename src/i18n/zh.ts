import type { TranslationDict } from './types';

export const zh: TranslationDict = {
  seo: {
    title: 'TelepromptCue — 支持 WPM 语速控制、镜头边距与镜像模式的网页提词器',
    description:
      '免费 100% 本地运行的在线网页提词器，支持每分钟词数 (WPM) 调速、视频时长自动预估、防眼神飘移镜头边距及分光镜镜像模式。',
    schemaFeatures: [
      '基于 requestAnimationFrame 的 60fps 平滑滚动与精准 WPM 语速控制',
      '实时计算视频总时长与 MM:SS 倒计时剩余时间',
      '10%–40% 镜头对齐边距与视线引导线',
      '适配 45° 分光玻璃的水平镜像 (Flip X)、垂直镜像 (Flip Y) 及双向镜像',
      '浏览器 localStorage 本地剧本库，支持 JSON 导入导出与纸质打印',
    ],
    howToTitle: '如何使用 TelepromptCue 录制自然直视镜头的视频',
    howToDescription: '四步完成口播脚本准备、WPM 语速校准、镜头边距设定与分光镜镜像开启。',
    howToSteps: [
      {
        name: '粘贴脚本或加载模板',
        text: '在编辑器输入脚本，或一键加载 YouTube 教程、短视频或产品演示模板。',
      },
      {
        name: '设定每分钟词数 (WPM)',
        text: '根据口播节奏选择 125–160 WPM，并核对自动计算的 MM:SS 预估时长。',
      },
      {
        name: '收窄镜头对齐边距',
        text: '将左右边距调至 20%–35%，让文字集中于镜头正后方，消除左右扫视。',
      },
      {
        name: '开启镜像模式并按空格键开录',
        text: '45° 分光玻璃提词器开启水平镜像 X，进入纯净阅读模式后按空格键开始倒计时。',
      },
    ],
  },
  nav: {
    studio: '提词器',
    library: '脚本库',
    guide: '使用指南',
    faq: '常见问题',
    cleanView: '纯净模式',
    languageLabel: '语言',
  },
  hero: {
    h1: '支持 WPM 调速、镜头边距与镜像模式的网页提词器',
    subtitle:
      '专为视频博主、演播室与分光玻璃打造的 60fps 流畅提词工具——实时预估 MM:SS 时长，100% 浏览器本地运行不上传数据。',
    privacyBadge:
      '100% client-side web teleprompter. Scripts, speed settings, and saved notes stay locally in your browser with no server uploads or AI API calls.',
  },
  metrics: {
    words: '词数',
    speedWpm: '语速',
    totalDuration: '预估时长',
    remainingTime: '剩余时间',
    secondsUnit: '秒',
  },
  controls: {
    play: '开始滚动',
    pause: '暂停',
    reset: '回到顶部',
    cleanView: '纯净模式',
    exitCleanView: '退出纯净模式 (Esc)',
    wpmLabel: '朗读语速 (WPM)',
    wpmDown: '-10 WPM',
    wpmUp: '+10 WPM',
    fontSize: '字体大小',
    lineHeight: '行距',
    cameraMargins: '镜头边距',
    eyeLine: '视线高度',
    mirrorTitle: '分光镜镜像',
    mirrorX: '水平镜像 X',
    mirrorY: '垂直镜像 Y',
    mirrorBoth: '双向 X+Y',
    mirrorOff: '正常显示',
    countdown: '开录倒计时',
    countdownOff: '关闭',
    themeLabel: '背景',
    themeDark: '演播室深色',
    themeLight: '日光浅色',
    lensGuide: '镜头准星',
    lensCueLabel: '镜头视线基准线',
    countdownStarting: '即将开始录制',
    shortcutsHint: '快捷键',
    shortcutPlayPause: 'Space：播放/暂停',
    shortcutSpeed: '上下方向键：±10 WPM',
    shortcutReset: 'Home / R：回顶部',
    shortcutMirror: 'M：水平镜像',
    shortcutClean: 'F / Esc：纯净模式',
  },
  workbench: {
    editorHeading: '口播脚本编辑器与拍摄备注',
    scriptTitleLabel: '脚本标题',
    scriptTitlePlaceholder: '例如：相机评测口播 — 第二遍',
    scriptBodyLabel: '提词正文',
    scriptBodyPlaceholder: '在此粘贴或撰写脚本，词数与 MM:SS 预估时长将实时更新...',
    notesLabel: '机位与拍摄备注（仅存本地）',
    notesPlaceholder: '35mm 镜头光圈 f/2.0、麦克风增益、停顿提示、空镜标注...',
    samplesLabel: '示例模板',
    clearScript: '清空',
    libraryHeading: '本地脚本库',
    newScript: '新建脚本',
    duplicateScript: '复制',
    deleteScript: '删除',
    searchPlaceholder: '筛选已保存脚本...',
    emptyLibrary: '本地存储中暂无匹配的脚本。',
    exportJson: '导出 JSON',
    importJson: '导入 JSON',
    copyLink: '复制链接',
    copiedLink: '已复制链接',
    printScript: '打印脚本',
    importSuccess: '已成功将 JSON 备份导入本地。',
    importError: 'JSON 文件格式无效，请选择 TelepromptCue 导出的备份。',
    savedLocally: '已保存至本地浏览器',
    untitled: '未命名脚本',
    samples: [
      {
        id: 'sample-youtube',
        label: 'YouTube 教程',
        title: '演播室口播与提词器参数校准指南',
        notes: '35mm f/2.0 · 视线高度 28% · 第二段前停顿 1 秒。',
        body: `欢迎回到频道。今天我们来拆解一套三个步骤的口播工作流，让你不用死记硬背也能自然直视镜头完成录制。

首先，调整合适的朗读语速。很多创作者看着屏幕时容易越读越快。将提词器设定在每分钟 135 到 155 词之间，能给声音留出自然的呼吸感与清晰咬字。

其次，收窄左右阅读边距。当文字铺满整个大屏幕时，观众能明显看出你的眼球左右扫动。将文字收窄到画面中央正对镜头的位置，视线就能稳稳锁住镜头中心。

最后，正式开拍前先试读十秒，核对剩余时长并微调语速。准备好了，我们开始吧。`,
      },
      {
        id: 'sample-shorts',
        label: '短视频黄金开头',
        title: '30 秒竖屏短视频 — 镜头感技巧',
        notes: '9:16 竖屏 · 165 WPM 紧凑节奏。',
        body: `拍短视频时别再眼神飘忽了。只需调整这一个设置，每条口播都能像脱稿一样自然。

不要让台词横跨整块屏幕，把左右边距收窄到每行四到六个词。把窗口移到摄像头正下方或放进分光提词器，语速设为 155 WPM，倒计时归零前保持微笑。`,
      },
      {
        id: 'sample-demo',
        label: '产品演示',
        title: 'SaaS 产品功能演示脚本',
        notes: '录屏 + 画中画 · 140 WPM 稳定语速。',
        body: `在接下来的九十秒里，我将演示如何把每周的视频脚本筹备时间缩短一半。

在主界面中，每次修改文稿或调整 WPM 滑块，总词数与预估视频时长都会即时同步。

需要存档或交接给摄影棚团队时，可一键导出本地 JSON 备份或直接打印纯净纸质稿，全程零上传、无需登录。`,
      },
    ],
  },
  print: {
    metaLine: '由 TelepromptCue 打印',
    notesHeading: '拍摄备注',
  },
  gear: {
    heading: '高口碑创作者提词器与演播室热销硬件',
    subheading: 'Amazon 西班牙站高转化实用装备，兼顾清晰收音、柔和补光与稳固机位。',
    disclosure: 'Amazon.es 联盟推广声明：作为 Amazon 西班牙联盟伙伴 (tag=bastelar-21)，通过带有 rel="sponsored nofollow noopener" 的链接产生符合条件的购买可能会获得佣金，不会增加您的额外费用。',
    ctaLabel: '前往 Amazon.es 查看',
    priceNote: 'Amazon.es 参考价',
    items: [
      {
        thumbKey: 'mic',
        category: '热销无线收音',
        name: '无线领夹麦克风套装 (USB-C + 充电盒)',
        spec: '即插即用降噪收音，适配手机、相机与电脑',
        priceEur: '~34,99 €',
        searchQuery: 'microfono lavalier inalambrico usb c',
      },
      {
        thumbKey: 'light',
        category: '主光源补光',
        name: '双色温演播室 LED 摄影灯 + 柔光箱',
        spec: 'CRI 96+ · 柔和布光避免分光玻璃反光',
        priceEur: '~69,99 €',
        searchQuery: 'foco led video bi color estudio softbox',
      },
      {
        thumbKey: 'teleprompter',
        category: '分光玻璃提词器',
        name: '12 英寸 70/30 分光玻璃提词器',
        spec: '高透光光学玻璃 · 兼容平板与微单/单反镜头',
        priceEur: '~119,00 €',
        searchQuery: 'teleprompter cristal espejo 12 pulgadas',
      },
      {
        thumbKey: 'tripod',
        category: '三脚架与支撑',
        name: '铝合金液压云台视频三脚架',
        spec: '稳定承重相机与提词器遮光罩无晃动',
        priceEur: '~79,90 €',
        searchQuery: 'tripode video cabezal fluido aluminio',
      },
    ],
  },
  editorial: {
    heading: '如何精准校准 WPM 语速、镜头边距与镜像模式',
    intro: '镜头前读稿自然的关键在于语速控制、文字栏宽度以及光学反射方向的精准配合。',
    privacyCalloutTitle: '100% 浏览器本地运行，零云端上传',
    privacyCalloutText:
      '100% client-side web teleprompter. Scripts, speed settings, and saved notes stay locally in your browser with no server uploads or AI API calls.',
    wpmTitle: '1. 不同视频类型的 WPM 语速参考',
    wpmDesc: '自然口语交流通常在每分钟 130 至 160 词之间：',
    wpmTableHeaders: ['视频类型', '建议 WPM', '呈现效果'],
    wpmRows: [
      ['技术教程与软件教学', '125 – 145 WPM', '吐字清晰，留有演示切换空间'],
      ['YouTube 口播与观点分享', '140 – 160 WPM', '自然流畅的对话感'],
      ['新闻播报与发布会演讲', '155 – 175 WPM', '节奏紧凑、权威干练'],
      ['短视频钩子 (Reels / Shorts)', '160 – 185 WPM', '30–60 秒高完播强节奏'],
      ['旁白配音与纪录片解说', '110 – 130 WPM', '沉稳舒缓，富有叙事张力'],
    ],
    marginsTitle: '2. 镜头视线边距与拍摄距离',
    marginsDesc:
      '避免眼球左右扫视的关键是收窄列宽：将左右边距设为 20%–35%，使每行保持 5–8 个词并居中对齐镜头，视线基准线放在顶部 22%–32%，机位距离保持 1.2 米以上效果最佳。',
    mirrorTitle: '3. 45° 分光玻璃与镜像校准',
    mirrorDesc:
      '底座平放平板/显示器配合 45° 分光镜时请开启水平镜像 (Flip X)；若屏幕倒置安装则使用双向镜像 (Flip X+Y)。演播室深色背景 (#090D16) 可防止玻璃产生灰雾反光。',
    faqHeading: '常见问题解答',
    faqs: [
      {
        q: '视频预估时长是如何计算的？',
        a: '系统自动统计词数并除以目标 WPM（词数 / WPM × 60 秒），配合 requestAnimationFrame 实时追踪剩余 MM:SS。',
      },
      {
        q: '45 度分光玻璃提词器应选哪种镜像？',
        a: '平放于玻璃下方的平板或显示器选择水平镜像 (Flip X) 即可。',
      },
      {
        q: '我的文稿会上传到服务器或 AI 吗？',
        a: '不会。所有文稿、参数和备注全部保存在您本地浏览器的 localStorage 中。',
      },
      {
        q: '录制时有哪些快捷键？',
        a: '空格键播放/暂停，上下键调整 ±10 WPM，Home/R 回顶部，M 切换水平镜像，F 进入纯净模式，Esc 退出。',
      },
      {
        q: '怎样让观众看不出我在读提词器？',
        a: '将镜头边距调至 22%–32%，把视线引导线放在上方 25%–30% 处，并适当拉远相机距离。',
      },
    ],
  },
  footer: {
    tagline: '面向视频创作者与演播室的专业网页提词器。',
    privacyNotice:
      '100% client-side web teleprompter. Scripts, speed settings, and saved notes stay locally in your browser with no server uploads or AI API calls.',
    canonicalLabel: '规范网址',
    languagesLabel: '支持语言',
  },
};
