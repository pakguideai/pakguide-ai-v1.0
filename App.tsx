import React, { useState, useEffect } from "react";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import Home from "./components/Home";
import GuideReader from "./components/GuideReader";
import StatuteReader from "./components/StatuteReader";
import ChatAssistant from "./components/ChatAssistant";
import FaqPage from "./components/FaqPage";
import AboutPage from "./components/AboutPage";
import ContactPage from "./components/ContactPage";
import SEOHandler from "./components/SEOHandler";
import { guidesData, Article } from "./data/guides";
import { legalDatabase, LegalStatute } from "./data/legalDatabase";
import { searchGuides, searchLegalDatabase } from "./utils/search";
import { Language, translations } from "./data/translations";
import { Shield, Scale, BookOpen, User, ArrowLeft, ArrowRight, Search, X, HelpCircle, FileText, Bookmark, WifiOff, AlertTriangle, Download, Sparkles } from "lucide-react";

export default function App() {
  const [currentTab, setCurrentTab] = useState<string>("home");
  const [activeArticleId, setActiveArticleId] = useState<string | null>(null);
  const [activeStatuteId, setActiveStatuteId] = useState<string | null>(null);
  const [lang, setLang] = useState<Language>(() => {
    try {
      if (typeof window !== "undefined" && window.localStorage) {
        const saved = window.localStorage.getItem("lang");
        return (saved === "ur" ? "ur" : "en") as Language;
      }
    } catch (e) {
      console.warn("localStorage read blocked for lang:", e);
    }
    return "en";
  });

  const [bookmarks, setBookmarks] = useState<string[]>(() => {
    try {
      if (typeof window !== "undefined" && window.localStorage) {
        const saved = window.localStorage.getItem("pakguide-bookmarks");
        return saved ? JSON.parse(saved) : [];
      }
    } catch (e) {
      console.warn("localStorage read blocked for bookmarks:", e);
    }
    return [];
  });

  const [isDark, setIsDark] = useState<boolean>(() => {
    try {
      if (typeof window !== "undefined" && window.localStorage) {
        const saved = window.localStorage.getItem("theme");
        return saved === "dark";
      }
    } catch (e) {
      console.warn("localStorage read blocked for theme:", e);
    }
    return false;
  });

  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [modalSearchQuery, setModalSearchQuery] = useState("");
  const [modalSearchResults, setModalSearchResults] = useState<Article[]>([]);
  const [modalStatuteResults, setModalStatuteResults] = useState<LegalStatute[]>([]);
  const [isOnline, setIsOnline] = useState(true);
  const [pwaInstallPrompt, setPwaInstallPrompt] = useState<any>(null);
  const [showBookmarksSection, setShowBookmarksSection] = useState(false);

  // Sync language to local storage
  useEffect(() => {
    try {
      if (typeof window !== "undefined" && window.localStorage) {
        window.localStorage.setItem("lang", lang);
      }
    } catch (e) {
      console.warn("localStorage write blocked for lang:", e);
    }
  }, [lang]);

  // Sync bookmarks to local storage
  useEffect(() => {
    try {
      if (typeof window !== "undefined" && window.localStorage) {
        window.localStorage.setItem("pakguide-bookmarks", JSON.stringify(bookmarks));
      }
    } catch (e) {
      console.warn("localStorage write blocked for bookmarks:", e);
    }
  }, [bookmarks]);

  // Sync theme to local storage and document element
  useEffect(() => {
    const themeValue = isDark ? "dark" : "light";
    try {
      if (typeof window !== "undefined" && window.localStorage) {
        window.localStorage.setItem("theme", themeValue);
      }
    } catch (e) {
      console.warn("localStorage write blocked for theme:", e);
    }
    
    // Explicitly update class and data-theme attributes on html root element
    if (isDark) {
      document.documentElement.className = "dark";
      document.documentElement.setAttribute("data-theme", "dark");
      document.documentElement.style.colorScheme = "dark";
    } else {
      document.documentElement.className = "light";
      document.documentElement.setAttribute("data-theme", "light");
      document.documentElement.style.colorScheme = "light";
    }
  }, [isDark]);

  // Monitor network online/offline state
  useEffect(() => {
    const handleOnline = () => setIsOnline(true);
    const handleOffline = () => setIsOnline(false);

    setIsOnline(navigator.onLine);
    window.addEventListener("online", handleOnline);
    window.addEventListener("offline", handleOffline);

    return () => {
      window.removeEventListener("online", handleOnline);
      window.removeEventListener("offline", handleOffline);
    };
  }, []);

  // Monitor PWA installation prompt
  useEffect(() => {
    const handleBeforeInstall = (e: Event) => {
      e.preventDefault();
      setPwaInstallPrompt(e);
    };

    window.addEventListener("beforeinstallprompt", handleBeforeInstall);
    return () => window.removeEventListener("beforeinstallprompt", handleBeforeInstall);
  }, []);

  // Sync State from URL Hash (Dynamic Routing)
  useEffect(() => {
    const handleHashChange = () => {
      const hash = window.location.hash || "#/";
      
      if (hash === "#/" || hash === "#/home") {
        setCurrentTab("home");
        setActiveArticleId(null);
        setActiveStatuteId(null);
      } else if (hash.startsWith("#/article/")) {
        const id = hash.replace("#/article/", "");
        const matched = guidesData.find(g => g.id === id);
        if (matched) {
          setActiveArticleId(id);
          setActiveStatuteId(null);
          setCurrentTab(matched.parentSection);
        } else {
          // Trigger 404 by keeping state invalid
          setActiveArticleId("__404__");
          setActiveStatuteId(null);
        }
      } else if (hash.startsWith("#/statute/")) {
        const id = hash.replace("#/statute/", "");
        const matched = legalDatabase.find(s => s.id === id);
        if (matched) {
          setActiveStatuteId(id);
          setActiveArticleId(null);
          setCurrentTab(matched.parentSection);
        } else {
          // Trigger 404
          setActiveStatuteId("__404__");
          setActiveArticleId(null);
        }
      } else {
        const tabName = hash.replace("#/", "");
        const validTabs = ["police", "court", "laws", "services", "ai", "faq", "about", "contact"];
        if (validTabs.includes(tabName)) {
          setCurrentTab(tabName);
          setActiveArticleId(null);
          setActiveStatuteId(null);
        } else {
          // 404 invalid hash
          setCurrentTab("404");
          setActiveArticleId(null);
          setActiveStatuteId(null);
        }
      }
      setShowBookmarksSection(false);
    };

    // Initialize on load
    handleHashChange();
    window.addEventListener("hashchange", handleHashChange);
    return () => window.removeEventListener("hashchange", handleHashChange);
  }, []);

  const navigateToHash = (newHash: string) => {
    window.location.hash = newHash;
  };

  const handleSelectArticle = (id: string) => {
    navigateToHash(`#/article/${id}`);
    setIsSearchOpen(false);
  };

  const handleSelectStatute = (id: string) => {
    navigateToHash(`#/statute/${id}`);
    setIsSearchOpen(false);
  };

  const handleSelectTab = (tab: string) => {
    navigateToHash(`#/${tab}`);
    setIsSearchOpen(false);
  };

  const toggleBookmark = (id: string) => {
    setBookmarks(prev => 
      prev.includes(id) ? prev.filter(b => b !== id) : [...prev, id]
    );
  };

  const triggerPwaInstall = () => {
    if (pwaInstallPrompt) {
      pwaInstallPrompt.prompt();
      pwaInstallPrompt.userChoice.then((choiceResult: any) => {
        if (choiceResult.outcome === "accepted") {
          console.log("User accepted PWA installation");
        }
        setPwaInstallPrompt(null);
      });
    }
  };

  // Register Service Worker for offline PWA capability
  useEffect(() => {
    if ("serviceWorker" in navigator) {
      navigator.serviceWorker.register("/sw.js")
        .then(() => console.log("PakGuide AI Service Worker registered successfully!"))
        .catch(err => console.error("Service worker registration failed:", err));
    }
  }, []);

  // Filter guides and statutes based on search in modal (AI-powered lookup)
  const handleModalSearchChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const query = e.target.value;
    setModalSearchQuery(query);

    if (!query.trim()) {
      setModalSearchResults([]);
      setModalStatuteResults([]);
      return;
    }

    // Primary guides search
    const filteredArticles = searchGuides(query, guidesData);
    setModalSearchResults(filteredArticles);

    // 500+ legal statutes database search
    const filteredStatutes = searchLegalDatabase(query).slice(0, 30); // limit to top 30 for speed
    setModalStatuteResults(filteredStatutes);
  };

  const activeCategoryArticles = guidesData.filter((g) => g.parentSection === currentTab);

  const getCategoryHeaderIcon = (tab: string) => {
    switch (tab) {
      case "police": return <Shield className="h-8 w-8 text-emerald-600 dark:text-emerald-450" />;
      case "court": return <Scale className="h-8 w-8 text-blue-600 dark:text-blue-400" />;
      case "laws": return <BookOpen className="h-8 w-8 text-purple-600 dark:text-purple-400" />;
      case "services": return <User className="h-8 w-8 text-amber-600 dark:text-amber-400" />;
      default: return <FileText className="h-8 w-8 text-emerald-600 dark:text-emerald-400" />;
    }
  };

  const getCategoryHeaderTitle = (tab: string) => {
    switch (tab) {
      case "police": return translations[lang].policeGuide;
      case "court": return translations[lang].courtGuide;
      case "laws": return translations[lang].laws;
      case "services": return translations[lang].citizenServices;
      default: return "Educational Guides";
    }
  };

  const getCategoryHeaderDesc = (tab: string) => {
    if (lang === "ur") {
      switch (tab) {
        case "police": return "ضابطہ فوجداری (CrPC) کے تحت ایف آئی آر کے اندراج، تفتیشی طریقہ کار، گرفتاری، حوالات کے قوانین، جسمانی ریمانڈ اور ضمانتی مچلکوں کو سمجھیں۔";
        case "court": return "پاکستان میں عدالتی ٹرائل کے مراحل، مجسٹریٹ یا سیشن عدالتوں کے درجات، فردِ جرم کے نفاذ اور گواہوں پر جرح کے بارے میں جانیں۔";
        case "laws": return "تعزیراتِ پاکستان (PPC) 1860 کی واضح تشریحات بشمول ڈکیتی، دھوکہ دہی، چیک ڈش آنر، اور فیملی قوانین جیسے طلاق، خلع اور بچوں کی نگہداشت۔";
        case "services": return "نادرا شناختی کارڈ کے حصول، تاریخِ پیدائش کی درستگی، پاسپورٹ کے لیے درخواست، لرنر ڈرائیونگ لائسنس ٹیسٹ، اور موٹر وے ٹریفک قوانین کے تفصیلی طریقہ کار۔";
        default: return "تفصیلی طریقہ کار اور قانونی دفعات کے مطالعہ کے لیے نیچے دیے گئے مضامین میں سے کسی ایک کا انتخاب کریں۔";
      }
    }
    switch (tab) {
      case "police": return "Understand FIR registrations, investigation workflows, arrests, lockup regulations, physical remands, and bail bonds under the CrPC.";
      case "court": return "Learn about the trial process, magistrate or sessions court hierarchies, framing of charges, and witness cross-examinations in Pakistan.";
      case "laws": return "Clear guidelines explaining the Pakistan Penal Code (PPC 1860) including dacoity, cheating, bouncing cheques, and custody or divorce family laws.";
      case "services": return "Detailed walkthroughs to easily obtain NADRA CNICs, correct date of birth, apply for passports, learner license exams, and motorway traffic safety.";
      default: return "Select an article below to read in-depth procedural overviews with statutory sections.";
    }
  };

  // Find bookmarked items
  const bookmarkedArticles = guidesData.filter(g => bookmarks.includes(g.id));
  const bookmarkedStatutes = legalDatabase.filter(s => bookmarks.includes(s.id));

  const t = translations[lang];

  // Detect 404 / 500 error views
  const is404Error = currentTab === "404" || activeArticleId === "__404__" || activeStatuteId === "__404__";

  // Active elements
  const activeArticle = guidesData.find(g => g.id === activeArticleId);
  const activeStatute = legalDatabase.find(s => s.id === activeStatuteId);

  return (
    <div className={isDark ? "dark" : ""}>
      <div className="min-h-screen bg-slate-50 text-slate-800 dark:bg-slate-950 dark:text-slate-200 transition-colors duration-200 flex flex-col font-sans">
        
        {/* SEO Metadata Automation Head Injector */}
        <SEOHandler
          tab={currentTab}
          articleTitle={activeArticle?.title}
          articleDesc={activeArticle?.shortDesc}
          statuteTitle={activeStatute ? `${activeStatute.section}: ${activeStatute.title}` : undefined}
          statuteDesc={activeStatute?.description}
          lang={lang}
        />

        {/* Offline Banner Indicator */}
        {!isOnline && (
          <div className="bg-amber-500 text-white text-xs font-bold py-2 px-4 flex items-center justify-center gap-2" id="offline-network-banner">
            <WifiOff className="h-4 w-4 shrink-0 animate-bounce" />
            <span>{t.offlineMode} - You can still search 500+ legal codes and view bookmarked guides completely offline!</span>
          </div>
        )}

        {/* Navigation Bar */}
        <Navbar
          currentTab={currentTab}
          setCurrentTab={handleSelectTab}
          isDark={isDark}
          setIsDark={setIsDark}
          onSearchClick={() => setIsSearchOpen(true)}
          lang={lang}
          setLang={setLang}
          bookmarksCount={bookmarks.length}
          isOffline={!isOnline}
          onShowBookmarks={() => setShowBookmarksSection(prev => !prev)}
          pwaInstallPrompt={pwaInstallPrompt}
          triggerPwaInstall={triggerPwaInstall}
        />

        {/* Bookmarks Overlay Sidebar Panel */}
        {showBookmarksSection && (
          <div className="fixed inset-0 z-50 overflow-hidden" id="bookmarks-sidebar-panel">
            <div className="absolute inset-0 bg-slate-900/60 backdrop-blur-sm" onClick={() => setShowBookmarksSection(false)} />
            <div className="absolute right-0 top-0 bottom-0 w-full max-w-md bg-white dark:bg-slate-900 shadow-2xl p-6 border-l border-slate-150 dark:border-slate-800 flex flex-col justify-between">
              <div>
                <div className="flex items-center justify-between pb-4 border-b border-slate-100 dark:border-slate-800 mb-6">
                  <h3 className="text-lg font-black flex items-center gap-2 text-slate-900 dark:text-white">
                    <Bookmark className="h-5 w-5 text-amber-500 fill-current" />
                    {t.bookmarks} ({bookmarks.length})
                  </h3>
                  <button onClick={() => setShowBookmarksSection(false)} className="p-1 rounded-lg text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800"><X className="h-5 w-5" /></button>
                </div>

                {bookmarks.length === 0 ? (
                  <div className="text-center py-12 text-slate-400 text-xs sm:text-sm font-medium space-y-2">
                    <Bookmark className="h-10 w-10 text-slate-300 mx-auto" />
                    <p>{t.noBookmarks}</p>
                  </div>
                ) : (
                  <div className="space-y-4 max-h-[70vh] overflow-y-auto pr-1">
                    {bookmarkedArticles.length > 0 && (
                      <div className="space-y-2">
                        <span className="text-[10px] font-bold uppercase tracking-widest text-slate-400">Primary Guides</span>
                        {bookmarkedArticles.map(g => (
                          <button
                            key={g.id}
                            onClick={() => {
                              handleSelectArticle(g.id);
                              setShowBookmarksSection(false);
                            }}
                            className="w-full text-left p-3 rounded-xl border border-slate-100 dark:border-slate-800/80 hover:bg-slate-50 dark:hover:bg-slate-800/50 flex justify-between items-center group transition-colors"
                          >
                            <span className="text-xs font-bold text-slate-900 dark:text-white group-hover:text-emerald-500">{g.title}</span>
                            <ArrowRight className="h-3.5 w-3.5 text-slate-400 shrink-0" />
                          </button>
                        ))}
                      </div>
                    )}

                    {bookmarkedStatutes.length > 0 && (
                      <div className="space-y-2 pt-4">
                        <span className="text-[10px] font-bold uppercase tracking-widest text-slate-400">Statutory Codes</span>
                        {bookmarkedStatutes.map(s => (
                          <button
                            key={s.id}
                            onClick={() => {
                              handleSelectStatute(s.id);
                              setShowBookmarksSection(false);
                            }}
                            className="w-full text-left p-3 rounded-xl border border-slate-100 dark:border-slate-800/80 hover:bg-slate-50 dark:hover:bg-slate-800/50 flex justify-between items-center group transition-colors"
                          >
                            <div>
                              <span className="text-xs font-bold text-slate-900 dark:text-white group-hover:text-emerald-500 block">{s.section}</span>
                              <span className="text-[10px] text-slate-400 block truncate max-w-[280px]">{s.title}</span>
                            </div>
                            <ArrowRight className="h-3.5 w-3.5 text-slate-400 shrink-0" />
                          </button>
                        ))}
                      </div>
                    )}
                  </div>
                )}
              </div>

              {/* Sidebar bottom action */}
              <button
                onClick={() => setShowBookmarksSection(false)}
                className="w-full py-2.5 rounded-xl border border-slate-200 dark:border-slate-800 hover:bg-slate-50 text-xs font-bold text-slate-650 text-center"
              >
                Close Panel
              </button>
            </div>
          </div>
        )}

        {/* Global Modal Search Overlay (Dual Primary Guides & 500+ Statutes Search) */}
        {isSearchOpen && (
          <div className="fixed inset-0 z-50 overflow-y-auto bg-slate-900/60 backdrop-blur-sm flex items-start justify-center pt-24 px-4" id="global-search-modal">
            <div className="bg-white dark:bg-slate-900 w-full max-w-2xl rounded-2xl shadow-2xl border border-slate-200 dark:border-slate-800 overflow-hidden flex flex-col">
              
              {/* Header Input */}
              <div className="p-4 border-b border-slate-150 dark:border-slate-800 flex items-center justify-between gap-3 bg-slate-50/50 dark:bg-slate-900/50">
                <div className="flex items-center gap-2.5 flex-1">
                  <Search className="h-5 w-5 text-slate-400" />
                  <input
                    type="text"
                    value={modalSearchQuery}
                    onChange={handleModalSearchChange}
                    autoFocus
                    placeholder={t.searchPlaceholder}
                    className="w-full bg-transparent border-none focus:outline-none text-slate-900 dark:text-white text-sm sm:text-base placeholder-slate-400"
                  />
                </div>
                <button
                  onClick={() => {
                    setIsSearchOpen(false);
                    setModalSearchQuery("");
                    setModalSearchResults([]);
                    setModalStatuteResults([]);
                  }}
                  className="p-1.5 rounded-lg text-slate-400 hover:bg-slate-200/50 dark:hover:bg-slate-800"
                >
                  <X className="h-5 w-5" />
                </button>
              </div>

              {/* Matching list */}
              <div className="p-4 max-h-[60vh] overflow-y-auto space-y-6">
                {modalSearchQuery.trim() === "" ? (
                  <div className="text-center py-8 text-slate-400 text-xs font-semibold flex flex-col items-center gap-2">
                    <Sparkles className="h-5 w-5 text-emerald-500 animate-pulse" />
                    <p>{t.modalTypeKeyword}</p>
                  </div>
                ) : (modalSearchResults.length > 0 || modalStatuteResults.length > 0) ? (
                  <div className="space-y-6">
                    
                    {/* Primary Guides Matches */}
                    {modalSearchResults.length > 0 && (
                      <div className="space-y-2.5">
                        <span className="text-[10px] font-bold text-emerald-600 dark:text-emerald-450 uppercase tracking-widest block mb-2">Primary Legal Guides ({modalSearchResults.length})</span>
                        <div className="grid grid-cols-1 gap-2">
                          {modalSearchResults.map((article) => (
                            <button
                              key={article.id}
                              onClick={() => handleSelectArticle(article.id)}
                              className="w-full text-left p-3 rounded-xl border border-slate-100 dark:border-slate-800 hover:bg-slate-50 dark:hover:bg-slate-800/40 flex items-center justify-between transition-colors group"
                            >
                              <div>
                                <h4 className="text-xs sm:text-sm font-bold text-slate-900 dark:text-white group-hover:text-emerald-600 dark:group-hover:text-emerald-400">
                                  {lang === "ur" ? article.titleUr : article.title}
                                </h4>
                                <span className="text-[9px] text-emerald-600 dark:text-emerald-400 font-semibold uppercase mt-0.5 inline-block">
                                  {lang === "ur" ? article.categoryUr : article.category}
                                </span>
                              </div>
                              <ArrowRight className="h-3.5 w-3.5 text-slate-400 group-hover:translate-x-0.5 transition-transform shrink-0" />
                            </button>
                          ))}
                        </div>
                      </div>
                    )}

                    {/* Statutory Index Matches */}
                    {modalStatuteResults.length > 0 && (
                      <div className="space-y-2.5 border-t border-slate-100 dark:border-slate-800 pt-4">
                        <span className="text-[10px] font-bold text-purple-600 dark:text-purple-400 uppercase tracking-widest block mb-2">PPC & CrPC Statutory Codes ({modalStatuteResults.length})</span>
                        <div className="grid grid-cols-1 gap-2">
                          {modalStatuteResults.map((statute) => (
                            <button
                              key={statute.id}
                              onClick={() => handleSelectStatute(statute.id)}
                              className="w-full text-left p-3 rounded-xl border border-slate-100 dark:border-slate-800 hover:bg-slate-50 dark:hover:bg-slate-800/40 flex items-center justify-between transition-colors group"
                            >
                              <div className="truncate pr-4">
                                <h4 className="text-xs sm:text-sm font-bold text-slate-900 dark:text-white group-hover:text-purple-600 dark:group-hover:text-purple-400 truncate">
                                  {lang === "ur" ? statute.sectionUr : statute.section}: {lang === "ur" ? statute.titleUr : statute.title}
                                </h4>
                                <span className="text-[9px] text-slate-400 dark:text-slate-500 mt-0.5 inline-block font-mono">
                                  {lang === "ur" ? statute.chapterUr : statute.chapter}
                                </span>
                              </div>
                              <ArrowRight className="h-3.5 w-3.5 text-slate-400 group-hover:translate-x-0.5 transition-transform shrink-0" />
                            </button>
                          ))}
                        </div>
                      </div>
                    )}

                  </div>
                ) : (
                  <div className="text-center py-10 text-slate-400 text-xs sm:text-sm">
                    {t.modalNoMatch} <strong className="text-slate-600 dark:text-slate-300">"{modalSearchQuery}"</strong>.
                  </div>
                )}
              </div>

            </div>
          </div>
        )}

        {/* Core Content Shell */}
        <main className="flex-1 w-full">
          
          {/* Robust Error Page layout (404/500) */}
          {is404Error ? (
            <div className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8 text-center space-y-6" id="error-handling-view">
              <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-rose-50 dark:bg-rose-950/30 text-rose-600 dark:text-rose-400">
                <AlertTriangle className="h-10 w-10 animate-bounce" />
              </div>
              <div className="space-y-2">
                <h1 className="text-3xl font-black text-slate-900 dark:text-white">
                  {activeArticleId === "__404__" || activeStatuteId === "__404__" ? t.error404Title : t.error500Title}
                </h1>
                <p className="text-sm text-slate-500 dark:text-slate-400 max-w-md mx-auto">
                  {activeArticleId === "__404__" || activeStatuteId === "__404__" ? t.error404Desc : t.error500Desc}
                </p>
              </div>
              <div>
                <button
                  onClick={() => navigateToHash("#/home")}
                  className="inline-flex items-center gap-2 px-6 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-xs sm:text-sm shadow-md"
                >
                  <ArrowLeft className="h-4 w-4" />
                  {t.returnHome}
                </button>
              </div>
            </div>
          ) : activeArticleId ? (
            /* Individual Guide Detail Reader Page */
            <GuideReader
              article={activeArticle!}
              onNavigateToArticle={handleSelectArticle}
              onNavigateToTab={handleSelectTab}
              lang={lang}
            />
          ) : activeStatuteId ? (
            /* 500+ Statute Detail Reader Page */
            <StatuteReader
              statute={activeStatute!}
              onNavigateToStatute={handleSelectStatute}
              onNavigateToTab={handleSelectTab}
              lang={lang}
              bookmarks={bookmarks}
              onToggleBookmark={toggleBookmark}
            />
          ) : currentTab === "home" ? (
            /* Portal Homepage mount */
            <Home
              onSelectArticle={handleSelectArticle}
              onSelectStatute={handleSelectStatute}
              onSelectTab={handleSelectTab}
              lang={lang}
            />
          ) : currentTab === "ai" ? (
            /* ChatGPT Style AI Assistant Page */
            <ChatAssistant lang={lang} />
          ) : currentTab === "faq" ? (
            /* Collapsible Accordion FAQs page */
            <FaqPage lang={lang} />
          ) : currentTab === "about" ? (
            /* Portal About narrative and liability warnings */
            <AboutPage lang={lang} />
          ) : currentTab === "contact" ? (
            /* Public Helplines & Inquiry form page */
            <ContactPage lang={lang} />
          ) : (
            /* Categorized List Directory view (for police, court, laws, services) */
            <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8" id="category-index-view">
              
              {/* Directory Section Header */}
              <div className="flex flex-col md:flex-row items-start md:items-center gap-4 border-b border-slate-200 dark:border-slate-800 pb-8 mb-10">
                <div className="p-4 rounded-2xl bg-white dark:bg-slate-900 border border-slate-150 dark:border-slate-800 shadow-sm shrink-0">
                  {getCategoryHeaderIcon(currentTab)}
                </div>
                <div>
                  <h1 className="text-2xl sm:text-3.5xl font-extrabold tracking-tight text-slate-900 dark:text-white">
                    {getCategoryHeaderTitle(currentTab)}
                  </h1>
                  <p className="text-xs sm:text-sm text-slate-500 dark:text-slate-400 max-w-2xl mt-1.5 leading-relaxed">
                    {getCategoryHeaderDesc(currentTab)}
                  </p>
                </div>
              </div>

              {/* Directory Guide Grid */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-12">
                {activeCategoryArticles.map((article) => (
                  <div
                    key={article.id}
                    id={`category-item-card-${article.id}`}
                    className="bg-white dark:bg-slate-900 border border-slate-150 dark:border-slate-800/80 rounded-2xl p-6 shadow-xs flex flex-col justify-between hover:shadow-md transition-shadow"
                  >
                    <div className="space-y-3">
                      <span className="inline-flex rounded-full bg-emerald-50 dark:bg-emerald-950/40 px-2.5 py-0.5 text-[10px] font-bold text-emerald-700 dark:text-emerald-450 uppercase border border-emerald-100/30 dark:border-emerald-900/30">
                        {lang === "ur" ? article.categoryUr : article.category}
                      </span>
                      <h3 className="text-base sm:text-lg font-bold text-slate-900 dark:text-white">
                        {lang === "ur" ? article.titleUr : article.title}
                      </h3>
                      <p className="text-xs text-slate-500 dark:text-slate-450 leading-relaxed">
                        {lang === "ur" ? article.shortDescUr : article.shortDesc}
                      </p>
                    </div>

                    <div className="pt-6 border-t border-slate-50 dark:border-slate-800/40 mt-5 flex items-center justify-between">
                      <span className="text-[9px] text-slate-400 uppercase tracking-widest font-semibold font-mono">
                        {article.parentSection === "police" ? "CrPC 1898" : article.parentSection === "services" ? "Procedural Act" : "Substantive Law"}
                      </span>
                      <button
                        onClick={() => handleSelectArticle(article.id)}
                        className="inline-flex items-center gap-1.5 text-xs font-bold text-emerald-600 dark:text-emerald-400 hover:underline"
                      >
                        <span>{t.readGuide}</span>
                        <ArrowRight className="h-4 w-4" />
                      </button>
                    </div>
                  </div>
                ))}
              </div>

              {/* Sponsor Placements Banner */}
              <div className="mb-12 p-5 rounded-2xl bg-amber-500/5 border border-amber-500/10 text-center space-y-1 print:hidden">
                <span className="text-[9px] uppercase tracking-wider font-extrabold text-slate-400">PUBLIC SERVICE MESSAGE</span>
                <p className="text-xs text-slate-600 dark:text-slate-400 font-semibold max-w-xl mx-auto">
                  Protect your rights: Always demand certified legal receipts for government/police procedures. Never participate in direct cash exchanges for official records.
                </p>
              </div>

              {/* Simple back CTA */}
              <div className="text-center pt-4">
                <button
                  onClick={() => handleSelectTab("home")}
                  className="inline-flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-bold text-slate-650 dark:text-slate-350 bg-white hover:bg-slate-50 dark:bg-slate-900 dark:hover:bg-slate-800 border border-slate-200 dark:border-slate-800"
                >
                  <ArrowLeft className="h-4 w-4 text-slate-400" />
                  {t.backToHome}
                </button>
              </div>

            </div>
          )}
        </main>

        {/* Platform Footer */}
        <Footer setCurrentTab={handleSelectTab} lang={lang} />

      </div>
    </div>
  );
}
