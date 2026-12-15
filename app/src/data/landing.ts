import type { LandingCopy, LandingCopyByLocale } from '@/types/landing'

const de: LandingCopy = {
  meta: {
    title: 'Eulino – Lernen mit Elly',
    description:
      'Eulino ist die Lern-App, in der Kinder mit Elly, der klugen Eule, sprechen, nachfragen und Neues entdecken.',
  },
  hero: {
    title: 'Lernen mit Elly.',
    lead: 'Eulino ist die Lern-App, in der Kinder mit Elly, der klugen Eule, sprechen, nachfragen und Neues entdecken. Ganz ohne Tippen, in ihrem eigenen Tempo.',
    primaryCta: 'App laden',
    secondaryCta: "So funktioniert's",
    tagsLabel: 'Das macht Eulino aus',
    tags: [
      { id: 'voice', label: 'Sprechen statt tippen' },
      { id: 'pictures', label: 'Mit Bildern' },
      { id: 'owl-kid', label: 'Eigenes Eulenkind' },
    ],
    previewLabel: 'Vorschau der App',
  },
  screens: {
    start:
      'Startbildschirm: Elly und das Eulenkind auf einem Ast im Wald, darunter der Wegweiser „Lerneinheit“',
    lesson: 'Lerneinheit: Elly erklärt, das Eulenkind hört zu',
    'lesson-picture': 'Lerneinheit mit Bild: Elly zeigt, wie ein Vulkan von innen aussieht',
  },
  steps: {
    eyebrow: "So funktioniert's",
    title: 'Antippen, zuhören, mitreden',
    lead: 'Drei Schritte, und dein Kind lernt mit Elly. Keine Tastatur, keine langen Menüs.',
    items: [
      {
        id: 'sign',
        title: 'Wegweiser antippen',
        text: 'Dein Kind tippt auf den Wegweiser „Lerneinheit“, und das Gespräch mit Elly beginnt.',
      },
      {
        id: 'talk',
        title: 'Elly erklärt, ihr sprecht',
        text: 'Elly erzählt. Dein Kind hört zu, antwortet laut und fragt nach, wenn etwas unklar ist.',
      },
      {
        id: 'grow',
        title: 'Das Eulenkind wächst',
        text: 'Jede abgeschlossene Lerneinheit zählt: Aus dem Ei schlüpft ein Küken, das zur jungen Eule und schließlich zur Eule heranwächst.',
      },
    ],
  },
  lesson: {
    eyebrow: 'Lerneinheit',
    title: 'Elly erklärt, dein Kind hört zu',
    text: 'In der Lerneinheit führt Elly durch ein Thema. Wenn es passt, zeigt sie ein Bild dazu. Dein Kind antwortet einfach mit der Stimme.',
    checks: [
      'Thema wählen, und Elly erklärt es Schritt für Schritt',
      'Bilder zum Thema, wenn sie beim Verstehen helfen',
      'Pausieren und weitermachen, wann immer es passt',
    ],
    previewLabel: 'Vorschau der Lerneinheit',
  },
  owlKid: {
    eyebrow: 'Eulenkind',
    title: 'Was schlüpft da wohl?',
    text: 'Bei der Einrichtung bekommt dein Kind ein Ei und sucht einen von vier Namen für seine Eule aus – der Name bestimmt, wie sie aussieht. Nach der ersten abgeschlossenen Lerneinheit schlüpft das Küken, und mit weiteren Lerneinheiten wächst es zur jungen Eule und zur Eule heran.',
    eggLabel: 'Ein Ei mit Rissen auf einem Ast',
    namesLabel: 'Vier Namen zur Auswahl',
    characters: [
      {
        key: 'lotta',
        name: 'Lotta, die Neugierige',
        text: 'Aufgeweckt, liebt Rätsel. Sie sucht immer schon das nächste Rätsel.',
      },
      {
        key: 'ronja',
        name: 'Ronja, die Mutige',
        text: 'Abenteuerlustig, gibt nie auf. Klappt etwas nicht, probiert sie es gleich noch einmal.',
      },
      {
        key: 'fini',
        name: 'Fini, die Freche',
        text: 'Schlau, macht gern Späße. Mit ihr gibt es beim Lernen viel zu lachen.',
      },
      {
        key: 'mina',
        name: 'Mina, die Bedachte',
        text: 'Ruhig, lernt ganz ohne Zeitdruck. Mit ihr lernt dein Kind ganz in Ruhe.',
      },
    ],
  },
  parents: {
    eyebrow: 'Für Eltern',
    title: 'Du behältst die Kontrolle',
    lead: 'Eulino richtet sich nach deinem Kind und nach dir.',
    cards: [
      {
        id: 'age',
        title: 'Alter einstellbar',
        text: 'Gedacht ist Eulino vor allem für Kinder von 6 bis 10 Jahren. Stell das Alter deines Kindes ein (4 bis 18 Jahre), damit Elly passend erklärt. Du kannst es jederzeit in den Einstellungen ändern.',
      },
      {
        id: 'key',
        title: 'Dein eigener Schlüssel',
        text: 'Bei der Einrichtung legst du in Google AI Studio deinen eigenen Gemini API-Key an. Eulino nutzt nur diesen Schlüssel, und für ihn gelten Googles Bedingungen.',
      },
      {
        id: 'privacy',
        title: 'Datenschutz',
        text: 'Während einer Lerneinheit wird die Stimme deines Kindes an die Gemini Live API von Google übertragen. Verlauf, API-Key und Einstellungen bleiben auf deinem Gerät. Keine Werbung, keine Nutzungsanalyse, kein Konto.',
      },
    ],
    privacyLink: 'Datenschutzhinweis lesen',
  },
  faq: {
    eyebrow: 'Fragen',
    title: 'Gut zu wissen',
    items: [
      {
        id: 'where',
        question: 'Wo bekomme ich Eulino?',
        answer:
          'Eulino gibt es im App Store. Die Android-Version erscheint in Kürze bei Google Play.',
      },
      {
        id: 'devices',
        question: 'Auf welchen Geräten läuft Eulino?',
        answer: 'Eulino läuft auf iPhone und iPad. Die Android-Version folgt in Kürze.',
      },
      {
        id: 'age',
        question: 'Für welches Alter ist Eulino gedacht?',
        answer:
          'Im Fokus von Eulino stehen Kinder von 6 bis 10 Jahren. Du richtest die App ein und nutzt sie gemeinsam mit deinem Kind. Bei der Einrichtung gibst du das Alter deines Kindes an – einstellbar von 4 bis 18 Jahren –, und Elly erklärt so, wie es zum Alter passt.',
      },
      {
        id: 'cost',
        question: 'Was kostet Eulino?',
        answer:
          'Eulino selbst ist kostenlos. Eulino nutzt Gemini von Google über deinen eigenen API-Key, deshalb gelten Googles Bedingungen für deinen Schlüssel. Google AI Studio zeigt dir, ob dein Projekt das kostenlose oder ein bezahltes Kontingent nutzt. Im kostenlosen Kontingent darf Google die Daten nutzen, um seine Produkte zu verbessern; im Europäischen Wirtschaftsraum, in der Schweiz und im Vereinigten Königreich gelten die strengeren Regeln des bezahlten Kontingents.',
      },
    ],
  },
  download: {
    title: 'Lade Eulino herunter',
    text: 'Eulino gibt es im App Store. Die Android-Version folgt in Kürze.',
    badgeAlt: 'Laden im App Store',
  },
}

