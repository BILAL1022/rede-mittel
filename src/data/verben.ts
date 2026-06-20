export interface VerbPrepositionItem {
  verb: string;
  preposition: string;
  case: "Akkusativ" | "Dativ";
  meaningAr: string;
  exampleDe: string;
  exampleAr: string;
  difficulty: string;
}

export const verbenPrepositionenData: VerbPrepositionItem[] = [
  {
    verb: "abhängen",
    preposition: "von",
    case: "Dativ",
    meaningAr: "يتوقف على / يعتمد على",
    exampleDe: "Unsere Entscheidung hängt vom Einverständnis des Chefs ab.",
    exampleAr: "قرارتنا تعتمد وتتوقف على موافقة رئيس العمل.",
    difficulty: "B2"
  },
  {
    verb: "sich befassen",
    preposition: "mit",
    case: "Dativ",
    meaningAr: "ينشغل بـ / يدرس / يتعامل مع موضوع",
    exampleDe: "Die Bundesregierung muss sich dringend mit der Altersarmut befassen.",
    exampleAr: "يتعين على الحكومة الفيدرالية التعامل بشكل عاجل مع مشكلة فقر كبار السن.",
    difficulty: "B2-Hoch"
  },
  {
    verb: "beitragen",
    preposition: "zu",
    case: "Dativ",
    meaningAr: "يساهم في / يشارك في تحقيق شيء",
    exampleDe: "Jeder Bürger kann aktiv zum Umweltschutz beitragen.",
    exampleAr: "يمكن لكل مواطن المساهمة بنشاط في حماية البيئة.",
    difficulty: "B2"
  },
  {
    verb: "sich bewerben",
    preposition: "um",
    case: "Akkusativ",
    meaningAr: "يقدم طلباً للحصول على (وظيفة/منصب)",
    exampleDe: "Er hat sich erfolgreich um die offene Stelle als Projektingenieur beworben.",
    exampleAr: "لقد تقدم بطلب ناجح للحصول على الوظيفة الشاغرة كمهندس مشاريع.",
    difficulty: "B2"
  },
  {
    verb: "sich eignen",
    preposition: "für",
    case: "Akkusativ",
    meaningAr: "يصلح لـ / يناسب للقيام بـ",
    exampleDe: "Diese modernen Tablets eignen sich hervorragend für den Unterricht.",
    exampleAr: "تصلح هذه الأجهزة اللوحية الحديثة بشكل ممتاز للاستخدام في الحصص التعليمية.",
    difficulty: "B2"
  },
  {
    verb: "sich engagieren",
    preposition: "für",
    case: "Akkusativ",
    meaningAr: "يلتزم بـ / ينشط بقوة لصالح قضية",
    exampleDe: "Unsere Organisation engagiert sich leidenschaftlich für die Menschenrechte.",
    exampleAr: "تنشط منظمتنا بشغف كبير وتلتزم بالدفاع عن حقوق الإنسان.",
    difficulty: "B2-Hoch"
  },
  {
    verb: "sich entscheiden",
    preposition: "für",
    case: "Akkusativ",
    meaningAr: "يقرر اختيار / ينحاز لصالح",
    exampleDe: "Nach langer Überlegung habe ich mich für das Studium der Informatik entschieden.",
    exampleAr: "بعد تفكير طويل، قررت اختيار دراسة تخصص علوم الحاسوب (المعلوماتية).",
    difficulty: "B2"
  },
  {
    verb: "sich erholen",
    preposition: "von",
    case: "Dativ",
    meaningAr: "يتعافى من / يسترد نشاطه بعد أو من",
    exampleDe: "Der Patient erholt sich nur langsam von der komplizierten Operation.",
    exampleAr: "يتعافى المريض ببطء شديد من العملية الجراحية المعقدة.",
    difficulty: "B2"
  },
  {
    verb: "sich herantasten",
    preposition: "an",
    case: "Akkusativ",
    meaningAr: "يقترب بحذر من موضوع أو مشكلة للتجربة",
    exampleDe: "Wir müssen uns langsam an diese schwierige mathematische Aufgabe herantasten.",
    exampleAr: "يجب علينا الاقتراب ببطء وحذر من هذه المسألة الرياضية الصعبة لمحاولة حلها.",
    difficulty: "Pro"
  },
  {
    verb: "reagieren",
    preposition: "auf",
    case: "Akkusativ",
    meaningAr: "يستجيب لـ / يبدي رد فعل اتجاه",
    exampleDe: "Der Aktienmarkt hat empfindlich auf die politischen Unruhen reagiert.",
    exampleAr: "استجاب سوق الأسهم بحساسية بالغة تجاه الاضطرابات السياسية الأخيرة.",
    difficulty: "B2"
  },
  {
    verb: "verfügen",
    preposition: "über",
    case: "Akkusativ",
    meaningAr: "يمتلك / يتوفر تحت تصرفه وتدبيره",
    exampleDe: "Ein Bewerber für diese Stelle sollte über exzellente Deutschkenntnisse verfügen.",
    exampleAr: "ينبغي أن يمتلك المتقدم لهذه الوظيفة مهارات ممتازة في اللغة الألمانية.",
    difficulty: "B2-Hoch"
  },
  {
    verb: "zweifeln",
    preposition: "an",
    case: "Dativ",
    meaningAr: "يشكك في / يسكنه الارتياب بخصوص",
    exampleDe: "Ich zweifle stark an der Ehrlichkeit seiner Absichten.",
    exampleAr: "أنا أشكك بقوة في صدق نواياه المعروضة.",
    difficulty: "B2"
  },
  {
    verb: "warnen",
    preposition: "vor",
    case: "Dativ",
    meaningAr: "يحذر من خطر أو عاقبة",
    exampleDe: "Der Wetterdienst warnt die Bevölkerung nachdrücklich vor schweren Orkanen.",
    exampleAr: "مصلحة الأرصاد الجوية تحذر السكان بشدة من الأعاصير العاتية القادمة.",
    difficulty: "B2"
  }
];
