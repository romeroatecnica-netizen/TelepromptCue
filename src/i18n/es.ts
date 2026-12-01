import type { TranslationDict } from './types';

export const es: TranslationDict = {
  seo: {
    title: 'TelepromptCue — Teleprompter Web con Velocidad WPM, Márgenes a Cámara y Modo Espejo',
    description:
      'Teleprompter online gratuito 100 % local con control de velocidad en palabras por minuto (WPM), duración estimada del vídeo, márgenes para mirar a cámara y modo espejo para cristal reflector.',
    schemaFeatures: [
      'Desplazamiento fluido a 60fps con requestAnimationFrame calibrado en palabras por minuto (WPM)',
      'Cálculo automático de duración total del vídeo y tiempo restante en MM:SS',
      'Márgenes laterales ajustables (10% a 40%) y guía visual alineada con el objetivo de cámara',
      'Modo espejo horizontal (Flip X), vertical (Flip Y) y combinado para cristales beam-splitter',
      'Biblioteca local en localStorage con exportar/importar JSON e impresión limpia en papel',
    ],
    howToTitle: 'Cómo configurar TelepromptCue para grabar vídeos mirando a cámara',
    howToDescription:
      'Prepara tu guion, ajusta el ritmo en palabras por minuto, centra los márgenes y activa el modo espejo en cuatro pasos.',
    howToSteps: [
      {
        name: 'Pega o carga tu guion de vídeo',
        text: 'Escribe o pega el texto en el editor, o carga una plantilla para YouTube, Reels o Demo de producto.',
      },
      {
        name: 'Ajusta la velocidad en palabras por minuto (WPM)',
        text: 'Selecciona entre 125 y 160 WPM para tutoriales y YouTube, y verifica la duración estimada en MM:SS.',
      },
      {
        name: 'Define los márgenes para mirar a cámara',
        text: 'Aumenta los márgenes laterales al 20%–35% para estrechar la columna justo detrás de la lente y evitar barridos oculares.',
      },
      {
        name: 'Activa el modo espejo y pulsa Espacio',
        text: 'Activa Espejo X si grabas con cristal reflector a 45 grados, entra en Lectura Limpia y pulsa Espacio para iniciar la cuenta atrás.',
      },
    ],
  },
  nav: {
    studio: 'Teleprompter',
    library: 'Guiones',
    guide: 'Guía',
    faq: 'FAQ',
    cleanView: 'Lectura Limpia',
    languageLabel: 'Idioma',
  },
  hero: {
    h1: 'Teleprompter Web con Control WPM, Márgenes a Cámara y Modo Espejo',
    subtitle:
      'Lectura fluida sin tirones para creadores de YouTube, estudios y cristales reflectantes, con duración estimada en MM:SS y privacidad total en tu navegador.',
    privacyBadge:
      '100% client-side web teleprompter. Scripts, speed settings, and saved notes stay locally in your browser with no server uploads or AI API calls.',
  },
  metrics: {
    words: 'Palabras',
    speedWpm: 'Velocidad',
    totalDuration: 'Duración Est.',
    remainingTime: 'Restante',
    secondsUnit: 's',
  },
  controls: {
    play: 'Iniciar',
    pause: 'Pausar',
    reset: 'Inicio',
    cleanView: 'Lectura Limpia',
    exitCleanView: 'Salir de Lectura Limpia (Esc)',
    wpmLabel: 'Ritmo de lectura (WPM)',
    wpmDown: '-10 WPM',
    wpmUp: '+10 WPM',
    fontSize: 'Tamaño letra',
    lineHeight: 'Interlineado',
    cameraMargins: 'Márgenes cámara',
    eyeLine: 'Altura de mirada',
    mirrorTitle: 'Modo Espejo (Cristal)',
    mirrorX: 'Espejo X',
    mirrorY: 'Espejo Y',
    mirrorBoth: 'Ambos X+Y',
    mirrorOff: 'Normal',
    countdown: 'Cuenta atrás',
    countdownOff: 'No',
    themeLabel: 'Fondo',
    themeDark: 'Estudio Oscuro',
    themeLight: 'Día Claro',
    lensGuide: 'Guía de lente',
    lensCueLabel: 'Línea de cámara',
    countdownStarting: 'Grabación comienza en',
    shortcutsHint: 'Atajos',
    shortcutPlayPause: 'Espacio: Play/Pausa',
    shortcutSpeed: 'Arriba/Abajo: ±10 WPM',
    shortcutReset: 'Inicio / R: Principio',
    shortcutMirror: 'M: Espejo X',
    shortcutClean: 'F / Esc: Lectura Limpia',
  },
  workbench: {
    editorHeading: 'Editor de Guion y Notas de Rodaje',
    scriptTitleLabel: 'Título del guion',
    scriptTitlePlaceholder: 'Ej. Tutorial de iluminación — Toma 2',
    scriptBodyLabel: 'Texto del teleprompter',
    scriptBodyPlaceholder: 'Pega o redacta tu guion aquí. El conteo de palabras y la duración MM:SS se calculan al instante...',
    notesLabel: 'Notas de cámara y tono (locales)',
    notesPlaceholder: 'Óptica 35mm, ganancia de micro, pausas dramáticas, planos recurso...',
    samplesLabel: 'Guiones de ejemplo',
    clearScript: 'Limpiar',
    libraryHeading: 'Biblioteca Local de Guiones',
    newScript: 'Nuevo guion',
    duplicateScript: 'Duplicar',
    deleteScript: 'Eliminar',
    searchPlaceholder: 'Buscar guiones guardados...',
    emptyLibrary: 'No hay guiones que coincidan en localStorage. Crea uno nuevo o carga una plantilla.',
    exportJson: 'Exportar JSON',
    importJson: 'Importar JSON',
    copyLink: 'Copiar enlace',
    copiedLink: 'Enlace copiado',
    printScript: 'Imprimir guion',
    importSuccess: 'Copia de seguridad importada en el navegador.',
    importError: 'Archivo JSON inválido. Selecciona una exportación válida de TelepromptCue.',
    savedLocally: 'Guardado localmente',
    untitled: 'Guion sin título',
    samples: [
      {
        id: 'sample-youtube',
        label: 'Tutorial YouTube',
        title: 'Configuración de Estudio y Teleprompter para YouTube',
        notes: 'Lente 35mm f/2.0 · Guía ocular al 28% · Pausa de 1 segundo antes del segundo bloque.',
        body: `Bienvenidos de nuevo al canal. Hoy vamos a repasar un flujo de trabajo en tres pasos para grabar vídeos mirando a cámara con naturalidad y sin memorizar párrafos interminables.

En primer lugar, ajusta tu velocidad de lectura. La mayoría de creadores hablan demasiado rápido al leer en pantalla. Configurar el teleprompter entre 135 y 155 palabras por minuto aporta aire a tu locución, mejor dicción y un ritmo constante.

En segundo lugar, cierra los márgenes horizontales. Cuando el texto ocupa toda la anchura de un monitor grande, el espectador nota cómo tus pupilas barren de izquierda a derecha. Al centrar la columna en torno al 50 por ciento detrás del cristal reflector, tu mirada permanece clavada en el objetivo.

Por último, graba una prueba de diez segundos antes de la toma definitiva. Comprueba el tiempo restante, corrige diez palabras por minuto si hace falta y mantén los hombros relajados. Empezamos.`,
      },
      {
        id: 'sample-shorts',
        label: 'Hook Reels / Shorts',
        title: 'Gancho Vertical 30s — Mirada Natural a Cámara',
        notes: 'Formato 9:16 · Ritmo ágil a 165 WPM · Energía alta desde el segundo 1.',
        body: `Deja de desviar la vista cuando grabas vídeos verticales. Este único ajuste hace que cualquier guion parezca improvisado.

En lugar de leer líneas anchas de lado a lado, reduce los márgenes hasta que cada renglón tenga entre cuatro y seis palabras. Coloca el texto justo debajo de la cámara o dentro de tu teleprompter de cristal, fija 155 palabras por minuto y sonríe antes de que la cuenta atrás llegue a cero.

Guarda este ajuste para tu próximo rodaje y clava la toma a la primera.`,
      },
      {
        id: 'sample-demo',
        label: 'Demo Producto',
        title: 'Demostración de Producto SaaS y Onboarding',
        notes: 'Captura de pantalla + cámara en esquina · Ritmo estable 140 WPM.',
        body: `Durante los próximos noventa segundos te enseñaré cómo reducir a la mitad el tiempo de preparación de cada rodaje.

Empezando por el panel principal, observa cómo las métricas de palabras y duración se calculan en tiempo real sin hojas de cálculo externas. Al cargar cualquier plantilla, la duración estimada se actualiza al instante para cumplir con el guion previsto.

Después, abre la zona de exportación. Con un clic puedes descargar una copia completa en JSON o imprimir el texto limpio en papel para tu equipo. Sin registros obligatorios y con privacidad local de principio a fin.`,
      },
    ],
  },
  print: {
    metaLine: 'Impreso desde TelepromptCue',
    notesHeading: 'Notas de producción',
  },
  gear: {
    heading: 'Equipamiento Top Ventas para Creadores y Teleprompter',
    subheading: 'Selección de alta conversión en Amazon España para audio nítido, luz suave sin reflejos y grabación estable.',
    disclosure: 'Aviso legal de afiliación (Amazon.es): En calidad de Afiliado de Amazon España (tag=bastelar-21), obtengo ingresos por las compras adscritas que cumplen los requisitos mediante enlaces con rel="sponsored nofollow noopener", sin coste adicional para ti.',
    ctaLabel: 'Ver en Amazon.es',
    priceNote: 'Precios orientativos en Amazon.es',
    items: [
      {
        thumbKey: 'mic',
        category: 'Audio Top Ventas',
        name: 'Micrófono Lavalier Inalámbrico USB-C con Estuche',
        spec: 'Cancelación de ruido plug & play para móvil, cámara y PC',
        priceEur: '~34,99 €',
        searchQuery: 'microfono lavalier inalambrico usb c',
      },
      {
        thumbKey: 'light',
        category: 'Iluminación LED',
        name: 'Foco LED Bi-Color de Estudio + Softbox Difusor',
        spec: 'CRI 96+ · 2700K–6500K sin parpadeos ni reflejos en el cristal',
        priceEur: '~69,99 €',
        searchQuery: 'foco led video bi color estudio softbox',
      },
      {
        thumbKey: 'teleprompter',
        category: 'Cristal Reflectante',
        name: 'Teleprompter de Cristal Beam-Splitter 12 Pulgadas',
        spec: 'Vidrio óptico 70/30 · Compatible con tablet y cámara DSLR/Mirrorless',
        priceEur: '~119,00 €',
        searchQuery: 'teleprompter cristal espejo 12 pulgadas',
      },
      {
        thumbKey: 'tripod',
        category: 'Trípode y Soporte',
        name: 'Trípode de Vídeo de Aluminio con Cabezal Fluido',
        spec: 'Soporte estable sin vibraciones para cámara y visor',
        priceEur: '~79,90 €',
        searchQuery: 'tripode video cabezal fluido aluminio',
      },
    ],
  },
  editorial: {
    heading: 'Cómo calibrar velocidad WPM, márgenes de cámara y modo espejo',
    intro:
      'Leer con soltura frente a una cámara depende tanto de la configuración óptica del texto como de tu entonación. Ajustar correctamente las palabras por minuto, el ancho de lectura y la inversión espejo elimina el movimiento ocular evidente.',
    privacyCalloutTitle: 'Arquitectura Privada y 100 % Local en tu Navegador',
    privacyCalloutText:
      '100% client-side web teleprompter. Scripts, speed settings, and saved notes stay locally in your browser with no server uploads or AI API calls.',
    wpmTitle: '1. Qué velocidad en palabras por minuto (WPM) elegir según tu vídeo',
    wpmDesc:
      'Una conversación natural suele oscilar entre 130 y 160 palabras por minuto. Estas referencias te ayudan a ajustar el ritmo antes de pulsar grabar:',
    wpmTableHeaders: ['Tipo de vídeo', 'Velocidad WPM recomendada', 'Sensación en cámara'],
    wpmRows: [
      ['Tutoriales técnicos y formación', '125 – 145 WPM', 'Pronunciación clara con margen para mostrar pantalla'],
      ['YouTube conversacional y ensayos', '140 – 160 WPM', 'Ritmo dinámico y cercano con pausas breves'],
      ['Informativos y ponencias corporativas', '155 – 175 WPM', 'Locución firme y ágil para tiempos cerrados'],
      ['Vídeos cortos (Reels / TikTok / Shorts)', '160 – 185 WPM', 'Alta retención en piezas de 30 a 60 segundos'],
      ['Locución documental o voz en off', '110 – 130 WPM', 'Cadencia pausada y énfasis narrativo'],
    ],
    marginsTitle: '2. Márgenes laterales y altura de lectura para mirar a cámara',
    marginsDesc:
      'El error más visible al leer en pantalla es el barrido horizontal de los ojos. Si el texto ocupa todo el monitor, el espectador notará el movimiento de izquierda a derecha. Ajusta los márgenes laterales entre el 20 % y el 35 % por cada lado para limitar cada línea a 5–8 palabras justo frente al eje del objetivo. Sitúa la guía visual superior entre el 22 % y el 32 % y separa la cámara al menos 1,2 metros con una focal de 35 mm a 50 mm.',
    mirrorTitle: '3. Modo espejo para cristales reflectantes (beam-splitter)',
    mirrorDesc:
      'Un teleprompter físico utiliza un cristal semirreflectante 70/30 inclinado a 45 grados delante de la lente que refleja la pantalla situada en la base inferior. Activa Espejo Horizontal (Flip X) para bandejas estándar inferiores, o Ambos (Flip X+Y) si tu monitor está colgado boca abajo. El modo Estudio Oscuro (#090D16) evita que el brillo gris del fondo lave el contraste de la imagen grabada.',
    faqHeading: 'Preguntas Frecuentes',
    faqs: [
      {
        q: '¿Cómo calcula TelepromptCue la duración estimada del vídeo?',
        a: 'Divide automáticamente el número real de palabras del guion entre los WPM configurados (palabras / WPM × 60 segundos). El motor requestAnimationFrame sincroniza la distancia desplazable exacta para actualizar el tiempo restante en MM:SS.',
      },
      {
        q: '¿Qué modo espejo debo activar para un cristal reflector a 45 grados?',
        a: 'En la mayoría de soportes con tablet o monitor horizontal bajo el cristal, activa Espejo X (Flip X). Si además colocas la pantalla invertida o en soporte superior, combina Flip X+Y hasta leer correctamente en el reflejo.',
      },
      {
        q: '¿Se envían mis guiones a algún servidor o API externa?',
        a: 'No. Toda la lógica funciona 100 % en local dentro de tu navegador. Tus guiones, ajustes de velocidad y notas se guardan únicamente en localStorage, con opción de exportar a JSON o imprimir en papel.',
      },
      {
        q: '¿Qué atajos de teclado puedo usar durante la grabación?',
        a: 'Fuera del cuadro de texto: Espacio reproduce o pausa, Flecha Arriba/Abajo ajusta ±10 WPM, Inicio o R vuelve al principio, M alterna Espejo X, F entra en Lectura Limpia y Escape sale de pantalla completa.',
      },
      {
        q: '¿Cómo evito que se note que estoy leyendo?',
        a: 'Estrecha los márgenes de cámara al 22 %–32 %, coloca la guía visual en el tercio superior (25 %–30 %), aleja ligeramente el trípode y aumenta el tamaño de letra para leer con comodidad sin mover los ojos.',
      },
    ],
  },
  footer: {
    tagline: 'Teleprompter web de precisión para creadores de vídeo y estudio.',
    privacyNotice:
      '100% client-side web teleprompter. Scripts, speed settings, and saved notes stay locally in your browser with no server uploads or AI API calls.',
    canonicalLabel: 'URL canónica',
    languagesLabel: 'Idiomas disponibles',
  },
};
