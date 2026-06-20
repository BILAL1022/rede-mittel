export interface Flashcard {
  id: string;
  front: string; // German
  back: string;  // Arabic
  extra?: string; // Example or helpful hint
  category: "Redemittel" | "Wortschatz" | "Nomen-Verb" | "Präpositionen";
}

export const flashcardsData: Flashcard[] = [
  // Redemittel
  {
    id: "fc-rm-1",
    front: "Meines Erachtens...",
    back: "في تقديري / من وجهة نظري...",
    extra: "Beispiel: Meines Erachtens ist dieses Gesetz absolut sinnvoll.",
    category: "Redemittel"
  },
  {
    id: "fc-rm-2",
    front: "Ich bin der festen Überzeugung, dass...",
    back: "أنا على قناعة راسخة بأن...",
    extra: "Beispiel: Ich bin der festen Überzeugung, dass Bildung umsonst sein sollte.",
    category: "Redemittel"
  },
  {
    id: "fc-rm-3",
    front: "Da stimme ich Ihnen vollkommen zu.",
    back: "أنا أوافقك الرأي تماماً في هذا الصدد.",
    extra: "Ein eleganter Satz für die mündliche Prüfung.",
    category: "Redemittel"
  },
  {
    id: "fc-rm-4",
    front: "Das deckt sich genau mit meinen eigenen Erfahrungen.",
    back: "هذا يتطابق تماماً مع تجاربي وخبراتي الخاصة.",
    extra: "Sehr gut, um auf Beispielen im echten Leben aufzubauen.",
    category: "Redemittel"
  },
  {
    id: "fc-rm-5",
    front: "Zusammenfassend lässt sich sagen, dass...",
    back: "خلاصة القول، يمكننا التعبير عن الأمر بأن...",
    extra: "Beispiel: Zusammenfassend lässt sich sagen, dass E-Learning die Zukunft ist.",
    category: "Redemittel"
  },

  // Wortschatz
  {
    id: "fc-ws-1",
    front: "die Erwerbstätigkeit",
    back: "العمل المهني المدfوع / النشاط الاقتصادي",
    extra: "Synonym: die Berufstätigkeit",
    category: "Wortschatz"
  },
  {
    id: "fc-ws-2",
    front: "beeinträchtigen",
    back: "يضر بـ / يؤثر سلباً على",
    extra: "Beispiel: Stress kann die Gesundheit stark beeinträchtigen.",
    category: "Wortschatz"
  },
  {
    id: "fc-ws-3",
    front: "gravierend",
    back: "خطير للغاية / فادح / جسيم",
    extra: "Synonym: schwerwiegend",
    category: "Wortschatz"
  },
  {
    id: "fc-ws-4",
    front: "nachhaltig",
    back: "مستدام / صديق للبيئة وذو أثر ممتد",
    extra: "Beispiel: Wir brauchen eine nachhaltige Energieversorgung.",
    category: "Wortschatz"
  },
  {
    id: "fc-ws-5",
    front: "gewährleisten",
    back: "يضمن / يكفل",
    extra: "Beispiel: Der Staat muss die Sicherheit gewährleisten.",
    category: "Wortschatz"
  },

  // Nomen-Verb
  {
    id: "fc-nv-1",
    front: "in Betracht ziehen",
    back: "يأخذ بعين الاعتبار والتحليل",
    extra: "(= nachdenken über / berücksichtigen)",
    category: "Nomen-Verb"
  },
  {
    id: "fc-nv-2",
    front: "Maßnahmen ergreifen",
    back: "يتخذ إجراءات / تدابير للحل",
    extra: "(= handeln / etwas tun)",
    category: "Nomen-Verb"
  },
  {
    id: "fc-nv-3",
    front: "eine Entscheidung treffen",
    back: "يتخذ قراراً",
    extra: "(= sich entscheiden)",
    category: "Nomen-Verb"
  },
  {
    id: "fc-nv-4",
    front: "zur Verfügung stellen",
    back: "يضع شيئاً ما تحت تصرف الآخرين لإمكانية استخدامه",
    extra: "(= anbieten)",
    category: "Nomen-Verb"
  },
  {
    id: "fc-nv-5",
    front: "unter Beweis stellen",
    back: "يثبت شيئاً ما بالدليل العملي والتطبيقي",
    extra: "(= beweisen / zeigen)",
    category: "Nomen-Verb"
  },

  // Präpositionen
  {
    id: "fc-pr-1",
    front: "abhängen + ?",
    back: "von + Dativ (يتوقف على)",
    extra: "Beispiel: Unser Erfolg hängt vom Fleiß ab.",
    category: "Präpositionen"
  },
  {
    id: "fc-pr-2",
    front: "sich befassen + ?",
    back: "mit + Dativ (ينشغل بـ / يدرس)",
    extra: "Beispiel: Er befasst sich mit der Erforschung der KI.",
    category: "Präpositionen"
  },
  {
    id: "fc-pr-3",
    front: "beitragen + ?",
    back: "zu + Dativ (يساهم في)",
    extra: "Beispiel: Jeder kann zum Umweltschutz beitragen.",
    category: "Präpositionen"
  },
  {
    id: "fc-pr-4",
    front: "sich bewerben + ?",
    back: "um + Akkusativ (يقدم طلباً للحصول على وظيفة)",
    extra: "Beispiel: Ich bewerbe mich um ein Stipendium.",
    category: "Präpositionen"
  },
  {
    id: "fc-pr-5",
    front: "verfügen + ?",
    back: "über + Akkusativ (يمتلك / يتوفر لديه)",
    extra: "Beispiel: Das Auto verfügt über einen Autopiloten.",
    category: "Präpositionen"
  }
];
