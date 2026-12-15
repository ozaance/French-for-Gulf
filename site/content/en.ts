/**
 * All English text of the home page.
 * Prices are in lib/pricing.ts; text that wraps a price is a small function here.
 *
 * Content rules: no invented testimonials, statistics, qualifications or
 * guarantees; no trial-lesson price; the guarantee text is the brief's, word for word.
 */

export const en = {
  meta: {
    title: "French for Gulf — Private online French coaching",
    description:
      "Personalized 1:1 online French coaching for Gulf learners, professionals, and exam preparation.",
  },
  skip: "Skip to content",
  nav: {
    home: "Home",
    programs: "Programs",
    exams: "Exam Prep",
    about: "About",
    contact: "Contact",
    mainLabel: "Main",
    footerLabel: "Footer",
    logoHomeLabel: "French for Gulf — home",
    logoTopLabel: "French for Gulf — back to top",
    logoAlt: "French for Gulf — learning French simply",
    openMenu: "Open menu",
    closeMenu: "Close menu",
    language: (name: string) => `Language: ${name}`,
    closeLanguageMenu: "Close language menu",
  },
  /** How a euro amount is written in this language (amounts come from lib/pricing.ts). */
  price: (amount: number) => `€${amount}`,
  bookTrial: "Book a Trial Lesson",
  hero: {
    eyebrow: "Private online French coaching",
    titleLine1: "Learn French with",
    titleAccent: "confidence",
    lead: "Personalized 1:1 online French coaching for Gulf learners, professionals, and exam preparation.",
    viewPrograms: "View Programs",
    note: "Online via Zoom or Google Meet",
    imageAlt:
      "A woman at a Parisian balcony table with a laptop and coffee, the Eiffel Tower behind her",
  },
  programs: {
    title: "Our French Programs",
    eyebrow: "Tailored learning journeys for real progress",
    perLesson: (price: string) => `≈ ${price} per lesson`,
    dailyChallenges: "Daily challenges included",
    guaranteeLink: "Progress Guarantee",
    guaranteeApplies: "applies",
    kickstart: {
      tag: "4 weeks",
      name: "Kickstart",
      meta: "4 one-hour lessons",
      // To confirm with the client: the brief's PDF cell is cut off.
      promise: "Learn your first words in French.",
      imageAlt: "A Parisian window framed by pink flowers",
      bookLabel: "Book a trial lesson for Kickstart",
    },
    twelve: {
      tag: "Recommended",
      name: "12-Week Challenge",
      meta: "12 weeks · 12 one-hour lessons",
      promise: "Hold a real 5-minute conversation in French in 12 weeks.",
      imageAlt: "An ornate Parisian street lamp against a cream building",
      bookLabel: "Book a trial lesson for the 12-Week Challenge",
      paymentLabel: "Payment option",
      payFull: "Pay in full",
      paySplit: "2 payments",
      fullSub: "one payment",
      splitSub: (total: string) => `${total} in total`,
    },
    duo: {
      tag: "For two",
      name: "Challenge Duo",
      perPerson: "per person",
      forTwo: "For 2 friends or siblings",
      meta: "12 weeks · 12 one-hour lessons",
      promise: "Same promise as the 12-Week Challenge.",
      imageAlt: "A Parisian café terrace table with a croissant",
      bookLabel: "Book a trial lesson for Challenge Duo",
    },
  },
  guarantee: {
    title: "Our Progress Guarantee",
    tag: "12-week plans",
    // Exact wording from the brief. Do not edit.
    text: "Attend every lesson and complete 90% of the challenges. If you can't hold the conversation at week 12, you get 2 extra weeks of coaching free.",
  },
  exams: {
    title: "Exam Preparation",
    eyebrow: "Prepare for your official French exams with confidence",
    items: {
      delf: { name: "DELF", sub: "A1 to B2, including school and junior" },
      dalf: { name: "DALF", sub: "C1 and C2" },
      tcf: { name: "TCF\n&\nTEF", sub: "Same rates for TCF and TEF" },
    },
    p30: "30 min",
    p60: "1 hour",
    packsToggle: "Packs of 10 sessions",
    pack30: "10 × 30 min",
    pack60: "10 × 1 hour",
    footnote:
      "These rates cover preparation only. Exam registration fees are paid separately at the exam centre.",
  },
  how: {
    title: "How It Works",
    eyebrow: "A simple, flexible process",
    steps: [
      { title: "Choose your program", text: "Select the learning journey that fits your goals." },
      { title: "Book your lesson", text: "Pick a time that works for you and confirm your booking." },
      { title: "Start speaking French", text: "Learn, practice, and build real confidence, step by step." },
    ],
    note: "Every lesson takes place online, on Zoom or Google Meet.",
  },
  approach: {
    eyebrow: "Our approach",
    title: "Personalized French coaching for Gulf learners",
    lead: "Personalized, goal-oriented French coaching designed for Gulf learners and busy professionals. Build real language skills, prepare for official exams, and use French with confidence in studies, work, and travel.",
    imageAlt: "Hydrangeas, French books and a cup of coffee on a marble table",
    pillars: {
      private: { title: "Private 1:1 lessons", text: "Every lesson is one-to-one, shaped around your goals." },
      daily: { title: "Daily challenges", text: "Included in every program, to keep French part of your day." },
      goal: { title: "A clear goal", text: "From your first words to a real 5-minute conversation." },
      beyond: {
        title: "Beyond conversation",
        text: "School support, official exam preparation and coaching for executives.",
      },
    },
  },
  cta: {
    titleLine1: "Ready to speak French",
    titleAccent: "with confidence?",
    text: "Book a trial lesson and discover a personalized learning experience with French for Gulf.",
  },
  footer: {
    instagramLabel: "French for Gulf on Instagram",
    copyright: "© French for Gulf. All rights reserved.",
  },
  booking: {
    eyebrow: "Trial lesson",
    title: "Book a Trial Lesson",
    lead: "Tell us a little about you and the program you have in mind.",
    nameLabel: "Full name",
    namePlaceholder: "Your name",
    emailLabel: "Email",
    emailPlaceholder: "you@example.com",
    programLabel: "Program",
    programs: {
      kickstart: "Kickstart",
      twelve: "12-Week Challenge",
      duo: "Challenge Duo",
      exam: "Exam preparation",
      unsure: "Not sure yet",
    },
    whenLabel: "Preferred days and times",
    whenPlaceholder: "e.g. weekday evenings, Gulf time",
    submit: "Request my trial lesson",
    protoNote:
      "Prototype only: this form does not send anything. The booking method (calendar, WhatsApp or email) is still to be confirmed.",
    closeLabel: "Close",
    backdropLabel: "Close booking form",
    doneTitle: "Merci — thank you",
    doneLead: "This is where the confirmation message will appear once booking is connected.",
    doneNote: "Prototype only: nothing was sent.",
    doneClose: "Close",
  },
};

export type Content = typeof en;
