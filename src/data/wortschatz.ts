export interface WortschatzItem {
  word: string;
  partOfSpeech: "Substantiv" | "Verb" | "Adjektiv" | "Nomen-Verb" | "Idiom";
  translationAr: string;
  exampleDe: string;
  exampleAr: string;
  synonyms: string[];
  theme: "Arbeit" | "Gesundheit" | "Umwelt" | "Digitalisierung" | "AllgemeinB2";
}

export const wortschatzData: WortschatzItem[] = [
  {
    word: "die Erwerbstätigkeit",
    partOfSpeech: "Substantiv",
    translationAr: "العمل المهني المدفوع / النشاط الاقتصادي",
    exampleDe: "Die Zahl der Personen in Erwerbstätigkeit hat einen neuen Höchststand erreicht.",
    exampleAr: "سجل عدد الأشخاص النشطين في العمل المهني مستوى قياسياً جديداً.",
    synonyms: ["die Berufstätigkeit", "die Beschäftigung", "die Arbeit"],
    theme: "Arbeit"
  },
  {
    word: "beeinträchtigen",
    partOfSpeech: "Verb",
    translationAr: "يضر / يؤثر سلباً على",
    exampleDe: "Schlafmangel kann die Konzentrationsfähigkeit im Alltag stark beeinträchtigen.",
    exampleAr: "يمكن أن يؤثر نقص النوم سلباً وبقوة على القدرة على التركيز في الحياة اليومية.",
    synonyms: ["schaden", "negativ beeinflussen", "schwächen"],
    theme: "Gesundheit"
  },
  {
    word: "gravierend",
    partOfSpeech: "Adjektiv",
    translationAr: "خطير / فادح / جسيم",
    exampleDe: "Der Klimawandel hat gravierende Auswirkungen auf die empfindliche Landwirtschaft.",
    exampleAr: "تغير المناخ له تداعيات خطيرة وجسيمة على قطاع الزراعة الحساس.",
    synonyms: ["schwerwiegend", "ernsthaft", "drastisch"],
    theme: "Umwelt"
  },
  {
    word: "die Digitalisierung",
    partOfSpeech: "Substantiv",
    translationAr: "التحول الرقمي / الرقمنة",
    exampleDe: "Die Digitalisierung erfordert neue Kompetenzen von den älteren Arbeitnehmern.",
    exampleAr: "يتطلب التحول الرقمي مهارات جديدة من العمال والمنتسبين الأكبر سناً.",
    synonyms: ["der digitale Wandel", "die Computerisierung"],
    theme: "Digitalisierung"
  },
  {
    word: "kompensieren",
    partOfSpeech: "Verb",
    translationAr: "يعوض / يعادل",
    exampleDe: "Unternehmen versuchen, den Fachkräftemangel durch Überstunden zu kompensieren.",
    exampleAr: "تحاول الشركات تعويض النقص في العمالة المؤهلة عن طريق ساعات العمل الإضافية.",
    synonyms: ["ausgleichen", "ersetzen", "wiedergutmachen"],
    theme: "Arbeit"
  },
  {
    word: "die Prävention",
    partOfSpeech: "Substantiv",
    translationAr: "الوقاية / الإجراءات الاحترازية",
    exampleDe: "Im Gesundheitssystem sollte mehr Geld für die Prävention ausgegeben werden.",
    exampleAr: "ينبغي إنفاق المزيد من الأموال في النظام الصحي على الإجراءات الوقائية والاحترازية.",
    synonyms: ["die Vorbeugung", "die Prophylaxe", "der Schutz"],
    theme: "Gesundheit"
  },
  {
    word: "nachhaltig",
    partOfSpeech: "Adjektiv",
    translationAr: "مستدام / ذو أثر ممتد",
    exampleDe: "Wir müssen nachhaltige Lösungen entwickeln, um unsere Ressourcen zu schonen.",
    exampleAr: "يتعين علينا تطوير حلول مستدامة من أجل الحفاظ على مواردنا الطبيعية.",
    synonyms: ["umweltschonend", "langlebig", "zukunftsfähig"],
    theme: "Umwelt"
  },
  {
    word: "gewährleisten",
    partOfSpeech: "Verb",
    translationAr: "يضمن / يكفل",
    exampleDe: "Der Staat muss die Sicherheit aller Bürger im öffentlichen Raum gewährleisten.",
    exampleAr: "يجب على الدولة كفالة وضمان سلامة جميع المواطنين في المرافق العامة.",
    synonyms: ["garantieren", "sicherstellen", "sichern"],
    theme: "AllgemeinB2"
  },
  {
    word: "der Datenschutz",
    partOfSpeech: "Substantiv",
    translationAr: "حماية البيانات الشخصية",
    exampleDe: "Beim Einkaufen im Internet spielt der Datenschutz eine zunehmend wichtige Rolle.",
    exampleAr: "عند التسوق عبر الإنترنت، تلعب حماية البيانات دوراً متزايد الأهمية.",
    synonyms: ["die Informationssicherheit", "die Privatsphäre"],
    theme: "Digitalisierung"
  },
  {
    word: "bewältigen",
    partOfSpeech: "Verb",
    translationAr: "يتغلب على / ينجز / يذلل الصعاب",
    exampleDe: "Mit Fleiß und Ausdauer lässt sich jede schwierige Prüfung erfolgreich bewältigen.",
    exampleAr: "بالاجتهاد والصبر والمثابرة، يمكن التغلب بنجاح على أي امتحان صعب والنجاح فيه.",
    synonyms: ["schaffen", "meistern", "überwinden"],
    theme: "AllgemeinB2"
  },
  {
    word: "profitieren von",
    partOfSpeech: "Verb",
    translationAr: "يستفيد من / يجني أرباحاً أو مكاسب من",
    exampleDe: "Sowohl Arbeitnehmer als auch Arbeitgeber profitieren von flexiblen Arbeitszeiten.",
    exampleAr: "يستفيد كل من الموظفين وأصحاب العمل على حد سواء من أوقات العمل المرنة.",
    synonyms: ["Nutzen ziehen aus", "Vorteile haben"],
    theme: "Arbeit"
  },
  {
    word: "die Relevanz",
    partOfSpeech: "Substantiv",
    translationAr: "الأهمية البالغة / الارتباط الوثيق بالموضوع",
    exampleDe: "Dieses Thema besitzt heutzutage eine enorme gesellschaftliche Relevanz.",
    exampleAr: "يمتلك هذا الموضوع في يومنا هذا أهمية مجتمعية هائلة وارتباطاً وثيقاً بالواقع.",
    synonyms: ["die Wichtigkeit", "die Bedeutung", "die Aktualität"],
    theme: "AllgemeinB2"
  },
  {
    word: "fördern",
    partOfSpeech: "Verb",
    translationAr: "يشجع / يدعم / يطور",
    exampleDe: "Die Regierung möchte umweltfreundliche Technologien finanziell fördern.",
    exampleAr: "ترغب الحكومة في تقديم دعم مالي لتطوير وتشجيع التقنيات الصديقة للبيئة.",
    synonyms: ["unterstützen", "begünstigen", "voranbringen"],
    theme: "Umwelt"
  },
  {
    word: "vernachlässigen",
    partOfSpeech: "Verb",
    translationAr: "يهمل / يغفل عن",
    exampleDe: "Wer nur arbeitet, vernachlässigt oft seine sozialen Kontakte und die Familie.",
    exampleAr: "من يكرس وقته للعمل فقط، غالباً ما يهمل علاقاته الاجتماعية والأسرة.",
    synonyms: ["außer Acht lassen", "missachten", "ignorieren"],
    theme: "AllgemeinB2"
  },
  {
    word: "kontrovers",
    partOfSpeech: "Adjektiv",
    translationAr: "مثير للجدل / مختلف عليه",
    exampleDe: "Über die Einführung von Studiengebühren wurde im Parlament kontrovers diskutiert.",
    exampleAr: "تمت مناقشة إدخال الرسوم الجامعية في البرلمان بشكل أثار العديد من الخلافات والجدل.",
    synonyms: ["umstritten", "streitig", "diskussionswürdig"],
    theme: "AllgemeinB2"
  }
];
