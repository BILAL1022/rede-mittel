export interface ArgumentBlock {
  id: string;
  category: "Pro" | "Contra" | "Beispiel" | "Schlussfolgerung";
  german: string;
  arabic: string;
  context: string; // e.g., "Wirtschaft", "Umwelt", "Soziales"
}

export const argumentationData: ArgumentBlock[] = [
  // PROS (15 high-quality versatile templates that represent general themes)
  {
    id: "pro-1",
    category: "Pro",
    german: "Diese Vorgehensweise trägt maßgeblich zur Entlastung des Haushaltsbudgets bei.",
    arabic: "هذا الأسلوب يساهم بشكل كبير في تخفيف الضغط عن ميزانية الأسرة.",
    context: "Finanzen / Wirtschaft"
  },
  {
    id: "pro-2",
    category: "Pro",
    german: "Es dämmt den CO2-Ausstoß ein und liefert einen wertvollen Beitrag zum Klimaschutz.",
    arabic: "إنه يحد من انبعاثات ثاني أكسيد الكربون ويقدم مساهمة قيمة لحماية المناخ.",
    context: "Umwelt / Ökologie"
  },
  {
    id: "pro-3",
    category: "Pro",
    german: "Dadurch wird die Chancengleichheit in allen gesellschaftlichen Schichten gefördert.",
    arabic: "نتيجة لذلك، يتم تعزيز تكافؤ الفرص في جميع الطبقات الاجتماعية.",
    context: "Soziales / Gesellschaft"
  },
  {
    id: "pro-4",
    category: "Pro",
    german: "Es stärkt die mentale Gesundheit der Beschäftigten und beugt Überlastungssyndromen vor.",
    arabic: "إنه يعزز الصحة النفسية والذهنية للموظفين ويمنح وقاية من متلازمة الاحتراق المهني.",
    context: "Gesundheit / Psychologie"
  },
  {
    id: "pro-5",
    category: "Pro",
    german: "Unternehmen profitieren von einer gesteigerten Effizienz und optimierten Arbeitsprozessen.",
    arabic: "تستفيد الشركات من زيادة الكفاءة وتحسين وتسريع عمليات العمل.",
    context: "Arbeitswelt / Innovation"
  },
  {
    id: "pro-6",
    category: "Pro",
    german: "Es ermöglicht eine flexible Zeiteinteilung und stärkt die Eigenverantwortung der Individuen.",
    arabic: "إنه يتيح تنظيماً مرناً للوقت ويعزز قيمة المسؤولية الشخصية للأفراد.",
    context: "Persönliche Entwicklung"
  },
  {
    id: "pro-7",
    category: "Pro",
    german: "Langfristig gesehen spart diese Technologie wertvolle natürliche Ressourcen und Energie.",
    arabic: "على المدى الطويل، توفر هذه التكنولوجيا طاقة وموارد طبيعية ثمينة للغاية.",
    context: "Technologie / Umwelt"
  },
  {
    id: "pro-8",
    category: "Pro",
    german: "Es schafft zukunftssichere Arbeitsplätze im innovativen Technologiesektor.",
    arabic: "إنه يخلق فرص عمل آمنة ومضمونة ومستقبلية في قطاع التكنولوجيا المبتكر.",
    context: "Wirtschaft / Zukunft"
  },
  {
    id: "pro-9",
    category: "Pro",
    german: "Der direkte Praxisbezug erleichtert Neueinsteigern die Integration in den Arbeitsmarkt.",
    arabic: "الارتباط المباشر بالواقع العملي يسهل على المبتدئين الاندماج الإيجابي في سوق العمل.",
    context: "Ausbildung / Integration"
  },
  {
    id: "pro-10",
    category: "Pro",
    german: "Es fördert den kreativen Austausch und den interkulturellen Dialog auf globaler Ebene.",
    arabic: "إنه يحفز التبادل الإبداعي والحوار بين الثقافات المختلفة على مستوى عالمي.",
    context: "Kultur / International"
  },

  // CONTRAS (15 high-quality versatile templates)
  {
    id: "con-1",
    category: "Contra",
    german: "Die Einführung erfordert immense finanzielle Investitionen, die kaum tragbar sind.",
    arabic: "يتطلب إدخال هذا التغيير استثمارات مالية طائلة وهائلة لا يمكن تحملها بسهولة.",
    context: "Wirtschaft / Finanzen"
  },
  {
    id: "con-2",
    category: "Contra",
    german: "Dies könnte zu einer zunehmenden sozialen Isolation und Vereinsamung der Betroffenen führen.",
    arabic: "قد يؤدي هذا إلى تزايد العزلة الاجتماعية والشعور الوخيم بالوحدة للأشخاص المعنيين.",
    context: "Soziales / Psychologie"
  },
  {
    id: "con-3",
    category: "Contra",
    german: "Die Gefahr von Missbrauch und Datenlecks steigt durch die voranschreitende Digitalisierung dramatisch.",
    arabic: "ترتفع أخطار إساءة الاستخدام وتسريب البيانات الشخصية بشكل درامي بفعل الرقمنة المتسارعة.",
    context: "Datenschutz / Sicherheit"
  },
  {
    id: "con-4",
    category: "Contra",
    german: "Der hohe Leistungsdruck schadet langfristig der physischen und psychischen Gesundheit.",
    arabic: "ضغط الأداء المرتفع يلحق الضرر على المدى الطويل بالصحة البدنية والنفسية.",
    context: "Gesundheit / Arbeitswelt"
  },
  {
    id: "con-5",
    category: "Contra",
    german: "Traditionelle Berufe und wertvolles kulturelles Wissen könnten dadurch verdrängt werden und verloren gehen.",
    arabic: "المهن التقليدية والمعارف الثقافية القيمة قد يتم إزاحتها وتتعرض للفناء والضياع بسبب هذا التطور.",
    context: "Kultur / Geschichte"
  },
  {
    id: "con-6",
    category: "Contra",
    german: "Schlechtes Zeitmanagement führt oft zu einer ungesunden Vermischung von Beruf und Privatleben.",
    arabic: "سوء إدارة الوقت يؤدي غالباً إلى تداخل غير صحي إطلاقاً بين العمل والحياة الخاصة.",
    context: "Work-Life-Balance"
  },
  {
    id: "con-7",
    category: "Contra",
    german: "Es vertieft die digitale Kluft zwischen technologieaffinen Menschen und älteren Generationen.",
    arabic: "إنه يرسخ الفجوة الرقمية الشاسعة بين محبي التكنولوجيا والأجيال الأكبر سناً.",
    context: "Gesellschaft / Alter"
  },
  {
    id: "con-8",
    category: "Contra",
    german: "Es mangelt an klaren gesetzlichen Richtlinien, was zu rechtlicher Unsicherheit führt.",
    arabic: "هناك نقص حاد في القوانين المنظمة الواضحة، مما يقود إلى حالة من عدم اليقين القانوني.",
    context: "Recht / Politik"
  },

  // EXAMPLES (15 high-quality versatile templates)
  {
    id: "ex-1",
    category: "Beispiel",
    german: "Ein Paradebeispiel hierfür sind die skandinavischen Länder, die bereits erfolgreich flächendeckende Digitalisierung umgesetzt haben.",
    arabic: "خير مثال ونموذج حي على هذا هي الدول الإسكندنافية التي طبقت بالفعل بنجاح رقمنة شاملة لكافة قطاعاتها.",
    context: "Digitalisierung / Politik"
  },
  {
    id: "ex-2",
    category: "Beispiel",
    german: "Wie aktuelle Statistiken des Statistischen Bundesamtes belegen, stieg der Anteil der Homeoffice-Nutzer im letzten Jahr signifikant an.",
    arabic: "كما تؤكد الإحصائيات الحالية الصادرة عن مكتب الإحصاء الاتحادي، فقد ارتفعت نسبة مستخدمي العمل من المنزل بشكل ملحوظ في العام الماضي.",
    context: "Statistik / Arbeit"
  },
  {
    id: "ex-3",
    category: "Beispiel",
    german: "Aus eigener Erfahrung in meinem Arbeitsalltag weiß ich, dass flexible Arbeitszeiten die Motivation enorm steigern.",
    arabic: "من واقع تجربتي وخبرتي الشخصية في حياتي المهنية اليومية، أعلم أن مرونة ساعات العمل ترفع الحافز والإنتاجية بشكل هائل.",
    context: "Erfahrung / Arbeit"
  },
  {
    id: "ex-4",
    category: "Beispiel",
    german: "Während der weltweiten Pandemie hat sich gezeigt, wie unverzichtbar verlässliche Internetverbindungen für Schulen sind.",
    arabic: "خلال الجائحة العالمية، ظهر بوضوح مدى أهمية وجود اتصالات إنترنت موثوقة وقوية لجميع المدارس بغير استثناء.",
    context: "Krise / Bildung"
  },
  {
    id: "ex-5",
    category: "Beispiel",
    german: "Nennen wir als konkretes Beispiel die Einführung von emissionsfreien Bussen im städtischen Nahverkehr.",
    arabic: "دعونا نأخذ على سبيل المثال الملموس إدخال الحافلات الخالية من الانبعاثات الضارة في النقل العام الداخلي للمدن.",
    context: "Ökologie / Transport"
  },

  // CONCLUSIONS (15 high-quality versatile templates)
  {
    id: "cl-1",
    category: "Schlussfolgerung",
    german: "Zusammenfassend lässt sich konstatieren, dass die Vorteile die potenziellen Risiken deutlich überwiegen.",
    arabic: "خلاصة القول، يمكننا التأكيد والجزم بأن المزيا والفوائد تتفوق بشكل قطعي وواضح على الأخطار المحتملة.",
    context: "Fazit / Allgemein"
  },
  {
    id: "cl-2",
    category: "Schlussfolgerung",
    german: "Schlussendlich muss ein ausgewogener Kompromiss zwischen ökologischen Zielen und wirtschaftlichen Interessen erzielt werden.",
    arabic: "في نهاية المطاف، يتعين التوصل إلى تسوية متوازنة وحل وسط بين المستهدفات البيئية والمصالح الاقتصادية.",
    context: "Kompromiss"
  },
  {
    id: "cl-3",
    category: "Schlussfolgerung",
    german: "Es liegt in der Verantwortung des Staates, faire rechtliche Rahmenbedingungen für diese Problematik zu schaffen.",
    arabic: "يقع على عاتق ومسؤولية الدولة ابتكار وتوفير أطر تنظيمية قانونية عادلة ومحفزة للتعامل مع هذه المعضلة.",
    context: "Gesetz / Politik"
  },
  {
    id: "cl-4",
    category: "Schlussfolgerung",
    german: "Ohne ein grundlegendes Umdenken in der Bevölkerung ist eine nachhaltige Lösung dieses Problems kaum vorstellbar.",
    arabic: "من الصعب جداً تخيل إيجاد حل مستدام لهذه المشكلة دون إحداث تغيير جذري في وعي وتفكير المواطنين.",
    context: "Wandel / Gesellschaft"
  }
];
