import type { TranslationDict } from './types';

export const ja: TranslationDict = {
  seo: {
    title: 'TelepromptCue — WPM速度調整・カメラ余白・ミラー反転対応 Webテレプロンプター',
    description:
      'WPM（1分あたりの語数）速度調整、動画尺の自動計算、カメラ目線用マージン、ハーフミラー用反転モードを備えた100%ローカル動作の無料Webテレプロンプター。',
    schemaFeatures: [
      'WPM基準の滑らかな60fps requestAnimationFrameスクロール',
      'MM:SS形式での推定動画時間と残り時間のリアルタイム算出',
      '10%〜40%のカメラ目線用左右余白とレンズガイドライン',
      'ハーフミラー（ビームスプリッター）対応の左右・上下・両方向ミラー反転',
      'localStorageによるローカル台本管理、JSON入出力、きれいな紙面印刷対応',
    ],
    howToTitle: 'カメラ目線で撮影するためのTelepromptCueの使い方',
    howToDescription: '台本の入力、WPM速度設定、カメラ余白の調整、ミラー反転を4ステップで設定します。',
    howToSteps: [
      {
        name: '台本を入力またはテンプレートを読み込む',
        text: 'エディタに原稿を貼り付けるか、YouTube・ショート・製品デモのサンプルを読み込みます。',
      },
      {
        name: 'WPM（話す速さ）を設定する',
        text: '解説動画には125〜155 WPMを選び、自動計算されたMM:SSの動画尺を確認します。',
      },
      {
        name: 'カメラ目線用の左右余白を狭める',
        text: '左右余白を20%〜35%に設定し、レンズ直下の狭い幅に文字を収めます。',
      },
      {
        name: 'ミラー反転をオンにしてSpaceキーで開始',
        text: '45度ハーフミラーでは左右反転（Flip X）をオンにし、集中モードでSpaceを押して開始します。',
      },
    ],
  },
  nav: {
    studio: 'プロンプター',
    library: '台本一覧',
    guide: '撮影ガイド',
    faq: 'FAQ',
    cleanView: '集中モード',
    languageLabel: '言語',
  },
  hero: {
    h1: 'WPM速度調整・カメラ余白・ミラー反転対応 Webテレプロンプター',
    subtitle:
      'YouTube収録やスタジオ撮影、ビームスプリッター用ガラスに最適な60fps滑らかスクロール。MM:SS所要時間計算と100%ブラウザ内完結の安心設計。',
    privacyBadge:
      '100% client-side web teleprompter. Scripts, speed settings, and saved notes stay locally in your browser with no server uploads or AI API calls.',
  },
  metrics: {
    words: '語数',
    speedWpm: '速度',
    totalDuration: '推定尺',
    remainingTime: '残り時間',
    secondsUnit: '秒',
  },
  controls: {
    play: '再生',
    pause: '一時停止',
    reset: '先頭へ',
    cleanView: '集中モード',
    exitCleanView: '集中モード終了 (Esc)',
    wpmLabel: '読み上げ速度 (WPM)',
    wpmDown: '-10 WPM',
    wpmUp: '+10 WPM',
    fontSize: '文字サイズ',
    lineHeight: '行間',
    cameraMargins: 'カメラ余白',
    eyeLine: '目線ライン',
    mirrorTitle: 'ミラー反転 (ガラス用)',
    mirrorX: '左右反転 X',
    mirrorY: '上下反転 Y',
    mirrorBoth: '両方 X+Y',
    mirrorOff: '通常',
    countdown: 'カウントダウン',
    countdownOff: 'なし',
    themeLabel: '背景',
    themeDark: 'スタジオ暗色',
    themeLight: 'デイライト',
    lensGuide: 'レンズガイド',
    lensCueLabel: 'カメラレンズ基準線',
    countdownStarting: '収録開始まで',
    shortcutsHint: 'ショートカット',
    shortcutPlayPause: 'Space: 再生/停止',
    shortcutSpeed: '上下キー: ±10 WPM',
    shortcutReset: 'Home / R: 先頭へ',
    shortcutMirror: 'M: 左右反転',
    shortcutClean: 'F / Esc: 集中モード',
  },
  workbench: {
    editorHeading: '台本エディタ・撮影メモ',
    scriptTitleLabel: '台本タイトル',
    scriptTitlePlaceholder: '例：スタジオ照明解説 — テイク2',
    scriptBodyLabel: 'テレプロンプター原稿',
    scriptBodyPlaceholder: 'ここに原稿を貼り付けるか入力してください。語数とMM:SSの所要時間が即座に計算されます...',
    notesLabel: '撮影メモ（ローカル保存）',
    notesPlaceholder: '35mm f/2.0、マイクゲイン、間合い指示、インサートカット...',
    samplesLabel: 'サンプル台本',
    clearScript: 'クリア',
    libraryHeading: 'ローカル台本ライブラリ',
    newScript: '新規台本',
    duplicateScript: '複製',
    deleteScript: '削除',
    searchPlaceholder: '保存済み台本を検索...',
    emptyLibrary: 'ローカルストレージに一致する台本がありません。',
    exportJson: 'JSON書き出し',
    importJson: 'JSON読み込み',
    copyLink: 'リンクをコピー',
    copiedLink: 'コピー完了',
    printScript: '印刷する',
    importSuccess: 'JSONバックアップをローカルに読み込みました。',
    importError: '無効なJSONファイルです。TelepromptCueのバックアップを選択してください。',
    savedLocally: 'ブラウザに保存済み',
    untitled: '無題の台本',
    samples: [
      {
        id: 'sample-youtube',
        label: 'YouTube解説',
        title: 'カメラ目線で自然に話すスタジオ収録ワークフロー',
        notes: '35mm f/2.0 · 目線ライン 28% · セクション2の前に1秒ポーズ。',
        body: `チャンネルへようこそ。今回は台本を一言一句暗記することなく、レンズを真っ直ぐ見ながら自然に話すための3ステップをご紹介します。

まず1つ目は、読み上げ速度の設定です。画面の台本を読むとき、多くの配信者は早口になりがちです。135から155 WPMに設定すると、息継ぎに余裕が生まれて聞き取りやすくなります。

2つ目は、左右の余白を狭めることです。モニター横幅いっぱいに文字が広がると、視線が左右に動くのがカメラに映ってしまいます。レンズの真後ろ50%幅に文字を寄せることで、視線を固定できます。

最後に、本番前に10秒だけテスト読みをして残り時間を確認しましょう。それでは本編に入ります。`,
      },
      {
        id: 'sample-shorts',
        label: 'ショート動画フック',
        title: '30秒縦型動画 — 目線キープのコツ',
        notes: '9:16 縦型フレーム · 165 WPM テンポ重視。',
        body: `ショート動画でカメラから目線が外れていませんか。たった1つの設定で台本読みに見えない自然な撮影ができます。

左右の余白を狭めて1行あたり数語に抑え、レンズのすぐ下またはハーフミラー内に配置します。速度を155 WPMに合わせて、カウントダウンが終わる前に笑顔で始めましょう。`,
      },
      {
        id: 'sample-demo',
        label: '製品デモ',
        title: 'SaaS製品デモ・オンボーディング台本',
        notes: '画面収録 + ワイプ · 140 WPM 安定ペース。',
        body: `これからの90秒で、動画収録の準備時間を半分に短縮する方法をご紹介します。

メイン画面では、テキストやWPMを変更すると語数と推定時間が即座に再計算されます。

書き出しメニューからは、ローカルへのJSONバックアップや印刷用台本の出力がワンクリックで完結。サーバー送信やアカウント登録は一切不要です。`,
      },
    ],
  },
  print: {
    metaLine: 'TelepromptCue より印刷',
    notesHeading: '撮影メモ',
  },
  gear: {
    heading: '動画クリエイター向け人気テレプロンプター＆収録機材',
    subheading: 'クリアな音声・自然なライティング・安定したカメラ固定を実現するAmazonスペイン定番アイテム。',
    disclosure: 'Amazon.es アフィリエイト開示：Amazonスペイン・アソシエイト（tag=bastelar-21）として、rel="sponsored nofollow noopener" 付きリンク経由の適格販売により追加費用なしで収入を得ることがあります。',
    ctaLabel: 'Amazon.es で見る',
    priceNote: 'Amazon.es 参考価格',
    items: [
      {
        thumbKey: 'mic',
        category: '人気No.1 音声',
        name: 'ワイヤレスピンマイク USB-C 充電ケース付',
        spec: 'スマホ・カメラ・PC対応のノイズ低減プラグ＆プレイ集音',
        priceEur: '~34,99 €',
        searchQuery: 'microfono lavalier inalambrico usb c',
      },
      {
        thumbKey: 'light',
        category: 'LEDキーライト',
        name: 'バイカラー スタジオLEDライト + ソフトボックス',
        spec: 'CRI 96+ · ガラスへの映り込みを抑えた柔らか光',
        priceEur: '~69,99 €',
        searchQuery: 'foco led video bi color estudio softbox',
      },
      {
        thumbKey: 'teleprompter',
        category: 'ハーフミラー機材',
        name: '12インチ ビームスプリッターガラス テレプロンプター',
        spec: '70/30光学ガラス · タブレット＆一眼カメラ対応',
        priceEur: '~119,00 €',
        searchQuery: 'teleprompter cristal espejo 12 pulgadas',
      },
      {
        thumbKey: 'tripod',
        category: '三脚・スタンド',
        name: 'フリュード雲台付 アルミ製ビデオ三脚',
        spec: 'カメラとプロンプターフードを安定保持',
        priceEur: '~79,90 €',
        searchQuery: 'tripode video cabezal fluido aluminio',
      },
    ],
  },
  editorial: {
    heading: 'WPM速度・カメラ余白・ミラー反転の最適設定ガイド',
    intro:
      'カメラの前で自然に読むコツは、話す速さ・行幅・鏡面反転の3つを撮影環境に合わせて揃えることです。',
    privacyCalloutTitle: '完全ローカル実行・サーバー送信ゼロ',
    privacyCalloutText:
      '100% client-side web teleprompter. Scripts, speed settings, and saved notes stay locally in your browser with no server uploads or AI API calls.',
    wpmTitle: '1. 動画ジャンル別の推奨WPM目安',
    wpmDesc: '自然な会話ペースは130〜160 WPMが基準です：',
    wpmTableHeaders: ['動画フォーマット', '推奨WPM', '印象・テンポ'],
    wpmRows: [
      ['チュートリアル・技術解説', '125 – 145 WPM', '画面操作と両立しやすい明瞭なペース'],
      ['YouTubeトーク・解説', '140 – 160 WPM', '自然で聞き心地の良い会話調'],
      ['ニュース・企業プレゼン', '155 – 175 WPM', '引き締まった説得力のあるテンポ'],
      ['ショート動画 (Reels / Shorts)', '160 – 185 WPM', '30〜60秒で離脱を防ぐ高テンポ'],
      ['ナレーション・ドキュメンタリー', '110 – 130 WPM', '落ち着いた重厚な語り口'],
    ],
    marginsTitle: '2. カメラ余白と目線ラインの合わせ方',
    marginsDesc:
      '左右の眼球移動を防ぐため、カメラ余白を20%〜35%に設定して文字をレンズ軸中央に集めます。目線ラインは上部22%〜32%に置き、カメラから1.2m以上離れるとより自然に見えます。',
    mirrorTitle: '3. 45度ハーフミラーの反転設定',
    mirrorDesc:
      'ガラス下に画面を置く標準リグでは「左右反転 X」をオンにします。画面を上下逆さに取り付ける場合は「両方 X+Y」を選択してください。スタジオ暗色背景（#090D16）がガラスの白浮きを防ぎます。',
    faqHeading: 'よくある質問',
    faqs: [
      {
        q: '推定動画時間の計算精度はどのくらいですか？',
        a: '実語数をWPM設定値で割って算出し、requestAnimationFrameが実際のスクロール距離に同期してMM:SSをリアルタイム更新します。',
      },
      {
        q: '45度ビームスプリッターガラスではどの反転を使いますか？',
        a: 'ガラスの下にタブレットやモニターを平置きする通常構成では「左右反転 X（Flip X）」を選びます。',
      },
      {
        q: '入力した台本はサーバーに送信されますか？',
        a: 'いいえ。すべてブラウザ内のlocalStorageだけで完結し、外部サーバーやAI APIへの送信はありません。',
      },
      {
        q: '収録中に使えるキーボードショートカットは？',
        a: 'Space（再生/一時停止）、上下矢印（±10 WPM）、Home/R（先頭へ）、M（左右反転）、F（集中モード）、Esc（終了）が使えます。',
      },
      {
        q: '原稿を読んでいる感じを消すコツは？',
        a: 'カメラ余白を22%〜32%に狭め、目線ラインを画面上部25%〜30%に合わせてカメラとの距離を少し広げるのが効果的です。',
      },
    ],
  },
  footer: {
    tagline: '動画クリエイターとスタジオ撮影のための精密Webテレプロンプター。',
    privacyNotice:
      '100% client-side web teleprompter. Scripts, speed settings, and saved notes stay locally in your browser with no server uploads or AI API calls.',
    canonicalLabel: '正規URL',
    languagesLabel: '対応言語',
  },
};
