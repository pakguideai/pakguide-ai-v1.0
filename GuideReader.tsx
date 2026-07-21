import React, { useState, useEffect } from "react";
import { guidesData, Article } from "../data/guides";
import { Breadcrumbs } from "./Breadcrumbs";
import { Share2, Printer, Link2, MessageSquare, Twitter, Bookmark, ArrowRight, Shield, Scale, BookOpen, User, BookMarked, FileText } from "lucide-react";
import { Language, translations } from "../data/translations";

interface GuideReaderProps {
  article: Article;
  onNavigateToArticle: (id: string) => void;
  onNavigateToTab: (tab: string) => void;
  lang: Language;
}

export default function GuideReader({
  article,
  onNavigateToArticle,
  onNavigateToTab,
  lang,
}: GuideReaderProps) {
  const [showToast, setShowToast] = useState(false);
  const [toastMessage, setToastMessage] = useState("");

  const t = translations[lang];

  const currentTitle = lang === "ur" && article.titleUr ? article.titleUr : article.title;
  const currentShortDesc = lang === "ur" && article.shortDescUr ? article.shortDescUr : article.shortDesc;
  const currentCategory = lang === "ur" && article.categoryUr ? article.categoryUr : article.category;

  // Scroll to top when article changes
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  }, [article]);

  const triggerToast = (msg: string) => {
    setToastMessage(msg);
    setShowToast(true);
    setTimeout(() => setShowToast(false), 3000);
  };

  const handleCopyLink = () => {
    const fakeUrl = `${window.location.origin}/guide/${article.id}`;
    navigator.clipboard.writeText(fakeUrl);
    triggerToast(lang === "en" ? "Shareable guide link copied to clipboard!" : "رہنما گائیڈ کا لنک کلپ بورڈ پر کاپی ہو گیا!");
  };

  const handleShareWhatsApp = () => {
    const text = encodeURIComponent(`Check out this helpful Pakistani legal guide on ${article.title}: `);
    const url = encodeURIComponent(`${window.location.origin}/guide/${article.id}`);
    window.open(`https://api.whatsapp.com/send?text=${text}${url}`, "_blank");
  };

  const handleShareTwitter = () => {
    const text = encodeURIComponent(`Educating myself on Pakistani laws: ${article.title}`);
    const url = encodeURIComponent(`${window.location.origin}/guide/${article.id}`);
    window.open(`https://twitter.com/intent/tweet?text=${text}&url=${url}`, "_blank");
  };

  const handlePrint = () => {
    window.print();
  };

  // Find related articles
  const relatedArticles = guidesData.filter((g) => article.relatedIds.includes(g.id));

  // Determine section icon
  const getSectionIcon = () => {
    switch (article.parentSection) {
      case "police": return <Shield className="h-5 w-5 text-emerald-600 dark:text-emerald-400" />;
      case "court": return <Scale className="h-5 w-5 text-emerald-600 dark:text-emerald-400" />;
      case "laws": return <BookOpen className="h-5 w-5 text-emerald-600 dark:text-emerald-400" />;
      case "services": return <User className="h-5 w-5 text-emerald-600 dark:text-emerald-400" />;
      default: return <FileText className="h-5 w-5 text-emerald-600 dark:text-emerald-400" />;
    }
  };

  return (
    <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8" id="guide-reader-container">
      {/* Toast Notification Popup */}
      {showToast && (
        <div className="fixed bottom-5 right-5 z-50 flex items-center gap-2 rounded-xl bg-slate-900 px-4 py-3 text-sm text-white shadow-lg dark:bg-emerald-600 transition-all animate-bounce" id="reader-toast">
          <Link2 className="h-4 w-4 shrink-0" />
          <span>{toastMessage}</span>
        </div>
      )}

      {/* Breadcrumbs */}
      <div className="mb-6">
        <Breadcrumbs 
          parentSection={article.parentSection} 
          category={currentCategory} 
          title={currentTitle} 
          onNavigateToTab={onNavigateToTab}
          lang={lang}
        />
      </div>

      {/* Grid Layout (Main Content + Sidebar) */}
      <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
        
        {/* Main Article Content (Col Span 3) */}
        <article className="lg:col-span-3 bg-white dark:bg-slate-900 border border-slate-150 dark:border-slate-800/80 rounded-2xl p-6 sm:p-8 shadow-sm print:border-none print:shadow-none" id="article-main-body">
          
          {/* Header Metadata */}
          <div className="border-b border-slate-100 dark:border-slate-800 pb-6 mb-8">
            <div className="flex flex-wrap items-center gap-2 mb-3">
              <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-50 dark:bg-emerald-950/40 px-2.5 py-1 text-xs font-semibold text-emerald-700 dark:text-emerald-400 uppercase tracking-wide border border-emerald-100/30 dark:border-emerald-900/30">
                {getSectionIcon()}
                {currentCategory}
              </span>
              <span className="text-xs text-slate-400 dark:text-slate-500">• {lang === "en" ? "Public Awareness" : "عوامی آگاہی"}</span>
            </div>
            
            <h1 className="text-2xl sm:text-3xl font-bold tracking-tight text-slate-900 dark:text-white mb-4">
              {currentTitle}
            </h1>
            
            <p className="text-slate-500 dark:text-slate-400 text-sm sm:text-base leading-relaxed">
              {currentShortDesc}
            </p>

            {/* Quick Actions (Print, Share) */}
            <div className="flex flex-wrap items-center gap-3 mt-6 print:hidden">
              <button
                onClick={handlePrint}
                className="flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold rounded-lg bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-650 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-700 transition-colors"
                id="btn-print"
              >
                <Printer className="h-3.5 w-3.5" />
                {t.printGuide}
              </button>
              <button
                onClick={handleCopyLink}
                className="flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold rounded-lg bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-650 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-700 transition-colors"
                id="btn-share-link"
              >
                <Link2 className="h-3.5 w-3.5" />
                {t.copyLink}
              </button>
              <button
                onClick={handleShareWhatsApp}
                className="flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold rounded-lg bg-emerald-50 dark:bg-emerald-950/30 border border-emerald-100 dark:border-emerald-900/30 text-emerald-700 dark:text-emerald-450 hover:bg-emerald-100 dark:hover:bg-emerald-900/40 transition-colors"
                id="btn-share-whatsapp"
              >
                <Share2 className="h-3.5 w-3.5" />
                {t.shareWhatsapp}
              </button>
              <button
                onClick={handleShareTwitter}
                className="flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold rounded-lg bg-sky-50 dark:bg-sky-950/20 border border-sky-100 dark:border-sky-900/30 text-sky-700 dark:text-sky-400 hover:bg-sky-100 dark:hover:bg-sky-900/30 transition-colors"
                id="btn-share-twitter"
              >
                <Twitter className="h-3.5 w-3.5" />
                {t.shareTwitter}
              </button>
            </div>
          </div>

          {/* Action Step Roadmap (if available) */}
          {article.steps && (
            <div className="mb-10 p-5 rounded-2xl bg-emerald-50/25 border border-emerald-100/40 dark:bg-emerald-950/10 dark:border-emerald-900/20" id="article-steps-roadmap">
              <h3 className="text-base font-bold text-slate-900 dark:text-white flex items-center gap-2 mb-4">
                <Bookmark className="h-4.5 w-4.5 text-emerald-600 dark:text-emerald-400" />
                {lang === "en" ? "Step-by-Step Procedure" : "مرحلہ وار طریقہ کار"}
              </h3>
              <div className="space-y-4">
                {article.steps.map((st, sidx) => (
                  <div key={sidx} className="flex gap-3">
                    <div className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-emerald-600 text-[10px] font-bold text-white dark:bg-emerald-500">
                      {sidx + 1}
                    </div>
                    <div>
                      <h4 className="text-sm font-semibold text-slate-900 dark:text-white">
                        {lang === "ur" && st.titleUr ? st.titleUr : st.title}
                      </h4>
                      <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
                        {lang === "ur" && st.descUr ? st.descUr : st.desc}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Subsections Content */}
          <div className="space-y-10" id="article-body-sections">
            {article.sections.map((sec, sidx) => {
              const secTitle = lang === "ur" && sec.titleUr ? sec.titleUr : sec.title;
              const secContent = lang === "ur" && sec.contentUr ? sec.contentUr : sec.content;
              return (
                <div key={sidx} id={`section-anchor-${sidx}`} className="scroll-mt-20 group">
                  <h2 className="text-lg sm:text-xl font-bold text-slate-900 dark:text-white border-l-4 border-emerald-600 dark:border-emerald-500 pl-3 mb-3.5 group-hover:text-emerald-600 dark:group-hover:text-emerald-400 transition-colors">
                    {secTitle}
                  </h2>
                  
                  <p className="text-sm sm:text-base text-slate-600 dark:text-slate-350 leading-relaxed whitespace-pre-line mb-3">
                    {secContent}
                  </p>

                  {/* Legal Reference Badge */}
                  {sec.legalReference && (
                    <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-lg bg-slate-50 dark:bg-slate-800/80 text-slate-500 dark:text-slate-400 text-xs font-semibold border border-slate-150 dark:border-slate-700/60 font-mono">
                      <BookMarked className="h-3.5 w-3.5" />
                      {lang === "en" ? "Reference" : "حوالہ"}: {sec.legalReference}
                    </div>
                  )}
                </div>
              );
            })}
          </div>

          {/* Specific FAQs section */}
          {article.faqs.length > 0 && (
            <div className="mt-14 pt-8 border-t border-slate-100 dark:border-slate-800" id="article-faqs-section">
              <h2 className="text-xl font-bold text-slate-900 dark:text-white mb-6">
                {lang === "en" ? `Common FAQs about ${article.category}` : `${currentCategory} کے متعلق اکثر پوچھے گئے سوالات`}
              </h2>
              <div className="space-y-4">
                {article.faqs.map((faq, fidx) => {
                  const faqQuestion = lang === "ur" && faq.questionUr ? faq.questionUr : faq.question;
                  const faqAnswer = lang === "ur" && faq.answerUr ? faq.answerUr : faq.answer;
                  return (
                    <div key={fidx} className="p-4.5 rounded-xl border border-slate-100 bg-slate-50/50 dark:border-slate-800/40 dark:bg-slate-800/20">
                      <h3 className="text-sm sm:text-base font-bold text-slate-900 dark:text-white mb-2">
                        {lang === "en" ? "Q" : "سوال"}: {faqQuestion}
                      </h3>
                      <p className="text-xs sm:text-sm text-slate-500 dark:text-slate-405 leading-relaxed">
                        {faqAnswer}
                      </p>
                    </div>
                  );
                })}
              </div>
            </div>
          )}

          {/* Contact and Helpline Support */}
          {article.helplines && article.helplines.length > 0 && (
            <div className="mt-10 p-5 rounded-2xl bg-amber-500/5 dark:bg-amber-950/5 border border-amber-500/20 dark:border-amber-900/20 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4" id="article-support-box">
              <div>
                <h4 className="text-sm font-bold text-slate-900 dark:text-white">
                  {lang === "en" ? "Need emergency legal help or assistance?" : "کیا آپ کو ہنگامی قانونی مدد یا امداد کی ضرورت ہے؟"}
                </h4>
                <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
                  {lang === "en" 
                    ? `Direct official department helplines connected with ${article.category}.` 
                    : `براہ راست سرکاری ہیلپ لائنز برائے ${currentCategory}۔`}
                </p>
              </div>
              <div className="flex flex-wrap gap-2.5">
                {article.helplines.map((hp, hpidx) => {
                  const hpName = lang === "ur" && hp.nameUr ? hp.nameUr : hp.name;
                  return (
                    <a
                      key={hpidx}
                      href={`tel:${hp.number}`}
                      className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-bold rounded-xl bg-amber-550 hover:bg-amber-600 text-white shadow-sm dark:bg-amber-600 dark:hover:bg-amber-500 transition-colors"
                    >
                      <span>{hpName}:</span>
                      <span>{hp.number}</span>
                    </a>
                  );
                })}
              </div>
            </div>
          )}

          {/* AI Helper Call to Action */}
          <div className="mt-12 p-6 rounded-2xl border border-emerald-500/20 bg-emerald-50/10 dark:border-emerald-800/20 dark:bg-emerald-950/10 text-center space-y-4 print:hidden" id="ai-cta-box">
            <h3 className="text-lg font-bold text-slate-950 dark:text-white">
              {lang === "en" ? "Have a highly specific query not covered above?" : "کیا آپ کے پاس کوئی مخصوص سوال ہے جو اوپر شامل نہیں؟"}
            </h3>
            <p className="text-xs sm:text-sm text-slate-500 dark:text-slate-400 max-w-xl mx-auto">
              {lang === "en"
                ? "Ask our dedicated ChatGPT-style AI legal companion for customized guidelines, drafts, and assistance instantly."
                : "تفصیلی اور مخصوص معلومات، مسودہ جات یا فوری قانونی رہنمائی حاصل کرنے کے لیے ہمارے اے آئی اسسٹنٹ سے رجوع کریں۔"}
            </p>
            <button
              onClick={() => onNavigateToTab("ai")}
              className="inline-flex items-center gap-2 px-5 py-2 text-xs sm:text-sm font-bold rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white shadow-md dark:bg-emerald-500"
            >
              <MessageSquare className="h-4 w-4" />
              {lang === "en" ? "Consult PakGuide AI Assistant" : "پاک گائیڈ اے آئی اسسٹنٹ سے مشورہ کریں"}
            </button>
          </div>

        </article>

        {/* Sidebar (Col Span 1) - Table of Contents & Related Articles */}
        <aside className="lg:col-span-1 space-y-6 print:hidden" id="article-sidebar">
          
          {/* Table of Contents Sticky Section */}
          <div className="sticky top-24 bg-white dark:bg-slate-900 border border-slate-150 dark:border-slate-800/80 rounded-2xl p-5 shadow-sm space-y-4 hidden lg:block">
            <h3 className="text-xs font-bold uppercase tracking-wider text-slate-400 dark:text-slate-500">
              {t.tableOfContents}
            </h3>
            <nav className="flex flex-col gap-2.5">
              {article.sections.map((sec, sidx) => {
                const secTitle = lang === "ur" && sec.titleUr ? sec.titleUr : sec.title;
                return (
                  <button
                    key={sidx}
                    onClick={() => {
                      const el = document.getElementById(`section-anchor-${sidx}`);
                      el?.scrollIntoView({ behavior: "smooth", block: "start" });
                    }}
                    className="text-left text-xs font-semibold text-slate-650 dark:text-slate-300 hover:text-emerald-600 dark:hover:text-emerald-400 transition-colors leading-relaxed truncate"
                    title={secTitle}
                  >
                    {secTitle}
                  </button>
                );
              })}
              {article.faqs.length > 0 && (
                <button
                  onClick={() => {
                    const el = document.getElementById("article-faqs-section");
                    el?.scrollIntoView({ behavior: "smooth", block: "start" });
                  }}
                  className="text-left text-xs font-semibold text-slate-650 dark:text-slate-300 hover:text-emerald-600 dark:hover:text-emerald-400 transition-colors leading-relaxed truncate border-t border-slate-100 dark:border-slate-800 pt-2"
                >
                  {lang === "en" ? "Common FAQs" : "اکثر پوچھے گئے سوالات"}
                </button>
              )}
            </nav>
          </div>

          {/* Related Articles Section */}
          <div className="bg-white dark:bg-slate-900 border border-slate-150 dark:border-slate-800/80 rounded-2xl p-5 shadow-sm space-y-4">
            <h3 className="text-xs font-bold uppercase tracking-wider text-slate-400 dark:text-slate-500">
              {t.relatedArticles}
            </h3>
            <div className="flex flex-col gap-3">
              {relatedArticles.map((rel) => {
                const relTitle = lang === "ur" && rel.titleUr ? rel.titleUr : rel.title;
                const relCategory = lang === "ur" && rel.categoryUr ? rel.categoryUr : rel.category;
                return (
                  <button
                    key={rel.id}
                    onClick={() => onNavigateToArticle(rel.id)}
                    className="group text-left p-2.5 rounded-xl border border-slate-100 dark:border-slate-800 hover:bg-slate-50 dark:hover:bg-slate-800/50 transition-all flex justify-between items-center"
                  >
                    <div className="pr-2 truncate">
                      <h4 className="text-xs font-bold text-slate-900 dark:text-white truncate group-hover:text-emerald-600 dark:group-hover:text-emerald-400">
                        {relTitle}
                      </h4>
                      <span className="text-[10px] text-slate-400 dark:text-slate-500">
                        {relCategory}
                      </span>
                    </div>
                    <ArrowRight className="h-3 w-3 text-slate-400 group-hover:translate-x-1 transition-transform shrink-0" />
                  </button>
                );
              })}
            </div>
          </div>

        </aside>

      </div>
    </div>
  );
}
