export interface MethodologySection {
  titleDe: string;
  titleAr: string;
  introAr?: string;
  steps: {
    nameDe: string;
    nameAr: string;
    descriptionDe: string;
    descriptionAr: string;
    templates: { type: string; textDe: string; textAr: string }[];
    pitfalls?: string[];
  }[];
}

export const methodologySpeaking: MethodologySection = {
  titleDe: "Mündliche Prüfung B2 - Struktur & Strategie",
  titleAr: "اختبار الشفوي لـ TELC B2 - التقسيم والمنهجية الفعالة",
  introAr: "يتكون اختبار الشفوي في TELC B2 من ثلاثة أجزاء رئيسية وهو مصمم لقياس قدرتك على التفاعل والنقاش وإبداء الآراء بشكل تلقائي ومنظم مع شريكك في الامتحان.",
  steps: [
    {
      nameDe: "Teil 1: Vorstellung & Kontaktaufnahme",
      nameAr: "الجزء الأول: التعارف وكسر الجليد",
      descriptionDe: "Ein kurzes Gespräch über ein persönliches Thema (z.B. Urlaub, Buch, Film, Sport, ein wichtiges Ereignis in Ihrem Leben). Dauer ca. 2-3 Minuten pro Person. Sie sollten flüssig und frei über Ihr gewähltes Thema sprechen können.",
      descriptionAr: "محادثة قصيرة حول موضوع تختار التحدث عنه (مثل: كتاب قرأته، فيلم شاهدته، رحلة قمت بها، حدث هام في حياتك). المدة دقيقتان إلى 3 دقائق وتسمى كسر الجليد مع الممتحن والشريك.",
      templates: [
        { type: "Einstieg (بداية التحدث)", textDe: "Ich möchte Ihnen heute ein Buch vorstellen, das mich in letzter Zeit sehr intensiv beschäftigt hat.", textAr: "أود اليوم أن أقدم لكم كتاباً شغل تفكيري واهتمامي بشكل كبير في الآونة الأخيرة." },
        { type: "Überleitung (الانتقال بالحديث)", textDe: "Besonders faszinierend an diesem Thema finde ich die Tatsache, dass...", textAr: "الشيء المثير للاهتمام بشكل خاص في هذا الموضوع هو حقيقة أن..." },
        { type: "Fazit (الخلاصة والإنهاء)", textDe: "Alles in allem kann ich dieses Werk jedem wärmstens empfehlen, der sich für... interessiert.", textAr: "خلاصة القول، يمكنني أن أنصح بشدة بهذا العمل لكل من يرغب ويهتم بـ..." }
      ],
      pitfalls: [
        "حفظ نص التعارف حرفياً كالببغاء دون روح. الممتحن يكتشف ذلك فوراً وسيقطعك بأسئلة مفاجئة.",
        "التحدث بسرعة مفرطة لإنهاء الوقت ممّا يوقعك في أخطاء لفظية ونحوية.",
        "عدم إلقاء أسئلة تفاعلية على زميلك بعد إنهائه للتحدث."
      ]
    },
    {
      nameDe: "Teil 2: Thema präsentieren (Präsentation)",
      nameAr: "الجزء الثاني: تقديم عرض تقديمي حول موضوع مثير للجدل",
      descriptionDe: "Sie erhalten einen kurzen Textabschnitt zu einem kontroversen Thema. Sie müssen Ihre Präsentation strukturieren, die Hauptpunkte zusammenfassen, Ihre eigene Meinung äußern und die Situation in Ihrem Heimatland beschreiben.",
      descriptionAr: "في هذا الجزء، تحصل على نص قصير يطرح قضية جدلية. يتعين عليك إلقاء عرض تقديمي قصير تبين فيه رأيك الشخصي بوضوح، مع ذكر الحجج وعرض الوضع القائم في بلدك الأصلي.",
      templates: [
        { type: "Einleitung (المقدمة القوية)", textDe: "Das vorliegende Thema betrifft eine Fragestellung, die in unserer heutigen Gesellschaft heftig diskutiert wird.", textAr: "الموضوع الماثل أمامنا يتعلق بمسألة تثير نقاشات ساخنة وجدلاً واسعاً في مجتمعنا المعاصر." },
        { type: "Hauptteil (عرض الحجج والبلد الأم)", textDe: "Was die Situation in meinem Heimatland angeht, so lässt sich sagen, dass...", textAr: "أما فيما يتعلق بالوضع القائم في بلدي الأصلي، فيمكن القول إن..." },
        { type: "Beispiel (ضرب مثال ملموس)", textDe: "Ein anschauliches Beispiel dafür liefert der rasant steigende Konsum von...", textAr: "هناك مثال توضيحي واضح وجلي على هذا يكمن في الاستهلاك المتزايد والمتسارع لـ..." },
        { type: "Schluss (إنهاء احترافي)", textDe: "Damit komme ich zum Schluss meines Vortrags und bedanke mich herzlich für Ihre Aufmerksamkeit.", textAr: "بهذا أكون قد وصلت إلى نهاية عرضي التقديمي، وأشكركم جزيل الشكر على حسن استماعكم وانتباهكم." }
      ],
      pitfalls: [
        "قراءة النص المعطى كما هو بالكامل بدلاً من تلخيصه وصياغته بأسلوبك الخاص.",
        "نسيان مقارنة الوضع في بلدك الأصلي (هذه النقطة تكلفك خصم درجات كبيرة).",
        "تجاوز الوقت المحدد (أكثر من 3 دقائق) ممّا يضطر الممتحن لإيقافك دون إكمال وجهة نظرك."
      ]
    },
    {
      nameDe: "Teil 3: Diskussion (Gemeinsam planen / Problemlösung)",
      nameAr: "الجزء الثالث: النقاش المشترك وحل المشكلات",
      descriptionDe: "Sie müssen mit Ihrem Partner über ein kontroverses Thema diskutieren oder eine Aktion planen (z.B. ein Sommerfest oder ein Infoplakat entwerfen). Das Ziel ist es, Argumente auszutauschen, auf den Partner einzugehen und am Ende eine Einigung (Kompromiss) zu erzielen.",
      descriptionAr: "أمامك قضية للحل أو عمل تود تنظيمه بالاشتراك مع زميلك (مثل تنظيم حفل صيفي أو تصميم ملصق إعلامي). الهدف هو تبادل الحجج بذكاء والتفاعل الإيجابي للتوصل إلى حل وسط وتسوية نهائية.",
      templates: [
        { type: "Einstieg (بدء النقاش بذكاء)", textDe: "Haben Sie bereits erste Ideen, wie wir dieses geplante Projekt am besten in Angriff nehmen könnten?", textAr: "هل لديك بالفعل أية أفكار أولية حول الكيفية المثلى التي يمكننا من خلالها المبادرة ببدء تنفيذ هذا المشروع المشترك؟" },
        { type: "Vorschlag machen (طرح فكرة)", textDe: "Was halten Sie davon, wenn wir eine Aufgabenteilung vornehmen, um Zeit zu sparen?", textAr: "ما رأيك لو قمنا بتقسيم المهام وتوزيع الأدوار بيننا لنتمكن من توفير الوقت والمجهود؟" },
        { type: "Kompromiss finden (صياغة الحل الوسط)", textDe: "Ich schlage vor, dass wir uns in der Mitte treffen: Ich übernehme den Entwurf und du kümmerst dich um...", textAr: "أقترح أن نلتقي عند منتصف الطريق: سأتولى أنا إعداد المسودة والتصميم وتتكفل أنت بـ..." }
      ],
      pitfalls: [
        "الاستئثار بالكلام بمفردك والسيطرة التامة على الحوار دون إعطاء شريكك الفرصة للتحدث والتعبير.",
        "الموافقة السريعة على كل ما يقوله زميلك بعبارة 'Das finde ich auch' دون إثراء النقاش بحجج خاصة.",
        "إنهاء النقاش دون التوصل لاتفاق صريح وملموس (Kompromiss)، وهو ما يؤثر سلباً على تقييم التعاون."
      ]
    }
  ]
};

