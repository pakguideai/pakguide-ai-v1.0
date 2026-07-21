import React, { useState } from "react";
import { guidesData } from "../data/guides";
import Timeline from "./Timeline";
import { Search, Shield, Scale, BookOpen, User, ArrowRight, MessageSquare, ExternalLink, Sparkles, AlertCircle, HelpCircle, CheckCircle2 } from "lucide-react";
import { Language, translations } from "../data/translations";
import { searchGuides, searchLegalDatabase, parseSectionFromQuery } from "../utils/search";

export interface HomeSearchResultItem {
  id: string;
  type: "article" | "statute";
  title: string;
  description: string;
}

interface HomeProps {
  onSelectArticle: (id: string) => void;
  onSelectStatute: (id: string) => void;
  onSelectTab: (tab: string) => void;
  lang: Language;
}

export default function Home({ onSelectArticle, onSelectStatute, onSelectTab, lang }: HomeProps) {
  const [searchQuery, setSearchQuery] = useState("");
  const [searchResults, setSearchResults] = useState<HomeSearchResultItem[]>([]);

  const t = translations[lang];

  const getCombinedSearchResults = (query: string): HomeSearchResultItem[] => {
    const trimmed = query.trim();
    if (!trimmed) return [];

    const articles = searchGuides(trimmed, guidesData);
    const statutes = searchLegalDatabase(trimmed);

    const isSectionQuery = parseSectionFromQuery(trimmed) !== null;

    const combined: HomeSearchResultItem[] = [];
    const maxResults = 5;

    if (isSectionQuery) {
      let sIdx = 0;
      let aIdx = 0;
      while (combined.length < maxResults && (sIdx < statutes.length || aIdx < articles.length)) {
        if (sIdx < statutes.length) {
          const s = statutes[sIdx++];
          combined.push({
            id: s.id,
            type: "statute",
            title: lang === "ur" && s.titleUr ? `${s.sectionUr || s.section}: ${s.titleUr}` : `${s.section}: ${s.title}`,
            description: lang === "ur" && s.chapterUr ? s.chapterUr : s.chapter
          });
        }
        if (combined.length < maxResults && aIdx < articles.length) {
          const a = articles[aIdx++];
          combined.push({
            id: a.id,
            type: "article",
            title: lang === "ur" && a.titleUr ? a.titleUr : a.title,
            description: lang === "ur" && a.shortDescUr ? a.shortDescUr : a.shortDesc
          });
        }
      }
    } else {
      let sIdx = 0;
      let aIdx = 0;
      while (combined.length < maxResults && (aIdx < articles.length || sIdx < statutes.length)) {
        if (aIdx < articles.length) {
          const a = articles[aIdx++];
          combined.push({
            id: a.id,
            type: "article",
            title: lang === "ur" && a.titleUr ? a.titleUr : a.title,
            description: lang === "ur" && a.shortDescUr ? a.shortDescUr : a.shortDesc
          });
        }
        if (combined.length < maxResults && sIdx < statutes.length) {
          const s = statutes[sIdx++];
          combined.push({
            id: s.id,
            type: "statute",
            title: lang === "ur" && s.titleUr ? `${s.sectionUr || s.section}: ${s.titleUr}` : `${s.section}: ${s.title}`,
            description: lang === "ur" && s.chapterUr ? s.chapterUr : s.chapter
          });
        }
      }
    }

    return combined;
  };

  const handleSearchChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const query = e.target.value;
    setSearchQuery(query);

    if (!query.trim()) {
      setSearchResults([]);
      return;
    }

    const results = getCombinedSearchResults(query);
    setSearchResults(results);
  };

  const handleQuickSearch = (term: string) => {
    setSearchQuery(term);
    const results = getCombinedSearchResults(term);
    setSearchResults(results);
  };

  // Popular quick tags
  const popularTags = lang === "en"
    ? ["FIR", "Bail", "NADRA", "Arrest", "Passport", "Custody"]
    : ["FIR", "ضمانت", "NADRA", "گرفتاری", "پاسپورٹ", "حراست"];

  // Featured guides IDs
  const featuredIds = ["fir-guide", "arrest", "services-nadra"];
  const featuredGuides = guidesData.filter((g) => featuredIds.includes(g.id));

  // Parent Section categorizations based on active language
  const categoriesDict = {
    en: [
      {
        id: "police",
        title: "Police Procedures",
        desc: "FIR, investigations, arrest protections, and bails under CrPC.",
        icon: Shield,
        color: "bg-emerald-50 text-emerald-700 dark:bg-emerald-950/40 dark:text-emerald-450 border-emerald-100 dark:border-emerald-900/30",
      },
      {
        id: "court",
        title: "Court Trial Systems",
        desc: "Understanding criminal trials and legal hierarchies.",
        icon: Scale,
        color: "bg-blue-50 text-blue-700 dark:bg-blue-950/40 dark:text-blue-405 border-blue-100 dark:border-blue-900/30",
      },
      {
        id: "laws",
        title: "Penal Codes & Family Laws",
        desc: "Nikah, divorce, custody rules, and penal offenses.",
        icon: BookOpen,
        color: "bg-purple-50 text-purple-700 dark:bg-purple-950/40 dark:text-purple-400 border-purple-100 dark:border-purple-900/30",
      },
      {
        id: "services",
        title: "Citizen Public Services",
        desc: "NADRA CNIC, passport applications, and driving licence.",
        icon: User,
        color: "bg-amber-50 text-amber-700 dark:bg-amber-950/40 dark:text-amber-400 border-amber-100 dark:border-amber-900/30",
      },
    ],
    ur: [
      {
        id: "police",
        title: "پولیس کے طریقہ کار",
        desc: "ایف آئی آر، تحقیقات، گرفتاری کے خلاف تحفظات، اور ضمانتیں ضابطہ فوجداری کے تحت۔",
        icon: Shield,
        color: "bg-emerald-50 text-emerald-700 dark:bg-emerald-950/40 dark:text-emerald-450 border-emerald-100 dark:border-emerald-900/30",
      },
      {
        id: "court",
        title: "عدالتی نظام ٹرائل",
        desc: "فوجداری مقدمات، عدالتوں کا درجہ بندی کا نظام، اور ضمانت کے عمل کو سمجھیں۔",
        icon: Scale,
        color: "bg-blue-50 text-blue-700 dark:bg-blue-950/40 dark:text-blue-405 border-blue-100 dark:border-blue-900/30",
      },
      {
        id: "laws",
        title: "تعزیراتِ پاکستان اور عائلی قوانین",
        desc: "نکاح، طلاق، بچوں کی تحویل، اور تعزیراتی جرائم تعزیراتِ پاکستان (PPC) کے تحت۔",
        icon: BookOpen,
        color: "bg-purple-50 text-purple-700 dark:bg-purple-950/40 dark:text-purple-400 border-purple-100 dark:border-purple-900/30",
      },
      {
        id: "services",
        title: "شہری عوامی خدمات",
        desc: "نادرا شناختی کارڈ کا اندراج، پاسپورٹ کی درخواست، اور ڈرائیونگ لائسنس کے اصول۔",
        icon: User,
        color: "bg-amber-50 text-amber-700 dark:bg-amber-950/40 dark:text-amber-400 border-amber-100 dark:border-amber-900/30",
      },
    ]
  };

  const categories = categoriesDict[lang];

  // Standard Legal FAQs based on active language
  const homeFaqsDict = {
    en: [
      {
        q: "Can a female suspect be arrested or kept in custody at night?",
        a: "Under Section 167(2) CrPC, women cannot generally be arrested at night or kept in a male lockup. Any arrest of a female suspect must be conducted by female officers and they should be placed in female-dedicated lockups or immediately remanded to judicial custody (prison) under a special magistrate's orders.",
      },
      {
        q: "What should I do if a police officer refuses to write my FIR?",
        a: "If the local Thana refuses to log your FIR, you can write a formal petition to the District Police Officer (DPO). If that fails, you can apply to the Sessions Court (Justice of the Peace) under Section 22-A / 22-B CrPC. The Sessions Judge has the legal authority to order the police to file the FIR.",
      },
      {
        q: "Is an oral divorce valid without any document in Pakistan?",
        a: "While a verbal divorce is valid religiously, under Pakistan statutory law (Section 7 MFLO 1961), a divorce is only legally registered and completed after sending written notice to the local Union Council chairman and the wife. A 90-day wait period occurs for reconciliation before the Union Council issues the Divorce Effectiveness Certificate.",
      },
      {
        q: "How can I check if a CNIC is authentic or fake?",
        a: "Citizens can check the registration status of any CNIC by sending the 13-digit number (without dashes) via SMS to 7000. NADRA will reply with the verified name and family tree validation of the target citizen.",
      },
    ],
    ur: [
      {
        q: "کیا کسی خاتون ملزم کو رات کے وقت گرفتار یا حراست میں رکھا جا سکتا ہے؟",
        a: "ضابطہ فوجداری (CrPC) کی دفعہ 167(2) کے تحت، خواتین کو عام طور پر رات کے وقت گرفتار نہیں کیا جا سکتا اور نہ ہی مردانہ حوالات میں رکھا جا سکتا ہے۔ کسی بھی خاتون ملزمہ کی گرفتاری صرف لیڈی پولیس اہلکاروں کے ذریعے ہونی چاہیے اور انہیں خواتین کی مخصوص حوالات میں رکھا جانا چاہیے یا مجسٹریٹ کے خصوصی حکم پر فوری جوڈیشل ریمانڈ (جیل) بھیج دیا جانا چاہیے۔",
      },
      {
        q: "اگر پولیس اہلکار میری ایف آئی آر درج کرنے سے انکار کرے تو کیا کروں؟",
        a: "اگر مقامی تھانہ آپ کی ایف آئی آر درج کرنے سے انکار کرتا ہے، تو آپ ڈسٹرکٹ پولیس آفیسر (DPO) کو تحریری درخواست دے سکتے ہیں۔ اگر وہ بھی ناکام ہو جائے، تو آپ ضابطہ فوجداری کی دفعہ 22-A / 22-B کے تحت سیشن کورٹ (جسٹس آف پیس) میں درخواست دائر کر سکتے ہیں۔ سیشن جج پولیس کو ایف آئی آر درج کرنے کا حکم دینے کا قانونی اختیار رکھتا ہے۔",
      },
      {
        q: "کیا پاکستان میں بغیر کسی دستاویز کے صرف زبانی طلاق درست ہے؟",
        a: "مذہبی طور پر زبانی طلاق درست ہے، لیکن ملکی قوانین (سیکشن 7 مسلم فیملی لاز آرڈیننس 1961) کے تحت، طلاق صرف اس صورت میں قانونی طور پر مکمل ہوتی ہے جب متعلقہ یونین کونسل کے چیئرمین اور بیوی کو تحریری نوٹس بھیجا جائے۔ یونین کونسل کے ذریعے طلاق کا سرٹیفکیٹ جاری کرنے سے پہلے مفاہمت کے لیے 90 دن کا انتظار لازمی ہے۔",
      },
      {
        q: "میں یہ کیسے چیک کر سکتا ہوں کہ شناختی کارڈ (CNIC) اصلی ہے یا جعلی؟",
        a: "شہری اپنے شناختی کارڈ کی رجسٹریشن کی تصدیق کے لیے بغیر ڈیش کے 13 ہندسوں کا نمبر 7000 پر ایس ایم ایس کر سکتے ہیں۔ نادرا جواب میں تصدیق شدہ نام اور خاندانی شجرے کی تفصیلات بھیجے گا۔",
      }
    ]
  };

  const homeFaqs = homeFaqsDict[lang];

  return (
    <div id="homepage-root">
      
      {/* Hero Section */}
      <section className="relative bg-linear-to-b from-slate-50 to-white dark:from-slate-950 dark:to-slate-900 py-16 sm:py-24 border-b border-slate-150 dark:border-slate-800 transition-colors duration-200">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 text-center space-y-6">
          
          {/* Tagline */}
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-50 dark:bg-emerald-950/50 border border-emerald-100 dark:border-emerald-900/40 text-emerald-700 dark:text-emerald-400 text-xs font-semibold">
            <Sparkles className="h-3.5 w-3.5 animate-pulse" />
            <span>{t.educationalCompanion}</span>
          </div>

          {/* Heading */}
          <h1 className="text-3xl sm:text-5xl font-black tracking-tight text-slate-900 dark:text-white max-w-4xl mx-auto leading-tight">
            {t.heroTitle} <span className="text-emerald-600 dark:text-emerald-400">{t.heroTitleHighlight}</span>
          </h1>

          {/* Description */}
          <p className="text-sm sm:text-base text-slate-500 dark:text-slate-400 max-w-2xl mx-auto leading-relaxed">
            {t.heroSubtitle}
          </p>

          {/* Global Search Component */}
          <div className="max-w-xl mx-auto relative pt-4" id="hero-search-area">
            <div className="relative flex items-center">
              <Search className="absolute left-4 h-5 w-5 text-slate-400" />
              <input
                type="text"
                value={searchQuery}
                onChange={handleSearchChange}
                placeholder={t.searchPlaceholder}
                className="w-full pl-11 pr-5 py-3.5 bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-2xl text-sm sm:text-base text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-emerald-500/25 focus:border-emerald-500 transition-all shadow-md"
              />
            </div>

            {/* Live Search Results Dropdown */}
            {searchResults.length > 0 && (
              <div className="absolute top-full left-0 right-0 z-30 mt-2 bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-750 rounded-2xl shadow-xl overflow-hidden text-left" id="search-dropdown">
                <div className="px-4 py-2.5 bg-slate-50 dark:bg-slate-900 text-[10px] font-bold text-slate-400 dark:text-slate-500 uppercase tracking-wider">
                  {t.modalMatchTitle}
                </div>
                <div className="divide-y divide-slate-100 dark:divide-slate-700">
                  {searchResults.map((item) => (
                    <button
                      key={`${item.type}-${item.id}`}
                      onClick={() => item.type === "article" ? onSelectArticle(item.id) : onSelectStatute(item.id)}
                      className="w-full px-4 py-3 hover:bg-slate-50 dark:hover:bg-slate-700/50 flex items-start gap-3 transition-colors text-left"
                    >
                      <div className="flex-1 min-w-0">
                        <h4 className="text-sm font-bold text-slate-900 dark:text-white truncate">
                          {item.title}
                        </h4>
                        <p className="text-xs text-slate-400 dark:text-slate-500 truncate mt-0.5">
                          {item.description}
                        </p>
                      </div>
                      <ArrowRight className="h-4 w-4 text-emerald-600 shrink-0 self-center" />
                    </button>
                  ))}
                </div>
              </div>
            )}

            {/* Popular Search tags */}
            <div className="flex flex-wrap items-center justify-center gap-1.5 mt-3">
              <span className="text-[10px] font-bold text-slate-400 dark:text-slate-500 uppercase tracking-wider">
                {t.popularTags}:
              </span>
              {popularTags.map((tag) => (
                <button
                  key={tag}
                  onClick={() => handleQuickSearch(tag)}
                  className="px-2.5 py-1 rounded-lg border border-slate-200/50 hover:border-emerald-200 bg-white hover:bg-emerald-50 dark:border-slate-800 dark:bg-slate-900 dark:hover:bg-emerald-950/20 text-[10px] sm:text-xs font-semibold text-slate-650 dark:text-slate-300 transition-all"
                >
                  {tag}
                </button>
              ))}
            </div>
          </div>

          {/* Action CTAs */}
          <div className="flex flex-wrap items-center justify-center gap-3 pt-6">
            <button
              onClick={() => onSelectTab("ai")}
              className="flex items-center gap-2 px-5 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-semibold text-sm shadow-lg shadow-emerald-600/15 dark:bg-emerald-500 transition-all"
              id="hero-cta-ai"
            >
              <MessageSquare className="h-4.5 w-4.5" />
              {t.askAiBtn}
            </button>
            <button
              onClick={() => {
                const el = document.getElementById("popular-categories");
                el?.scrollIntoView({ behavior: "smooth" });
              }}
              className="px-5 py-2.5 rounded-xl border border-slate-250 bg-white hover:bg-slate-50 dark:border-slate-850 dark:bg-slate-900 dark:hover:bg-slate-800 text-slate-700 dark:text-slate-300 font-semibold text-sm transition-all"
              id="hero-cta-explore"
            >
              {t.exploreGuidesBtn}
            </button>
          </div>

        </div>
      </section>

      {/* Popular Categories Grid */}
      <section className="py-16 bg-white dark:bg-slate-900 transition-colors duration-200 scroll-mt-20" id="popular-categories">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-12">
          
          <div className="text-center max-w-2xl mx-auto space-y-2">
            <span className="text-xs font-bold uppercase tracking-widest text-emerald-600 dark:text-emerald-400">
              {lang === "en" ? "Categorized Learning" : "زمرہ بندی"}
            </span>
            <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-slate-900 dark:text-white">
              {t.browseDomain}
            </h2>
            <p className="text-sm text-slate-500 dark:text-slate-400">
              {t.browseDomainSub}
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {categories.map((cat) => {
              const Icon = cat.icon;
              return (
                <div
                  key={cat.id}
                  onClick={() => onSelectTab(cat.id)}
                  id={`home-category-${cat.id}`}
                  className="group cursor-pointer rounded-2xl border border-slate-150 p-6 bg-white dark:bg-slate-800/20 dark:border-slate-800 hover:shadow-lg transition-all duration-200 flex flex-col justify-between"
                >
                  <div className="space-y-4">
                    <div className={`p-3 rounded-xl inline-flex border ${cat.color}`}>
                      <Icon className="h-6 w-6" />
                    </div>
                    <h3 className="text-lg font-bold text-slate-900 dark:text-white group-hover:text-emerald-600 dark:group-hover:text-emerald-400 transition-colors">
                      {cat.title}
                    </h3>
                    <p className="text-xs sm:text-sm text-slate-500 dark:text-slate-400 leading-relaxed">
                      {cat.desc}
                    </p>
                  </div>
                  <div className="flex items-center gap-1.5 text-xs font-bold text-emerald-600 dark:text-emerald-400 pt-5 group-hover:translate-x-1.5 transition-transform">
                    <span>{t.exploreSection}</span>
                    <ArrowRight className="h-3.5 w-3.5" />
                  </div>
                </div>
              );
            })}
          </div>

        </div>
      </section>

      {/* Featured Guides Section */}
      <section className="py-16 bg-slate-50/50 dark:bg-slate-950/40 border-y border-slate-150 dark:border-slate-800/60 transition-colors duration-200" id="featured-guides">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-12">
          
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
            <div>
              <span className="text-xs font-bold uppercase tracking-widest text-emerald-600 dark:text-emerald-400">
                {lang === "en" ? "Highly Requested" : "اہم رہنمائی"}
              </span>
              <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-slate-900 dark:text-white mt-1">
                {t.featuredGuides}
              </h2>
            </div>
            <button
              onClick={() => onSelectTab("police")}
              className="inline-flex items-center gap-1.5 text-sm font-bold text-emerald-600 dark:text-emerald-400 hover:underline self-start sm:self-auto"
            >
              <span>{t.viewAllGuides}</span>
              <ArrowRight className="h-4 w-4" />
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {featuredGuides.map((guide) => (
              <div
                key={guide.id}
                id={`featured-card-${guide.id}`}
                className="bg-white dark:bg-slate-900 border border-slate-150 dark:border-slate-800/80 rounded-2xl overflow-hidden shadow-sm hover:shadow-md transition-all duration-200"
              >
                <div className="p-6 space-y-4">
                  <div className="inline-flex rounded-full bg-emerald-50 dark:bg-emerald-950/40 px-2.5 py-1 text-[10px] font-bold text-emerald-700 dark:text-emerald-400 uppercase tracking-wider border border-emerald-100/30 dark:border-emerald-900/30">
                    {guide.category}
                  </div>
                  <h3 className="text-lg font-bold text-slate-900 dark:text-white">
                    {guide.title}
                  </h3>
                  <p className="text-xs sm:text-sm text-slate-500 dark:text-slate-400 leading-relaxed line-clamp-3">
                    {guide.shortDesc}
                  </p>
                </div>
                <div className="border-t border-slate-100 dark:border-slate-800 px-6 py-3.5 bg-slate-50/50 dark:bg-slate-900/50 flex items-center justify-between">
                  <span className="text-xs text-slate-400 dark:text-slate-500 font-semibold uppercase tracking-wider font-mono">
                    {guide.parentSection === "police" ? "Sec 154 / 54 CrPC" : "Sec 7 MFLO / NADRA"}
                  </span>
                  <button
                    onClick={() => onSelectArticle(guide.id)}
                    className="inline-flex items-center gap-1 text-xs font-bold text-emerald-600 dark:text-emerald-400 hover:underline"
                  >
                    <span>{t.readGuide}</span>
                    <ArrowRight className="h-3.5 w-3.5" />
                  </button>
                </div>
              </div>
            ))}
          </div>

        </div>
      </section>

      {/* Police Process Timeline Container */}
      <section className="py-16 bg-white dark:bg-slate-900 border-b border-slate-150 dark:border-slate-800/60 transition-colors duration-200">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Timeline lang={lang} />
        </div>
      </section>

      {/* Government Services Bento-like Section */}
      <section className="py-16 bg-slate-50/30 dark:bg-slate-950/20 border-b border-slate-150 dark:border-slate-800/60 transition-colors duration-200" id="gov-services">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-12">
          
          <div className="text-center max-w-2xl mx-auto space-y-2">
            <span className="text-xs font-bold uppercase tracking-widest text-emerald-600 dark:text-emerald-400">
              {t.administrativeWorkflows}
            </span>
            <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-slate-900 dark:text-white">
              {t.govServicesTitle}
            </h2>
            <p className="text-sm text-slate-500 dark:text-slate-400">
              {t.govServicesSub}
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {/* Passport Card */}
            <div className="bg-white dark:bg-slate-900 border border-slate-150 dark:border-slate-800 p-6 rounded-2xl shadow-sm space-y-4">
              <h3 className="text-lg font-bold text-slate-950 dark:text-white flex items-center gap-2">
                <span className="h-2 w-2 rounded-full bg-amber-500"></span>
                {lang === "en" ? "Machine Readable Passport (MRP) & E-Passport" : "مشین ریڈ ایبل پاسپورٹ (MRP) اور ای پاسپورٹ"}
              </h3>
              <p className="text-xs sm:text-sm text-slate-500 dark:text-slate-400 leading-relaxed">
                {lang === "en" 
                  ? "Applying for or renewing a passport can be confusing. Know what documents are mandatory for minors and adults, fees, fast-track timings, and online portal registrations under the Passport Act 1974."
                  : "پاسپورٹ کے لیے درخواست دینا یا اس کی تجدید الجھن کا باعث بن سکتا ہے۔ جانیں کہ نابالغوں اور بالغوں کے لیے کون سے دستاویزات لازمی ہیں، فیس، فاسٹ ٹریک اوقات اور پاسپورٹ ایکٹ 1974 کے تحت آن لائن رجسٹریشن۔"}
              </p>
              <button
                onClick={() => onSelectArticle("services-passport")}
                className="inline-flex items-center gap-1.5 text-xs font-bold text-emerald-600 dark:text-emerald-400 hover:underline"
              >
                <span>{lang === "en" ? "Read Passport Checklist" : "پاسپورٹ کی معلومات پڑھیں"}</span>
                <ArrowRight className="h-3.5 w-3.5" />
              </button>
            </div>

            {/* License Card */}
            <div className="bg-white dark:bg-slate-900 border border-slate-150 dark:border-slate-800 p-6 rounded-2xl shadow-sm space-y-4">
              <h3 className="text-lg font-bold text-slate-950 dark:text-white flex items-center gap-2">
                <span className="h-2 w-2 rounded-full bg-indigo-500"></span>
                {lang === "en" ? "Driving Licence (DLIMS) & Traffic Regulations" : "ڈرائیونگ لائسنس (DLIMS) اور ٹریفک قوانین"}
              </h3>
              <p className="text-xs sm:text-sm text-slate-500 dark:text-slate-400 leading-relaxed">
                {lang === "en"
                  ? "Detailed walk-through of the Motor Vehicles Ordinance 1965. Learn how to acquire a learner permit online, practice for 42 days, pass the sign board and L-track driving tests, and pay digital e-challans."
                  : "موٹر وہیکل آرڈیننس 1965 کی تفصیلی معلومات۔ آن لائن لرنر پرمٹ حاصل کرنے، 42 دن تک مشق کرنے، سائن بورڈ اور ایل ٹریک ٹیسٹ پاس کرنے اور ڈیجیٹل ای چالان ادا کرنے کا طریقہ سیکھیں۔"}
              </p>
              <button
                onClick={() => onSelectArticle("services-licence")}
                className="inline-flex items-center gap-1.5 text-xs font-bold text-emerald-600 dark:text-emerald-400 hover:underline"
              >
                <span>{lang === "en" ? "Read License & Test Guide" : "لائسنس اور ٹیسٹ گائیڈ پڑھیں"}</span>
                <ArrowRight className="h-3.5 w-3.5" />
              </button>
            </div>
          </div>

        </div>
      </section>

      {/* Top Level FAQ Section */}
      <section className="py-16 bg-white dark:bg-slate-900 transition-colors duration-200" id="homepage-faq">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 space-y-12">
          
          <div className="text-center space-y-2">
            <span className="text-xs font-bold uppercase tracking-widest text-emerald-600 dark:text-emerald-400">
              {t.knowledgeBase}
            </span>
            <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-slate-900 dark:text-white">
              {t.faqTitle}
            </h2>
            <p className="text-sm text-slate-500 dark:text-slate-400">
              {t.faqSub}
            </p>
          </div>

          <div className="space-y-6">
            {homeFaqs.map((faq, index) => (
              <div
                key={index}
                id={`home-faq-${index}`}
                className="border border-slate-150 dark:border-slate-800/80 rounded-2xl p-5 bg-slate-50/20 dark:bg-slate-800/10 space-y-2.5"
              >
                <h3 className="text-sm sm:text-base font-bold text-slate-950 dark:text-white flex items-start gap-2">
                  <HelpCircle className="h-5 w-5 text-emerald-600 dark:text-emerald-400 shrink-0 mt-0.5" />
                  <span>{faq.q}</span>
                </h3>
                <p className="text-xs sm:text-sm text-slate-500 dark:text-slate-400 leading-relaxed pl-7 border-l-2 border-slate-200 dark:border-slate-700">
                  {faq.a}
                </p>
              </div>
            ))}
          </div>

          {/* FAQ More CTA */}
          <div className="text-center pt-4">
            <button
              onClick={() => onSelectTab("faq")}
              className="inline-flex items-center gap-2 px-5 py-2 rounded-xl border border-slate-200 dark:border-slate-800 hover:bg-slate-50 dark:hover:bg-slate-800 text-xs sm:text-sm font-semibold text-slate-650 dark:text-slate-300 transition-all"
            >
              <span>{t.viewAllFaqs}</span>
              <ArrowRight className="h-3.5 w-3.5 text-slate-400" />
            </button>
          </div>

        </div>
      </section>

    </div>
  );
}
