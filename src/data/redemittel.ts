export interface RedemittelItem {
  id: string;
  phrase: string;
  arabicTranslation: string;
  usageExplanation: string;
  exampleGerman: string;
  exampleArabic: string;
  difficulty: "B2" | "B2-Mittel" | "B2-Hoch" | "Pro" | "Native-Stil";
}

export interface RedemittelCategory {
  id: string;
  titleDe: string;
  titleAr: string;
  descriptionDe: string;
  descriptionAr: string;
  items: RedemittelItem[];
}

export const redemittelData: RedemittelCategory[] = [
  {
    id: "opinion-asking",
    titleDe: "A) Nach der Meinung fragen",
    titleAr: "طلب الرأي والاهتمام",
    descriptionDe: "Fragen Sie Ihren Partner höflich und auf B2-Niveau nach seiner Meinung.",
    descriptionAr: "توجيه السؤال للزميل أو الممتحن لاستطلاع رأيه بطريقة مهذبة.",
    items: [
      {
        id: "oa-1",
        phrase: "Wie stehen Sie zu dieser aktuellen Entwicklung?",
        arabicTranslation: "ما هو موقفك من هذا التطور الحالي؟",
        usageExplanation: "Ein formeller und eleganter Einstieg, um den Partner nach seiner Haltung zu fragen.",
        exampleGerman: "Wie stehen Sie zu dieser aktuellen Entwicklung bezüglich der Digitalisierung der Schulen?",
        exampleArabic: "ما هو موقفك من هذا التطور الحالي المتعلق برقمية المدارس؟",
        difficulty: "B2-Hoch"
      },
      {
        id: "oa-2",
        phrase: "Was halten Sie von dem Vorschlag, dass...?",
        arabicTranslation: "ما رأيك في الاقتراح القائل بأن...؟",
        usageExplanation: "Sehr nützlich in Teil 3 (Diskussion), um konkrete Lösungsvorschläge zu bewerten.",
        exampleGerman: "Was halten Sie von dem Vorschlag, dass Mitarbeiter im Heimarbeit arbeiten?",
        exampleArabic: "ما رأيك في الاقتراح القائل بأن يعمل الموظفون من المنزل؟",
        difficulty: "B2"
      },
      {
        id: "oa-3",
        phrase: "Welche Einstellung haben Sie bezüglich + Genitiv / zu + Dativ?",
        arabicTranslation: "ما هو موقفك/اتجاهك بخصوص...؟",
        usageExplanation: "Demonstriert eine korrekte Genitiv-Struktur oder Präpositionalanbindung auf hohem Niveau.",
        exampleGerman: "Welche Einstellung haben Sie bezüglich des Verbots von Plastigtüten?",
        exampleArabic: "ما هو موقفك بخصوص حظر الأكياس البلاستيكية؟",
        difficulty: "B2-Hoch"
      },
      {
        id: "oa-4",
        phrase: "Wie beurteilen Sie die Behauptung, dass...?",
        arabicTranslation: "كيف تقيّم الادعاء القائل بأن...؟",
        usageExplanation: "Perfekt, um auf eine Behauptung des Partners oder eines Textes einzugehen.",
        exampleGerman: "Wie beurteilen Sie die Behauptung, dass Bücher bald aussterben werden?",
        exampleArabic: "كيف تقيّم الادعاء بأن الكتب ستنقرض قريبًا؟",
        difficulty: "B2-Hoch"
      },
      {
        id: "oa-5",
        phrase: "Mich würde interessieren, wie Sie das aus Ihrer Perspektive sehen.",
        arabicTranslation: "يهمني أن أعرف كيف ترى ذلك من منظورك الخاص.",
        usageExplanation: "Schafft eine partnerschaftliche Atmosphäre und gewinnt Sympathiepunkte beim Prüfer.",
        exampleGerman: "Mich würde interessieren, wie Sie das aus Ihrer Perspektive sehen, Herr Müller.",
        exampleArabic: "يهمني جداً أن أعرف كيف ترى هذا الأمر من منظورك، سيد مولر.",
        difficulty: "Native-Stil"
      }
    ]
  },
  {
    id: "opinion-giving",
    titleDe: "B) Die eigene Meinung äußern",
    titleAr: "إبداء الرأي الشخصي",
    descriptionDe: "Drücken Sie Ihre Gedanken strukturiert und differenziert aus.",
    descriptionAr: "التعبير عن أفكارك بطريقة منظمة ومستقلة تظهر ثراء لغوياً.",
    items: [
      {
        id: "og-1",
        phrase: "Meines Erachtens ist diese Maßnahme von entscheidender Bedeutung.",
        arabicTranslation: "في تقديري، هذا الإجراء يكتسب أهمية بالغة.",
        usageExplanation: "Deutlich hochwertiger als 'meiner Meinung nach' oder 'ich finde'.",
        exampleGerman: "Meines Erachtens ist diese Maßnahme zum Klimaschutz von entscheidender Bedeutung für uns alle.",
        exampleArabic: "في تقديري، هذا الإجراء الخاص بحماية المناخ يكتسب أهمية بالغة لنا جميعًا.",
        difficulty: "B2-Hoch"
      },
      {
        id: "og-2",
        phrase: "Ich stehe auf dem Standpunkt, dass...",
        arabicTranslation: "أنا أتبنى موقفاً مفاده أن...",
        usageExplanation: "Drückt eine gefestigte Meinung aus. Achtung auf die Nebensatzkonstruktion.",
        exampleGerman: "Ich stehe auf dem Standpunkt, dass Bildung für jeden frei zugänglich sein sollte.",
        exampleArabic: "أنا أتبنى موقفاً مفاده أن التعليم يجب أن يكون متاحاً للجميع مجاناً.",
        difficulty: "B2"
      },
      {
        id: "og-3",
        phrase: "Ich bin der festen Überzeugung, dass...",
        arabicTranslation: "أنا على قناعة راسخة بأن...",
        usageExplanation: "Wunderbar für Argumente, von denen man absolut überzeugt ist.",
        exampleGerman: "Ich bin der festen Überzeugung, dass gesunde Ernährung die Leistungsfähigkeit steigert.",
        exampleArabic: "أنا على قناعة راسخة بأن التغذية الصحية ترفع من كفاءة الأداء.",
        difficulty: "B2"
      },
      {
        id: "og-4",
        phrase: "Aus meiner Sicht lässt sich diese Problematik wie folgt erklären: ...",
        arabicTranslation: "من وجهة نظري، يمكن تفسير هذه المشكلة على النحو التالي: ...",
        usageExplanation: "Klingt hochprofessionell und gibt Ihnen Zeit, die Argumente zu strukturieren.",
        exampleGerman: "Aus meiner Sicht lässt sich diese Problematik wie folgt erklären: Es fehlt an finanziellen Mitteln.",
        exampleArabic: "من وجهة نظري، يمكن تفسير هذه المشكلة على النحو التالي: هناك نقص في الموارد المالية.",
        difficulty: "B2-Hoch"
      },
      {
        id: "og-5",
        phrase: "Es liegt auf der Hand, dass...",
        arabicTranslation: "من الواضح جداً (البديهي) أن...",
        usageExplanation: "Ein fester idiomatischer Ausdruck, der zeigt, dass etwas offensichtlich ist.",
        exampleGerman: "Es liegt auf der Hand, dass soziale Medien unsere Kommunikation stark beeinflussen.",
        exampleArabic: "من البديهي أن وسائل التواصل الاجتماعي تؤثر بقوة على تواصلنا.",
        difficulty: "Native-Stil"
      },
      {
        id: "og-6",
        phrase: "Es lässt sich kaum leugnen, dass...",
        arabicTranslation: "لا يمكن إنكار أن...",
        usageExplanation: "Eine hervorragende B2-Struktur zur Einleitung von unbestreitbaren Argumenten.",
        exampleGerman: "Es lässt sich kaum leugnen, dass künstliche Intelligenz den Arbeitsmarkt grundlegend verändern wird.",
        exampleArabic: "لا يمكن إنكار أن الذكاء الاصطناعي سيغير سوق العمل جذرياً.",
        difficulty: "B2-Hoch"
      }
    ]
  },
  {
    id: "agreement",
    titleDe: "C) Zustimmung ausdrücken",
    titleAr: "التعبير عن الموافقة المطلقة",
    descriptionDe: "Stimmen Sie den Argumenten Ihres Partners vollkommen und professionell zu.",
    descriptionAr: "الموافقة الكاملة على حجج الزميل دون تكرار الكلمات التقليدية السهلة.",
    items: [
      {
        id: "as-1",
        phrase: "Da stimme ich Ihnen vollkommen / uneingeschränkt zu.",
        arabicTranslation: "في هذا الصدد، أوافقك الرأي تماماً / بلا تحفظ.",
        usageExplanation: "Eine perfekte, elegante Zustimmung im mündlichen Gespräch.",
        exampleGerman: "Da stimme ich Ihnen vollkommen zu; Homeoffice bietet in der Tat mehr Flexibilität.",
        exampleArabic: "أوافقك الرأي تماماً في هذا الصدد؛ فالعمل من المنزل يوفر بالفعل مرونة أكبر.",
        difficulty: "B2"
      },
      {
        id: "as-2",
        phrase: "Ich teile Ihre Ansicht voll und ganz.",
        arabicTranslation: "أنا أشاركك وجهة نظرك كلياً وبالتفصيل.",
        usageExplanation: "Klingt natürlicher als Standard-Zustimmungen.",
        exampleGerman: "Ich teile Ihre Ansicht voll und ganz, was die Wichtigkeit der Ausbildung betrifft.",
        exampleArabic: "أنا أشاركك وجهة نظرك كلياً فيما يتعلق بأهمية التأهيل المهني.",
        difficulty: "B2"
      },
      {
        id: "as-3",
        phrase: "Ihre Argumente sind äußerst stichhaltig und überzeugend.",
        arabicTranslation: "حججك قوية جداً (منطقية) ومقنعة للغاية.",
        usageExplanation: "Hervorragendes Lob für den Partner, stärkt das Prüfungsgespräch.",
        exampleGerman: "Ihre Argumente bezüglich der Umweltbelastung sind äußerst stichhaltig.",
        exampleArabic: "حججك بخصوص التلوث البيئي قوية ومنطقية للغاية.",
        difficulty: "B2-Hoch"
      },
      {
        id: "as-4",
        phrase: "Das deckt sich genau mit meinen eigenen Erfahrungen.",
        arabicTranslation: "هذا يتطابق تماماً مع تجاربي الخاصة.",
        usageExplanation: "Verknüpft die Meinung des Partners elegant mit eigenen Beispielen.",
        exampleGerman: "Das deckt sich genau mit meinen eigenen Erfahrungen während meines Studiums.",
        exampleArabic: "هذا يتطابق تماماً مع تجاربي الشخصية أثناء دراستي الجامعية.",
        difficulty: "Native-Stil"
      },
      {
        id: "as-5",
        phrase: "Dem kann ich nur beipflichten.",
        arabicTranslation: "لا يسعني إلا الموافقة على هذا الرأي.",
        usageExplanation: "Ein selteneres, hoch angesehenes Verb ('beipflichten') für Bestnoten.",
        exampleGerman: "In diesem Punkt kann ich Ihnen absolut beipflichten.",
        exampleArabic: "في هذه النقطة، لا يسعني إلا موافقتك الرأي تماماً.",
        difficulty: "B2-Hoch"
      }
    ]
  },
  {
    id: "partial-agreement",
    titleDe: "D) Teilweise zustimmen",
    titleAr: "الموافقة الجزئية والتمييز",
    descriptionDe: "Stimmen Sie teilweise zu, um das Thema differenziert zu betrachten.",
    descriptionAr: "الموافقة بشكل جزئي مع وضع شروط أو استثناءات لإظهار دقة التفكير.",
    items: [
      {
        id: "pa-1",
        phrase: "Das ist zwar ein wichtiger Aspekt, aber man muss auch bedenken, dass...",
        arabicTranslation: "هذا جانب مهم بالفعل، لكن يجب أيضاً مراعاة أن...",
        usageExplanation: "Klassische 'Zwar-Aber'-Konstruktion, ein Kerngebiet der B2-Prüfung.",
        exampleGerman: "Das ist zwar ein wichtiger Aspekt, aber man muss auch bedenken, dass die Kosten hoch sind.",
        exampleArabic: "هذا بلا شك جانب مهم بالفعل، ولكن يجب علينا أيضاً مراعاة أن التكاليف مرتفعة.",
        difficulty: "B2"
      },
      {
        id: "pa-2",
        phrase: "Bis zu einem gewissen Grad stimme ich Ihnen zu, allerdings...",
        arabicTranslation: "أوافقك الرأي إلى حد معين، ولكن (مع ذلك)...",
        usageExplanation: "'allerdings' leitet einen eleganten Gegengedanken ein.",
        exampleGerman: "Bis zu einem gewissen Grad stimme ich Ihnen zu, allerdings ist das nicht für alle umsetzbar.",
        exampleArabic: "أوافقك الرأي إلى حد معين، ولكن هذا ليس قابلاً للتطبيق على الجميع.",
        difficulty: "B2"
      },
      {
        id: "pa-3",
        phrase: "Dem stimme ich nur mit Einschränkungen zu, denn...",
        arabicTranslation: "أوافق على هذا بتحفظات فقط، لأن...",
        usageExplanation: "'Einschränkungen' zeigt ein ausgeprägtes Abstraktionsvermögen.",
        exampleGerman: "Dem stimme ich nur mit Einschränkungen zu, denn nicht jeder Schüler hat Internet.",
        exampleArabic: "أنا أوافق على هذا بتحفظات فقط، لأنه ليس لدى كل تلميذ إنترنت.",
        difficulty: "B2-Hoch"
      },
      {
        id: "pa-4",
        phrase: "Ihre Ansicht ist logisch, doch es gibt auch eine Kehrseite der Medaille.",
        arabicTranslation: "رأيك منطقي، لكن هناك أيضاً وجه آخر للعملة (جانب مظلم).",
        usageExplanation: "Idiomatisch, sehr ausdrucksstark und bildhaft.",
        exampleGerman: "Ihre Ansicht ist logisch, doch es gibt auch eine Kehrseite der Medaille bei digitalen Medien.",
        exampleArabic: "وجهة نظرك منطقية، لكن هناك أيضاً وجه آخر للعملة عند استخدام الوسائط الرقمية.",
        difficulty: "Native-Stil"
      }
    ]
  },
  {
    id: "polite-disagreement",
    titleDe: "E) Höflich widersprechen",
    titleAr: "الاعتراض المهذب والدبلوماسي",
    descriptionDe: "Widersprechen Sie Ihrem Partner charmant und argumentativ.",
    descriptionAr: "الاعتراض بأسلوب مهذب ودبلوماسي يحافظ على رونق الحوار في الشفوي.",
    items: [
      {
        id: "pd-1",
        phrase: "Da bin ich leider anderer Ansicht, da...",
        arabicTranslation: "للأسف أنا على رأي مخالف في هذا الشأن، لأن...",
        usageExplanation: "Klassisch, sachlich und absolut prüfungssicher.",
        exampleGerman: "Da bin ich leider anderer Ansicht, da der persönliche Kontakt am Arbeitsplatz unerlässlich ist.",
        exampleArabic: "للأسف أنا على رأي مخالف في هذا الشأن، لأن التواصل الشخصي في مكان العمل لا غنى عنه.",
        difficulty: "B2"
      },
      {
        id: "pd-2",
        phrase: "Ich sehe das etwas anders, weil...",
        arabicTranslation: "أنا أرى ذلك بشكل مختلف نوعاً ما، بسبب...",
        usageExplanation: "Schwächt den Widerspruch durch 'etwas' ab, was sehr höflich wirkt.",
        exampleGerman: "Ich sehe das etwas anders, weil Kinder durch Spiele auch lernen können.",
        exampleArabic: "أنا أرى ذلك بشكل مختلف قليلاً، لأن الأطفال يمكنهم أيضاً التعلم من خلال الألعاب.",
        difficulty: "B2"
      },
      {
        id: "pd-3",
        phrase: "Das ist zwar ein berechtigtes Argument, dennoch sehe ich das kritisch, da...",
        arabicTranslation: "هذا حجة مبررة بالفعل، ومع ذلك أرى ذلك بعين ناقدة، نظراً لأن...",
        usageExplanation: "Verwendet 'dennoch' und drückt konstruktive Kritik aus.",
        exampleGerman: "Das ist zwar ein berechtigtes Argument, dennoch sehe ich das kritisch, da die Datensicherheit leidet.",
        exampleArabic: "هذه حجة مبررة بالفعل، ومع ذلك أرى ذلك بنوع من النقد نظراً لأن أمن البيانات سيتضرر.",
        difficulty: "B2-Hoch"
      },
      {
        id: "pd-4",
        phrase: "Darf ich Ihnen an dieser Stelle widersprechen?",
        arabicTranslation: "هل يسمح لي بتقديم اعتراض في هذه النقطة بالذات؟",
        usageExplanation: "Höfliche Zwischenfrage, um das Wort kooperativ zu übernehmen.",
        exampleGerman: "Darf ich Ihnen an dieser Stelle widersprechen? Aus meiner Erfahrung ist das anders.",
        exampleArabic: "هل تسمح لي بالاعتراض هنا؟ من واقع خبرتي، الأمر يختلف عن ذلك.",
        difficulty: "B2-Hoch"
      }
    ]
  },
  {
    id: "strong-disagreement",
    titleDe: "F) Stark widersprechen",
    titleAr: "الاعتراض القوي والمجادلة",
    descriptionDe: "Wenn Sie ein Argument absolut ablehnen möchten.",
    descriptionAr: "طريقة حاسمة للاعتراض بقوة على فكرة خاطئة مع تبرير الرفض لغوياً.",
    items: [
      {
        id: "sd-1",
        phrase: "Dem muss ich entschieden widersprechen.",
        arabicTranslation: "أنا مضطر للاعتراض بقوة وبشكل حاسم على هذا الرأي.",
        usageExplanation: "Drückt einen kompromisslosen Widerspruch aus, der grammatikalisch anspruchsvoll ist.",
        exampleGerman: "Dem muss ich entschieden widersprechen, die Umwelt darf nicht für Profit geopfert werden.",
        exampleArabic: "أنا مضطر للاعتراض بقوة هنا؛ لا يمكن التضحية بالبيئة من أجل تحقيق الأرباح.",
        difficulty: "B2-Hoch"
      },
      {
        id: "sd-2",
        phrase: "Diese Ansicht halte ich aus mehreren Gründen für äußerst problematisch.",
        arabicTranslation: "أنا أرى أن وجهة النظر هذه تثير الكثير من المشاكل لعدة أسباب.",
        usageExplanation: "Baut die Argumentation perfekt auf ('aus mehreren Gründen').",
        exampleGerman: "Diese Ansicht halte ich aus mehreren Gründen für äußerst problematisch, besonders im sozialen Bereich.",
        exampleArabic: "هذا المنظور أراه إشكالياً للغاية لعدة أسباب، لا سيما في المجال الاجتماعي.",
        difficulty: "B2-Hoch"
      },
      {
        id: "sd-3",
        phrase: "Das kann man so nicht stehen lassen, denn...",
        arabicTranslation: "لا يمكن للمرء أن يترك هذا الكلام يمر هكذا دون تعقيب، لأن...",
        usageExplanation: "Sehr native Redewendung, um eine falsche Behauptung direkt zu korrigieren.",
        exampleGerman: "Das kann man so nicht stehen lassen, denn die Fakten zeigen ein anderes Bild.",
        exampleArabic: "لا يمكننا المرور على هذا هكذا، لأن الحقائق تظهر صورة مغايرة تماماً.",
        difficulty: "Native-Stil"
      },
      {
        id: "sd-4",
        phrase: "Ich halte das für ein Scheinargument, da...",
        arabicTranslation: "أرى أن هذا مجرد حجة واهية (ظاهرية)، لأن...",
        usageExplanation: "Ein starkes intellektuelles Wort ('Scheinargument') für exzellenten Wortschatz.",
        exampleGerman: "Ich halte das für ein Scheinargument, da die wahren Ursachen verschwiegen werden.",
        exampleArabic: "أرى أن هذه مجرد حجة واهية، لأن الأسباب الحقيقية يتم كتمانها.",
        difficulty: "Pro"
      }
    ]
  },
  {
    id: "clarification-asking",
    titleDe: "G) Nachfragen & H) Um Beispiele bitten",
    titleAr: "طلب الاستفسار والتوضيح وذكر الأمثلة",
    descriptionDe: "Hinterfragen Sie vage Formulierungen Ihres Gesprächspartners.",
    descriptionAr: "الاستفسار عما يقوله الطرف الآخر لضمان استمرارية الحوار والمطالبة بأمثلة.",
    items: [
      {
        id: "ca-1",
        phrase: "Könnten Sie das bitte etwas näher erläutern?",
        arabicTranslation: "هل يمكنك التفضل بشرح هذا الأمر بمزيد من التفصيل؟",
        usageExplanation: "'erläutern' ist die gehobene Variante zu 'erklären'.",
        exampleGerman: "Könnten Sie das bitte etwas näher erläutern? Was genau meinen Sie mit 'modernen Lernmethoden'?",
        exampleArabic: "هل يمكنك شرح هذا أكثر؟ ماذا تقصد بالضبط بـ 'طرق التعلم الحديثة'؟",
        difficulty: "B2"
      },
      {
        id: "ca-2",
        phrase: "Habe ich Sie richtig verstanden, dass...?",
        arabicTranslation: "هل فهمت كلامك بشكل صحيح، وهو أن...؟",
        usageExplanation: "Sichert aktives Zuhören ab, extrem wichtig für das interaktive Kriterium.",
        exampleGerman: "Habe ich Sie richtig verstanden, dass Sie die Studiengebühren befürworten?",
        exampleArabic: "هل فهمت ما قلته بشكل صحيح، وهو أنك تؤيد رسوم الدراسة الجامعية؟",
        difficulty: "B2"
      },
      {
        id: "ca-3",
        phrase: "Hätten Sie dafür eventuell ein konkretes Beispiel parat?",
        arabicTranslation: "هل يتوفر لديك ربما مثال ملموس على هذا؟",
        usageExplanation: "Höfliche Aufforderung auf hohem Niveau unter Verwendung des Konjunktiv II.",
        exampleGerman: "Das klingt logisch. Hätten Sie dafür eventuell ein konkretes Beispiel parat?",
        exampleArabic: "هذا يبدو منطقياً. هل لديك مثال ملموس جاهز على هذا؟",
        difficulty: "B2-Hoch"
      },
      {
        id: "ca-4",
        phrase: "Könnten Sie uns das anhand eines Beispiels veranschaulichen?",
        arabicTranslation: "هل يمكنك توضيح ذلك لنا من خلال ضرب مثال؟",
        usageExplanation: "Das Verb 'veranschaulichen' ist ein hervorragendes B2/C1-Wort.",
        exampleGerman: "Könnten Sie Ihre Behauptung anhand eines Beispiels veranschaulichen?",
        exampleArabic: "هل يمكنك توضيح ادعائك هذا بالاستناد إلى مثال ملموس؟",
        difficulty: "B2-Hoch"
      }
    ]
  },
  {
    id: "examples-giving",
    titleDe: "I) Beispiele geben & J) Vorschläge machen",
    titleAr: "تقديم الأمثلة واقتراح الحلول البديلة",
    descriptionDe: "Stützen Sie Ihre Meinung mit praxisnahen Beispielen und sinnvollen Lösungsansätzen.",
    descriptionAr: "دعم فرضياتك بضرب أمثلة عملية من الواقع واقتراح حلول مناسبة للمشاكل.",
    items: [
      {
        id: "eg-1",
        phrase: "Ein anschauliches Beispiel dafür stellt... dar.",
        arabicTranslation: "هناك مثال توضيحي وجلي على هذا يكمن في...",
        usageExplanation: "Das trennbare Verb 'darstellen' am Satzende richtig anwenden.",
        exampleGerman: "Ein anschauliches Beispiel dafür stellt die Einführung des 49-Euro-Tickets dar.",
        exampleArabic: "هناك مثال توضيحي رائع على هذا يكمن في إطلاق تذكرة الـ 49 يورو.",
        difficulty: "B2-Hoch"
      },
      {
        id: "eg-2",
        phrase: "Dies lässt sich am besten am Beispiel von... verdeutlichen.",
        arabicTranslation: "يمكن توضيح هذا الأمر بأفضل صورة من خلال الاستشهاد بمثال... ",
        usageExplanation: "Eine exzellente Struktur zur Argumentuntermauerung.",
        exampleGerman: "Dies lässt sich am besten am Beispiel von erneuerbaren Energien verdeutlichen.",
        exampleArabic: "يمكن توضيح هذا بأفضل شكل ممكن بالاستعانة بمثال الطاقة المتجددة.",
        difficulty: "B2-Hoch"
      },
      {
        id: "eg-3",
        phrase: "Ich würde vorschlagen, dass wir folgenden Kompromiss eingehen: ...",
        arabicTranslation: "أقترح أن نتوصل إلى تسوية (حل وسط) على النحو التالي: ...",
        usageExplanation: "Hervorragend für Teil 3 der mündlichen Prüfung (Gemeinsam planen).",
        exampleGerman: "Ich würde vorschlagen, dass wir folgenden Kompromiss eingehen: Ich übernehme das Plakat und du die Rede.",
        exampleArabic: "أقترح التوصل إلى حل وسط: أنا أتحمل مسؤولية إعداد البث الملصق، وأنت تلقي الخطاب.",
        difficulty: "B2"
      },
      {
        id: "eg-4",
        phrase: "Eine vielversprechende Lösungsmöglichkeit bestünde darin, ... zu + Infinitiv.",
        arabicTranslation: "هناك حل واعد للغاية ويتمثل في أن نقوم بـ...",
        usageExplanation: "Verwendet den Konjunktiv II ('bestünde') und eine elegante Infinitivkonstruktion.",
        exampleGerman: "Eine vielversprechende Lösungsmöglichkeit bestünde darin, die Preise zu senken.",
        exampleArabic: "هناك حل واعد ومبشر جداً يتمثل في القيام بخفض الأسعار.",
        difficulty: "B2-Hoch"
      }
    ]
  },
  {
    id: "proposals-handling",
    titleDe: "K) Vorschläge annehmen & L) Vorschläge ablehnen",
    titleAr: "التعامل مع الاقتراحات (بالقبول والرفض)",
    descriptionDe: "Reagieren Sie flexibel und konstruktiv auf die Ideen Ihres Partners.",
    descriptionAr: "المرونة في التفاعل مع أفكار الزميل، سواء بالقبول المتجاوب أو بالرفض النقدي المشروح.",
    items: [
      {
        id: "ph-1",
        phrase: "Dieser Vorschlag findet meine volle Zustimmung.",
        arabicTranslation: "هذا الاقتراح يحظى بموافقتي الكاملة والتامة.",
        usageExplanation: "Weitaus eleganter als 'Das finde ich gut.'",
        exampleGerman: "Dieser Vorschlag findet meine volle Zustimmung; wir sollten sofort damit beginnen.",
        exampleArabic: "هذا الاقتراح ينال موافقتي التامة؛ يجب علينا البدء في تطبيقه فوراً.",
        difficulty: "B2-Hoch"
      },
      {
        id: "ph-2",
        phrase: "Darauf können wir uns gerne einigen.",
        arabicTranslation: "يسعدني جداً منطقياً أن نتفق على هذا الشيء.",
        usageExplanation: "Befreit ein festgefahrenes Gespräch in Teil 3 und führt zu einer Einigung.",
        exampleGerman: "Darauf können wir uns gerne einigen, damit bin ich absolut einverstanden.",
        exampleArabic: "يمكننا بالتأكيد الاتفاق على هذا الأمر، أنا موافق عليه تماماً.",
        difficulty: "B2"
      },
      {
        id: "ph-3",
        phrase: "Davon halte ich ehrlich gesagt nicht viel, da...",
        arabicTranslation: "بصراحة تامة، لا أرى نفعاً كبيراً في هذا الاقتراح، لأن...",
        usageExplanation: "Eine charmante aber deutliche Ablehnung eines Vorschlags.",
        exampleGerman: "Davon halte ich ehrlich gesagt nicht viel, da die Umsetzung zu lange dauert.",
        exampleArabic: "لأكون صادقاً، لا أتحمس كثيراً لهذا الاقتراح، لأن تطبيقه يستغرق وقتاً طويلاً.",
        difficulty: "Native-Stil"
      },
      {
        id: "ph-4",
        phrase: "Dieser Lösungsansatz erscheint mir unpraktikabel, weil...",
        arabicTranslation: "أجد أن هذا الحل المقترح غير عملي (غير واقعي)، نظراً لأن...",
        usageExplanation: "Das Wort 'unpraktikabel' bringt Punkte für gehobenen Wortschatz.",
        exampleGerman: "Dieser Lösungsansatz erscheint mir unpraktikabel, weil das Budget dafür nicht ausreicht.",
        exampleArabic: "هذه الطريقة في الحل تبدو لي غير عملية، لأن الميزانية لا تكفي لتغطيتها.",
        difficulty: "B2-Hoch"
      }
    ]
  },
  {
    id: "pros-cons-comparisons",
    titleDe: "M) Vor- und Nachteile nennen & N) Vergleiche anstellen",
    titleAr: "ذكر المزايا والعيوب والمقارنات اللغوية",
    descriptionDe: "Wägen Sie Argumente präzise gegeneinander ab und stellen Sie Vergleiche an.",
    descriptionAr: "الموازنة العادلة بين كفتي المزايا والعيوب مستخدماً روابط لغوية متقدمة وعمل المقارنات.",
    items: [
      {
        id: "pc-1",
        phrase: "Ein wesentlicher Vorteil ist darin zu sehen, dass...",
        arabicTranslation: "تكمن الفائدة الجوهرية والأساسية في كونه يتيح أن...",
        usageExplanation: "Verwendet die anspruchsvolle Konstruktion 'ist darin zu sehen, dass...'",
        exampleGerman: "Ein wesentlicher Vorteil von E-Learning ist darin zu sehen, dass man Zeit spart.",
        exampleArabic: "تكمن الفائدة الأساسية للتعلم الإلكتروني في كونه يوفر الكثير من الوقت والمجهود.",
        difficulty: "B2-Hoch"
      },
      {
        id: "pc-2",
        phrase: "Wir müssen jedoch auch die potenziellen Risiken in Betracht ziehen.",
        arabicTranslation: "لكن يجب أيضاً أن نأخذ المخاطر المحتملة بعين الاعتبار والتحليل.",
        usageExplanation: "Das Nomen-Verb-Gefüge 'in Betracht ziehen' ist ein absoluter B2-Klassiker.",
        exampleGerman: "Wir müssen jedoch auch die potenziellen Risiken für die Gesundheit in Betracht ziehen.",
        exampleArabic: "ولكن يجب علينا أيضاً أخذ الأخطار المحتملة على الصحة بعين الاعتبار.",
        difficulty: "B2-Hoch"
      },
      {
        id: "pc-3",
        phrase: "Im Vergleich zu + Dativ fällt auf, dass...",
        arabicTranslation: "بالمقارنة مع... يسترعي الانتباه أن...",
        usageExplanation: "Nützlich bei Grafiken oder beim Vergleichen von zwei Alternativen.",
        exampleGerman: "Im Vergleich zu traditionellen Büchern fällt auf, dass E-Books platzsparender sind.",
        exampleArabic: "بالمقارنة مع الكتب التقليدية، يلاحظ بوضوح أن الكتب الإلكترونية توفر المساحة.",
        difficulty: "B2"
      },
      {
        id: "pc-4",
        phrase: "Während das eine Argument überzeugt, lässt sich beim anderen einwenden, dass...",
        arabicTranslation: "بينما تقنعنا هذه الحجة من جهة، يمكننا الاعتراض على الأخرى بأن...",
        usageExplanation: "Eignet sich großartig für abwägende Abschnitte im Aufsatz.",
        exampleGerman: "Während das erste Konzept überzeugt, lässt sich beim zweiten einwenden, dass es teurer ist.",
        exampleArabic: "بينما تبدو الفكرة الأولى مقنعة، يمكن الاعتراض على الفكرة الثانية بأنها مكلفة للغاية.",
        difficulty: "Pro"
      }
    ]
  },
  {
    id: "time-gaining",
    titleDe: "O) Zeit gewinnen beim Sprechen (Taktik)",
    titleAr: "التكتيك الصوتي لربح الوقت أثناء التفكير",
    descriptionDe: "Nutzen Sie diese Sätze, um ohne Sprachpausen über Ihre Argumente nachzudenken.",
    descriptionAr: "جمل ذكية لملء الفراغ الصوتي والظهور بمظهر الواثق بدلاً من الصمت الطويل لثوانٍ.",
    items: [
      {
        id: "tg-1",
        phrase: "Das ist in der Tat eine äußerst facettenreiche und spannende Frage.",
        arabicTranslation: "هذا في الواقع سؤال مثير للاهتمام ومتعدد الأوجه للغاية.",
        usageExplanation: "Gibt Ihnen 4-5 Sekunden wertvolle Bedenkzeit, während Sie flüssig sprechen.",
        exampleGerman: "Das ist in der Tat eine äußerst facettenreiche Frage. Lassen Sie mich kurz überlegen...",
        exampleArabic: "هذا بالفعل سؤال متعدد الأبعاد ومثير للاهتمام. دعني أفكر لثانية...",
        difficulty: "B2-Hoch"
      },
      {
        id: "tg-2",
        phrase: "Mit diesem Aspekt habe ich mich bisher noch nicht eingehend befasst.",
        arabicTranslation: "لم أتعمق في دراسة هذا الجانب تحديداً من قبل بشكل مسبق.",
        usageExplanation: "'sich befassen mit' demonstriert ein starkes reflexives Verb mit Präposition.",
        exampleGerman: "Mit diesem präzisen Aspekt habe ich mich bisher noch nicht eingehend befasst, aber ich würde sagen...",
        exampleArabic: "لم يسبق لي التعمق في دراسة هذا الجانب تحديداً، لكني أستطيع القول إن...",
        difficulty: "B2-Hoch"
      },
      {
        id: "tg-3",
        phrase: "Wenn ich spontan dazu Stellung nehmen müsste, würde ich behaupten, dass...",
        arabicTranslation: "إذا تعين عليّ اتخاذ موقف فوري وعفوي من هذا، سأدعي أن...",
        usageExplanation: "Echte Profi-Formulierung mit dem Konjunktiv II und 'Stellung nehmen'.",
        exampleGerman: "Wenn ich spontan dazu Stellung nehmen müsste, würde ich behaupten, dass dies positive Folgen hat.",
        exampleArabic: "إذا كان علي إبداء رأيي بهذا الخصوص بشكل عفوي، فسأفترض أن هذا له نتائج إيجابية.",
        difficulty: "Pro"
      }
    ]
  },
  {
    id: "conversation-control",
    titleDe: "P) Gespräch übernehmen & Q) Zum Thema zurückkehren",
    titleAr: "التحكم في سير الحوار والانعطاف للموضوع الرئيسي",
    descriptionDe: "Lenken Sie das Gespräch aktiv und höflich in die richtige Bahn.",
    descriptionAr: "آليات متقنة للانعطاف بالحديث لصالحك وقطع كلام الزميل بأدب، أو إرجاعه للموضوع الأصلي.",
    items: [
      {
        id: "cc-1",
        phrase: "Darf ich an diesen Punkt anknüpfen und hinzufügen, dass...?",
        arabicTranslation: "هل يسمح لي ببدء الحديث انطلاقاً من هذه النقطة وإضافة أن...؟",
        usageExplanation: "Das Verb 'anknüpfen an' (+ Akk) zeigt ein klares B2-Niveau.",
        exampleGerman: "Darf ich an diesen Punkt anknüpfen und hinzufügen, dass auch gesundheitliche Fragen eine Rolle spielen?",
        exampleArabic: "هل أستطيع أن أبني على هذه النقطة بالذات لأضيف أن الجانب الصحي يلعب أيضاً دوراً؟",
        difficulty: "B2-Hoch"
      },
      {
        id: "cc-2",
        phrase: "Lassen Sie uns bitte wieder auf den Kern der Diskussion zurückkommen.",
        arabicTranslation: "يرجى التفضل بالرجوع مرة أخرى لنواة الموضوع وجوهر هذا النقاش.",
        usageExplanation: "Rettet das Gespräch vor dem Abschweifen (sehr gern vom Prüfer gesehen).",
        exampleGerman: "Lassen Sie uns bitte wieder auf den Kern der Diskussion zurückkommen; wir sprachen über das Budget.",
        exampleArabic: "دعونا نعود لجوهر المناقشة من فضلك؛ كنا نتحدث عن الميزانية المحددة.",
        difficulty: "B2-Hoch"
      },
      {
        id: "cc-3",
        phrase: "Was unser eigentliches Thema betrifft, so sollten wir bedenken, dass...",
        arabicTranslation: "فيما يتعلق بموضوعنا الأساسي، ينبغي لنا أن نتذكر أن...",
        usageExplanation: "Sorgt für Fokus und zeigt einen strukturierten Sprecher.",
        exampleGerman: "Was unser eigentliches Thema betrifft, so sollten wir bedenken, dass Zeit ein kritischer Faktor ist.",
        exampleArabic: "فيما يخص موضوعنا الأصلي، فينبغي لنا مراعاة أن عنصر الوقت حاسم للغاية.",
        difficulty: "B2"
      }
    ]
  },
  {
    id: "summarizing-closing",
    titleDe: "R) Zusammenfassen & S) Gespräch beenden",
    titleAr: "التلخيص وإنهاء النقاش بود وبشكل رسمي وحضاري",
    descriptionDe: "Bringen Sie die Diskussion zu einem klaren und harmonischen Abschluss.",
    descriptionAr: "الربط المنطقي بين الأفكار المطروحة وصياغة ملخص ختامي يليق بمستوى B2 قبل إنهاء المقابلة.",
    items: [
      {
        id: "sc-1",
        phrase: "Zusammenfassend lässt sich konstatieren, dass...",
        arabicTranslation: "خلُاصة القول، يمكننا أن نجزم ونثبت بكل وضوح بأن...",
        usageExplanation: "'konstatieren' ist ein gehobenes Fremdwort, welches das B2-Niveau sofort anhebt.",
        exampleGerman: "Zusammenfassend lässt sich konstatieren, dass die Vorteile die Nachteile überwiegen.",
        exampleArabic: "خلاصة القول، يمكننا التأكيد على أن الإيجابيات تتفوق كثيراً على السلبيات هنا.",
        difficulty: "Pro"
      },
      {
        id: "sc-2",
        phrase: "Wir haben nun viele Perspektiven beleuchtet, und es zeigt sich, dass...",
        arabicTranslation: "لقد قمنا الآن بتسليط الضوء على زوايا عديدة، واتضح لنا أن...",
        usageExplanation: "Das Verb 'beleuchten' im übertragenen Sinne verwenden.",
        exampleGerman: "Wir haben nun viele Perspektiven beleuchtet, und es zeigt sich, dass kein einfacher Weg existiert.",
        exampleArabic: "لقد قمنا الآن بتسليط الضوء على اتجاهات متنوعة، ويتضح جلياً أنه لا يوجد حل بسيط للجميع.",
        difficulty: "B2-Hoch"
      },
      {
        id: "sc-3",
        phrase: "Ich denke, wir haben die wesentlichsten Aspekte erörtert. Ich bedanke mich herzlich für die Diskussion.",
        arabicTranslation: "أظن أننا ناقشنا أكثر الجوانب أهمية بالتحليل. أشكرك من أعماق قلبي على هذا الحوار الشيق.",
        usageExplanation: "Der perfekte Schlusssatz für Teil 2 oder Teil 3 der mündlichen Prüfung.",
        exampleGerman: "Ich denke, wir haben die wesentlichsten Aspekte erörtert. Ich bedanke mich herzlich für dieses aufschlussreiche Gespräch.",
        exampleArabic: "أعتقد أننا حللنا أهم المسائل. أشكرك جزيل الشكر على هذا النقاش المفيد للغاية.",
        difficulty: "B2-Hoch"
      }
    ]
  },
  {
    id: "emergency-phrases",
    titleDe: "T) Notfall-Sätze (Die Rettungsanker)",
    titleAr: "جمل الإنقاذ التكتيكية لحالات الطوارئ ونسيان الكلمات",
    descriptionDe: "Verlieren Sie niemals den Faden. Nutzen Sie diese Floskeln bei Aussetzern.",
    descriptionAr: "المنجاة اللغوية عند التعرض لـ 'بلوك' ذهني أو نسيان مفاجئ لمصطلح أو كلمة ألمانية.",
    items: [
      {
        id: "ep-1",
        phrase: "Mir liegt das passende Wort gerade auf der Zunge. Ich meine etwas Ähnliches wie...",
        arabicTranslation: "الكلمة المناسبة تداعب طرف لساني الآن. أعني شيئاً مقارباً لـ...",
        usageExplanation: "Schützt vor langem peinlichen Schweigen und umschreibt kreativ.",
        exampleGerman: "Mir liegt das passende Wort gerade auf der Zunge. Ich meine das Dokument, das man für eine Bewerbung braucht - ah, die Zeugnisse!",
        exampleArabic: "الكلمة تقع على طرف لساني الآن. أقصد تلك الوثيقة التي يحتاجها المرء للتقديم للوظيفة - آه، الشهادات!",
        difficulty: "Native-Stil"
      },
      {
        id: "ep-2",
        phrase: "Entschuldigung, ich habe eben den roten Faden verloren. Lassen Sie mich kurz neu ansetzen.",
        arabicTranslation: "عذراً، لقد فقدت حبل أفكاري قبل قليل. دعني أبدأ صياغة الفكرة من جديد من فضلك.",
        usageExplanation: "Redewendung 'den roten Faden verlieren' ist absolut authentisch und sympathisch.",
        exampleGerman: "Entschuldigung, ich habe eben den roten Faden verloren. Lassen Sie mich kurz neu ansetzen: Ich wollte sagen, dass...",
        exampleArabic: "أعتذر منك، لقد فقدت حبل أفكاري للتو. اسمح لي بإعادة صياغة الفكرة: أردت القول إن...",
        difficulty: "Native-Stil"
      },
      {
        id: "ep-3",
        phrase: "Könnten Sie mir bitte kurz auf die Sprünge helfen? Wie nennt man noch gleich...?",
        arabicTranslation: "هل يمكنك التفضل بمساعدتي على التذكر؟ كيف كنا نسمي ذلك مجدداً...؟",
        usageExplanation: "'auf die Sprünge helfen' ist umgangssprachlich gefärbt, aber in TELC B2 hoch willkommen.",
        exampleGerman: "Könnten Sie mir bitte kurz auf die Sprünge helfen? Wie nennt man noch gleich den Arzt, der Zähne behandelt?",
        exampleArabic: "هل يمكنك مساعدتي قليلاً على التذكر؟ كيف نسمي مجدداً الطبيب الذي يعالج الأسنان؟",
        difficulty: "Native-Stil"
      }
    ]
  },
  {
    id: "diagrams-description",
    titleDe: "U) Beschreibung von Grafiken & Statistiken",
    titleAr: "وصف الرسوم البيانية والإحصائيات",
    descriptionDe: "Wichtige Ausdrücke zur systematischen Beschreibung von Charts und Grafiken.",
    descriptionAr: "عبارات أساسية لتحليل واستخلاص النتائج من الرسومات البيانية ومقارنة الأرقام.",
    items: [
      {
        id: "dd-1",
        phrase: "Die vorliegende Grafik liefert differenzierte Informationen über...",
        arabicTranslation: "الرسم البياني الماثل أمامنا يقدم معلومات دقيقة ومفصلة حول...",
        usageExplanation: "Ein fehlerfreier und glänzender Einleitungssatz für schriftliche Berichte.",
        exampleGerman: "Die vorliegende Grafik liefert differenzierte Informationen über die Jugendarbeitslosigkeit in Europa.",
        exampleArabic: "يقدم هذا الرسم البياني معلومات دقيقة ومفصلة حول بطالة الشباب في أوروبا.",
        difficulty: "B2-Hoch"
      },
      {
        id: "dd-2",
        phrase: "An erster Stelle steht... gefolgt von...",
        arabicTranslation: "يتصدر... في المرتبة الأولى، يليه مباشرة...",
        usageExplanation: "Beschreibt Rangfolgen in Säulen- oder Balkendiagrammen.",
        exampleGerman: "An erster Stelle steht der Energieverbrauch durch Kohle, dicht gefolgt von Gas.",
        exampleArabic: "يأتي في المرتبة الأولى استهلاك الطاقة عبر الفحم، يليه مباشرة الغاز طبيعي.",
        difficulty: "B2"
      },
      {
        id: "dd-3",
        phrase: "Eine kontinuierliche Zunahme / Abnahme ist bei... zu verzeichnen.",
        arabicTranslation: "يُلاحظ تسجيل زيادة / نقصان مستمر ومتواصل في كفة...",
        usageExplanation: "Sehr anspruchsvolle Formulierung mit 'ist zu verzeichnen' (Gerundivum-Ersatz).",
        exampleGerman: "Eine kontinuierliche Zunahme ist bei der Nutzung von Mobiltelefonen zu verzeichnen.",
        exampleArabic: "يلاحظ تسجيل زيادة مستمرة وتصاعدية في استخدام الهواتف المحمولة.",
        difficulty: "Pro"
      }
    ]
  }
];
