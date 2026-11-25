import type { TranslationDict } from './types';

export const pt: TranslationDict = {
  seo: {
    title: 'TelepromptCue — Teleprompter Online com Velocidade WPM, Margens de Câmara e Modo Espelho',
    description:
      'Teleprompter web gratuito 100% local com controlo de velocidade em palavras por minuto (WPM), duração estimada do vídeo, margens centradas na câmara e modo espelho para vidro refletor.',
    schemaFeatures: [
      'Scroll fluido a 60fps com requestAnimationFrame calibrado em WPM',
      'Cálculo automático da duração total do vídeo e tempo restante em MM:SS',
      'Margens horizontais de leitura para câmara (10% a 40%) e guia de lente',
      'Modo espelho horizontal (Flip X), vertical (Flip Y) e combinado para vidro beam-splitter',
      'Biblioteca local em localStorage com exportar/importar JSON e impressão limpa',
    ],
    howToTitle: 'Como usar o TelepromptCue para gravar vídeos a olhar para a câmara',
    howToDescription:
      'Cole o seu guião, defina o ritmo em WPM, ajuste as margens da câmara e ative o modo espelho em quatro passos.',
    howToSteps: [
      {
        name: 'Cole ou carregue o seu guião',
        text: 'Escreva no editor ou carregue um modelo de YouTube, Reels ou Demonstração de Produto.',
      },
      {
        name: 'Defina a velocidade em palavras por minuto (WPM)',
        text: 'Escolha 130–160 WPM para tutoriais e confirme a duração estimada em MM:SS.',
      },
      {
        name: 'Ajuste as margens para olhar para a lente',
        text: 'Aumente as margens laterais (20%–35%) para manter o texto centrado atrás da objetiva.',
      },
      {
        name: 'Ative o modo espelho e prima Espaço',
        text: 'Ligue Espelho X para vidro refletor de 45 graus, entre em Leitura Limpa e prima Espaço para iniciar.',
      },
    ],
  },
  nav: {
    studio: 'Teleprompter',
    library: 'Guiões',
    guide: 'Guia',
    faq: 'FAQ',
    cleanView: 'Leitura Limpa',
    languageLabel: 'Idioma',
  },
  hero: {
    h1: 'Teleprompter Web com Velocidade WPM, Margens de Câmara e Modo Espelho',
    subtitle:
      'Leitura fluida a 60fps para criadores do YouTube, estúdios e vidros refletores, com cálculo de duração MM:SS e privacidade 100% local no navegador.',
    privacyBadge:
      '100% client-side web teleprompter. Scripts, speed settings, and saved notes stay locally in your browser with no server uploads or AI API calls.',
  },
  metrics: {
    words: 'Palavras',
    speedWpm: 'Velocidade',
    totalDuration: 'Duração Est.',
    remainingTime: 'Restante',
    secondsUnit: 's',
  },
  controls: {
    play: 'Iniciar',
    pause: 'Pausar',
    reset: 'Início',
    cleanView: 'Leitura Limpa',
    exitCleanView: 'Sair de Leitura Limpa (Esc)',
    wpmLabel: 'Ritmo de leitura (WPM)',
    wpmDown: '-10 WPM',
    wpmUp: '+10 WPM',
    fontSize: 'Tamanho da letra',
    lineHeight: 'Espaçamento',
    cameraMargins: 'Margens câmara',
    eyeLine: 'Linha do olhar',
    mirrorTitle: 'Modo Espelho (Vidro)',
    mirrorX: 'Espelho X',
    mirrorY: 'Espelho Y',
    mirrorBoth: 'Ambos X+Y',
    mirrorOff: 'Normal',
    countdown: 'Contagem',
    countdownOff: 'Não',
    themeLabel: 'Fundo',
    themeDark: 'Estúdio Escuro',
    themeLight: 'Dia Claro',
    lensGuide: 'Guia da lente',
    lensCueLabel: 'Linha da Objetiva',
    countdownStarting: 'Gravação começa em',
    shortcutsHint: 'Atalhos',
    shortcutPlayPause: 'Espaço: Play/Pausa',
    shortcutSpeed: 'Cima/Baixo: ±10 WPM',
    shortcutReset: 'Home / R: Topo',
    shortcutMirror: 'M: Espelho X',
    shortcutClean: 'F / Esc: Leitura Limpa',
  },
  workbench: {
    editorHeading: 'Editor de Guião e Notas de Gravação',
    scriptTitleLabel: 'Título do guião',
    scriptTitlePlaceholder: 'Ex. Tutorial de câmara — Take 2',
    scriptBodyLabel: 'Texto do teleprompter',
    scriptBodyPlaceholder: 'Cole ou escreva o guião aqui. A contagem de palavras e a duração MM:SS atualizam ao instante...',
    notesLabel: 'Notas de produção (locais)',
    notesPlaceholder: 'Lente 35mm, ganho do microfone, pausas, planos B-roll...',
    samplesLabel: 'Guiões de exemplo',
    clearScript: 'Limpar',
    libraryHeading: 'Biblioteca Local de Guiões',
    newScript: 'Novo guião',
    duplicateScript: 'Duplicar',
    deleteScript: 'Eliminar',
    searchPlaceholder: 'Filtrar guiões guardados...',
    emptyLibrary: 'Nenhum guião encontrado no armazenamento local.',
    exportJson: 'Exportar JSON',
    importJson: 'Importar JSON',
    copyLink: 'Copiar ligação',
    copiedLink: 'Ligação copiada',
    printScript: 'Imprimir guião',
    importSuccess: 'Cópia JSON importada localmente.',
    importError: 'Ficheiro JSON inválido. Escolha uma exportação TelepromptCue.',
    savedLocally: 'Guardado localmente',
    untitled: 'Guião sem título',
    samples: [
      {
        id: 'sample-youtube',
        label: 'Tutorial YouTube',
        title: 'Configuração de Estúdio e Teleprompter para YouTube',
        notes: 'Lente 35mm f/2.0 · Guia ocular a 28% · Pausa de 1s antes da parte 2.',
        body: `Bem-vindos de volta ao canal. Hoje vamos ver um método simples em três passos para gravar vídeos a olhar diretamente para a câmara sem decorar um único parágrafo.

Primeiro, ajuste o seu ritmo de leitura. A maioria dos criadores lê depressa demais quando coloca um texto à frente da lente. Configurar o teleprompter entre 135 e 155 palavras por minuto dá respiração natural à sua voz.

Segundo, estreite as margens horizontais. Quando o texto ocupa o ecrã inteiro, os seus olhos movem-se visivelmente de um lado para o outro. Ao centrar a coluna atrás do vidro refletor, o seu olhar mantém-se fixo na objetiva.

Por fim, faça um teste rápido de dez segundos antes da gravação principal. Confirme o tempo restante e ajuste dez WPM se precisar. Vamos começar.`,
      },
      {
        id: 'sample-shorts',
        label: 'Reels / Shorts',
        title: 'Gancho Vertical 30s — Olhar Natural',
        notes: 'Formato 9:16 · Ritmo dinâmico 165 WPM.',
        body: `Pare de desviar o olhar da câmara quando grava vídeos curtos. Este único ajuste faz qualquer gravação parecer espontânea.

Em vez de ler linhas largas, reduza as margens até caberem cinco palavras por linha. Posicione o texto logo abaixo da câmara ou no teleprompter com espelho, defina 155 WPM e sorria antes da contagem chegar a zero.

Guarde esta configuração para a próxima gravação.`,
      },
      {
        id: 'sample-demo',
        label: 'Demo Produto',
        title: 'Demonstração de Produto SaaS',
        notes: 'Captura de ecrã + câmara · Ritmo estável 140 WPM.',
        body: `Nos próximos noventa segundos vou mostrar-lhe como reduzir para metade o tempo de preparação dos seus vídeos.

No painel principal, cada palavra e tempo estimado recalculam-se automaticamente assim que edita o guião ou altera a velocidade WPM.

No menu de exportação pode guardar um ficheiro JSON local ou imprimir o guião limpo em papel, sem contas obrigatórias e sem envio de dados para servidores.`,
      },
    ],
  },
  print: {
    metaLine: 'Impresso a partir do TelepromptCue',
    notesHeading: 'Notas de produção',
  },
  ads: {
    label: 'Publicidade',
    slotTopComment: 'Espaço Media.net — Leaderboard intermédio (728x90 / Responsivo)',
    slotBottomComment: 'Espaço Media.net — Leaderboard inferior (728x90 / Responsivo)',
    reservedText: 'Espaço publicitário reservado (Media.net responsivo · sem salto de layout)',
  },
  gear: {
    heading: 'Equipamento Recomendado para Teleprompter e Estúdio',
    subheading: 'Combinações práticas de vidros refletores, tripés rígidos, iluminação LED e áudio limpo.',
    disclosure: 'Divulgação de afiliados: As ligações abaixo incluem rel="sponsored nofollow noopener" e podem gerar comissão sem custo extra.',
    ctaLabel: 'Ver especificações',
    items: [
      {
        category: 'Vidro Beam-Splitter',
        name: 'Teleprompter de Vidro Ótico Beam-Splitter 12"',
        spec: 'Vidro 70/30 · Compatível com tablet e câmara DSLR/Mirrorless',
        url: 'https://www.amazon.com/s?k=beam+splitter+glass+teleprompter+12+inch',
      },
      {
        category: 'Tripé e Suporte',
        name: 'Tripé de Vídeo com Cabeça Fluida ou Braço de Mesa',
        spec: 'Estabilidade firme sem vibrações para câmara e visor',
        url: 'https://www.amazon.com/s?k=heavy+duty+video+tripod+fluid+head',
      },
      {
        category: 'Iluminação LED',
        name: 'Luz Principal LED Bi-Color COB + Softbox',
        spec: 'CRI 96+ · Luz suave sem reflexos no vidro refletor',
        url: 'https://www.amazon.com/s?k=bi+color+cob+led+video+key+light+softbox',
      },
      {
        category: 'Áudio de Estúdio',
        name: 'Microfone de Lapela Sem Fios ou USB',
        spec: 'Captação vocal limpa fora do enquadramento da lente',
        url: 'https://www.amazon.com/s?k=wireless+lavalier+microphone+usb+c+creator',
      },
    ],
  },
  editorial: {
    heading: 'Como calibrar velocidade WPM, margens de câmara e modo espelho',
    intro:
      'Ler com naturalidade em frente à câmara depende da velocidade certa e do alinhamento ótico da coluna de texto com a lente.',
    privacyCalloutTitle: 'Arquitetura Privada e 100% Local no Navegador',
    privacyCalloutText:
      '100% client-side web teleprompter. Scripts, speed settings, and saved notes stay locally in your browser with no server uploads or AI API calls.',
    wpmTitle: '1. Escolher a velocidade WPM ideal por formato de vídeo',
    wpmDesc: 'A fala natural varia entre 130 e 160 palavras por minuto. Use estes valores de referência:',
    wpmTableHeaders: ['Formato de vídeo', 'WPM recomendado', 'Estilo de entrega'],
    wpmRows: [
      ['Tutoriais técnicos e aulas', '125 – 145 WPM', 'Dicção clara com tempo para mostrar o ecrã'],
      ['YouTube conversacional', '140 – 160 WPM', 'Cadência natural com micro-pausas'],
      ['Noticiários e apresentações', '155 – 175 WPM', 'Ritmo firme para durações exatas'],
      ['Vídeos curtos (Reels / TikTok / Shorts)', '160 – 185 WPM', 'Energia alta para retenção em 30–60s'],
      ['Locução e documentário', '110 – 130 WPM', 'Ritmo pausado com peso narrativo'],
    ],
    marginsTitle: '2. Margens de câmara e linha do olhar',
    marginsDesc:
      'Linhas largas obrigam os olhos a varrer horizontalmente. Defina as margens laterais entre 20% e 35% de cada lado para manter 5 a 8 palavras por linha centradas na objetiva, com a guia ocular entre 22% e 32% e a câmara a pelo menos 1,2 m com lente de 35–50 mm.',
    mirrorTitle: '3. Vidro refletor (beam-splitter) e modo espelho',
    mirrorDesc:
      'Os teleprompters com vidro 70/30 a 45 graus refletem um ecrã pousado na base. Ative Espelho X para montagens inferiores padrão ou Espelho X+Y se o monitor estiver invertido. O tema Estúdio Escuro (#090D16) evita brilho cinzento no vidro.',
    faqHeading: 'Perguntas Frequentes',
    faqs: [
      {
        q: 'Como é calculada a duração estimada do vídeo?',
        a: 'Divide-se a contagem de palavras pela velocidade WPM (palavras / WPM × 60 segundos), com scroll requestAnimationFrame sincronizado à altura real do texto.',
      },
      {
        q: 'Que modo espelho usar num vidro beam-splitter de 45 graus?',
        a: 'Para tablet ou monitor deitado sob o vidro, ative Espelho X (Flip X). Se o ecrã estiver invertido, combine Flip X+Y.',
      },
      {
        q: 'Os meus guiões são enviados para algum servidor?',
        a: 'Não. Tudo funciona 100% localmente no navegador em localStorage, com exportação JSON e impressão em papel.',
      },
      {
        q: 'Que atalhos de teclado estão disponíveis?',
        a: 'Fora do editor: Espaço (Play/Pausa), Setas Cima/Baixo (±10 WPM), Home/R (Topo), M (Espelho X), F (Leitura Limpa) e Esc (Sair).',
      },
      {
        q: 'Como evitar que pareça que estou a ler?',
        a: 'Aumente as margens da câmara para 22%–32%, alinhe a linha do olhar no terço superior (25%–30%) e afaste ligeiramente a câmara.',
      },
    ],
  },
  footer: {
    tagline: 'Teleprompter web de precisão para criadores de vídeo e estúdios.',
    privacyNotice:
      '100% client-side web teleprompter. Scripts, speed settings, and saved notes stay locally in your browser with no server uploads or AI API calls.',
    canonicalLabel: 'URL canónico',
    languagesLabel: 'Idiomas disponíveis',
  },
};
