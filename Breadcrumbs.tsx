import React from "react";
import { ChevronRight, Home } from "lucide-react";
import { Language, translations } from "../data/translations";

interface BreadcrumbsProps {
  parentSection: 'police' | 'court' | 'laws' | 'services';
  category: string;
  title: string;
  onNavigateToTab: (tab: string) => void;
  lang?: Language;
}

export function Breadcrumbs({
  parentSection,
  category,
  title,
  onNavigateToTab,
  lang = "en",
}: BreadcrumbsProps) {
  
  const t = translations[lang];

  const getSectionLabel = () => {
    switch (parentSection) {
      case "police": return t.policeGuide;
      case "court": return t.courtGuide;
      case "laws": return t.laws;
      case "services": return t.citizenServices;
      default: return lang === "en" ? "Guides" : "گائیڈز";
    }
  };

  return (
    <nav className="flex flex-wrap items-center gap-1.5 text-xs font-semibold text-slate-500 dark:text-slate-400" id="breadcrumbs">
      <button
        onClick={() => onNavigateToTab("home")}
        className="flex items-center gap-1 hover:text-emerald-600 dark:hover:text-emerald-400 transition-colors"
      >
        <Home className="h-3.5 w-3.5" />
        <span>{t.breadcrumbsHome || (lang === "en" ? "Home" : "ہوم")}</span>
      </button>

      <ChevronRight className="h-3.5 w-3.5 text-slate-350" />

      <button
        onClick={() => onNavigateToTab(parentSection)}
        className="hover:text-emerald-600 dark:hover:text-emerald-400 transition-colors capitalize"
      >
        {getSectionLabel()}
      </button>

      <ChevronRight className="h-3.5 w-3.5 text-slate-350" />

      <span className="text-slate-800 dark:text-slate-200 truncate max-w-[200px] sm:max-w-xs font-bold">
        {category}
      </span>
    </nav>
  );
}
