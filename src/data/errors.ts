export interface CommonErrorItem {
  id: string;
  wrongDe: string;
  correctDe: string;
  errorCategory: string;
  explanationAr: string;
  arabicTranslation: string;
}

export const commonErrorsData: CommonErrorItem[] = [
  {
    id: "err-1",
    wrongDe: "Weil ich habe keine Zeit, ich kann nicht kommen.",
    correctDe: "Weil ich keine Zeit habe, kann ich nicht kommen.",
    errorCategory: "Nebensatz-Wortstellung",
    explanationAr: "خطأ فادح ومتكرر. في الجملة التابعة (Nebensatz) التي تبدأ بأداة ربط مثل weil أو dass، يجب أن يذهب الفعل المتصرف (habe) إلى آخر الجملة تماماً. وفي الجملة الرئيسية التالية تبدأ مباشرة بالفعل (kann) ثم الفاعل (ich).",
    arabicTranslation: "لأنني ليس لدي وقت، لا أستطيع المجيء."
  },
  {
    id: "err-2",
    wrongDe: "Meiner Meinung nach, das ist ein großes Problem.",
    correctDe: "Meiner Meinung nach ist das ein großes Problem.",
    errorCategory: "Inversion (Frontelement)",
    explanationAr: "عند البدء بعبارة Meiner Meinung nach (وهي تعتبر العنصر رقم 1 في الجملة)، يجب أن يأتي الفعل (ist) مباشرة في المرتبة الثانية، ثم يليه الفاعل (das). هناك ميل لدى المتحدثين باللغة العربية لوضع فاصلة أو بدء الجملة بـ das ist كترجمة حرفية لـ 'في رأيي، هذا يكون...'.",
    arabicTranslation: "في رأيي هذا يمثل مشكلة كبيرة."
  },
  {
    id: "err-3",
    wrongDe: "Ich warte auf dich seit zwei Stunden.",
    correctDe: "Ich warte seit zwei Stunden auf dich.",
    errorCategory: "Wortfolge (TeKaMoLo)",
    explanationAr: "قاعدة ترتيب مكملات الجملة الألمانية: الزمن أولاً (seit zwei Stunden) ثم الجار والمجرور المرتبط بالفعل (auf dich). يميل الدارس العربي لترجمة 'أنتظرك منذ ساعتين' حرفياً بوضع المجرور أولاً.",
    arabicTranslation: "أنا أنتظرك منذ ساعتين."
  },
  {
    id: "err-4",
    wrongDe: "Das hängt von das Wetter ab.",
    correctDe: "Das hängt vom Wetter (von dem Wetter) ab.",
    errorCategory: "Präpositional-Kasus",
    explanationAr: "حرف الجر von يتطلب دائماً وبلا استثناء حالة الداتيف (Dativ). بما أن كلمة Wetter محايدة (das Wetter)، فإنها تتحول في الداتيف إلى dem Wetter، وتختصر إلى vom Wetter. هذا الخطأ في خلط الأكوزاتيف والداتيف شائع جداً.",
    arabicTranslation: "هذا يعتمد ويتوقف على حالة الطقس."
  },
  {
    id: "err-5",
    wrongDe: "Ich bewerbe für diese Stelle.",
    correctDe: "Ich bewerbe mich um diese Stelle.",
    errorCategory: "Reflexivpronomen & Präposition",
    explanationAr: "الفعل bewerben هو فعل انعكاسي (sich bewerben) ويأخذ حرف الجر um وليس für للتعبير عن التقدم لوظيفة أو منصب. نسيان الضمير الانعكاسي (mich) شائعة جداً لدى العرب لعدم وجود مرادف له بالعربية.",
    arabicTranslation: "أنا أتقدم بطلب للحصول على هذه الوظيفة."
  },
  {
    id: "err-6",
    wrongDe: "Es gibt viele Vorteile für Heimarbeit.",
    correctDe: "Heimarbeit bietet zahlreiche Vorteile / Heimarbeit hat viele Vorteile.",
    errorCategory: "Stilistik (Literal Translation)",
    explanationAr: "عبارة 'هناك مزايا لـ...' هي ترجمة عربية حرفية ركيكة بالألمانية (Es gibt... für). الألمان يستعملون جملاً فاعلة وأكثر أناقة مثل (Heimarbeit bietet neue Vorteile) أي 'العمل من المنزل يمنح ويعرض مزايا عديدة'.",
    arabicTranslation: "هناك مزايا عديدة للعمل من المنزل."
  }
];
