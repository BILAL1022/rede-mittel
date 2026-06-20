export interface GeneralTopic {
  id: string; // e.g. "arbeit"
  titleDe: string; // e.g. "Arbeit und Beruf"
  titleAr: string; // e.g. "العمل والمهنة"
  vocabulary: { wordDe: string; wordAr: string }[];
  phrasesDe: string[];
  pros: { pointDe: string; pointAr: string }[];
  cons: { pointDe: string; pointAr: string }[];
  examQuestions: string[];
  sampleAnswer: {
    question: string;
    answerDe: string;
    answerAr: string;
  };
}

export const topicsData: GeneralTopic[] = [
  {
    id: "arbeit",
    titleDe: "Arbeit im Wandel / Homeoffice",
    titleAr: "العمل والتوظيف / العمل عن بعد",
    vocabulary: [
      { wordDe: "der Fachkräftemangel", wordAr: "النقص في الأيدي العاملة المتخصصة" },
      { wordDe: "die Work-Life-Balance", wordAr: "التوازن بين الحياة المهنية والشخصية" },
      { wordDe: "die Gleitzeit", wordAr: "الدوام المرن / ساعات العمل غير الثابتة" },
      { wordDe: "die Aufstiegsschancen", wordAr: "فرص الترقية والتطور الوظيفي" },
      { wordDe: "der Leistungsdruck", wordAr: "ضغط الأداء والمطالبة بالإنتاجية" }
    ],
    phrasesDe: [
      "Flexible Arbeitszeiten tragen erheblich zur Produktivität bei.",
      "Der Fachkräftemangel zwingt Unternehmen dazu, bessere Bedingungen anzubieten.",
      "Ein gesunder Ausgleich zwischen Arbeit und Freizeit ist unentbehrlich."
    ],
    pros: [
      { pointDe: "Homeoffice spart wertvolle Pendelzeit und schont die Umwelt.", pointAr: "العمل من المنزل يوفر وقتاً ثميناً للذهاب والإياب ويحمي البيئة." },
      { pointDe: "Gleitzeit ermöglicht eine bessere Vereinbarkeit von Familie und Beruf.", pointAr: "الدوام المرن يتيح التوفيق بين رعاية الأسرة والمسؤوليات المهنية بشكل أفضل." }
    ],
    cons: [
      { pointDe: "Die Abgrenzung zwischen Berufsleben und Privatleben verschwimmt im Homeoffice.", pointAr: "تتداخل الحدود الفاصلة بين الحياة المهنية والحياة الخاصة عند العمل من المنزل." },
      { pointDe: "Der Mangel an sozialem Kontakt mit Kollegen kann zu Einsamkeit führen.", pointAr: "النقص في التواصل الاجتماعي المباشر مع الزملاء قد يؤدي إلى العزلة والشعور بالوحدة." }
    ],
    examQuestions: [
      "Sollte Homeoffice gesetzlich verankert werden?",
      "Sind flexible Arbeitszeiten für alle Branchen geeignet?"
    ],
    sampleAnswer: {
      question: "Welche Vor- und Nachteile sehen Sie in der Arbeit im Homeoffice?",
      answerDe: "Meines Erachtens überwiegen die Vorteile des Homeoffices eindeutig. Ein wesentlicher Vorteil ist darin zu sehen, dass Arbeitnehmer viel Zeit einsparen, da der tägliche Arbeitsweg entfällt. Diese Zeit kann für die Familie oder Sport genutzt werden, was die Lebensqualität erhöht. Allerdings darf man die Kehrseite der Medaille nicht vernachlässigen: Es besteht die Gefahr, dass man überstunden macht, weil die Grenze zwischen Arbeit und Privatsphäre verschwimmt. Zusammenfassend lässt sich sagen, dass Homeoffice eine hervorragende Option darstellt, sofern klare Regeln getroffen werden.",
      answerAr: "في تقديري الشخصي، تتفوق مزايا العمل من المنزل بشكل واضح. تكمن الفائدة الجوهرية في توفير الموظفين للكثير من الوقت لعدم وجود حاجة للتنقل اليومي للعمل. هذا الوقت الموفر يمكن استغلاله للعائلة أو ممارسة الرياضة، مما يرفع من جودة الحياة. ومع ذلك، لا ينبغي لنا إهمال الوجه الآخر للعملة: حيث يكمن خطر العمل لساعات إضافية لأن الحدود بين العمل والحياة الخاصة تتلاشى تدريجياً. خلاصة القول، يمثل العمل من المنزل خياراً ممتازاً طالما وضعت قواعد واضحة ومحددة."
    }
  },
  {
    id: "ausbildung",
    titleDe: "Ausbildung und Studium",
    titleAr: "التأهيل المهني مقابل الدراسة الأكاديمية",
    vocabulary: [
      { wordDe: "das duale System", wordAr: "النظام الثنائي (مزيج دراسة نظرية وتدريب عملي)" },
      { wordDe: "die Studiengebühren", wordAr: "الرسوم والمصاريف الدراسية الجامعية" },
      { wordDe: "die Praxisnähe", wordAr: "القرب من الواقع العملي / التطبيقي" },
      { wordDe: "der akademische Grad", wordAr: "الدرجة العلمية أو الأكاديمية" },
      { wordDe: "die Weiterbildung", wordAr: "التعليم المستمر وتطوير المهارات" }
    ],
    phrasesDe: [
      "Eine fundierte Ausbildung bildet das Fundament für eine erfolgreiche Karriere.",
      "Das duale System in Deutschland genießt weltweit ein hohes Ansehen.",
      "Akademiker haben statistisch gesehen geringere Arbeitslosenquoten."
    ],
    pros: [
      { pointDe: "Die Berufsausbildung bietet durch die Praxisnähe einen schnellen Berufseinstieg.", pointAr: "يوفر التأهيل المهني دخولاً سريعاً لسوق العمل بفضل اهتمامه الشديد بالواقع التطبيقي." },
      { pointDe: "Ein Universitätsstudium vermittelt tiefgehendes theoretisches Wissen und ermöglicht höhere Gehälter.", pointAr: "تمنح الدراسة الجامعية معرفة نظرية عميقة وتتيح الحصول على رواتب أعلى مستقبلاً." }
    ],
    cons: [
      { pointDe: "Ein Studium dauert oft sehr lange und ist mit finanziellem Verzicht verbunden.", pointAr: "تستغرق الدراسة الأكاديمية في الغالب وقتاً طويلاً وتقترن بالتنازل المالي والتقشف." },
      { pointDe: "Rein schulische Ausbildungen vermitteln zu oft theoretisches Wissen ohne Praxisbezug.", pointAr: "التدريب المدرسي الخالص ينقل معلومات نظرية فقط دون ارتباط كاف بالواقع العملي." }
    ],
    examQuestions: [
      "Sollte jeder Abiturient studieren oder ist eine Ausbildung sinnvoller?",
      "Wie beurteilen Sie die Digitalisierung in Schulen und Universitäten?"
    ],
    sampleAnswer: {
      question: "Ist ein Studium heutzutage besser als eine Berufsausbildung?",
      answerDe: "Diese Frage lässt sich nicht pauschal beantworten. Meines Erachtens hängt das stark von den individuellen Fähigkeiten ab. Eine duale Ausbildung ist aufgrund der enormen Praxisnähe besonders für diejenigen attraktiv, die schnell finanziell unabhängig sein möchten. Ein Universitätsstudium hingegen ist zwar theoretischer und langwieriger, eröffnet dafür aber oft bessere Aufstiegsschancen für Führungspositionen. Man kann nicht sagen, ein Pfad sei kategorisch besser, beide Wege haben ihre Berechtigung.",
      answerAr: "هذا السؤال لا يمكن إجابته بإجابة نموذجية واحدة للكل. في تقديري، يعتمد الأمر بقوة على المهارات الفردية لكل شخص. يعتبر التأهيل المهني المزدوج خياراً جذاباً نظراً لقربه الشديد من الواقع العملي، خصوصاً لمن يرغب في الاستقلال المالي السريع. على العانب الآخر، تتميز الدراسة الجامعية بكونها أكثر نظرية وتستغرق وقتاً أطول، لكنها تفتح فرصاً أفضل للترقي للمناصب القيادية مستقبلاً. لا يمكننا القول إن أحد المسارين أفضل بشكل مطلق، فكلاهما له مسوغاته وأهميته."
    }
  },
  {
    id: "gesundheit",
    titleDe: "Gesundheit und Medizin",
    titleAr: "الصحة والطب / الرعاية الصحية",
    vocabulary: [
      { wordDe: "das Gesundheitssystem", wordAr: "نظام الرعاية الصحية" },
      { wordDe: "die präventiven Maßnahmen", wordAr: "الإجراءات الاحترازية والوقائية" },
      { wordDe: "das Wohlbefinden", wordAr: "الشعور بالراحة والسلامة والصحة" },
      { wordDe: "die chronische Erkrankung", wordAr: "المرض المزمن أو الدائم" },
      { wordDe: "die Heilungschancen", wordAr: "فرص ونسبة الشفاء من المرض" }
    ],
    phrasesDe: [
      "Gesundheit ist der größte Reichtum des Menschen.",
      "Präventionskurse werden von vielen Krankenkassen finanziell unterstützt.",
      "Eine ausgewogene Ernährung trägt maßgeblich zur physischen Gesundheit bei."
    ],
    pros: [
      { pointDe: "Regelmäßige Vorsorgeuntersuchungen können lebensrettend sein.", pointAr: "الفحوصات الطبية الدورية الوقائية يمكن أن تنقذ الأرواح من الأخطار الصامتة." },
      { pointDe: "Fortschritte in der High-Tech-Medizin erhöhen die Heilungschancen drastisch.", pointAr: "التقدم الهائل في الطب عالي التقنية يرفع من معدلات ونسب الشفاء بشكل كبير للغاية." }
    ],
    cons: [
      { pointDe: "Die Zweiklassenmedizin bevorzugt Privatversicherte vor gesetzlich Versicherten.", pointAr: "النظام الطبي ثنائي الطبقات يمنح أفضلية للمؤمن عليهم خاصاً على حساب التأمين القانوني العام." },
      { pointDe: "Der wachsende Pflegenotstand senkt die Qualität der Betreuung in Krankenhäusern.", pointAr: "النقص المتزايد في أطقم التمريض يخفض من جودة الرعاية والاهتمام في المستشفيات." }
    ],
    examQuestions: [
      "Sollte eine Zuckersteuer eingeführt werden, um die Gesundheit der Bevölkerung zu fördern?",
      "Wie wichtig ist Sport für den Erhalt der Leistungsfähigkeit?"
    ],
    sampleAnswer: {
      question: "Sollte der Staat ungesunde Lebensmittel (wie Fast Foot und Limonade) stärker besteuern?",
      answerDe: "Meiner Auffassung nach wäre eine Steuer auf ungesunde Lebensmittel ein Schritt in die richtige Richtung. Es liegt auf der Hand, dass Übergewicht und Diabetes enorme Kosten im Gesundheitssystem verursachen. Eine Zuckersteuer könnte Verbraucher dazu motivieren, zu gesünderen Alternativen zu greifen. Jedoch muss man auch bedenken, dass dadurch einkommensschwache Familien finanziell belastet werden könnten. Dennoch halte ich diese Maßnahme für sinnvoll, wenn die Steuereinnahmen zur Aufklärung über richtige Ernährung genutzt werden.",
      answerAr: "من وجهة نظري، فإن فرض ضريبة على الأطعمة غير الصحية سيكون خطوة في الاتجاه الصحيح. من البديهي أن السمنة المفرطة ومرض السكري يسببان تكاليف باهظة في النظام الصحي. فرض ضريبة السكر قد يحفز المستهلكين على التوجه نحو البدائل الصحية. ومع ذلك، ينبغي لنا أيضاً مراعاة أن الأسر ذات الدخل المنخفض قد تواجه أعباء مالية إضافية بسبب ذلك. ومع ذلك، أرى أن هذا الإجراء سيكون مفيداً للغاية إذا تم استغلال العائدات الضريبية في نشر الوعي والتعليم بطرق التغذية الصحيحة."
    }
  },
  {
    id: "umwelt",
    titleDe: "Umwelt- und Klimaschutz",
    titleAr: "حماية البيئة والمناخ تكنولوجيا ومجتمعياً",
    vocabulary: [
      { wordDe: "der Treibhauseffekt", wordAr: "ظاهرة الاحتباس الحراري (الصوبة الزجاجية)" },
      { wordDe: "die Energiewende", wordAr: "التحول نحو الطاقة الصديقة للبيئة (المتجددة)" },
      { wordDe: "das Recycling", wordAr: "إعادة التدوير وفرز النفايات" },
      { wordDe: "die Ressourcenknappheit", wordAr: "شح ونقص الموارد الطبيعية" },
      { wordDe: "die Auswirkung", wordAr: "الأثر والتداعيات المترتبة" }
    ],
    phrasesDe: [
      "Der Schutz der Umwelt gehört zu den drängendsten Aufgaben unserer Generation.",
      "Plastikkonsum sollte gesetzlich stark eingeschränkt werden.",
      "Erneuerbare Energien bilden die Grundlage für eine klimaneutrale Wirtschaft."
    ],
    pros: [
      { pointDe: "Der Verzicht auf das eigene Auto senkt den persönlichen CO2-Ausstoß enorm.", pointAr: "التخلي عن استخدام السيارة الخاصة يخفض من البصمة الكرتونية والانبعاثات بشكل هائل." },
      { pointDe: "Lokale Produkte schonen Ressourcen durch kurze Transportwege.", pointAr: "شراء المنتجات المحلية يحمي الموارد الطبيعية بفضل المسافات القصيرة للنقل والتوزيع." }
    ],
    cons: [
      { pointDe: "Viele umweltfreundliche Alternativen sind für einkommensschwache Gruppen zu teuer.", pointAr: "الكثير من البدائل الصديقة للبيئة تكون مكلفة جداً وصعبة الاقتناء للفئات ذات الدخل المنخفض." },
      { pointDe: "Die Schließung von Industriezweigen gefährdet Arbeitsplätze in Schwellenregionen.", pointAr: "إغلاق أو تقليص بعض فروع الصناعة التقليدية يهدد مباشرة فرص العمل والوظائف في بعض المناطق." }
    ],
    examQuestions: [
      "Halten Sie ein generelles Tempolimit auf deutschen Autobahnen für sinnvoll?",
      "Wie kann jeder Einzelne im Alltag etwas zum Umweltschutz beitragen?"
    ],
    sampleAnswer: {
      question: "Sollten Plastiktüten in allen Supermärkten komplett verboten werden?",
      answerDe: "Ich bin der festen Überzeugung, dass ein vollständiges Verbot von Plastiktüten dringend notwendig ist. Es lässt sich kaum leugnen, dass Plastikmüll unsere Meere vergiftet und Hunderte von Jahren benötigt, um zu zerfallen. Ein Verbot würde die Industrie zwingen, nachhaltige Verpackungen wie Papier oder Baumwolltaschen zu nutzen. Zweifellos ist dies anfangs für Verbraucher unpraktisch, aber das Wohl unseres Planeten muss Vorrang haben.",
      answerAr: "أنا على قناعة راسخة بأن الحظر الكامل للأكياس البلاستيكية هو أمر ضروري عاجل ومستحق. لا يمكن إنكار أن النفايات البلاستيكية تلوث بحارنا وتستغرق مئات السنين لتتحلل طبيعياً. سيجبر هذا الحظر الصناعات على ابتكار واستخدام عبوات مستدامة مثل الأكياس الورقية أو القطنية. بلا شك، قد يبدو هذا غير مريح للمستهلكين في البداية، لكن سلامة كوكبنا يجب أن تكتسب الأولوية والسيادة."
    }
  },
  {
    id: "digitalisierung",
    titleDe: "Digitalisierung und KI",
    titleAr: "التحول الرقمي والذكاء الاصطناعي",
    vocabulary: [
      { wordDe: "künstliche Intelligenz", wordAr: "الذكاء الاصطناعي (KI)" },
      { wordDe: "die Automatisierung", wordAr: "الأتمتة تشغيل الآلات بشكل آلي" },
      { wordDe: "die Cyberkriminalität", wordAr: "الجرائم السيبرانية والإلكترونية" },
      { wordDe: "das Datenleck", wordAr: "تسريب البيانات الشخصية" },
      { wordDe: "die Rationalisierung", wordAr: "ترشيد العمليات لتقليص الأيدي العاملة" }
    ],
    phrasesDe: [
      "Künstliche Intelligenz revolutioniert nahezu alle Lebensbereiche.",
      "Die Sicherheit vertraulicher Daten muss unbedingt gewährleistet werden.",
      "Durch Digitalisierung können bürokratische Hürden abgebaut werden."
    ],
    pros: [
      { pointDe: "KI-Systeme können komplexe Daten in Sekundenbruchteilen fehlerfrei analysieren.", pointAr: "يمكن لأنظمة الذكاء الاصطناعي تحليل كميات ضخمة ومعقدة من البيانات في أجزاء من الثانية بلا أخطاء." },
      { pointDe: "Die Digitalisierung ermöglicht flexibles und ortsunabhängiges Arbeiten auf Distanz.", pointAr: "تتيح الرقمنة العمل بمرونة وحرية كاملة دون التقيد بالتواجد الجغرافي في مكان العمل." }
    ],
    cons: [
      { pointDe: "Durch die Rationalisierung der Arbeit droht der Verlust von Millionen Arbeitsplätzen.", pointAr: "يهدد ترشيد وأتمتة العمليات بفقدان ملايين الوظائف التقليدية للأفراد العاملين." },
      { pointDe: "Übermäßige Bildschirmzeit gefährdet die physische und psychische Gesundheit von Kindern.", pointAr: "قضاء أوقات طويلة أمام الشاشات الإلكترونية يضر بالصحة البدنية والنفسية للأطفال الصغار." }
    ],
    examQuestions: [
      "Wird künstliche Intelligenz den Menschen am Arbeitsplatz ersetzen?",
      "Wie sicher sind unsere persönlichen Daten im Internet?"
    ],
    sampleAnswer: {
      question: "Befürworten Sie den Einsatz von Tablets anstelle von klassischen Büchern in Schulen?",
      answerDe: "Meines Erachtens stellt die Nutzung von Tablets einen großen Fortschritt dar. Ein wesentlicher Vorteil liegt auf der Hand: Schüler müssen keine schweren Schulranzen mehr tragen, da alle Bücher digital gespeichert sind. Zudem lernen sie frühzeitig den verantwortungsvollen Umgang mit Technologie. Dennoch stimme ich dem Argument zu, dass die ständige Ablenkung durch Apps den Lernerfolg beeinträchtigen kann. Eine ausgewogene Mischung aus digitalen und analogen Medien wäre die beste Lösung.",
      answerAr: "في تقديري الشخصي، يمثل استخدام الأجهزة اللوحية (التابلت) تقدماً تقنياً وتعليمياً هائلاً. تكمن الفائدة الجوهرية الواضحة في تخفيف العبء عن كاهل الطلاب لعدم ضرورة حمل الحقائب المدرسية الثقيلة، حيث يتم تخزين كافة الكتب رقمياً. بالإضافة للتعلم المبكر للمسؤولية في استخدام التكنولوجيا. ومع ذلك، أتفق مع الطرح الذي يرى أن التشتت الدائم بسبب التطبيقات قد يؤثر سلباً على التحصيل الدراسي. الحل الأمثل يكمن في ابتكار مزيج متوازن وصحي بين الوسائط الرقمية والأناجية الورقية التقليدية."
    }
  }
];
