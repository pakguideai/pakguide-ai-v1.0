import React, { useState, useEffect } from "react";
import { legalDatabase, LegalStatute } from "../data/legalDatabase";
import { guidesData } from "../data/guides";
import { translations, Language } from "../data/translations";
import { Shield, Scale, BookOpen, User, Bookmark, Share2, Printer, Link2, Twitter, ArrowLeft, ArrowRight, MessageSquare, AlertCircle, BookMarked, Sparkles } from "lucide-react";

interface StatuteReaderProps {
  statute: LegalStatute;
  onNavigateToStatute: (id: string) => void;
  onNavigateToTab: (tab: string) => void;
  lang: Language;
  bookmarks: string[];
  onToggleBookmark: (id: string) => void;
}

export default function StatuteReader({
  statute,
  onNavigateToStatute,
  onNavigateToTab,
  lang,
  bookmarks,
  onToggleBookmark,
}: StatuteReaderProps) {
  const [showToast, setShowToast] = useState(false);
  const [toastMessage, setToastMessage] = useState("");
  const [scrollProgress, setScrollProgress] = useState(0);

  const t = translations[lang];

  // Calculate Reading Progress
  useEffect(() => {
    const handleScroll = () => {
      const totalScroll = document.documentElement.scrollHeight - window.innerHeight;
      if (totalScroll > 0) {
        const progress = (window.scrollY / totalScroll) * 100;
        setScrollProgress(progress);
      }
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Scroll to top when statute changes
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  }, [statute]);

  const triggerToast = (msg: string) => {
    setToastMessage(msg);
    setShowToast(true);
    setTimeout(() => setShowToast(false), 2500);
  };

  const handleCopyLink = () => {
    const url = `${window.location.origin}/#/statute/${statute.id}`;
    navigator.clipboard.writeText(url);
    triggerToast(t.copyLink + "!");
  };

  const handleShareWhatsApp = () => {
    const text = encodeURIComponent(`Pakistani Legal Guide - ${statute.section}: ${statute.title}. Read details here: `);
    const url = encodeURIComponent(`${window.location.origin}/#/statute/${statute.id}`);
    window.open(`https://api.whatsapp.com/send?text=${text}${url}`, "_blank");
  };

  const handleShareTwitter = () => {
    const text = encodeURIComponent(`Studying Pakistan Penal Code ${statute.section}: ${statute.title}.`);
    const url = encodeURIComponent(`${window.location.origin}/#/statute/${statute.id}`);
    window.open(`https://twitter.com/intent/tweet?text=${text}&url=${url}`, "_blank");
  };

  const handlePrint = () => {
    window.print();
  };

  const isBookmarked = bookmarks.includes(statute.id);

  // Find other sections in same chapter (up to 5 related items)
  // Let's filter from all matching chapter names, exclude current statute
  // To keep it high performance, import the database on demand
  const getChapterSiblings = (): LegalStatute[] => {
    return legalDatabase
      .filter((item) => item.chapter === statute.chapter && item.id !== statute.id)
      .slice(0, 5);
  };

  const siblings = getChapterSiblings();

  // Find related primary guide
  const matchingGuide = guidesData.find(g => g.parentSection === statute.parentSection);

  const getSectionIcon = () => {
    switch (statute.parentSection) {
      case "police": return <Shield className="h-4.5 w-4.5" />;
      case "court": return <Scale className="h-4.5 w-4.5" />;
      case "laws": return <BookOpen className="h-4.5 w-4.5" />;
      case "services": return <User className="h-4.5 w-4.5" />;
      default: return <BookMarked className="h-4.5 w-4.5" />;
    }
  };

  return (
    <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8 relative" id="statute-reader-container">
      
      {/* Sleek Reading Progress Bar */}
      <div 
        className="fixed top-16 left-0 right-0 h-1 bg-emerald-500 z-50 transition-all duration-100" 
        style={{ width: `${scrollProgress}%` }}
        id="statute-progress-bar"
      />

      {/* Toast Popup */}
      {showToast && (
        <div className="fixed bottom-5 right-5 z-50 flex items-center gap-2 rounded-xl bg-slate-900 px-4 py-3 text-sm text-white shadow-lg dark:bg-emerald-600 transition-all animate-bounce" id="statute-toast">
          <Link2 className="h-4 w-4 shrink-0" />
          <span>{toastMessage}</span>
        </div>
      )}

      {/* Breadcrumb row */}
      <div className="flex flex-wrap items-center justify-between gap-4 mb-6">
        <nav className="flex items-center gap-1.5 text-xs font-semibold text-slate-500 dark:text-slate-400">
          <button onClick={() => onNavigateToTab("home")} className="hover:text-emerald-600 dark:hover:text-emerald-400">{t.breadcrumbsHome}</button>
          <span>/</span>
          <button onClick={() => onNavigateToTab(statute.parentSection)} className="hover:text-emerald-600 dark:hover:text-emerald-400 capitalize">
            {statute.parentSection === "police" ? t.policeGuide : statute.parentSection === "court" ? t.courtGuide : statute.parentSection === "laws" ? t.laws : statute.parentSection === "services" ? t.citizenServices : statute.parentSection}
          </button>
          <span>/</span>
          <span className="text-slate-800 dark:text-slate-200 truncate max-w-xs">{statute.section}</span>
        </nav>

        {/* Back Button */}
        <button
          onClick={() => window.history.back()}
          className="inline-flex items-center gap-1.5 text-xs font-bold text-slate-500 hover:text-emerald-600 dark:hover:text-emerald-400"
        >
          <ArrowLeft className="h-3.5 w-3.5" />
          {lang === "en" ? "Back" : "واپس"}
        </button>
      </div>

      {/* Grid structure */}
      <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
        
        {/* Main Statute Card */}
        <div className="lg:col-span-3 bg-white dark:bg-slate-900 border border-slate-150 dark:border-slate-800 rounded-2xl p-6 sm:p-8 shadow-sm">
          
          {/* Header */}
          <div className="border-b border-slate-100 dark:border-slate-800 pb-6 mb-8 space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-50 dark:bg-emerald-950/40 px-2.5 py-1 text-[11px] font-bold text-emerald-700 dark:text-emerald-400 uppercase tracking-wider border border-emerald-100/30">
                {getSectionIcon()}
                {statute.section}
              </span>
              <span className="text-xs text-slate-400 dark:text-slate-500 font-medium font-mono">
                {statute.type === "ppc" ? (lang === "en" ? "PAKISTAN PENAL CODE 1860" : "تعزیراتِ پاکستان ۱۸۶۰") : (lang === "en" ? "CODE OF CRIMINAL PROCEDURE 1898" : "ضابطہ فوجداری ۱۸۹۸")}
              </span>
            </div>

            <h1 className="text-2xl sm:text-3xl font-black text-slate-900 dark:text-white tracking-tight leading-snug">
              {lang === "ur" && statute.titleUr ? statute.titleUr : statute.title}
            </h1>

            <p className="text-sm sm:text-base text-slate-500 dark:text-slate-400 leading-relaxed">
              {lang === "ur" && statute.descriptionUr ? statute.descriptionUr : statute.description}
            </p>

            {/* Badges Matrix: Bailable, Cognizable, Compoundable */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3.5 pt-2" id="statute-badge-matrix">
              
              {/* Bailable badge */}
              <div className={`p-3 rounded-xl border flex flex-col justify-between ${
                statute.bailable 
                  ? "bg-emerald-500/5 border-emerald-500/10 text-emerald-800 dark:text-emerald-400" 
                  : "bg-rose-500/5 border-rose-500/10 text-rose-800 dark:text-rose-400"
              }`}>
                <span className="text-[10px] uppercase font-bold text-slate-400 dark:text-slate-500 tracking-wider">
                  {lang === "en" ? "Bail Category" : "ضمانت کی قسم"}
                </span>
                <span className="text-sm font-black mt-1 flex items-center gap-1.5">
                  <span className={`h-2 w-2 rounded-full ${statute.bailable ? "bg-emerald-500" : "bg-rose-500"}`}></span>
                  {statute.bailable ? t.bailable : t.nonBailable}
                </span>
                <p className="text-[10px] text-slate-500 mt-1 leading-snug">
                  {statute.bailable 
                    ? (lang === "en" ? "Bail is a matter of statutory right; release is guaranteed upon submitting sound bail bonds." : "ضمانت ایک قانونی حق ہے؛ ضمانتی مچلکے جمع کرانے پر رہائی یقینی ہے۔")
                    : (lang === "en" ? "Bail is a judicial discretion of the judge; typically withheld for serious penal charges." : "ضمانت جج کا صوابدیدی اختیار ہے؛ سنگین الزامات میں روک دی جاتی ہے۔")}
                </p>
              </div>

              {/* Cognizable badge */}
              <div className={`p-3 rounded-xl border flex flex-col justify-between ${
                statute.cognizable 
                  ? "bg-blue-500/5 border-blue-500/10 text-blue-800 dark:text-blue-400" 
                  : "bg-amber-500/5 border-amber-500/10 text-amber-800 dark:text-amber-400"
              }`}>
                <span className="text-[10px] uppercase font-bold text-slate-400 dark:text-slate-500 tracking-wider">
                  {lang === "en" ? "Police Jurisdiction" : "پولیس کا دائرہ اختیار"}
                </span>
                <span className="text-sm font-black mt-1 flex items-center gap-1.5">
                  <span className={`h-2 w-2 rounded-full ${statute.cognizable ? "bg-blue-500" : "bg-amber-500"}`}></span>
                  {statute.cognizable ? t.cognizable : t.nonCognizable}
                </span>
                <p className="text-[10px] text-slate-500 mt-1 leading-snug">
                  {statute.cognizable 
                    ? (lang === "en" ? "Police can register an FIR immediately and arrest suspects on the spot without a court warrant." : "پولیس فوری طور پر ایف آئی آر درج کر سکتی ہے اور عدالتی وارنٹ کے بغیر ملزمان کو گرفتار کر سکتی ہے۔")
                    : (lang === "en" ? "Police cannot arrest or investigate without explicit written warrants from a local Magistrate." : "پولیس مجسٹریٹ کے تحریری وارنٹ کے بغیر تفتیش یا گرفتار نہیں کر سکتی۔")}
                </p>
              </div>

              {/* Compoundable badge */}
              <div className={`p-3 rounded-xl border flex flex-col justify-between ${
                statute.compoundable 
                  ? "bg-purple-500/5 border-purple-500/10 text-purple-800 dark:text-purple-400" 
                  : "bg-slate-500/5 border-slate-150/15 text-slate-800 dark:text-slate-300"
              }`}>
                <span className="text-[10px] uppercase font-bold text-slate-400 dark:text-slate-500 tracking-wider">
                  {lang === "en" ? "Compromise Eligibility" : "راضی نامہ اہلیت"}
                </span>
                <span className="text-sm font-black mt-1 flex items-center gap-1.5">
                  <span className={`h-2 w-2 rounded-full ${statute.compoundable ? "bg-purple-500" : "bg-slate-400"}`}></span>
                  {statute.compoundable ? t.compoundable : t.nonCompoundable}
                </span>
                <p className="text-[10px] text-slate-500 mt-1 leading-snug">
                  {statute.compoundable 
                    ? (lang === "en" ? "Parties can legally compromise or settle the dispute out of court to secure an acquittal." : "فریقین قانونی طور پر راضی نامہ کر کے یا عدالت سے باہر تصفیہ کر کے بریت حاصل کر سکتے ہیں۔")
                    : (lang === "en" ? "Compromise is prohibited; the state prosecuted case must conclude in a full judicial verdict." : "راضی نامہ ممنوع ہے؛ ریاست کے مقدمے کا حتمی عدالتی فیصلہ ہونا ضروری ہے۔")}
                </p>
              </div>

            </div>

            {/* Quick action bar */}
            <div className="flex flex-wrap items-center justify-between gap-4 pt-4 border-t border-slate-100 dark:border-slate-800 print:hidden">
              <div className="flex flex-wrap gap-2.5">
                <button
                  onClick={() => {
                    onToggleBookmark(statute.id);
                    triggerToast(isBookmarked ? t.bookmarkRemove : t.bookmarkSuccess);
                  }}
                  className={`flex items-center gap-1.5 px-3.5 py-2 text-xs font-bold rounded-xl border transition-all ${
                    isBookmarked 
                      ? "bg-amber-500/10 border-amber-500/30 text-amber-600" 
                      : "bg-slate-50 dark:bg-slate-800 border-slate-200 dark:border-slate-700 text-slate-650 hover:bg-slate-100"
                  }`}
                  id="btn-statute-bookmark"
                >
                  <Bookmark className={`h-4 w-4 ${isBookmarked ? "fill-current" : ""}`} />
                  {isBookmarked ? (lang === "en" ? "Saved Statute" : "محفوظ کردہ قانون") : (lang === "en" ? "Bookmark Section" : "بک مارک کریں")}
                </button>
                <button
                  onClick={handlePrint}
                  className="flex items-center gap-1.5 px-3.5 py-2 text-xs font-bold rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-650 dark:text-slate-300 hover:bg-slate-100 transition-colors"
                >
                  <Printer className="h-4 w-4" />
                  {t.printGuide}
                </button>
              </div>

              <div className="flex items-center gap-2">
                <button onClick={handleCopyLink} className="p-2 rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-200 text-slate-500 hover:text-emerald-500 transition-colors" title="Copy Link"><Link2 className="h-4 w-4" /></button>
                <button onClick={handleShareWhatsApp} className="p-2 rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-200 text-slate-500 hover:text-emerald-500 transition-colors" title="Share WhatsApp"><Share2 className="h-4 w-4" /></button>
                <button onClick={handleShareTwitter} className="p-2 rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-200 text-slate-500 hover:text-emerald-500 transition-colors" title="Share Twitter"><Twitter className="h-4 w-4" /></button>
              </div>
            </div>

          </div>

          {/* Statutory punishment & law details */}
          <div className="space-y-8">
            
            {/* Punishment info box */}
            {statute.punishment && (
              <div className="p-5 rounded-2xl bg-amber-50 dark:bg-amber-950/20 border border-amber-200 dark:border-amber-900/30 space-y-2">
                <h3 className="text-xs font-bold uppercase tracking-widest text-amber-850 dark:text-amber-400 flex items-center gap-2">
                  <AlertCircle className="h-4.5 w-4.5 shrink-0" />
                  {t.punishment}
                </h3>
                <p className="text-sm font-extrabold text-slate-900 dark:text-white leading-relaxed">
                  {lang === "ur" && statute.punishmentUr ? statute.punishmentUr : statute.punishment}
                </p>
              </div>
            )}

            {/* Core textual details */}
            <div className="space-y-4">
              <h2 className="text-base font-bold uppercase text-slate-400 dark:text-slate-500 tracking-wider">
                {lang === "en" ? "Procedural Details & Statutory Meaning" : "طریقہ کار کی تفصیلات اور قانونی مفہوم"}
              </h2>
              <div className="text-sm sm:text-base text-slate-600 dark:text-slate-350 leading-relaxed whitespace-pre-line space-y-3">
                <p>{lang === "ur" && statute.detailedContentUr ? statute.detailedContentUr : statute.detailedContent}</p>
                <p className="text-xs text-slate-400 italic">
                  {lang === "en"
                    ? "* Note: In Pakistan, trial magistrates or judges assess the actual evidence, motives, and testimonies under the Qanun-e-Shahadat Order 1984 before pronouncing charges or final sentencing under this Section."
                    : "* نوٹ: پاکستان میں، ٹرائل مجسٹریٹ یا جج اس دفعہ کے تحت چارجز عائد کرنے یا حتمی سزا سنانے سے پہلے قانونِ شہادت آرڈر 1984 کے تحت اصل شواہد اور گواہیوں کا جائزہ لیتے ہیں۔"}
                </p>
              </div>
            </div>

            {/* Google Adsense optimized Public Interest Placement */}
            <div className="p-4 rounded-xl border border-dashed border-slate-200 dark:border-slate-800 bg-slate-50/50 dark:bg-slate-900/50 text-center space-y-1.5 print:hidden">
              <span className="text-[9px] uppercase font-bold tracking-widest text-slate-400">{lang === "en" ? "Public Safety Bulletin" : "عوامی تحفظ کا بلیٹن"}</span>
              <p className="text-xs text-slate-650 dark:text-slate-400 font-semibold max-w-xl mx-auto">
                {lang === "en"
                  ? "Filing false reports or registering malicious FIRs is a penal offense under Section 182 PPC and can carry prison terms. Learn your civil duties."
                  : "جھوٹی رپورٹیں درج کرنا یا بدنیتی پر مبنی ایف آئی آر درج کرانا دفعہ 182 تعزیراتِ پاکستان کے تحت ایک قابلِ سزا جرم ہے جس میں قید کی سزا ہو سکتی ہے۔ اپنے شہری فرائض کو جانیں۔"}
              </p>
            </div>

            {/* Section AI Quick lookup widget */}
            <div className="p-6 rounded-2xl border border-purple-500/20 bg-purple-50/10 dark:border-purple-800/10 dark:bg-purple-950/10 space-y-4 print:hidden">
              <div className="flex items-center gap-2 text-purple-700 dark:text-purple-400">
                <Sparkles className="h-5 w-5 animate-pulse shrink-0" />
                <h3 className="text-sm sm:text-base font-black">
                  {lang === "en" ? `Ask AI about ${statute.section}` : `اے آئی سے ${statute.section} کے بارے میں پوچھیں`}
                </h3>
              </div>
              <p className="text-xs text-slate-500">
                {lang === "en"
                  ? "Have questions about the exceptions, bails, or real-world court cases concerning this statute? Send it to our interactive helper."
                  : "کیا آپ کے پاس اس قانون سے متعلق مستثنیات، ضمانتوں، یا عدالتی مقدمات کے بارے میں سوالات ہیں؟ ہمارے معاون سے رجوع کریں۔"}
              </p>
              <button
                onClick={() => {
                  onNavigateToTab("ai");
                }}
                className="w-full inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-purple-600 hover:bg-purple-700 text-white text-xs font-bold transition-all shadow-md"
              >
                <MessageSquare className="h-4 w-4" />
                {lang === "en" ? "Consult AI Assistant" : "اے آئی اسسٹنٹ سے رجوع کریں"}
              </button>
            </div>

          </div>

          </div>

        {/* Sidebar */}
        <div className="space-y-6 print:hidden">
          
          {/* Chapter info */}
          <div className="bg-slate-50 dark:bg-slate-900/50 border border-slate-150 dark:border-slate-850 p-5 rounded-2xl space-y-3">
            <h3 className="text-[10px] font-bold uppercase tracking-widest text-slate-400">
              {lang === "en" ? "Statutory Chapter" : "قانونی باب"}
            </h3>
            <p className="text-xs font-black text-slate-900 dark:text-white leading-relaxed">
              {lang === "ur" && statute.chapterUr ? statute.chapterUr : statute.chapter}
            </p>
          </div>

          {/* Sibling statutes list */}
          {siblings.length > 0 && (
            <div className="bg-white dark:bg-slate-900 border border-slate-150 dark:border-slate-800 p-5 rounded-2xl space-y-4">
              <h3 className="text-xs font-bold uppercase tracking-wider text-slate-400">
                {lang === "en" ? "In This Chapter" : "اس باب میں"}
              </h3>
              <div className="flex flex-col gap-2.5">
                {siblings.map((sib) => (
                  <button
                    key={sib.id}
                    onClick={() => onNavigateToStatute(sib.id)}
                    className="text-left p-2.5 rounded-xl border border-slate-50 hover:bg-slate-50 dark:border-slate-850 dark:hover:bg-slate-800 transition-colors flex justify-between items-center group"
                  >
                    <div className="pr-1 truncate">
                      <h4 className="text-xs font-black text-slate-900 dark:text-white group-hover:text-emerald-500 truncate">{lang === "ur" && sib.sectionUr ? sib.sectionUr : sib.section}</h4>
                      <p className="text-[10px] text-slate-400 truncate mt-0.5">{lang === "ur" && sib.titleUr ? sib.titleUr : sib.title}</p>
                    </div>
                    <ArrowRight className="h-3 w-3 text-slate-450 group-hover:translate-x-0.5 transition-transform shrink-0" />
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* Matching parent guide card */}
          {matchingGuide && (
            <div className="bg-gradient-to-b from-slate-50 to-white dark:from-slate-900 dark:to-slate-850 border border-slate-150 dark:border-slate-800 p-5 rounded-2xl space-y-3">
              <h3 className="text-xs font-bold uppercase tracking-wider text-slate-400">
                {lang === "en" ? "Core Procedural Guide" : "بنیادی طریقہ کار گائیڈ"}
              </h3>
              <h4 className="text-xs font-black text-slate-900 dark:text-white">{lang === "ur" && matchingGuide.titleUr ? matchingGuide.titleUr : matchingGuide.title}</h4>
              <p className="text-[10px] text-slate-500 leading-relaxed">{lang === "ur" && matchingGuide.shortDescUr ? matchingGuide.shortDescUr : matchingGuide.shortDesc}</p>
              <button
                onClick={() => onNavigateToTab(matchingGuide.parentSection)}
                className="w-full inline-flex items-center justify-center gap-1 px-3 py-1.5 rounded-lg border border-emerald-150 hover:bg-emerald-50 dark:border-emerald-900/30 text-[10px] font-bold text-emerald-600 dark:text-emerald-400 transition-all"
              >
                <span>{lang === "en" ? "Read Full Guide" : "مکمل گائیڈ پڑھیں"}</span>
                <ArrowRight className="h-3 w-3" />
              </button>
            </div>
          )}

        </div>

      </div>

    </div>
  );
}