const en: LandingCopy = {
  meta: {
    title: 'Eulino – Learning with Elly',
    description:
      'Eulino is the learning app in which children talk with Elly, the clever owl, ask questions and discover new things.',
  },
  hero: {
    title: 'Learning with Elly.',
    lead: 'Eulino is the learning app in which children talk with Elly, the clever owl, ask questions and discover new things. No typing, at their own pace.',
    primaryCta: 'Get the app',
    secondaryCta: 'How it works',
    tagsLabel: 'What makes Eulino special',
    tags: [
      { id: 'voice', label: 'Talk instead of type' },
      { id: 'pictures', label: 'With pictures' },
      { id: 'owl-kid', label: 'Your own owl kid' },
    ],
    previewLabel: 'Preview of the app',
  },
  screens: {
    start:
      'Start screen: Elly and the owl kid on a branch in the forest, below them the “Lesson” sign',
    lesson: 'Lesson: Elly explains, the owl kid listens',
    'lesson-picture': 'Lesson with a picture: Elly shows what a volcano looks like inside',
  },
  steps: {
    eyebrow: 'How it works',
    title: 'Tap, listen, join in',
    lead: 'Three steps, and your child learns with Elly. No keyboard, no long menus.',
    items: [
      {
        id: 'sign',
        title: 'Tap the sign',
        text: 'Your child taps the “Lesson” sign, and the conversation with Elly begins.',
      },
      {
        id: 'talk',
        title: 'Elly explains, you talk',
        text: 'Elly tells. Your child listens, answers out loud and asks when something is unclear.',
      },
      {
        id: 'grow',
        title: 'The owl kid grows',
        text: 'Every finished lesson counts: a chick hatches from the egg and grows into a young owl and finally an owl.',
      },
    ],
  },
  lesson: {
    eyebrow: 'Lesson',
    title: 'Elly explains, your child listens',
    text: 'In a lesson, Elly guides your child through a topic. When it helps, she shows a picture. Your child simply answers by voice.',
    checks: [
      'Pick a topic, and Elly explains it step by step',
      'Pictures on the topic when they help to understand',
      'Pause and go on whenever it suits you',
    ],
    previewLabel: 'Preview of a lesson',
  },
  owlKid: {
    eyebrow: 'Owl kid',
    title: 'What will hatch?',
    text: 'When Eulino is set up, your child gets an egg and picks one of four names for their owl – the name decides what it looks like. After the first finished lesson the chick hatches, and with more lessons it grows into a young owl and an owl.',
    eggLabel: 'An egg with cracks on a branch',
    namesLabel: 'Four names to choose from',
    characters: [
      {
        key: 'lotta',
        name: 'Lotta, the curious one',
        text: "Bright, loves puzzles. She's always looking for the next puzzle.",
      },
      {
        key: 'ronja',
        name: 'Ronja, the brave one',
        text: "Adventurous, never gives up. If something doesn't work, she tries again right away.",
      },
      {
        key: 'fini',
        name: 'Fini, the cheeky one',
        text: "Clever, loves a joke. With her, there's lots to laugh about while learning.",
      },
      {
        key: 'mina',
        name: 'Mina, the thoughtful one',
        text: 'Calm, learns without any rush. With her, your child learns in peace and quiet.',
      },
    ],
  },
  parents: {
    eyebrow: 'For parents',
    title: 'You stay in control',
    lead: 'Eulino adapts to your child and to you.',
    cards: [
      {
        id: 'age',
        title: 'Adjustable age',
        text: "Eulino is made above all for children aged 6 to 10. Set your child's age (4 to 18) so that Elly explains in a way that fits. You can change it in the settings at any time.",
      },
      {
        id: 'key',
        title: 'Your own key',
        text: "During setup you create your own Gemini API key in Google AI Studio. Eulino only uses this key, and Google's terms for your key apply.",
      },
      {
        id: 'privacy',
        title: 'Privacy',
        text: "During a lesson, your child's voice is streamed to Google's Gemini Live API. History, API key and settings stay on your device. No advertising, no analytics, no account.",
      },
    ],
    privacyLink: 'Read the privacy notice',
  },
  faq: {
    eyebrow: 'FAQ',
    title: 'Good to know',
    items: [
      {
        id: 'where',
        question: 'Where can I get Eulino?',
        answer:
          'Eulino is available on the App Store. The Android version is coming soon to Google Play.',
      },
      {
        id: 'devices',
        question: 'Which devices does Eulino run on?',
        answer: 'Eulino runs on iPhone and iPad. The Android version follows soon.',
      },
      {
        id: 'age',
        question: 'What age is Eulino for?',
        answer:
          "Eulino focuses on children aged 6 to 10. You set up the app and use it together with your child. During setup you enter your child's age – anything from 4 to 18 – and Elly explains in a way that fits that age.",
      },
      {
        id: 'cost',
        question: 'What does Eulino cost?',
        answer:
          "Eulino itself is free. Eulino uses Google's Gemini with your own API key, so Google's terms for your key apply. Google AI Studio shows you whether your project is on the free tier or a paid tier. On the free tier, Google may use the data to improve its products; in the European Economic Area, Switzerland and the United Kingdom, the stricter rules of the paid tier apply.",
      },
    ],
  },
  download: {
    title: 'Download Eulino',
    text: 'Eulino is available on the App Store. The Android version follows soon.',
    badgeAlt: 'Download on the App Store',
  },
}

export const landingCopy: LandingCopyByLocale = { de, en }
