import type { Content } from "./en";

/**
 * Texte français de la page d'accueil (traduit de content/en.ts).
 * Les prix viennent de lib/pricing.ts. Espaces insécables ( ) avant « ? », « : », « € » et « % ».
 * À faire relire par la cliente avant la mise en ligne.
 */
export const fr: Content = {
  meta: {
    title: "French for Gulf — Coaching de français privé en ligne",
    description:
      "Un coaching de français personnalisé en 1:1, en ligne, pour les apprenants du Golfe, les professionnels et la préparation aux examens.",
  },
  skip: "Aller au contenu",
  nav: {
    home: "Accueil",
    programs: "Programmes",
    exams: "Examens",
    about: "À propos",
    contact: "Contact",
    mainLabel: "Navigation principale",
    footerLabel: "Pied de page",
    logoHomeLabel: "French for Gulf — accueil",
    logoTopLabel: "French for Gulf — retour en haut",
    logoAlt: "French for Gulf — learning French simply",
    openMenu: "Ouvrir le menu",
    closeMenu: "Fermer le menu",
    language: (name: string) => `Langue : ${name}`,
    closeLanguageMenu: "Fermer le menu des langues",
  },
  price: (amount: number) => `${amount} €`,
  bookTrial: "Réserver un cours d'essai",
  hero: {
    eyebrow: "Coaching de français privé en ligne",
    titleLine1: "Apprenez le français avec",
    titleAccent: "confiance",
    lead: "Un coaching de français personnalisé en 1:1, en ligne, pour les apprenants du Golfe, les professionnels et la préparation aux examens.",
    viewPrograms: "Voir les programmes",
    note: "En ligne via Zoom ou Google Meet",
    imageAlt:
      "Une femme à une table de balcon parisien avec un ordinateur portable et un café, la tour Eiffel derrière elle",
  },
  programs: {
    title: "Nos programmes de français",
    eyebrow: "Des parcours sur mesure pour de vrais progrès",
    perLesson: (price: string) => `≈ ${price} par leçon`,
    dailyChallenges: "Défis quotidiens inclus",
    guaranteeLink: "Garantie de progrès",
    guaranteeApplies: "incluse",
    kickstart: {
      tag: "4 semaines",
      name: "Kickstart",
      meta: "4 leçons d'une heure",
      promise: "Apprenez vos premiers mots en français.",
      imageAlt: "Une fenêtre parisienne encadrée de fleurs roses",
      bookLabel: "Réserver un cours d'essai pour Kickstart",
    },
    twelve: {
      tag: "Recommandé",
      name: "Challenge 12 semaines",
      meta: "12 semaines · 12 leçons d'une heure",
      promise: "Tenez une vraie conversation de 5 minutes en français en 12 semaines.",
      imageAlt: "Un réverbère parisien ouvragé devant une façade crème",
      bookLabel: "Réserver un cours d'essai pour le Challenge 12 semaines",
      paymentLabel: "Mode de paiement",
      payFull: "En une fois",
      paySplit: "En 2 fois",
      fullSub: "paiement unique",
      splitSub: (total: string) => `${total} au total`,
    },
    duo: {
      tag: "À deux",
      name: "Challenge Duo",
      perPerson: "par personne",
      forTwo: "Pour 2 amis, frères ou sœurs",
      meta: "12 semaines · 12 leçons d'une heure",
      promise: "La même promesse que le Challenge 12 semaines.",
      imageAlt: "Une table de terrasse de café parisien avec un croissant",
      bookLabel: "Réserver un cours d'essai pour le Challenge Duo",
    },
  },
  guarantee: {
    title: "Notre garantie de progrès",
    tag: "Formules 12 semaines",
    // Traduction fidèle du texte du brief.
    text: "Assistez à toutes les leçons et réalisez 90 % des défis. Si vous ne parvenez pas à tenir la conversation à la semaine 12, vous bénéficiez de 2 semaines de coaching supplémentaires offertes.",
  },
  exams: {
    title: "Préparation aux examens",
    eyebrow: "Préparez vos examens officiels de français en toute confiance",
    items: {
      delf: { name: "DELF", sub: "Du A1 au B2, y compris versions scolaire et junior" },
      dalf: { name: "DALF", sub: "C1 et C2" },
      tcf: { name: "TCF\n&\nTEF", sub: "Mêmes tarifs pour le TCF et le TEF" },
    },
    p30: "30 min",
    p60: "1 heure",
    packsToggle: "Forfaits de 10 séances",
    pack30: "10 × 30 min",
    pack60: "10 × 1 heure",
    footnote:
      "Ces tarifs couvrent uniquement la préparation. Les frais d'inscription à l'examen se règlent séparément auprès du centre d'examen.",
  },
  how: {
    title: "Comment ça marche",
    eyebrow: "Un fonctionnement simple et flexible",
    steps: [
      { title: "Choisissez votre programme", text: "Sélectionnez le parcours qui correspond à vos objectifs." },
      { title: "Réservez votre leçon", text: "Choisissez un créneau qui vous convient et confirmez votre réservation." },
      { title: "Parlez français", text: "Apprenez, pratiquez et prenez confiance, pas à pas." },
    ],
    note: "Toutes les leçons ont lieu en ligne, sur Zoom ou Google Meet.",
  },
  approach: {
    eyebrow: "Notre approche",
    title: "Un coaching de français personnalisé pour les apprenants du Golfe",
    lead: "Un coaching de français personnalisé et orienté objectifs, conçu pour les apprenants du Golfe et les professionnels très occupés. Développez de vraies compétences, préparez les examens officiels et utilisez le français avec assurance dans vos études, au travail et en voyage.",
    imageAlt: "Des hortensias, des livres en français et une tasse de café sur une table en marbre",
    pillars: {
      private: { title: "Cours particuliers 1:1", text: "Chaque leçon est individuelle, construite autour de vos objectifs." },
      daily: { title: "Défis quotidiens", text: "Inclus dans chaque programme, pour que le français fasse partie de votre journée." },
      goal: { title: "Un objectif clair", text: "De vos premiers mots à une vraie conversation de 5 minutes." },
      beyond: {
        title: "Au-delà de la conversation",
        text: "Soutien scolaire, préparation aux examens officiels et coaching pour dirigeants.",
      },
    },
  },
  cta: {
    titleLine1: "Prêt à parler français",
    titleAccent: "avec confiance ?",
    text: "Réservez un cours d'essai et découvrez un apprentissage personnalisé avec French for Gulf.",
  },
  footer: {
    instagramLabel: "French for Gulf sur Instagram",
    copyright: "© French for Gulf. Tous droits réservés.",
  },
  booking: {
    eyebrow: "Cours d'essai",
    title: "Réserver un cours d'essai",
    lead: "Parlez-nous un peu de vous et du programme qui vous intéresse.",
    nameLabel: "Nom complet",
    namePlaceholder: "Votre nom",
    emailLabel: "E-mail",
    emailPlaceholder: "vous@exemple.com",
    programLabel: "Programme",
    programs: {
      kickstart: "Kickstart",
      twelve: "Challenge 12 semaines",
      duo: "Challenge Duo",
      exam: "Préparation aux examens",
      unsure: "Je ne sais pas encore",
    },
    whenLabel: "Jours et horaires souhaités",
    whenPlaceholder: "ex. : en soirée en semaine, heure du Golfe",
    submit: "Demander mon cours d'essai",
    protoNote:
      "Prototype uniquement : ce formulaire n'envoie rien. Le mode de réservation (agenda, WhatsApp ou e-mail) reste à confirmer.",
    closeLabel: "Fermer",
    backdropLabel: "Fermer le formulaire de réservation",
    doneTitle: "Merci !",
    doneLead: "Le message de confirmation s'affichera ici une fois la réservation connectée.",
    doneNote: "Prototype uniquement : rien n'a été envoyé.",
    doneClose: "Fermer",
  },
};