export const methodologyWriting = {
  titleDe: "Schriftlicher Ausdruck B2 - Formulierung & Briefe",
  titleAr: "قسم الكتابة والصياغة الرسمية - الرسائل والشكاوى والإيميلات",
  introAr: "في جزئية الكتابة لـ TELC B2 يطلب منك كتابة رسالة رسمية (غالباً شكوى Beschwerde أو طلب معلومات/استفسار Bitte um Informationen). نرفق هنا القوالب والصياغات عالية التقييم.",
  letterTemplates: [
    {
      type: "Anfrage / Bitte um Informationen (طلب معلومات واستفسار رسمي)",
      descriptionDe: "Wird geschrieben, wenn Sie detaillierte Informationen zu einer Dienstleistung, Reise oder einer Ausbildung erhalten möchten.",
      descriptionAr: "رسالة موجهة لشركة أو معهد للاستفسار والحصول على معلومات تفصيلية قبل التسجيل أو الشراء.",
      structureDe: `[Absender: Name & Adresse]
[Empfänger: Name & Adresse]

[Ort und Datum, z.B. Berlin, den 20. Juni 2026]

Betreff: Anfrage bezüglich Ihres Ausbildungsangebots zum... (Referenznummer)

Sehr geehrte Damen und Herren,

mit großem Interesse habe ich Ihre Anzeige im Internet gelesen und beziehe mich auf das darin beschriebene Bildungsangebot. Da ich mich in einer beruflichen Orientierungsphase befinde, kommt dieses Angebot für mich wie gerufen. Allerdings sind für mich noch einige wesentliche Fragen offengeblieben, um deren Beantwortung ich Sie höflich bitten möchte.

Zunächst würde mich interessieren, wie hoch die anfallenden Kursgebühren ausfallen und ob es Möglichkeiten für finanzielle Förderungen gibt. Darüber hinaus stellt sich mir die Frage, ob die Unterrichtsmaterialien bereits im Preis inbegriffen sind oder separat erworben werden müssen.

Ein weiterer wichtiger Aspekt betrifft die zeitliche Flexibilität. Da ich berufstätig bin, wäre mir daran gelegen zu erfahren, ob Sie auch Abendkurse oder Wochenendseminare anbieten.

Für eine baldige Antwort wäre ich Ihnen äußerst dankbar, da ich meine Entscheidung zeitnah treffen muss.

Mit freundlichen Grüßen,
[Ihr Vorname und Nachname]`
    },
    {
      type: "Beschwerdebrief / Reklamation (رسالة الشكاوى المحترفة)",
      descriptionDe: "Der absolute Klassiker bei TELC B2. Sie haben eine Dienstleistung gebucht (z.B. Urlaub, Sprachkurs, Fitnessstudio) und die Versprechungen der Anzeige wurden nicht eingehalten.",
      descriptionAr: "كتابة شكوى رسمية شديدة اللهجة ولكن بأسلوب دبلوماسي محترم جداً، لمطالبة الشركة بتعويض مالي عن الفوارق بين الإعلان والواقع.",
      structureDe: `[Absender: Name & Adresse]
[Empfänger: Name & Adresse]

[Ort und Datum]

Betreff: Beschwerde bezüglich Ihres Seminars „Erfolgreich präsentieren“ vom...

Sehr geehrte Damen und Herren,

ich schreibe Ihnen, um meinem tiefen Bedauern über das am vergangenen Wochenende besuchte Seminar Ausdruck zu verleihen. Mit großen Erwartungen hatte ich mich für diesen Kurs angemeldet, doch leider musste ich feststellen, dass Anspruch und Wirklichkeit weit auseinandergingen.

In Ihrer Anzeige versprachen Sie, dass das Seminar in kleinen Gruppen von maximal 5 Teilnehmern stattfinden würde. Zu meinem großen Entsetzen bestand die Realität vor Ort darin, dass sich mehr als 25 Personen in einem viel zu engen Raum drängten. Ein produktives Lernen war unter diesen Umständen unmöglich.

Darüber hinaus sollte die technische Ausstattung auf dem neuesten Stand sein. In Wahrheit funktionierte weder der Beamer noch die Internetverbindung, was den Vortrag des Dozenten erheblich beeinträchtigte.

Angesichts dieser gravierenden Mängel fordere ich Sie auf, mir einen Teil der Gebühr in Höhe von 50 % innerhalb der nächsten zwei Wochen zurückzuerstatten. Sollte ich keine Rückmeldung von Ihnen erhalten, sehe ich mich gezwungen, rechtliche Schritte einzuleiten.

In Erwartung Ihrer baldigen Antwort verbleibe ich

mit freundlichen Grüßen,
[Ihr Vorname und Nachname]`
    }
  ],
  advancedConnectors: [
    { word: "infolgedessen", meaningAr: "ونتيجة لذلك / بناءً عليه", example: "Es gab ein technisches Problem; infolgedessen musste die Präsentation abgebrochen werden." },
    { word: "folglich", meaningAr: "وبالتالي / ومن ثم", example: "Er hat die Frist verpasst; folglich wird seine Bewerbung nicht berücksichtigt." },
    { word: "demgegenüber", meaningAr: "على الجانب الآخر / في مقابل ذلك", example: "Viele Deutsche reisen gerne ins Ausland. Demgegenüber bevorzugen andere den Urlaub im eigenen Land." },
    { word: "beziehungsweise (bzw.)", meaningAr: "أو بالأحرى / على التوالي", example: "Das Angebot richtet sich an Studierende bzw. Auszubildende." },
    { word: "nichtsdestotrotz", meaningAr: "بالرغم من ذلك / على الرغم مما ذكر", example: "Das Wetter war verregnet. Nichtsdestotrotz war das Sommerfest gut besucht." }
  ]
};
