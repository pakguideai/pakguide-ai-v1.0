import React, { useState } from "react";
import { Scale, Search, Sun, Moon, Menu, X, MessageSquare, Shield, BookOpen, User, HelpCircle, PhoneCall, Info, Languages, Bookmark, Download, WifiOff } from "lucide-react";
import { Language, translations } from "../data/translations";

interface NavbarProps {
  currentTab: string;
  setCurrentTab: (tab: string) => void;
  isDark: boolean;
  setIsDark: (dark: boolean) => void;
  onSearchClick: () => void;
  lang: Language;
  setLang: (lang: Language) => void;
  bookmarksCount: number;
  isOffline: boolean;
  onShowBookmarks: () => void;
  pwaInstallPrompt: any;
  triggerPwaInstall: () => void;
}

export default function Navbar({
  currentTab,
  setCurrentTab,
  isDark,
  setIsDark,
  onSearchClick,
  lang,
  setLang,
  bookmarksCount,
  isOffline,
  onShowBookmarks,
  pwaInstallPrompt,
  triggerPwaInstall,
}: NavbarProps) {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const t = translations[lang];

  const navItems = [
    { id: "home", label: t.home, icon: Scale },
    { id: "police", label: t.policeGuide, icon: Shield },
    { id: "court", label: t.courtGuide, icon: Scale },
    { id: "laws", label: t.laws, icon: BookOpen },
    { id: "services", label: t.citizenServices, icon: User },
    { id: "ai", label: t.aiAssistant, icon: MessageSquare, highlight: true },
    { id: "faq", label: t.faq, icon: HelpCircle },
    { id: "about", label: t.about, icon: Info },
    { id: "contact", label: t.contact, icon: PhoneCall },
  ];

  return (
    <header className="sticky top-0 z-40 w-full border-b bg-white/95 backdrop-blur-md dark:bg-slate-900/95 border-slate-200 dark:border-slate-800 transition-colors duration-200">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        
        {/* Logo */}
        <div 
          onClick={() => { setCurrentTab("home"); setIsMobileMenuOpen(false); }}
          className="flex cursor-pointer items-center gap-2.5"
          id="nav-logo"
        >
          <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-emerald-600 text-white shadow-md shadow-emerald-600/10 dark:bg-emerald-500">
            <Scale className="h-5.5 w-5.5" />
          </div>
          <div>
            <span className="text-xl font-bold tracking-tight text-slate-900 dark:text-white flex items-center gap-1.5">
              PakGuide<span className="text-emerald-600 dark:text-emerald-400">AI</span>
              {isOffline && (
                <span className="inline-flex items-center gap-1 text-[9px] bg-amber-500/10 text-amber-600 dark:text-amber-400 px-1.5 py-0.5 rounded font-bold font-mono">
                  <WifiOff className="h-2.5 w-2.5" />
                  {lang === "ur" ? "آف لائن" : "OFFLINE"}
                </span>
              )}
            </span>
            <span className="hidden sm:block text-[10px] font-medium tracking-wider text-slate-500 dark:text-slate-400 uppercase">
              {lang === "ur" ? "تعلیمی قانونی پورٹل" : "Educational Legal Portal"}
            </span>
          </div>
        </div>

        {/* Desktop Navigation */}
        <nav className="hidden lg:flex items-center gap-1" id="desktop-nav">
          {navItems.map((item) => {
            const Icon = item.icon;
            const isActive = currentTab === item.id;
            return (
              <button
                key={item.id}
                id={`nav-item-${item.id}`}
                onClick={() => setCurrentTab(item.id)}
                className={`flex items-center gap-1 px-2.5 py-1.5 rounded-lg text-xs font-semibold transition-all ${
                  item.highlight
                    ? "bg-emerald-50 dark:bg-emerald-950/40 text-emerald-750 dark:text-emerald-400 border border-emerald-200/50 dark:border-emerald-800/40 hover:bg-emerald-100 dark:hover:bg-emerald-900/50"
                    : isActive
                    ? "bg-slate-100 dark:bg-slate-800 text-slate-950 dark:text-white"
                    : "text-slate-600 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-800/50 hover:text-slate-900 dark:hover:text-white"
                }`}
              >
                <Icon className={`h-3.5 w-3.5 ${isActive && !item.highlight ? "text-emerald-600 dark:text-emerald-400" : ""}`} />
                {item.label}
              </button>
            );
          })}
        </nav>

        {/* Utility Actions */}
        <div className="flex items-center gap-1.5" id="nav-actions">
          
          {/* PWA Install Button */}
          {pwaInstallPrompt && (
            <button
              onClick={triggerPwaInstall}
              id="btn-pwa-install"
              className="hidden sm:inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-emerald-600 hover:bg-emerald-750 text-white text-xs font-bold transition-all shadow-sm"
              title={t.installAppDesc}
            >
              <Download className="h-3.5 w-3.5" />
              <span>{t.installApp}</span>
            </button>
          )}

          {/* Bookmarks Toggle button */}
          <button
            onClick={onShowBookmarks}
            id="btn-bookmarks-nav"
            className="p-2 rounded-xl text-slate-500 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors relative"
            title={t.bookmarks}
          >
            <Bookmark className="h-5 w-5" />
            {bookmarksCount > 0 && (
              <span className="absolute -top-1 -right-1 h-4.5 w-4.5 rounded-full bg-amber-500 text-[10px] font-black text-white flex items-center justify-center border-2 border-white dark:border-slate-900 animate-pulse">
                {bookmarksCount}
              </span>
            )}
          </button>

          {/* Global Search Button */}
          <button
            onClick={onSearchClick}
            id="btn-search-trigger"
            className="p-2 rounded-xl text-slate-500 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors"
            title={t.search}
          >
            <Search className="h-5 w-5" />
          </button>

          {/* English / Urdu Translation Switch */}
          <button
            onClick={() => setLang(lang === "en" ? "ur" : "en")}
            id="btn-lang-switch"
            className="p-2 rounded-xl text-slate-500 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors flex items-center gap-1 font-mono text-xs font-black"
            title={lang === "en" ? "زبان تبدیل کریں (اردو)" : "Switch Language (English)"}
          >
            <Languages className="h-4.5 w-4.5 text-emerald-600 dark:text-emerald-400" />
            <span className="hidden md:inline">{lang === "en" ? "اردو" : "EN"}</span>
          </button>

          {/* Dark Mode Toggle */}
          <button
            onClick={() => setIsDark(!isDark)}
            id="btn-theme-toggle"
            className="p-2 rounded-xl text-slate-500 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors"
            title={isDark ? (lang === "en" ? "Switch to Light Mode" : "لائٹ موڈ آن کریں") : (lang === "en" ? "Switch to Dark Mode" : "ڈارک موڈ آن کریں")}
          >
            {isDark ? <Sun className="h-5 w-5" /> : <Moon className="h-5 w-5" />}
          </button>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            id="btn-mobile-menu"
            className="p-2 rounded-xl text-slate-500 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800 lg:hidden transition-colors"
          >
            {isMobileMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Navigation Panel */}
      {isMobileMenuOpen && (
        <div className="lg:hidden border-t border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 px-4 py-3 space-y-1 transition-all" id="mobile-nav-panel">
          {navItems.map((item) => {
            const Icon = item.icon;
            const isActive = currentTab === item.id;
            return (
              <button
                key={item.id}
                id={`mobile-nav-item-${item.id}`}
                onClick={() => {
                  setCurrentTab(item.id);
                  setIsMobileMenuOpen(false);
                }}
                className={`flex w-full items-center gap-3 px-4 py-3 rounded-xl text-base font-semibold transition-colors ${
                  item.highlight
                    ? "bg-emerald-500 text-white hover:bg-emerald-600"
                    : isActive
                    ? "bg-slate-100 dark:bg-slate-800 text-slate-950 dark:text-white"
                    : "text-slate-600 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-800/40"
                }`}
              >
                <Icon className="h-5 w-5" />
                {item.label}
              </button>
            );
          })}
          
          {/* PWA Mobile install button */}
          {pwaInstallPrompt && (
            <button
              onClick={() => {
                triggerPwaInstall();
                setIsMobileMenuOpen(false);
              }}
              className="flex w-full items-center gap-3 px-4 py-3 rounded-xl bg-amber-500 text-white font-bold"
            >
              <Download className="h-5 w-5" />
              <span>{t.installApp}</span>
            </button>
          )}
        </div>
      )}
    </header>
  );
}
