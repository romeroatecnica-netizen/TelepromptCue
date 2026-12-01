import type { TranslationDict } from './types';

export const fr: TranslationDict = {
  seo: {
    title: 'TelepromptCue — Prompteur Web avec Vitesse WPM, Marges Caméra & Mode Miroir',
    description:
      'Prompteur en ligne gratuit 100 % local avec contrôle de vitesse en mots par minute (WPM), durée vidéo estimée, marges de regard caméra et mode miroir pour vitre sans tain.',
    schemaFeatures: [
      'Défilement fluide 60fps via requestAnimationFrame calibré en mots par minute (WPM)',
      'Calcul automatique de la durée totale et du temps restant en MM:SS',
      'Marges caméra réglables (10% à 40%) et repère de ligne de regard',
      'Mode miroir horizontal (Flip X), vertical (Flip Y) et combiné pour verre beam-splitter',
      'Bibliothèque locale localStorage avec export/import JSON et impression papier propre',
    ],
    howToTitle: 'Comment utiliser TelepromptCue pour filmer face caméra',
    howToDescription:
      'Préparez votre script, réglez votre débit en WPM, ajustez les marges caméra et activez le mode miroir en quatre étapes.',
    howToSteps: [
      {
        name: 'Collez ou chargez votre script vidéo',
        text: 'Saisissez votre texte dans l’éditeur ou chargez un modèle YouTube, Reels ou Démo produit.',
      },
      {
        name: 'Réglez votre vitesse de lecture (WPM)',
        text: 'Choisissez 130 à 160 WPM pour vos tutoriels et vérifiez la durée estimée en MM:SS.',
      },
      {
        name: 'Ajustez les marges d’axe caméra',
        text: 'Augmentez les marges latérales (20%–35%) pour garder le texte centré derrière l’objectif.',
      },
      {
        name: 'Activez le mode miroir et appuyez sur Espace',
        text: 'Activez Miroir X pour un prompteur à verre semi-réfléchissant, passez en Vue Épurée et lancez avec Espace.',
      },
    ],
  },
  nav: {
    studio: 'Prompteur',
    library: 'Scripts',
    guide: 'Guide',
    faq: 'FAQ',
    cleanView: 'Vue Épurée',
    languageLabel: 'Langue',
  },
  hero: {
    h1: 'Prompteur Web avec Contrôle WPM, Marges Caméra & Mode Miroir',
    subtitle:
      'Lecture fluide pour créateurs YouTube, tournages studio et miroirs sans tain, avec estimation MM:SS en direct et confidentialité totale dans votre navigateur.',
    privacyBadge:
      '100% client-side web teleprompter. Scripts, speed settings, and saved notes stay locally in your browser with no server uploads or AI API calls.',
  },
  metrics: {
    words: 'Mots',
    speedWpm: 'Débit',
    totalDuration: 'Durée Est.',
    remainingTime: 'Restant',
    secondsUnit: 's',
  },
  controls: {
    play: 'Lecture',
    pause: 'Pause',
    reset: 'Début',
    cleanView: 'Vue Épurée',
    exitCleanView: 'Quitter Vue Épurée (Échap)',
    wpmLabel: 'Vitesse de lecture (WPM)',
    wpmDown: '-10 WPM',
    wpmUp: '+10 WPM',
    fontSize: 'Taille police',
    lineHeight: 'Interligne',
    cameraMargins: 'Marges caméra',
    eyeLine: 'Ligne de regard',
    mirrorTitle: 'Miroir Beam-Splitter',
    mirrorX: 'Miroir X',
    mirrorY: 'Miroir Y',
    mirrorBoth: 'Miroir X+Y',
    mirrorOff: 'Normal',
    countdown: 'Compte à rebours',
    countdownOff: 'Non',
    themeLabel: 'Fond',
    themeDark: 'Studio Sombre',
    themeLight: 'Jour Clair',
    lensGuide: 'Repère objectif',
    lensCueLabel: 'Axe Objectif Caméra',
    countdownStarting: 'Début dans',
    shortcutsHint: 'Raccourcis',
    shortcutPlayPause: 'Espace : Lecture/Pause',
    shortcutSpeed: 'Haut/Bas : ±10 WPM',
    shortcutReset: 'Début / R : Haut',
    shortcutMirror: 'M : Miroir X',
    shortcutClean: 'F / Échap : Vue Épurée',
  },
  workbench: {
    editorHeading: 'Éditeur de Script & Notes de Tournage',
    scriptTitleLabel: 'Titre du script',
    scriptTitlePlaceholder: 'Ex. Intro Chaîne YouTube — Prise 2',
    scriptBodyLabel: 'Texte du prompteur',
    scriptBodyPlaceholder: 'Collez ou écrivez votre script ici. Le nombre de mots et la durée MM:SS se mettent à jour instantanément...',
    notesLabel: 'Notes techniques (locales)',
    notesPlaceholder: 'Focale 35mm, niveau micro, pauses, plans de coupe...',
    samplesLabel: 'Exemples de scripts',
    clearScript: 'Effacer',
    libraryHeading: 'Bibliothèque Locale de Scripts',
    newScript: 'Nouveau script',
    duplicateScript: 'Dupliquer',
    deleteScript: 'Supprimer',
    searchPlaceholder: 'Filtrer les scripts enregistrés...',
    emptyLibrary: 'Aucun script correspondant dans le stockage local.',
    exportJson: 'Exporter JSON',
    importJson: 'Importer JSON',
    copyLink: 'Copier le lien',
    copiedLink: 'Lien copié',
    printScript: 'Imprimer',
    importSuccess: 'Sauvegarde JSON importée localement.',
    importError: 'Fichier JSON invalide. Choisissez un export TelepromptCue.',
    savedLocally: 'Enregistré localement',
    untitled: 'Script sans titre',
    samples: [
      {
        id: 'sample-youtube',
        label: 'Tutoriel YouTube',
        title: 'Configuration Studio et Prompteur YouTube',
        notes: 'Objectif 35mm f/2.0 · Repère à 28% · Pause de 1s avant la partie 2.',
        body: `Bienvenue sur la chaîne. Aujourd'hui, nous voyons une méthode simple en trois étapes pour enregistrer des vidéos face caméra avec naturel, sans apprendre votre texte par cœur.

Premièrement, calibrez votre vitesse en mots par minute. La majorité des vidéastes lisent trop vite devant l'objectif. Régler le prompteur entre 135 et 155 mots par minute laisse de l'air à votre voix et améliore la diction.

Deuxièmement, resserrez vos marges horizontales. Sur un écran trop large, les yeux balayent visiblement de gauche à droite. En centrant la colonne au milieu derrière votre verre sans tain, votre regard reste fixé dans l'axe de l'objectif.

Enfin, faites un essai de dix secondes avant de tourner la prise complète. Vérifiez le minuteur et ajustez de dix WPM si besoin. C'est parti.`,
      },
      {
        id: 'sample-shorts',
        label: 'Accroche Reels / Shorts',
        title: 'Hook Vertical 30s — Regard Caméra Fluide',
        notes: 'Format 9:16 · Débit dynamique 165 WPM.',
        body: `Arrêtez de détourner le regard de la caméra sur vos vidéos courtes. Voici le réglage qui rend chaque prise spontanée.

Au lieu d'afficher des lignes larges sur tout l'écran, resserrez les marges pour limiter chaque ligne à cinq mots. Placez le texte juste sous la webcam ou dans votre prompteur miroir, réglez 155 mots par minute et souriez avant la fin du décompte.

Enregistrez cette configuration pour votre prochain tournage.`,
      },
      {
        id: 'sample-demo',
        label: 'Démo Produit',
        title: 'Présentation Produit SaaS & Onboarding',
        notes: 'Capture écran + incrustation caméra · 140 WPM régulier.',
        body: `Dans les quatre-vingt-dix prochaines secondes, découvrez comment diviser par deux votre temps de préparation vidéo.

Depuis le tableau de bord, chaque durée estimée se recalcule automatiquement dès que vous modifiez le texte ou le débit WPM. Vos équipes gardent un minutage exact avant même d'allumer les projecteurs.

Ouvrez ensuite le menu d'exportation pour sauvegarder vos scripts en JSON local ou imprimer une feuille de conduite épurée. Zéro compte requis, zéro transfert serveur.`,
      },
    ],
  },
  print: {
    metaLine: 'Imprimé avec TelepromptCue',
    notesHeading: 'Notes de production',
  },
  gear: {
    heading: 'Équipement Best-Seller pour Créateurs & Prompteur',
    subheading: 'Sélection haute performance sur Amazon Espagne pour un son clair, un éclairage doux et un cadrage stable.',
    disclosure: 'Mention d’affiliation Amazon.es : En tant que Partenaire Amazon Espagne (tag=bastelar-21), nous percevons une commission sur les achats qualifiés via les liens rel="sponsored nofollow noopener", sans surcoût pour vous.',
    ctaLabel: 'Voir sur Amazon.es',
    priceNote: 'Prix indicatifs Amazon.es',
    items: [
      {
        thumbKey: 'mic',
        category: 'Audio Best-Seller',
        name: 'Micro-Cravate Sans Fil USB-C avec Boîtier',
        spec: 'Réduction de bruit plug & play pour smartphone, caméra et PC',
        priceEur: '~34,99 €',
        searchQuery: 'microfono lavalier inalambrico usb c',
      },
      {
        thumbKey: 'light',
        category: 'Éclairage Clé',
        name: 'Projecteur LED Bi-Color Studio + Softbox',
        spec: 'IRC 96+ · Diffusion douce sans reflet parasite sur le verre',
        priceEur: '~69,99 €',
        searchQuery: 'foco led video bi color estudio softbox',
      },
      {
        thumbKey: 'teleprompter',
        category: 'Verre Beam-Splitter',
        name: 'Prompteur à Verre Optique Beam-Splitter 12 Pouces',
        spec: 'Verre 70/30 · Compatible tablette et hybride/DSLR',
        priceEur: '~119,00 €',
        searchQuery: 'teleprompter cristal espejo 12 pulgadas',
      },
      {
        thumbKey: 'tripod',
        category: 'Trépied Vidéo',
        name: 'Trépied Vidéo Aluminium à Tête Fluide',
        spec: 'Maintien rigide sans vibration pour caméra + pare-soleil',
        priceEur: '~79,90 €',
        searchQuery: 'tripode video cabezal fluido aluminio',
      },
    ],
  },
  editorial: {
    heading: 'Maîtriser le Débit WPM, les Marges Caméra et le Mode Miroir',
    intro:
      'Une lecture naturelle devant l’objectif repose sur l’équilibre entre vitesse de défilement, largeur de colonne et positionnement optique. Voici les réglages utilisés en production audiovisuelle.',
    privacyCalloutTitle: 'Confidentialité Locale & Zéro Transfert Serveur',
    privacyCalloutText:
      '100% client-side web teleprompter. Scripts, speed settings, and saved notes stay locally in your browser with no server uploads or AI API calls.',
    wpmTitle: '1. Choisir sa vitesse en mots par minute (WPM)',
    wpmDesc:
      'La parole conversationnelle se situe entre 130 et 160 mots par minute. Utilisez ces repères selon votre format vidéo :',
    wpmTableHeaders: ['Format vidéo', 'Vitesse WPM conseillée', 'Rendu à l’image'],
    wpmRows: [
      ['Tutoriels techniques & formations', '125 – 145 WPM', 'Élocution claire avec pauses pour la démonstration'],
      ['YouTube face caméra & essais', '140 – 160 WPM', 'Rythme fluide et naturel avec respiration'],
      ['Journalisme & présentations corporate', '155 – 175 WPM', 'Débit soutenu et précis'],
      ['Formats courts (Reels / TikTok / Shorts)', '160 – 185 WPM', 'Énergie immédiate pour formats 30–60s'],
      ['Voix off & documentaire', '110 – 130 WPM', 'Ton posé et ampleur narrative'],
    ],
    marginsTitle: '2. Marges caméra et ligne de regard',
    marginsDesc:
      'Lorsque les lignes sont trop larges, le mouvement horizontal des pupilles trahit la lecture. Réglez les marges caméra entre 20 % et 35 % de chaque côté pour conserver 5 à 8 mots par ligne alignés dans l’axe de la lentille, avec une focale de 35 à 50 mm à plus de 1,2 m.',
    mirrorTitle: '3. Verre sans tain (beam-splitter) et mode miroir',
    mirrorDesc:
      'Un prompteur à verre semi-réfléchissant incliné à 45 degrés inverse l’image de l’écran posé à plat dessous. Activez Miroir X pour ce montage standard, ou Miroir X+Y si l’écran est inversé en hauteur. Le thème Studio Sombre (#090D16) évite le voile lumineux sur le verre.',
    faqHeading: 'Questions Fréquentes',
    faqs: [
      {
        q: 'Comment la durée vidéo estimée est-elle calculée ?',
        a: 'TelepromptCue divise le nombre exact de mots par votre réglage WPM (mots / WPM × 60 secondes) et synchronise le défilement requestAnimationFrame sur la hauteur réelle du texte.',
      },
      {
        q: 'Quel mode miroir activer pour un prompteur à verre à 45 degrés ?',
        a: 'Pour un écran posé à plat sous la vitre inclinée, activez Miroir X (Flip X). Si votre écran est retourné, combinez Flip X+Y.',
      },
      {
        q: 'Mes scripts sont-ils envoyés vers un serveur ou une IA ?',
        a: 'Jamais. Tout s’exécute 100 % en local dans votre navigateur via localStorage, avec export JSON et impression papier.',
      },
      {
        q: 'Quels raccourcis clavier sont disponibles ?',
        a: 'Hors zone de texte : Espace (Lecture/Pause), Flèche Haut/Bas (±10 WPM), Début ou R (retour en haut), M (Miroir X), F (Vue Épurée) et Échap (quitter).',
      },
      {
        q: 'Comment éviter qu’on remarque que je lis un prompteur ?',
        a: 'Resserrez les marges à 22 %–32 %, placez le repère visuel vers 25 %–30 % du haut et reculez légèrement la caméra.',
      },
    ],
  },
  footer: {
    tagline: 'Prompteur web de précision pour créateurs vidéo et studios.',
    privacyNotice:
      '100% client-side web teleprompter. Scripts, speed settings, and saved notes stay locally in your browser with no server uploads or AI API calls.',
    canonicalLabel: 'URL canonique',
    languagesLabel: 'Langues disponibles',
  },
};
