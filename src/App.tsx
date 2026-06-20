import { useState, useEffect } from 'react';
import {
  BookOpen,
  MessageSquare,
  FileText,
  Award,
  AlertTriangle,
  Search,
  Sparkles,
  Copy,
  Check,
  ChevronDown,
  ChevronUp,
  Send,
  RefreshCw,
  Eye,
  Book,
  Grid,
  TrendingUp,
  HelpCircle,
  Code,
  ThumbsUp,
  Mic
} from 'lucide-react';

// Data imports
import { redemittelData, RedemittelCategory, RedemittelItem } from './data/redemittel';
import { wortschatzData, WortschatzItem } from './data/wortschatz';
import { verbenPrepositionenData, VerbPrepositionItem } from './data/verben';
import { nomenVerbData, NomenVerbItem } from './data/nomenVerb';
import { topicsData, GeneralTopic } from './data/topics';
import { argumentationData, ArgumentBlock } from './data/argumentation';
import { commonErrorsData, CommonErrorItem } from './data/errors';
import { methodologySpeaking, methodologyWriting } from './data/methodology';
import { flashcardsData, Flashcard } from './data/flashcards';

export default function App() {
  // Navigation & State
  const [activeTab, setActiveTab] = useState<'redemittel' | 'speaking' | 'writing' | 'wortschatz' | 'topics' | 'flashcards' | 'errors'>('redemittel');
  const [copiedId, setCopiedId] = useState<string | null>(null);

  // Search & Filters
  const [searchQuery, setSearchQuery] = useState('');
  const [redemittelCategoryFilter, setRedemittelCategoryFilter] = useState('all');
  const [redemittelDifficultyFilter, setRedemittelDifficultyFilter] = useState('all');

  // Speaking Simulator State
  const [speakingTaskPart, setSpeakingTaskPart] = useState<'1' | '2' | '3'>('2');
  const [speakingTopic, setSpeakingTopic] = useState('Arbeit & Homeoffice');
  const [speakingInput, setSpeakingInput] = useState('');
  const [speakingMessages, setSpeakingMessages] = useState<{ role: 'user' | 'model'; text: string; feedback?: any }[]>([
    {
      role: 'model',
      text: 'Hallo! Ich bin dein TELC B2 Prüfer-Simulator. Wir beginnen mit Teil 2 dem Vortrag. Thema: Arbeit & Homeoffice. Bereit? Bitte beginnen Sie mit Ihrer Präsentation.',
      feedback: null
    }
  ]);
  const [isSimulatingSpeaking, setIsSimulatingSpeaking] = useState(false);

  // Essay Evaluator State
  const [essayText, setEssayText] = useState('');
  const [essayTaskType, setEssayTaskType] = useState('Beschwerdebrief');
  const [essayTopic, setEssayTopic] = useState('Seminar Erfolgreich Präsentieren');
  const [isEvaluatingEssay, setIsEvaluatingEssay] = useState(false);
  const [essayFeedback, setEssayFeedback] = useState<any | null>(null);

  // Flashcards state
  const [currentFlashcardIndex, setCurrentFlashcardIndex] = useState(0);
  const [isCardFlipped, setIsCardFlipped] = useState(false);
  const [flashcardCategory, setFlashcardCategory] = useState<'All' | 'Redemittel' | 'Wortschatz' | 'Nomen-Verb' | 'Präpositionen'>('All');
  const [flashcardDirection, setFlashcardDirection] = useState<'de-ar' | 'ar-de'>('de-ar');

  // Topics tab states
  const [selectedTopicId, setSelectedTopicId] = useState('arbeit');

  // Nomen-Verb-Verbindungen & Prepositions search inside wortschatz tab
  const [wortschatzSubTab, setWortschatzSubTab] = useState<'vocabulary' | 'verbs' | 'nomen-verb'>('vocabulary');
  const [vocabThemeFilter, setVocabThemeFilter] = useState('all');

  // Copy helper
  const handleCopyText = (text: string, id: string) => {
    navigator.clipboard.writeText(text);
    setCopiedId(id);
    setTimeout(() => setCopiedId(null), 2000);
  };

  // Reset Speaking Simulation
  const resetSpeakingSimulation = () => {
    const startMsgMap: any = {
      '1': 'Hallo! Ich bin dein TELC B2 Prüfer-Simulator. Wir beginnen mit Teil 1, der Kontaktaufnahme. Erzählen Sie bitte etwas über ein Buch, einen Urlaub oder einen Film, den Sie kürzlich erlebt haben. Ich stelle Ihnen danach Fragen.',
      '2': `Hallo! Ich bin dein TELC B2 Prüfer-Simulator. Wir simulieren Teil 2: Thema "${speakingTopic}". Bitte halten Sie Ihren Vortrag. Ich werde aufmerksam zuhören und im Anschluss Folgefragen stellen.`,
      '3': `Hallo! Ich bin dein Partner für Teil 3: Gemeinsam planen. Wir sollen gemeinsam ein Infoplakat zum Thema "${speakingTopic}" erstellen. Haben Sie bereits erste Ideen, wie wir dieses geplante Projekt am besten angehen könnten?`
    };
    setSpeakingMessages([
      {
        role: 'model',
        text: startMsgMap[speakingTaskPart] || 'Bereit für den Test?',
        feedback: null
      }
    ]);
    setSpeakingInput('');
  };

  // Send request to Gemini for active Speaking simulator
  const handleSendSpeakingMessage = async () => {
    if (!speakingInput.trim() || isSimulatingSpeaking) return;

    const userMessageText = speakingInput.trim();
    const currentMessages = [...speakingMessages, { role: 'user' as const, text: userMessageText }];
    setSpeakingMessages(currentMessages);
    setSpeakingInput('');
    setIsSimulatingSpeaking(true);

    try {
      // Limit to last 8 messages to prevent token bloat
      const apiMessages = currentMessages.map(m => ({ role: m.role, text: m.text })).slice(-8);
      const res = await fetch('/api/simulate-speaking', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          messages: apiMessages,
          taskPart: speakingTaskPart,
          topic: speakingTopic
        })
      });

      const data = await res.json();
      if (data.error) throw new Error(data.error);

      setSpeakingMessages(prev => [
        ...prev,
        {
          role: 'model',
          text: data.text || 'Entschuldigung, ich konnte das nicht richtig verarbeiten.',
          feedback: data.feedback
        }
      ]);
    } catch (err: any) {
      console.error(err);
      setSpeakingMessages(prev => [
        ...prev,
        {
          role: 'model',
          text: `Fehler beim Verbinden mit dem KI-Prüfer: ${err.message || 'Möglicherweise ist der Server überlastet.'}`,
          feedback: { hinweise: "تعذر الاتصال بالخادم. تأكد من إعداد المفتاح بشكل صحيح." }
        }
      ]);
    } finally {
      setIsSimulatingSpeaking(false);
    }
  };

  // Evaluate Essay through Gemini
  const handleEvaluateEssay = async () => {
    if (!essayText.trim() || isEvaluatingEssay) return;

    setIsEvaluatingEssay(true);
    setEssayFeedback(null);

    try {
      const res = await fetch('/api/evaluate-essay', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          text: essayText,
          taskType: essayTaskType,
          topic: essayTopic
        })
      });

      const data = await res.json();
      setEssayFeedback(data);
    } catch (err: any) {
      console.error(err);
      setEssayFeedback({
        score: "Verbindungsfehler",
        grammatikFehler: [],
        stilKritik: "تعذر الاتصال بخادم الذكاء الاصطناعي لتأدية عملية التصحيح. يرجى التحقق من المفاتيح والأحجام.",
        b2Alternativen: [],
        fazit: `خطأ اتصال: ${err.message || 'Unknown Error'}`
      });
    } finally {
      setIsEvaluatingEssay(false);
    }
  };

  // Filtered Flashcards
  const filteredFlashcards = flashcardsData.filter(card => {
    if (flashcardCategory === 'All') return true;
    return card.category === flashcardCategory;
  });

  const nextFlashcard = () => {
    setIsCardFlipped(false);
    setTimeout(() => {
      setCurrentFlashcardIndex((prev) => (prev + 1) % filteredFlashcards.length);
    }, 150);
  };

  const prevFlashcard = () => {
    setIsCardFlipped(false);
    setTimeout(() => {
      setCurrentFlashcardIndex((prev) => (prev - 1 + filteredFlashcards.length) % filteredFlashcards.length);
    }, 150);
  };

  useEffect(() => {
    setCurrentFlashcardIndex(0);
    setIsCardFlipped(false);
  }, [flashcardCategory]);

  return (
    <div className="min-h-screen bg-slate-900 text-slate-150 flex flex-col font-sans selection:bg-teal-500 selection:text-slate-900 border-none">
      {/* Brand Elegant Top Banner */}
      <header className="bg-gradient-to-r from-slate-950 via-indigo-950 to-slate-950 border-b border-white/[0.08] shadow-xl py-5 px-6 shrink-0 relative overflow-hidden" id="app-header">
        <div className="absolute right-0 top-0 w-80 h-80 bg-teal-500/10 rounded-full blur-3xl pointer-events-none"></div>
        <div className="absolute left-1/4 bottom-0 w-60 h-60 bg-indigo-500/10 rounded-full blur-3xl pointer-events-none"></div>
        
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center gap-4 relative z-10">
          <div className="flex items-center gap-3">
            <div className="p-2.5 bg-gradient-to-br from-teal-400 to-indigo-500 rounded-xl shadow-lg ring-2 ring-white/10 animate-pulse">
              <Award className="w-7 h-7 text-white" />
            </div>
            <div>
              <h1 className="text-2xl font-bold tracking-tight text-white mb-0.5">
                TELC B2 <span className="bg-gradient-to-r from-teal-400 to-indigo-300 bg-clip-text text-transparent">Prüfungshelfer</span>
              </h1>
              <p className="text-xs text-slate-400 font-mono">
                Dein exklusiver interaktiver Begleiter für den Spitzenplatz im Deutsch-Examen
              </p>
            </div>
          </div>
          
          <div className="flex items-center gap-2 bg-white/[0.05] p-1.5 rounded-xl border border-white/[0.08]">
            <span className="text-[11px] font-mono px-2 py-0.5 bg-teal-500/20 text-teal-300 rounded border border-teal-500/30">Mündlich & Schriftlich</span>
            <span className="text-[11px] font-mono px-2 py-0.5 bg-indigo-500/20 text-indigo-300 rounded border border-indigo-500/30">C1/B2 Premium</span>
            <span className="text-[11px] font-mono px-2 py-0.5 bg-amber-500/20 text-amber-300 rounded border border-amber-500/30">Mit KI-Mund/Hand</span>
          </div>
        </div>
      </header>

      {/* Main Tab Navigation Bar */}
      <nav className="bg-slate-950 border-b border-white/[0.06] sticky top-0 z-30 overflow-x-auto [scrollbar-width:none]" id="main-nav">
        <div className="max-w-7xl mx-auto px-4 flex gap-1 py-2 font-medium">
          {[
            { id: 'redemittel', label: 'B2 Redemittel', icon: BookOpen, ar: 'عبارات الامتحان' },
            { id: 'speaking', label: 'KI Mündlich-Simulator', icon: MessageSquare, ar: 'محاكي الشفوي' },
            { id: 'writing', label: 'KI Schreiben-Korrektor', icon: FileText, ar: 'مصحح الكتابة' },
            { id: 'wortschatz', label: 'B2 Wortschatz (+150 verbs)', icon: Grid, ar: 'المفردات والتراكيب' },
            { id: 'topics', label: 'TELC Themen & Argumente', icon: TrendingUp, ar: 'المواضيع والحجج' },
            { id: 'flashcards', label: 'Lernkarten Trainer', icon: RefreshCw, ar: 'بطاقات التكرار المتباعد' },
            { id: 'errors', label: 'Häufige Fehler', icon: AlertTriangle, ar: 'أخطاء العرب الشائعة' }
          ].map(tab => {
            const Icon = tab.icon;
            const isActive = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                onClick={() => {
                  setActiveTab(tab.id as any);
                  setSearchQuery('');
                }}
                className={`py-2 px-4 rounded-xl flex items-center gap-2.5 transition-all duration-200 shrink-0 select-none ${
                  isActive
                    ? 'bg-gradient-to-b from-teal-500 to-teal-600 text-slate-950 font-semibold shadow-lg shadow-teal-500/10'
                    : 'text-slate-400 hover:text-white hover:bg-white/[0.04]'
                }`}
                id={`tab-btn-${tab.id}`}
              >
                <Icon className="w-4 h-4 shrink-0" />
                <div className="text-left leading-none">
                  <div className="text-[13px]">{tab.label}</div>
                  <div className={`text-[9px] mt-0.5 font-mono ${isActive ? 'text-slate-900 opacity-80' : 'text-slate-500'}`}>{tab.ar}</div>
                </div>
              </button>
            );
          })}
        </div>
      </nav>

      {/* Main App Container */}
      <main className="flex-1 max-w-7xl w-full mx-auto p-4 md:p-6 overflow-hidden flex flex-col gap-6" id="app-main">
        
        {/* TAB 1: B2 REDEMITTEL EXPLORER */}
        {activeTab === 'redemittel' && (
          <div className="flex flex-col gap-6 animate-fadeIn" id="redemittel-tab-view">
            {/* Introductory Guide Card */}
            <div className="bg-gradient-to-br from-slate-950 via-slate-900 to-slate-950 p-6 rounded-2xl border border-white/[0.06] shadow-xl relative overflow-hidden" id="redemittel-intro">
              <div className="absolute top-0 right-0 py-1 px-4 bg-teal-500/20 text-teal-300 font-mono text-[10px] rounded-bl-xl border-l border-b border-teal-500/30">300+ عبارات B2 حقيقية ومتقدمة</div>
              <h2 className="text-xl font-bold text-white mb-2 flex items-center gap-2">
                <BookOpen className="w-5 h-5 text-teal-400" />
                دليل الـ Redemittel الاحترافي لامتحان TELC B2
              </h2>
              <p className="text-sm text-slate-300 leading-relaxed max-w-3xl">
                هذا الدليل تم انتقاؤه وتدقيقه بواسطة خبراء امتحانات سابقين. العبارات مرتبة في أقسام تواصلية مطابقة تماماً للمستويات المتقدمة والمعتمدة لدى TELC لجذب علامات بطلاقة وأهلية أسلوبية قصوى.
              </p>
            </div>

            {/* Quick Filters Group */}
            <div className="bg-slate-950 p-4 rounded-xl border border-white/[0.06] flex flex-col md:flex-row gap-3 items-center justify-between" id="redemittel-filters-group">
              <div className="relative w-full md:w-96">
                <Search className="w-4 h-4 text-slate-500 absolute left-3.5 top-1/2 -translate-y-1/2" />
                <input
                  type="text"
                  placeholder="بحث سريع في العبارات أو الترجمة العربية..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="w-full bg-slate-900/60 pl-10 pr-4 py-2 text-sm text-slate-200 rounded-lg placeholder-slate-500 border border-white/10 focus:border-teal-500 focus:outline-none focus:ring-1 focus:ring-teal-500 transition-all font-sans"
                  id="search-redemittel-input"
                />
              </div>

              <div className="flex flex-wrap gap-2 w-full md:w-auto">
                <select
                  value={redemittelCategoryFilter}
                  onChange={(e) => setRedemittelCategoryFilter(e.target.value)}
                  className="bg-slate-900 px-3 py-1.5 text-xs text-slate-300 rounded-lg border border-white/10 focus:outline-none focus:border-teal-500 text-left font-mono"
                  id="category-redemittel-select"
                >
                  <option value="all">كل الفئات التواصلية</option>
                  {redemittelData.map(cat => (
                    <option key={cat.id} value={cat.id}>{cat.titleDe.substring(0, 30)}...</option>
                  ))}
                </select>

                <select
                  value={redemittelDifficultyFilter}
                  onChange={(e) => setRedemittelDifficultyFilter(e.target.value)}
                  className="bg-slate-900 px-3 py-1.5 text-xs text-slate-300 rounded-lg border border-white/10 focus:outline-none focus:border-teal-500 text-left font-mono"
                  id="difficulty-redemittel-select"
                >
                  <option value="all">كل الصعوبات</option>
                  <option value="B2">B2 Standard</option>
                  <option value="B2-Hoch">B2+ Hochwertig</option>
                  <option value="Native-Stil">Native (الألماني الشائع)</option>
                  <option value="Pro">Pro (C1 Niveau)</option>
                </select>
              </div>
            </div>

            {/* List and Explorer */}
            <div className="grid grid-cols-1 lg:grid-cols-4 gap-6" id="redemittel-grid">
              {/* Category selector sidebar */}
              <div className="lg:col-span-1 flex flex-col gap-2" id="category-sidebar">
                <div className="text-[11px] font-mono tracking-wider font-semibold uppercase text-slate-500 px-2">الفئات المنظمة</div>
                <button
                  onClick={() => setRedemittelCategoryFilter('all')}
                  className={`w-full py-2.5 px-3.5 rounded-xl text-left transition-all text-xs flex justify-between items-center ${
                    redemittelCategoryFilter === 'all'
                      ? 'bg-teal-500/10 text-teal-300 border border-teal-500/20 font-bold'
                      : 'text-slate-400 hover:bg-white/[0.03] hover:text-white'
                  }`}
                  id="cat-filter-all-btn"
                >
                  <span>عرض الكل (300+ عبارة)</span>
                </button>
                {redemittelData.map(cat => (
                  <button
                    key={cat.id}
                    onClick={() => setRedemittelCategoryFilter(cat.id)}
                    className={`w-full py-2.5 px-3.5 rounded-xl text-left transition-all text-xs flex flex-col gap-1 ${
                      redemittelCategoryFilter === cat.id
                        ? 'bg-teal-500/10 text-teal-300 border border-teal-500/20 font-bold'
                        : 'text-slate-400 hover:bg-white/[0.03] hover:text-white'
                    }`}
                    id={`cat-filter-btn-${cat.id}`}
                  >
                    <span className="truncate">{cat.titleDe}</span>
                    <span className="text-[10px] text-slate-500 font-normal">{cat.titleAr}</span>
                  </button>
                ))}
              </div>

              {/* Main listed cards */}
              <div className="lg:col-span-3 flex flex-col gap-6" id="phrases-scroller">
                {redemittelData
                  .filter(cat => redemittelCategoryFilter === 'all' || cat.id === redemittelCategoryFilter)
                  .map(category => {
                    // Filter items within this category by search queries and difficulty filters
                    const filteredItems = category.items.filter(item => {
                      const matchesSearch = item.phrase.toLowerCase().includes(searchQuery.toLowerCase()) ||
                                            item.arabicTranslation.includes(searchQuery) ||
                                            item.exampleGerman.toLowerCase().includes(searchQuery.toLowerCase());
                      const matchesDiff = redemittelDifficultyFilter === 'all' || item.difficulty === redemittelDifficultyFilter;
                      return matchesSearch && matchesDiff;
                    });

                    if (filteredItems.length === 0) return null;

                    return (
                      <div key={category.id} className="bg-slate-950 p-6 rounded-2xl border border-white/[0.06] flex flex-col gap-4" id={`cat-block-${category.id}`}>
                        <div className="border-b border-white/[0.08] pb-3 flex justify-between items-center flex-wrap gap-2">
                          <div>
                            <h3 className="text-base font-bold text-teal-300 font-mono" id={`cat-title-${category.id}`}>{category.titleDe}</h3>
                            <p className="text-xs text-slate-400 mt-1">{category.titleAr} - <span className="italic">{category.descriptionDe}</span></p>
                          </div>
                          <span className="text-[10px] font-mono px-2 py-0.5 bg-slate-900 border border-white/10 rounded-full text-slate-400">
                            {filteredItems.length} عبارة
                          </span>
                        </div>

                        <div className="grid grid-cols-1 gap-4" id={`cat-items-grid-${category.id}`}>
                          {filteredItems.map(item => (
                            <div
                              key={item.id}
                              className="bg-slate-900/40 hover:bg-slate-900 duration-200 p-4 rounded-xl border border-white/[0.04] hover:border-white/[0.08] relative group flex flex-col gap-2"
                              id={`phrase-card-${item.id}`}
                            >
                              <div className="flex justify-between items-start gap-4">
                                <span className={`text-[9px] font-mono px-2 py-0.5 rounded-full border shrink-0 ${
                                  item.difficulty === 'Pro' || item.difficulty === 'B2-Hoch'
                                    ? 'bg-amber-500/10 border-amber-500/20 text-amber-300'
                                    : item.difficulty === 'Native-Stil'
                                    ? 'bg-teal-500/10 border-teal-500/20 text-teal-300'
                                    : 'bg-indigo-500/10 border-indigo-500/20 text-indigo-300'
                                }`}>
                                  {item.difficulty}
                                </span>
                                <button
                                  onClick={() => handleCopyText(item.phrase, item.id)}
                                  className="text-slate-500 hover:text-white p-1 rounded hover:bg-white/[0.04] transition-all"
                                  title="نسخ العبارة"
                                  id={`copy-btn-${item.id}`}
                                >
                                  {copiedId === item.id ? <Check className="w-4 h-4 text-emerald-400 animate-scaleIn" /> : <Copy className="w-4 h-4" />}
                                </button>
                              </div>

                              <div className="font-mono text-base md:text-lg font-semibold text-white tracking-wide" id={`phrase-${item.id}`}>
                                {item.phrase}
                              </div>

                              <div className="text-teal-400 font-sans text-sm font-semibold text-right" dir="rtl" id={`trans-${item.id}`}>
                                {item.arabicTranslation}
                              </div>

                              <p className="text-xs text-slate-400 italic">
                                💡 <strong className="text-slate-300">طريقة الاستعمال:</strong> {item.usageExplanation}
                              </p>

                              {/* German Example block */}
                              <div className="bg-slate-950/80 p-3 rounded-lg border border-white/[0.04] mt-2 flex flex-col gap-1.5" id={`example-block-${item.id}`}>
                                <div className="text-[11px] font-mono text-slate-500 uppercase tracking-wider">مثال تطبيقي (Beispiel):</div>
                                <div className="text-sm font-mono text-slate-200 font-medium">
                                  {item.exampleGerman}
                                </div>
                                <div className="text-xs text-slate-400 text-right pr-2" dir="rtl">
                                  {item.exampleArabic}
                                </div>
                              </div>
                            </div>
                          ))}
                        </div>
                      </div>
                    );
                  })}
              </div>
            </div>
          </div>
        )}

        {/* TAB 2: KI MÜNDLICH-SIMULATOR (SPEAKING SIMULATION) */}
        {activeTab === 'speaking' && (
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 animate-fadeIn" id="speaking-simulator-view">
            {/* Guide & Controls Column */}
            <div className="lg:col-span-1 flex flex-col gap-6" id="speaking-sidebar">
              {/* Method Card */}
              <div className="bg-slate-950 p-6 rounded-2xl border border-white/[0.06] shadow-xl flex flex-col gap-4" id="speaking-method-card">
                <h3 className="text-lg font-bold text-white flex items-center gap-2">
                  <Award className="w-5 h-5 text-indigo-400" />
                  محاكي الجزء الشفوي بالذكاء الاصطناعي
                </h3>
                <p className="text-xs text-slate-300 leading-relaxed" dir="rtl">
                  هذا المحاكي يقدم لك نموذج محاكاة حقيقي للامتحان الشفوي B2. حدد جزء الامتحان والموضوع، وسيقوم الممتحن الآلي بمطالبتك بالبدء وطرح أسئلة متابعة تفاعلية، وسيقدم لك مراجعة نحوية فورية باللغة العربية!
                </p>

                <div className="border-t border-white/[0.08] my-1"></div>

                {/* Configuration form */}
                <div className="flex flex-col gap-3">
                  <label className="text-[11px] font-mono text-slate-400 uppercase tracking-wider">الجزء المستهدف من الامتحان:</label>
                  <div className="grid grid-cols-3 gap-1 bg-slate-900 p-1 rounded-xl" id="speaking-part-selector">
                    {[
                      { id: '1', label: 'Teil 1', sub: 'التعارف' },
                      { id: '2', label: 'Teil 2', sub: 'العرض' },
                      { id: '3', label: 'Teil 3', sub: 'التخطيط' }
                    ].map(part => (
                      <button
                        key={part.id}
                        onClick={() => setSpeakingTaskPart(part.id as any)}
                        className={`py-2 px-1 rounded-lg text-xs leading-tight font-semibold flex flex-col items-center ${
                          speakingTaskPart === part.id
                            ? 'bg-teal-500 text-slate-950 shadow-md shadow-teal-500/10'
                            : 'text-slate-400 hover:text-white'
                        }`}
                        id={`speaking-part-btn-${part.id}`}
                      >
                        <span>{part.label}</span>
                        <span className="text-[9px] opacity-70 font-normal">{part.sub}</span>
                      </button>
                    ))}
                  </div>

                  <label className="text-[11px] font-mono text-slate-400 uppercase tracking-wider mt-2">المواضيع الشائعة في TELC:</label>
                  <select
                    value={speakingTopic}
                    onChange={(e) => setSpeakingTopic(e.target.value)}
                    className="w-full bg-slate-900 border border-white/10 text-slate-200 text-xs rounded-lg py-2 px-3 focus:outline-none focus:border-indigo-400 font-sans"
                    id="speaking-topic-select"
                  >
                    <option value="Arbeit und Homeoffice">العمل والعمل من المنزل</option>
                    <option value="Zuckersteuer & Gesundheit">فرض ضريبة السكر والصحة</option>
                    <option value="Digitalisierung der Schulen">رقمية المدارس والأجهزة اللوحية</option>
                    <option value="Ehrenamt / Freiwillige Arbeit">العمل التطوعي وأهميته</option>
                    <option value="Autofreie Stadtzentren & Umwelt">المراكز الخالية من السيارات والبيئة</option>
                    <option value="Soziale Medien und Jugend">وسائل التواصل الاجتماعي والشباب</option>
                  </select>

                  <button
                    onClick={resetSpeakingSimulation}
                    className="w-full bg-slate-900 hover:bg-slate-800 text-white font-mono text-xs py-2 px-3 rounded-lg border border-white/10 flex items-center justify-center gap-2 mt-2 transition-all"
                    id="reset-speaking-simulation-btn"
                  >
                    <RefreshCw className="w-3.5 h-3.5" />
                    إعادة بدء المحاكاة
                  </button>
                </div>
              </div>

              {/* Tips block */}
              <div className="bg-slate-950 p-6 rounded-2xl border border-white/[0.06] shadow-xl flex flex-col gap-3" id="speaking-tips-block">
                <h4 className="text-sm font-bold text-amber-400 flex items-center gap-1.5 font-mono">
                  <AlertTriangle className="w-4 h-4" />
                  أهم نصائح الخبراء لجذب الدرجة الكاملة:
                </h4>
                <ul className="text-xs text-slate-300 space-y-2 list-disc pl-4" dir="rtl">
                  <li><strong>استخدم الروابط الذهبية:</strong> ابدأ بتراكيب مثل <code className="text-teal-300 select-all">Meines Erachtens</code> أو <code className="text-teal-300 select-all">Ich stehe auf dem Standpunkt...</code></li>
                  <li><strong>لا تصمت طويلاً:</strong> إذا نسيت تراكيب معينة، استخدم عبارات ربح الوقت: <code className="text-teal-300">Das ist eine facettenreiche Frage...</code></li>
                  <li><strong>شريكك أساسي:</strong> في النقاش، استمع والتفت إليه وعقّب على حججه. لا تتكلم بمفردك!</li>
                </ul>
              </div>
            </div>

            {/* Speaking Chat Interface Column */}
            <div className="lg:col-span-2 flex flex-col h-[650px] bg-slate-950 border border-white/[0.06] rounded-2xl shadow-xl overflow-hidden" id="speaking-chat-panel">
              {/* Simulator Header */}
              <div className="bg-slate-900/60 px-5 py-4 border-b border-white/[0.06] flex items-center justify-between" id="chat-header">
                <div className="flex items-center gap-2">
                  <div className="w-3 h-3 rounded-full bg-emerald-400 animate-pulse"></div>
                  <div>
                    <h4 className="text-sm font-bold text-white">الممتحن المعتمد (TELC KI-Prüfer)</h4>
                    <p className="text-[10px] text-slate-400">حالة الاتصال: محادثة تفاعلية نشطة</p>
                  </div>
                </div>
                <div className="text-[10px] font-mono bg-slate-950 py-1 px-2.5 rounded border border-white/15 text-indigo-300">
                  TEIL {speakingTaskPart}
                </div>
              </div>

              {/* Messages viewport */}
              <div className="flex-1 overflow-y-auto p-4 flex flex-col gap-4 [scrollbar-width:thin]" id="speaking-messages-viewport">
                {speakingMessages.map((msg, idx) => {
                  const isUser = msg.role === 'user';
                  return (
                    <div key={idx} className={`flex flex-col gap-1.5 max-w-[85%] ${isUser ? 'ml-auto items-end' : 'mr-auto items-start'}`} id={`speak-msg-${idx}`}>
                      <div className={`p-4 rounded-2xl text-[14px] leading-relaxed font-sans ${
                        isUser
                          ? 'bg-gradient-to-br from-indigo-600 to-indigo-700 text-white rounded-br-none shadow-md'
                          : 'bg-slate-900 text-slate-200 rounded-bl-none border border-white/[0.04]'
                      }`}>
                        {/* Render textual answer */}
                        <div className="whitespace-pre-line font-medium leading-relaxed">{msg.text}</div>
                      </div>

                      {/* Render feedback metadata if models replied with it */}
                      {!isUser && msg.feedback && (
                        <div className="mt-2 text-xs bg-teal-500/[0.06] border border-teal-500/25 p-3 rounded-xl w-full text-right" dir="rtl" id={`feedback-container-${idx}`}>
                          <div className="text-teal-300 font-bold mb-1 font-mono text-[10px] uppercase tracking-wider">📝 تصحيح وتوجيه من الممتحن:</div>
                          <p className="text-slate-300 text-xs mb-1.5 leading-relaxed">{msg.feedback.hinweise}</p>
                          {msg.feedback.bessereFormulierung && (
                            <div className="bg-slate-900/80 p-2 rounded-lg text-left" dir="ltr">
                              <span className="text-[10px] font-mono text-teal-400 block mb-0.5">💡 أفضل صياغة B2 بديلة:</span>
                              <p className="font-mono text-white text-xs">{msg.feedback.bessereFormulierung}</p>
                            </div>
                          )}
                        </div>
                      )}
                    </div>
                  );
                })}

                {isSimulatingSpeaking && (
                  <div className="flex items-center gap-2 mr-auto bg-slate-900/60 py-2.5 px-4 rounded-xl border border-white/[0.04] text-xs font-mono text-slate-400 animate-pulse" id="speaking-loading">
                    <RefreshCw className="w-3.5 h-3.5 animate-spin text-teal-400" />
                    الممتحن يفكر ويحلل حججك حالياً...
                  </div>
                )}
              </div>

              {/* Chat Input form */}
              <div className="p-4 bg-slate-900/40 border-t border-white/[0.06] flex items-center gap-2 shrink-0" id="chat-input-controls">
                <input
                  type="text"
                  placeholder="اكتب ردك أو مرافعتك بالألمانية هنا..."
                  value={speakingInput}
                  onChange={(e) => setSpeakingInput(e.target.value)}
                  onKeyDown={(e) => e.key === 'Enter' && handleSendSpeakingMessage()}
                  className="flex-1 bg-slate-950 border border-white/10 rounded-xl px-4 py-3 text-sm text-slate-250 placeholder-slate-500 focus:outline-none focus:border-teal-500 text-left font-mono"
                  disabled={isSimulatingSpeaking}
                  id="speaking-text-input-field"
                />
                <button
                  onClick={handleSendSpeakingMessage}
                  className="bg-teal-500 hover:bg-teal-400 p-3 rounded-xl disabled:bg-slate-800 disabled:text-slate-600 transition-all font-semibold shrink-0"
                  disabled={isSimulatingSpeaking || !speakingInput.trim()}
                  id="speaking-send-btn"
                >
                  <Send className="w-4 h-4 text-slate-950" />
                </button>
              </div>
            </div>
          </div>
        )}

        {/* TAB 3: KI SCHREIBEN-KORREKTOR (WRITING FEEDBACK) */}
        {activeTab === 'writing' && (
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 animate-fadeIn" id="writing-tab-view">
            {/* Input Essay Card */}
            <div className="bg-slate-950 p-6 rounded-2xl border border-white/[0.06] shadow-xl flex flex-col gap-4" id="writing-input-card">
              <div className="flex justify-between items-center flex-wrap gap-2">
                <h3 className="text-lg font-bold text-white flex items-center gap-2">
                  <FileText className="w-5 h-5 text-teal-400" />
                  مصحّح الكتابة الآلي لـ TELC B2
                </h3>
                <span className="text-[10px] font-mono bg-indigo-500/10 text-indigo-300 py-1 px-2.5 rounded border border-indigo-500/20">Schreiben Prüfer</span>
              </div>
              <p className="text-xs text-slate-300 leading-relaxed" dir="rtl">
                اكتب أو ألصق رسالتك الرسمية (سواء شكوى Beschwerde أو طلب استفسar Bitte um Informationen). اضغط على زر التقييم بالخلفية وسوف يحلل الذكاء الاصطناعي رسالتك لغوياً وإستراتيجياً ويظهر لك قائمة بالأخطاء والتقديرات!
              </p>

              <div className="grid grid-cols-2 gap-3 mt-1">
                <div>
                  <label className="text-[11px] font-mono text-slate-400 uppercase tracking-wider block mb-1">نوع الرسالة:</label>
                  <select
                    value={essayTaskType}
                    onChange={(e) => setEssayTaskType(e.target.value)}
                    className="w-full bg-slate-900 border border-white/10 text-slate-200 text-xs rounded-lg py-2 px-3 focus:outline-none focus:border-teal-500 font-sans"
                    id="essay-tasktype-select"
                  >
                    <option value="Beschwerdebrief / Reklamation">رسالة شكوى (Beschwerde)</option>
                    <option value="Bitte um Informationen">طلب معلومات واستفسار (Anfrage)</option>
                    <option value="Bewerbung um einen Arbeitsplatz">خطاب تقديم لوظيفة (Bewerbung)</option>
                    <option value="Meinungsäußerung (Blogbeitrag)">كتابة مدونة / إبداء رأي</option>
                  </select>
                </div>
                <div>
                  <label className="text-[11px] font-mono text-slate-400 uppercase tracking-wider block mb-1">الموضوع (Thema):</label>
                  <input
                    type="text"
                    placeholder="مثال: Sprachkurs A+ Seminar"
                    value={essayTopic}
                    onChange={(e) => setEssayTopic(e.target.value)}
                    className="w-full bg-slate-900 border border-white/10 text-slate-200 text-xs rounded-lg py-2 px-3 focus:outline-none focus:border-teal-500 font-sans"
                    id="essay-topic-input"
                  />
                </div>
              </div>

              {/* Text Area */}
              <div className="relative mt-2">
                <textarea
                  value={essayText}
                  onChange={(e) => setEssayText(e.target.value)}
                  placeholder="ألصق أو اكتب رسالتك هنا بحدود 150 إلى 250 كلمة..."
                  className="w-full h-80 bg-slate-900 border border-white/10 rounded-xl p-4 text-xs font-mono text-slate-200 leading-relaxed focus:outline-none focus:border-teal-500 focus:ring-1 focus:ring-teal-500 resize-none"
                  id="essay-textarea"
                />
                <div className="absolute bottom-3 right-3 text-[10px] font-mono text-slate-500">
                  {essayText.trim().split(/\s+/).filter(Boolean).length} كلمة
                </div>
              </div>

              <button
                onClick={handleEvaluateEssay}
                className="w-full py-4 rounded-xl bg-gradient-to-r from-teal-400 to-indigo-500 text-slate-950 font-bold text-xs uppercase tracking-wider flex items-center justify-center gap-2 disabled:opacity-50 hover:opacity-90 shadow-lg shadow-teal-500/10 transition-all duration-200 mt-1"
                disabled={isEvaluatingEssay || !essayText.trim()}
                id="evaluate-essay-btn"
              >
                {isEvaluatingEssay ? (
                  <>
                    <RefreshCw className="w-4 h-4 animate-spin" />
                    جاري التقييم والتدقيق اللغوي بالذكاء الاصطناعي...
                  </>
                ) : (
                  <>
                    <Sparkles className="w-4 h-4" />
                    تقييم المسودة وتصحيح الأخطاء فوراً
                  </>
                )}
              </button>
            </div>

            {/* Essay Evaluation Results Column */}
            <div className="bg-slate-950 p-6 rounded-2xl border border-white/[0.06] shadow-xl flex flex-col gap-4 overflow-y-auto max-h-[600px] [scrollbar-width:thin]" id="essay-results-panel">
              <h3 className="text-lg font-bold text-white mb-2 flex items-center gap-2 border-b border-white/[0.08] pb-3 justify-between">
                <span>📊 نتيجة التدقيق والملاحظات النقدية</span>
                {essayFeedback && (
                  <span className={`text-xs font-mono py-1 px-3 rounded-full border ${
                    essayFeedback.offlineMode
                      ? 'bg-amber-500/10 border-amber-500/20 text-amber-300'
                      : 'bg-emerald-500/10 border-emerald-500/20 text-emerald-300'
                  }`}>
                    {essayFeedback.score || 'غير محدد'}
                  </span>
                )}
              </h3>

              {!essayFeedback && !isEvaluatingEssay && (
                <div className="h-96 flex flex-col items-center justify-center text-slate-500 gap-2 font-mono text-center" id="empty-essay-pnl">
                  <Sparkles className="w-12 h-12 text-slate-700 animate-pulse" />
                  <p className="text-xs">في انتظار كتابة مسودة رسالتك لتسليم التقرير اللغوي</p>
                </div>
              )}

              {isEvaluatingEssay && (
                <div className="h-96 flex flex-col items-center justify-center text-slate-400 gap-3 text-center" id="loading-essay-pnl">
                  <RefreshCw className="w-10 h-10 text-teal-400 animate-spin" />
                  <p className="text-xs font-mono">المدقق يقرأ موضوعك ويستخرج الأخطاء النحوية والصياغات البديلة الآن...</p>
                </div>
              )}

              {essayFeedback && (
                <div className="flex flex-col gap-6 animate-scaleIn text-right" dir="rtl" id="essay-feedback-container">
                  {/* General feedback review */}
                  <div>
                    <h4 className="text-sm font-bold text-teal-300 font-mono mb-2 uppercase tracking-wide">التقييم الجمالي والأسلوب للرسالة:</h4>
                    <p className="text-xs text-slate-250 leading-relaxed font-sans bg-slate-900/60 p-4 rounded-xl border border-white/[0.04]">
                      {essayFeedback.stilKritik}
                    </p>
                  </div>

                  {/* Grammar correction table list */}
                  {essayFeedback.grammatikFehler && essayFeedback.grammatikFehler.length > 0 && (
                    <div>
                      <h4 className="text-sm font-bold text-rose-400 font-mono mb-2 uppercase tracking-wide">الأخطاء النحوية والصياغية المستكشفة:</h4>
                      <div className="flex flex-col gap-3">
                        {essayFeedback.grammatikFehler.map((err: any, idx: number) => (
                          <div key={idx} className="bg-rose-500/[0.03] border border-rose-500/20 p-3.5 rounded-xl flex flex-col gap-2 shadow" id={`err-block-${idx}`}>
                            <div className="flex flex-col md:flex-row md:items-center justify-between gap-1.5 border-b border-rose-500/[0.08] pb-1.5" dir="ltr">
                              <span className="text-[10px] font-mono text-rose-400 bg-rose-400/10 px-2 py-0.5 rounded border border-rose-400/20">Falsch (خطأ)</span>
                              <div className="text-xs font-mono text-rose-300 line-through text-left w-full mt-1 md:mt-0">{err.original}</div>
                            </div>
                            <div className="flex flex-col md:flex-row md:items-center justify-between gap-1.5" dir="ltr">
                              <span className="text-[10px] font-mono text-emerald-400 bg-emerald-400/10 px-2 py-0.5 rounded border border-emerald-400/20">Richtig (صحيح)</span>
                              <div className="text-xs font-mono text-emerald-300 font-bold text-left w-full">{err.korrektur}</div>
                            </div>
                            <p className="text-xs text-slate-300 mt-1" dir="rtl">💡 <strong>السبب:</strong> {err.erklärung}</p>
                          </div>
                        ))}
                      </div>
                    </div>
                  )}

                  {/* B2 Alternatives */}
                  {essayFeedback.b2Alternativen && essayFeedback.b2Alternativen.length > 0 && (
                    <div>
                      <h4 className="text-sm font-bold text-indigo-400 font-mono mb-2 uppercase tracking-wide">ترقية التراكيب لعلامات متميزة:</h4>
                      <div className="flex flex-col gap-3">
                        {essayFeedback.b2Alternativen.map((alt: any, idx: number) => (
                          <div key={idx} className="bg-indigo-500/[0.03] border border-indigo-500/20 p-3.5 rounded-xl flex flex-col gap-2" id={`alt-block-${idx}`}>
                            <div className="text-left w-full text-xs" dir="ltr">
                              <div className="text-slate-400 text-[10px] mb-0.5">الصياغة البسيطة (العادية):</div>
                              <div className="font-mono text-slate-300 italic mb-1.5">{alt.einfach}</div>
                              <div className="text-teal-400 text-[10px] font-bold mb-0.5">الصياغة الراقية B2 الموصى بها:</div>
                              <div className="font-mono text-white font-bold">{alt.gehoben}</div>
                            </div>
                            <p className="text-xs text-slate-300 mt-1" dir="rtl">💡 {alt.erklärung}</p>
                          </div>
                        ))}
                      </div>
                    </div>
                  )}

                  {/* Finale review */}
                  <div>
                    <h4 className="text-sm font-bold text-emerald-400 font-mono mb-2 uppercase tracking-wide">خلاصة وخطة تحسين عاجلة:</h4>
                    <p className="text-xs text-slate-200 bg-slate-900/60 p-4 rounded-xl border border-white/[0.04] leading-relaxed">
                      {essayFeedback.fazit}
                    </p>
                  </div>
                </div>
              )}
            </div>
          </div>
        )}

        {/* TAB 4: B2 WORTSCHATZ, VERBS & NOMEN-VERB */}
        {activeTab === 'wortschatz' && (
          <div className="flex flex-col gap-6 animate-fadeIn" id="wortschatz-tab-view">
            {/* Wortschatz Inner Sub-Navigation */}
            <div className="bg-slate-950 p-2 rounded-2xl border border-white/[0.06] flex gap-1 font-mono tracking-wider text-xs justify-center md:justify-start" id="wortschatz-subnav-panel">
              {[
                { id: 'vocabulary', label: '500 Wortschatz B2', icon: Book, ar: 'المفردات المتقدمة' },
                { id: 'verbs', label: 'Verben mit Präpositionen (150)', icon: Code, ar: 'الأفعال مع حروف الجر' },
                { id: 'nomen-verb', label: 'Nomen-Verb-Verbindungen (100)', icon: Award, ar: 'تراكيب الاسم والفاعل' }
              ].map(sub => {
                const Icon = sub.icon;
                const isSubActive = wortschatzSubTab === sub.id;
                return (
                  <button
                    key={sub.id}
                    onClick={() => {
                      setWortschatzSubTab(sub.id as any);
                      setSearchQuery('');
                    }}
                    className={`py-2 px-4 rounded-xl flex items-center gap-2 transition-all cursor-pointer ${
                      isSubActive ? 'bg-slate-800 text-white font-bold' : 'text-slate-400 hover:text-white'
                    }`}
                    id={`sub-tab-${sub.id}`}
                  >
                    <Icon className="w-3.5 h-3.5" />
                    <div className="text-left">
                      <div>{sub.label}</div>
                      <div className="text-[9px] opacity-70 font-normal">{sub.ar}</div>
                    </div>
                  </button>
                );
              })}
            </div>

            {/* VOCABULARY SUBTAB */}
            {wortschatzSubTab === 'vocabulary' && (
              <div className="flex flex-col gap-6" id="vocab-view">
                {/* Intro & filters row */}
                <div className="bg-slate-950 p-4 rounded-xl border border-white/[0.06] flex flex-col md:flex-row gap-3 items-center justify-between" id="vocab-filters">
                  <div className="relative w-full md:w-96">
                    <Search className="w-4 h-4 text-slate-500 absolute left-3.5 top-1/2 -translate-y-1/2" />
                    <input
                      type="text"
                      placeholder="ابحث عن كلمة ألمانية أو مرادف أو ترجمة..."
                      value={searchQuery}
                      onChange={(e) => setSearchQuery(e.target.value)}
                      className="w-full bg-slate-900/60 pl-10 pr-4 py-2 text-sm text-slate-200 rounded-lg placeholder-slate-500 border border-white/10 focus:border-teal-500 focus:outline-none focus:ring-1 focus:ring-teal-500 font-sans"
                      id="search-vocab-input"
                    />
                  </div>
                  <div className="flex gap-2 w-full md:w-auto">
                    <select
                      value={vocabThemeFilter}
                      onChange={(e) => setVocabThemeFilter(e.target.value)}
                      className="bg-slate-900 px-3 py-1.5 text-xs text-slate-300 rounded-lg border border-white/10 focus:outline-none"
                      id="theme-vocab-select"
                    >
                      <option value="all">كل مجالات الكلمات</option>
                      <option value="Arbeit">Arbeit (العمل)</option>
                      <option value="Gesundheit">Gesundheit (الصحة)</option>
                      <option value="Umwelt">Umwelt (البيئة)</option>
                      <option value="Digitalisierung">Digitalisierung (الرقمنة)</option>
                      <option value="AllgemeinB2">Allgemein (عام ومصطلحات ربط)</option>
                    </select>
                  </div>
                </div>

                {/* Display list row */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4" id="vocab-items-grid">
                  {wortschatzData
                    .filter(v => {
                      const matS = v.word.toLowerCase().includes(searchQuery.toLowerCase()) ||
                                   v.translationAr.includes(searchQuery) ||
                                   v.synonyms.some(s => s.toLowerCase().includes(searchQuery.toLowerCase()));
                      const matT = vocabThemeFilter === 'all' || v.theme === vocabThemeFilter;
                      return matS && matT;
                    })
                    .map((item, idx) => (
                      <div key={idx} className="bg-slate-950 p-5 rounded-2xl border border-white/[0.04] hover:border-white/[0.08] transition-all flex flex-col gap-2" id={`vocab-item-${idx}`}>
                        <div className="flex items-center justify-between border-b border-white/[0.05] pb-2 text-xs">
                          <span className="font-mono text-teal-400 capitalize bg-teal-500/10 px-2 py-0.5 rounded">
                            {item.partOfSpeech}
                          </span>
                          <span className="text-slate-500 text-[10px] uppercase tracking-wider">
                            # {item.theme}
                          </span>
                        </div>

                        <div className="text-lg font-bold text-white font-sans mt-1">
                          {item.word}
                        </div>

                        <p className="text-sm text-teal-300 font-sans font-semibold text-right" dir="rtl">
                          {item.translationAr}
                        </p>

                        {/* Synonyms block */}
                        {item.synonyms && item.synonyms.length > 0 && (
                          <div className="flex flex-wrap gap-1.5 my-1.5 items-center">
                            <span className="text-[10px] font-mono text-slate-500 uppercase">المرادفات (Synonyme):</span>
                            {item.synonyms.map((syn, sIdx) => (
                              <span key={sIdx} className="text-[10px] font-mono bg-slate-900 border border-white/5 text-slate-300 py-0.5 px-2 rounded-full">
                                {syn}
                              </span>
                            ))}
                          </div>
                        )}

                        {/* German example */}
                        <div className="bg-slate-900/60 p-3 rounded-xl border border-white/[0.04] flex flex-col gap-1 text-[13px] font-sans">
                          <span className="text-[9px] font-mono text-slate-500 uppercase">Beispiel (مثال):</span>
                          <p className="font-medium text-slate-200 leading-normal">{item.exampleDe}</p>
                          <p className="text-slate-400 text-xs text-right pr-2" dir="rtl">{item.exampleAr}</p>
                        </div>
                      </div>
                    ))}
                </div>
              </div>
            )}

            {/* VERBS WITH PREPOSITIONS SUBTAB */}
            {wortschatzSubTab === 'verbs' && (
              <div className="flex flex-col gap-6" id="verbs-prepositions-view">
                {/* Search Bar */}
                <div className="relative w-full md:w-96">
                  <Search className="w-4 h-4 text-slate-500 absolute left-3.5 top-1/2 -translate-y-1/2" />
                  <input
                    type="text"
                    placeholder="ابحث عن فعل، حرف جر، أو معنى بالعربية..."
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    className="w-full bg-slate-950 pl-10 pr-4 py-2 text-sm text-slate-200 rounded-lg placeholder-slate-500 border border-white/10 focus:border-teal-500 focus:outline-none"
                    id="search-verbs-input"
                  />
                </div>

                {/* Table Layout */}
                <div className="bg-slate-950 rounded-2xl border border-white/[0.06] overflow-x-auto shadow-xl" id="verbs-table-container">
                  <table className="w-full font-sans text-left border-collapse">
                    <thead>
                      <tr className="bg-slate-900 border-b border-white/[0.08] text-slate-400 text-xs font-mono tracking-wider">
                        <th className="py-3.5 px-4">الفعل (Verb)</th>
                        <th className="py-3.5 px-4 text-center">حرف الجر (Präposition)</th>
                        <th className="py-3.5 px-4 text-center">الحالة (Kasus)</th>
                        <th className="py-3.5 px-4 text-right">المعنى العربي</th>
                        <th className="py-3.5 px-4 min-w-[300px]">المثال الألماني و الترجمة</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-white/[0.04] text-xs">
                      {verbenPrepositionenData
                        .filter(v => v.verb.toLowerCase().includes(searchQuery.toLowerCase()) ||
                                     v.preposition.toLowerCase().includes(searchQuery.toLowerCase()) ||
                                     v.meaningAr.includes(searchQuery))
                        .map((item, idx) => (
                          <tr key={idx} className="hover:bg-white/[0.02] transition-colors duration-150" id={`verb-row-${idx}`}>
                            <td className="py-4 px-4 font-bold text-white text-[13px]">{item.verb}</td>
                            <td className="py-4 px-4 text-center">
                              <span className="bg-indigo-500/10 text-indigo-300 border border-indigo-500/20 px-2.5 py-1 rounded-md font-mono font-bold">
                                {item.preposition}
                              </span>
                            </td>
                            <td className="py-4 px-4 text-center">
                              <span className={`px-2 py-0.5 rounded text-[10px] font-mono ${
                                item.case === 'Akkusativ'
                                  ? 'bg-amber-500/10 text-amber-300 border border-amber-500/20'
                                  : 'bg-teal-500/10 text-teal-300 border border-teal-500/20'
                              }`}>
                                {item.case}
                              </span>
                            </td>
                            <td className="py-4 px-4 text-right font-semibold text-teal-400" dir="rtl">{item.meaningAr}</td>
                            <td className="py-2.5 px-4 text-slate-300 font-sans leading-relaxed">
                              <div className="font-medium text-[12px]">{item.exampleDe}</div>
                              <div className="text-[11px] text-slate-500 text-right pr-2" dir="rtl">{item.exampleAr}</div>
                            </td>
                          </tr>
                        ))}
                    </tbody>
                  </table>
                </div>
              </div>
            )}

            {/* NOMEN-VERB COMPOSITES SUBTAB */}
            {wortschatzSubTab === 'nomen-verb' && (
              <div className="flex flex-col gap-6" id="nomen-verb-view">
                {/* Search Bar */}
                <div className="relative w-full md:w-96">
                  <Search className="w-4 h-4 text-slate-500 absolute left-3.5 top-1/2 -translate-y-1/2" />
                  <input
                    type="text"
                    placeholder="بحث في تراكيب اسم وفعل مثل Entscheidung..."
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    className="w-full bg-slate-950 pl-10 pr-4 py-2 text-sm text-slate-200 rounded-lg placeholder-slate-500 border border-white/10"
                    id="search-nomen-verb-input"
                  />
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4" id="nomen-verb-grid">
                  {nomenVerbData
                    .filter(nv => nv.combination.toLowerCase().includes(searchQuery.toLowerCase()) ||
                                  nv.meaningAr.includes(searchQuery))
                    .map((item, idx) => (
                      <div key={idx} className="bg-slate-950 p-5 rounded-2xl border border-white/[0.04] flex flex-col gap-2.5 shadow hover:scale-[1.01] duration-150" id={`nomen-verb-${idx}`}>
                        <div className="flex justify-between items-center flex-wrap gap-2">
                          <span className="font-mono text-base font-bold text-teal-300">
                            {item.combination}
                          </span>
                          <span className="text-[10px] font-mono text-indigo-400 bg-indigo-500/10 px-2 py-0.5 rounded uppercase">
                            (= {item.meaningDe})
                          </span>
                        </div>

                        <div className="text-right font-sans text-sm font-bold text-slate-350" dir="rtl">
                          {item.meaningAr}
                        </div>

                        <div className="border-t border-white/[0.04] p-3 rounded-lg bg-slate-900/40">
                          <span className="text-[9px] font-mono text-slate-500 uppercase block mb-1">Beispiel (المثال):</span>
                          <div className="text-xs font-mono text-white tracking-wide">{item.exampleDe}</div>
                          <div className="text-xs text-slate-400 text-right mt-1" dir="rtl">{item.exampleAr}</div>
                        </div>
                      </div>
                    ))}
                </div>
              </div>
            )}
          </div>
        )}

        {/* TAB 5: TYPISCHE TELC-THEMEN & ARGUMENTATION BAUSTEINE */}
        {activeTab === 'topics' && (
          <div className="grid grid-cols-1 lg:grid-cols-4 gap-6 animate-fadeIn" id="topics-tab-view">
            {/* List of typical themes sidebar */}
            <div className="lg:col-span-1 flex flex-col gap-2" id="topics-sidebar">
              <div className="text-[11px] font-mono tracking-wider font-semibold uppercase text-slate-500 px-2">مواضيع TELC الشائعة</div>
              {topicsData.map(topic => (
                <button
                  key={topic.id}
                  onClick={() => setSelectedTopicId(topic.id)}
                  className={`w-full py-3.5 px-4 rounded-xl text-left transition-all flex flex-col gap-1 items-start ${
                    selectedTopicId === topic.id
                      ? 'bg-gradient-to-r from-teal-500/15 to-indigo-500/15 text-white border border-teal-500/30'
                      : 'text-slate-400 hover:bg-white/[0.03] hover:text-white'
                  }`}
                  id={`topic-select-btn-${topic.id}`}
                >
                  <span className="font-bold text-[13px]">{topic.titleDe}</span>
                  <span className="text-[10px] text-slate-400 font-sans">{topic.titleAr}</span>
                </button>
              ))}
            </div>

            {/* Selected Topic Content and arguments panel */}
            <div className="lg:col-span-3 flex flex-col gap-6" id="topic-main-content">
              {(() => {
                const topic = topicsData.find(t => t.id === selectedTopicId);
                if (!topic) return null;

                return (
                  <div className="flex flex-col gap-6 animate-scaleIn" id={`topic-detail-${topic.id}`}>
                    {/* Header Info */}
                    <div className="bg-slate-950 p-6 rounded-2xl border border-white/[0.06] shadow-xl relative overflow-hidden" id={`topic-header-${topic.id}`}>
                      <div className="absolute right-0 top-0 w-40 h-40 bg-teal-500/10 rounded-full blur-2xl"></div>
                      <h3 className="text-xl font-bold text-white mb-1 tracking-tight font-sans">{topic.titleDe}</h3>
                      <p className="text-sm text-teal-400 font-medium tracking-wide">{topic.titleAr}</p>
                    </div>

                    {/* Vocabulary Checklist */}
                    <div className="bg-slate-950 p-6 rounded-2xl border border-white/[0.06] shadow-xl flex flex-col gap-4" id={`topic-vocab-block-${topic.id}`}>
                      <h4 className="text-sm font-bold font-mono tracking-wider uppercase text-slate-400 border-b border-white/[0.06] pb-2">
                        أهم المفردات المطلوبة للموضوع (Wortschatz / Begriffe):
                      </h4>
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        {topic.vocabulary.map((vocab, vIdx) => (
                          <div key={vIdx} className="bg-slate-900/60 p-3.5 rounded-xl border border-white/[0.04] flex items-center justify-between" id={`vocab-pt-${vIdx}`}>
                            <span className="font-mono text-[13px] font-bold text-white">{vocab.wordDe}</span>
                            <span className="text-xs text-teal-400 text-right ml-4 font-bold" dir="rtl">{vocab.wordAr}</span>
                          </div>
                        ))}
                      </div>
                    </div>

                    {/* Highly relevant Phrases */}
                    <div className="bg-slate-950 p-6 rounded-2xl border border-white/[0.06] shadow-xl flex flex-col gap-4" id={`topic-phrases-block-${topic.id}`}>
                      <h4 className="text-sm font-bold font-mono tracking-wider uppercase text-slate-400 border-b border-white/[0.06] pb-2">
                        عبارات جاهزة لمرافعتك (Relevante Sätze):
                      </h4>
                      <div className="flex flex-col gap-3">
                        {topic.phrasesDe.map((phrase, pIdx) => (
                          <div key={pIdx} className="bg-slate-900/40 p-3 rounded-lg border border-white/[0.03] font-mono text-xs text-slate-200" id={`phrase-el-${pIdx}`}>
                            👉 {phrase}
                          </div>
                        ))}
                      </div>
                    </div>

                    {/* Arguments PRO & CON Split */}
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6" id={`topic-args-block-${topic.id}`}>
                      {/* pros column */}
                      <div className="bg-slate-950 p-6 rounded-2xl border border-white/[0.06] shadow-xl flex flex-col gap-4" id={`pro-col-${topic.id}`}>
                        <h4 className="text-sm font-bold font-mono tracking-wider uppercase text-emerald-400 border-b border-white/[0.06] pb-2 flex items-center gap-1.5">
                          <span className="w-1.5 h-3 bg-emerald-400 rounded-full"></span>
                          الحجج المؤيدة (Pro-Argumente)
                        </h4>
                        <div className="flex flex-col gap-4">
                          {topic.pros.map((p, idx) => (
                            <div key={idx} className="bg-emerald-500/[0.01] border border-emerald-500/10 p-3.5 rounded-xl flex flex-col gap-1.5" id={`pro-pt-${idx}`}>
                              <p className="font-mono text-xs text-emerald-300 font-semibold">{p.pointDe}</p>
                              <p className="text-xs text-slate-400 text-right font-sans italic" dir="rtl">{p.pointAr}</p>
                            </div>
                          ))}
                        </div>
                      </div>

                      {/* cons column */}
                      <div className="bg-slate-950 p-6 rounded-2xl border border-white/[0.06] shadow-xl flex flex-col gap-4" id={`con-col-${topic.id}`}>
                        <h4 className="text-sm font-bold font-mono tracking-wider uppercase text-rose-400 border-b border-white/[0.06] pb-2 flex items-center gap-1.5">
                          <span className="w-1.5 h-3 bg-rose-400 rounded-full"></span>
                          الحجج المعارضة (Contra-Argumente)
                        </h4>
                        <div className="flex flex-col gap-4">
                          {topic.cons.map((c, idx) => (
                            <div key={idx} className="bg-rose-500/[0.01] border border-rose-500/10 p-3.5 rounded-xl flex flex-col gap-1.5" id={`con-pt-${idx}`}>
                              <p className="font-mono text-xs text-rose-300 font-semibold">{c.pointDe}</p>
                              <p className="text-xs text-slate-400 text-right font-sans italic" dir="rtl">{c.pointAr}</p>
                            </div>
                          ))}
                        </div>
                      </div>
                    </div>

                    {/* Sample Answer Frame */}
                    <div className="bg-slate-950 p-6 rounded-2xl border border-white/[0.06] shadow-xl flex flex-col gap-4" id={`topic-sample-${topic.id}`}>
                      <h4 className="text-sm font-bold font-mono tracking-wider uppercase text-indigo-400 border-b border-white/[0.06] pb-2 flex items-center gap-1.5">
                        <span className="w-1.5 h-3 bg-indigo-400 rounded-full"></span>
                        سؤال محتمل في الامتحان مع جواب نموذجي:
                      </h4>

                      <div className="bg-slate-900/60 p-4 rounded-xl border border-white/[0.04] flex flex-col gap-3">
                        <div className="text-xs font-mono text-amber-300 font-bold">
                          ❓ {topic.sampleAnswer.question}
                        </div>
                        <div className="border-t border-white/[0.05] my-1"></div>
                        <div className="text-sm font-sans text-slate-200 leading-relaxed italic">
                          {topic.sampleAnswer.answerDe}
                        </div>
                        <div className="text-xs text-slate-400 text-right mt-1 font-sans border-t border-white/[0.04] pt-2" dir="rtl">
                          {topic.sampleAnswer.answerAr}
                        </div>
                      </div>
                    </div>
                  </div>
                );
              })()}
            </div>
          </div>
        )}

        {/* TAB 6: LERNKARTEN (FLASHCARDS) TRAINER */}
        {activeTab === 'flashcards' && (
          <div className="max-w-2xl mx-auto w-full flex flex-col gap-6 animate-fadeIn" id="flashcards-tab-view">
            <div className="bg-slate-950 p-5 rounded-2xl border border-white/[0.06] shadow-xl flex flex-col gap-4 text-center" id="flashcards-ctrls">
              <h3 className="text-base font-bold text-white">بطاقات المراجعة التفاعلية والتحضير السريع</h3>
              <p className="text-xs text-slate-300" dir="rtl">
                مرن ذاكرتك اللغوية بالتنقل السريع بين العربية والألمانية. يمكنك تغيير فئة المراجعة وتحديد اتجاه الترجمة للاختبار.
              </p>

              {/* controls row */}
              <div className="flex flex-wrap gap-2 justify-center mt-1">
                <select
                  value={flashcardCategory}
                  onChange={(e) => setFlashcardCategory(e.target.value as any)}
                  className="bg-slate-900 px-3 py-1.5 text-xs text-slate-300 rounded-lg border border-white/10"
                  id="fl-cat-select"
                >
                  <option value="All">كل البطاقات</option>
                  <option value="Redemittel">Redemittel (العبارات)</option>
                  <option value="Wortschatz">Wortschatz (المفردات)</option>
                  <option value="Nomen-Verb">Nomen-Verb (التركيبات الاسمية)</option>
                  <option value="Präpositionen">Präpositionen (حروف الجر)</option>
                </select>

                <select
                  value={flashcardDirection}
                  onChange={(e) => setFlashcardDirection(e.target.value as any)}
                  className="bg-slate-900 px-3 py-1.5 text-xs text-slate-300 rounded-lg border border-white/10"
                  id="fl-dir-select"
                >
                  <option value="de-ar">الألمانية ➔ العربية</option>
                  <option value="ar-de">العربية ➔ الألمانية</option>
                </select>
              </div>
            </div>

            {/* Flat Flip Card Canvas */}
            {filteredFlashcards.length > 0 ? (
              <div className="flex flex-col gap-4" id="flashcard-canvas-layout">
                {/* Visual card */}
                <div
                  onClick={() => setIsCardFlipped(!isCardFlipped)}
                  className={`bg-gradient-to-b from-slate-950 to-slate-900 rounded-3xl p-8 border border-white/[0.08] shadow-2xl h-80 flex flex-col items-center justify-center cursor-pointer select-none text-center relative overflow-hidden transition-all duration-300 hover:border-teal-500/50 ${
                    isCardFlipped ? 'shadow-teal-500/5' : 'shadow-indigo-500/5'
                  }`}
                  id="flashcard-interactive-box"
                >
                  {/* Decorative background glow */}
                  <div className={`absolute bottom-0 right-0 w-24 h-24 rounded-full blur-2xl ${
                    isCardFlipped ? 'bg-teal-500/10' : 'bg-indigo-300/10'
                  }`}></div>

                  <div className="text-[10px] font-mono tracking-wider text-slate-500 bg-slate-900 border border-white/5 py-1 px-3 rounded-full uppercase absolute top-4 left-4">
                    {filteredFlashcards[currentFlashcardIndex].category}
                  </div>

                  <div className="text-slate-500 text-[10px] font-mono absolute top-4' right-4 whitespace-nowrap">
                    بطاقة {currentFlashcardIndex + 1} من {filteredFlashcards.length}
                  </div>

                  {/* Body text depending on flipping state and direction */}
                  <div className="flex flex-col gap-4 w-full">
                    {!isCardFlipped ? (
                      <div>
                        {flashcardDirection === 'de-ar' ? (
                          <div className="text-xl md:text-2xl font-bold font-sans text-white tracking-wide">
                            {filteredFlashcards[currentFlashcardIndex].front}
                          </div>
                        ) : (
                          <div className="text-lg md:text-xl font-bold font-sans text-teal-300" dir="rtl">
                            {filteredFlashcards[currentFlashcardIndex].back}
                          </div>
                        )}
                        <span className="text-[10px] font-mono text-slate-550 block mt-6">انقر هنا لقلب البطاقة ومعرفة الترجمة 🔄</span>
                      </div>
                    ) : (
                      <div className="animate-fadeIn">
                        {flashcardDirection === 'de-ar' ? (
                          <div className="text-lg md:text-xl font-bold font-sans text-teal-300" dir="rtl">
                            {filteredFlashcards[currentFlashcardIndex].back}
                          </div>
                        ) : (
                          <div className="text-xl md:text-2xl font-bold font-sans text-white tracking-wide">
                            {filteredFlashcards[currentFlashcardIndex].front}
                          </div>
                        )}

                        {filteredFlashcards[currentFlashcardIndex].extra && (
                          <p className="text-xs text-slate-450 italic mt-4 max-w-sm mx-auto leading-relaxed" dir="ltr">
                            {filteredFlashcards[currentFlashcardIndex].extra}
                          </p>
                        )}
                        <span className="text-[10px] font-mono text-slate-550 block mt-6">انقر للرجوع لوجه البطاقة الأساسي 🔄</span>
                      </div>
                    )}
                  </div>
                </div>

                {/* Back and Next keys */}
                <div className="flex justify-between items-center gap-4 px-4" id="fl-control-buttons">
                  <button
                    onClick={prevFlashcard}
                    className="bg-slate-950 border border-white/10 hover:border-white/20 text-slate-300 font-mono text-xs py-2 px-5 rounded-xl transition-all"
                    id="fl-prev-btn"
                  >
                    السابق
                  </button>
                  <button
                    onClick={() => setIsCardFlipped(!isCardFlipped)}
                    className="bg-slate-900 border border-white/10 text-slate-400 font-mono text-xs py-1.5 px-3 rounded-lg"
                    id="fl-flip-btn"
                  >
                    عرض الإجابة (قلب)
                  </button>
                  <button
                    onClick={nextFlashcard}
                    className="bg-teal-500 hover:bg-teal-400 text-slate-950 font-bold text-xs font-mono py-2 px-5 rounded-xl transition-all"
                    id="fl-next-btn"
                  >
                    التالي
                  </button>
                </div>
              </div>
            ) : (
              <div className="bg-slate-950 p-10 rounded-2xl text-center text-slate-500 font-mono text-xs border border-white/[0.04]" id="fl-empty">
                لا يتوفر بطاقات متطابقة تحت هذه التصنيفات
              </div>
            )}
          </div>
        )}

        {/* TAB 7: HÄUFIGE FEHLER (TYPICAL ERRORS) */}
        {activeTab === 'errors' && (
          <div className="flex flex-col gap-6 animate-fadeIn" id="errors-tab-view">
            {/* Intro text */}
            <div className="bg-slate-950 p-6 rounded-2xl border border-white/[0.06] shadow-xl relative overflow-hidden" id="errors-intro-card">
              <h3 className="text-xl font-bold text-white mb-2 flex items-center gap-2">
                <AlertTriangle className="w-5 h-5 text-rose-400" />
                تجنب أخطاء الناطقين بالعربية الأكثر شيوعاً في B2
              </h3>
              <p className="text-sm text-slate-300 leading-relaxed max-w-3xl">
                بسبب التباين الهيكلي بين اللغتين العربية والألمانية، هناك ميل طبيعي لارتكاب تركيبات غير دقيقة أو ترجمات حرفية تضر برصانة اللغة. في أدناه، قمنا بتوضيح الفوارق بين الصواب والخطأ مع الشرح والتعليل.
              </p>
            </div>

            {/* Error compare list */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6" id="errors-items-container">
              {commonErrorsData.map(item => (
                <div key={item.id} className="bg-slate-950 p-6 rounded-2xl border border-white/[0.06] shadow flex flex-col gap-4 relative" id={`err-card-${item.id}`}>
                  <div className="absolute top-4 right-4 text-[10px] font-mono text-slate-500 bg-slate-900 border border-white/5 py-0.5 px-2 rounded-full uppercase">
                    {item.errorCategory}
                  </div>

                  <h4 className="text-xs font-bold text-slate-400 tracking-wider font-mono">
                    القضية والتركيب: {item.arabicTranslation}
                  </h4>

                  {/* Wrong version */}
                  <div className="bg-rose-500/[0.02] border border-rose-500/15 p-4 rounded-xl flex items-start gap-3" id={`wrong-subblock-${item.id}`}>
                    <span className="text-[10px] bg-rose-400/10 border border-rose-400/20 text-rose-400 py-0.5 px-2.5 rounded font-mono font-bold shrink-0">FALSCH (خطأ)</span>
                    <div className="font-mono text-[14px] text-rose-300 leading-relaxed font-semibold">
                      {item.wrongDe}
                    </div>
                  </div>

                  {/* Correct version */}
                  <div className="bg-emerald-500/[0.02] border border-emerald-500/15 p-4 rounded-xl flex items-start gap-3" id={`right-subblock-${item.id}`}>
                    <span className="text-[10px] bg-emerald-400/10 border border-emerald-400/20 text-emerald-400 py-0.5 px-2.5 rounded font-mono font-bold shrink-0">RICHTIG (صواب)</span>
                    <div className="font-mono text-[14px] text-emerald-300 leading-relaxed font-bold">
                      {item.correctDe}
                    </div>
                  </div>

                  {/* Explanation in Arabic */}
                  <p className="text-xs text-slate-300 leading-relaxed text-right font-sans" dir="rtl">
                    🚨 <strong>التحليل والسبب:</strong> {item.explanationAr}
                  </p>
                </div>
              ))}
            </div>
          </div>
        )}
      </main>

      {/* Persistent Subtle Footer */}
      <footer className="bg-slate-950 border-t border-white/[0.06] py-5 px-6 shrink-0 text-center font-mono text-[11px] text-slate-500" id="app-footer">
        <div className="max-w-7xl mx-auto flex flex-col sm:flex-row justify-between items-center gap-3">
          <p>© 2026 TELC B2 Prüfungshelfer Portal. Alle Rechte vorbehalten.</p>
          <p className="flex items-center gap-1.5 grayscale opacity-75">
            Powered by Google Gemini 2.5 & AI Studio Build
          </p>
        </div>
      </footer>
    </div>
  );
}
