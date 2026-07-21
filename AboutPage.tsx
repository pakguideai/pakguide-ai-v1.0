import React from "react";
import { Info, Sparkles, Award, ShieldAlert, Heart, FileText, User, Mail, Globe, Linkedin, Github } from "lucide-react";
import { Language } from "../data/translations";

interface AboutPageProps {
  lang: Language;
}

export default function AboutPage({ lang }: AboutPageProps) {
  const pillarsDict = {
    en: [
      {
        title: "Simplified Language",
        desc: "Translating heavy colonial legal jargon and archaic codes into plain, understandable English, Urdu, and Roman Urdu for everyday citizens.",
        icon: FileText,
        color: "text-emerald-600 bg-emerald-50 dark:bg-emerald-950/30 dark:text-emerald-450"
      },
      {
        title: "Statutory References",
        desc: "Every procedural workflow directly quotes official Pakistani codes (such as PPC 1860 and CrPC 1898) so citizens hold precise legal anchors.",
        icon: Award,
        color: "text-blue-600 bg-blue-50 dark:bg-blue-950/30 dark:text-blue-400"
      },
      {
        title: "Interactive AI Consultation",
        desc: "Our chat client securely proxies custom queries to modern Gemini AI models to assist with contextual guides and procedural templates instantly.",
        icon: Sparkles,
        color: "text-purple-600 bg-purple-50 dark:bg-purple-950/30 dark:text-purple-405"
      }
    ],
    ur: [
      {
        title: "سادہ زبان",
        desc: "بھاری نوآبادیاتی قانونی اصطلاحات اور قدیم ضوابط کا عام شہریوں کے لیے سادہ، قابل فہم انگریزی، اردو اور رومی اردو میں ترجمہ۔",
        icon: FileText,
        color: "text-emerald-600 bg-emerald-50 dark:bg-emerald-950/30 dark:text-emerald-450"
      },
      {
        title: "قانونی حوالے",
        desc: "ہر طریقہ کار کا بہاؤ براہ راست پاکستان کے سرکاری قوانین (جیسے PPC 1860 اور CrPC 1898) سے لیا گیا ہے تاکہ شہریوں کو درست معلومات مل سکیں۔",
        icon: Award,
        color: "text-blue-600 bg-blue-50 dark:bg-blue-950/30 dark:text-blue-400"
      },
      {
        title: "اے آئی سے رابطہ",
        desc: "ہمارا چیٹ کلائنٹ محفوظ طریقے سے آپ کے سوالات کو جدید ترین جیمنی اے آئی ماڈلز پر بھیجتا ہے تاکہ فوری رہنمائی فراہم کی جا سکے۔",
        icon: Sparkles,
        color: "text-purple-600 bg-purple-50 dark:bg-purple-950/30 dark:text-purple-405"
      }
    ]
  };

  const pillars = pillarsDict[lang];

  return (
    <div className="mx-auto max-w-4xl px-4 py-12 sm:px-6" id="about-page">
      
      {/* Header */}
      <div className="text-center space-y-3 mb-12">
        <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-emerald-600/10 text-emerald-600 dark:bg-emerald-500/20 dark:text-emerald-400 mx-auto">
          <Info className="h-6 w-6" />
        </div>
        <h1 className="text-2xl sm:text-3.5xl font-bold tracking-tight text-slate-900 dark:text-white">
          {lang === "en" ? "About PakGuide AI" : "پاک گائیڈ اے آئی کے بارے میں"}
        </h1>
        <p className="text-sm text-slate-500 dark:text-slate-400 max-w-xl mx-auto">
          {lang === "en" 
            ? "A public service educational initiative designed to bridge the legal awareness gap in Pakistan."
            : "پاکستان میں قانونی معلومات اور شعور کے خلا کو پر کرنے کے لیے ایک عوامی تعلیمی خدمت کا اقدام۔"}
        </p>
      </div>

      {/* Main Narrative Card */}
      <div className="bg-white dark:bg-slate-900 border border-slate-150 dark:border-slate-800 rounded-2xl p-6 sm:p-8 shadow-xs mb-10 space-y-5">
        <h2 className="text-xl font-bold text-slate-950 dark:text-white flex items-center gap-2">
          <Heart className="h-5 w-5 text-rose-500 animate-pulse" />
          {lang === "en" ? "Our Core Mission" : "ہمارا بنیادی مشن"}
        </h2>
        {lang === "en" ? (
          <>
            <p className="text-sm sm:text-base text-slate-600 dark:text-slate-350 leading-relaxed">
              In Pakistan, legal procedures, police station (Thana) operations, and administrative government portals are often shrouded in complexity. Laymen struggle to understand their fundamental constitutional rights, leaving them vulnerable to delays, exploitation, or confusion.
            </p>
            <p className="text-sm sm:text-base text-slate-600 dark:text-slate-350 leading-relaxed">
              <strong>PakGuide AI</strong> was founded as a public service portal to democratize this information. We assemble and explain standard protocols—from registering a First Information Report (FIR) to securing driving permits—in straightforward terms, enabling Pakistanis to act with confidence and legal safety.
            </p>
          </>
        ) : (
          <>
            <p className="text-sm sm:text-base text-slate-600 dark:text-slate-350 leading-relaxed">
              پاکستان میں قانونی طریقہ کار، تھانوں کے معاملات، اور انتظامی سرکاری پورٹلز اکثر پیچیدہ اور سمجھ سے باہر ہوتے ہیں۔ عام شہریوں کے لیے اپنے بنیادی آئینی حقوق کو سمجھنا مشکل ہوتا ہے، جس کی وجہ سے وہ استحصال یا الجھن کا شکار ہو سکتے ہیں۔
            </p>
            <p className="text-sm sm:text-base text-slate-600 dark:text-slate-350 leading-relaxed">
              <strong>پاک گائیڈ اے آئی</strong> کی بنیاد اس معلومات کو ہر شہری تک پہنچانے کے لیے ایک پبلک سروس پورٹل کے طور پر رکھی گئی ہے۔ ہم ایف آئی آر درج کرنے سے لے کر ڈرائیونگ پرمٹ حاصل کرنے تک تمام بنیادی طریقہ کار اور قوانین کو آسان الفاظ میں پیش کرتے ہیں تاکہ عام پاکستانی اعتماد اور تحفظ کے ساتھ کام کر سکیں۔
            </p>
          </>
        )}
      </div>

      {/* Core Pillars */}
      <div className="space-y-6 mb-12">
        <h2 className="text-lg font-bold text-slate-950 dark:text-white mb-2">
          {lang === "en" ? "Platform Core Pillars" : "پلیٹ فارم کے بنیادی ستون"}
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {pillars.map((pillar, idx) => {
            const Icon = pillar.icon;
            return (
              <div key={idx} className="p-5 rounded-2xl border border-slate-150 dark:border-slate-800 bg-slate-50/20 dark:bg-slate-900/30 space-y-3">
                <div className={`p-2 rounded-xl inline-block ${pillar.color}`}>
                  <Icon className="h-5 w-5" />
                </div>
                <h3 className="text-sm sm:text-base font-bold text-slate-900 dark:text-white">{pillar.title}</h3>
                <p className="text-xs text-slate-500 dark:text-slate-405 leading-relaxed">{pillar.desc}</p>
              </div>
            );
          })}
        </div>
      </div>

      {/* Developer & Contact Section */}
      <div className="bg-white dark:bg-slate-900 border border-slate-150 dark:border-slate-800 rounded-2xl p-6 sm:p-8 shadow-xs mb-10 space-y-6" id="about-developer-contact">
        <h2 className="text-xl font-bold text-slate-950 dark:text-white flex items-center gap-2">
          <User className="h-5 w-5 text-emerald-600 dark:text-emerald-400" />
          {lang === "en" ? "Developer & Contact Information" : "ڈویلپر اور رابطہ کی معلومات"}
        </h2>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="space-y-4">
            <p className="text-sm text-slate-600 dark:text-slate-350 leading-relaxed">
              {lang === "en"
                ? "Ozi is the creator and developer of PakGuide AI, an AI-powered educational platform dedicated to simplifying Pakistani laws, police procedures, court processes, and public services through reliable bilingual guidance."
                : "اوزی PakGuide AI کے تخلیق کار اور ڈویلپر ہیں۔ یہ ایک AI پر مبنی تعلیمی پلیٹ فارم ہے جس کا مقصد پاکستانی قوانین، پولیس طریقہ کار، عدالتی عمل اور عوامی خدمات کو قابل اعتماد دو لسانی رہنمائی کے ذریعے آسان بنانا ہے۔"}
            </p>
            
            <div className="flex flex-wrap gap-3">
              <a
                href="mailto:pakguideai@gmail.com"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-3 py-1.5 rounded-lg bg-slate-100 hover:bg-emerald-50 dark:bg-slate-800 dark:hover:bg-emerald-950/40 text-xs font-medium text-slate-700 hover:text-emerald-600 dark:text-slate-300 dark:hover:text-emerald-400 transition-colors"
                id="about-email-link"
              >
                <Mail className="h-4 w-4" />
                pakguideai@gmail.com
              </a>
              <a
                href="https://pakguide-ai.ai.studio"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-3 py-1.5 rounded-lg bg-slate-100 hover:bg-emerald-50 dark:bg-slate-800 dark:hover:bg-emerald-950/40 text-xs font-medium text-slate-700 hover:text-emerald-600 dark:text-slate-300 dark:hover:text-emerald-400 transition-colors"
                id="about-website-link"
              >
                <Globe className="h-4 w-4" />
                {lang === "en" ? "Visit Website" : "ویب سائٹ دیکھیں"}
              </a>
            </div>
            
            <div className="flex gap-3">
              <a
                href="https://www.linkedin.com/in/pakguide-ai"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-3 py-1.5 rounded-lg bg-slate-100 hover:bg-emerald-50 dark:bg-slate-800 dark:hover:bg-emerald-950/40 text-xs font-medium text-slate-700 hover:text-emerald-600 dark:text-slate-300 dark:hover:text-emerald-400 transition-colors"
                id="about-linkedin-link"
              >
                <Linkedin className="h-4 w-4" />
                LinkedIn
              </a>
              <a
                href="https://github.com/pakguideai"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-3 py-1.5 rounded-lg bg-slate-100 hover:bg-emerald-50 dark:bg-slate-800 dark:hover:bg-emerald-950/40 text-xs font-medium text-slate-700 hover:text-emerald-600 dark:text-slate-300 dark:hover:text-emerald-400 transition-colors"
                id="about-github-link"
              >
                <Github className="h-4 w-4" />
                GitHub
              </a>
            </div>
          </div>
          
          <div className="border-t md:border-t-0 md:border-l border-slate-100 dark:border-slate-800 pt-6 md:pt-0 md:pl-6 flex flex-col justify-center space-y-4">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs">
              <div>
                <span className="block text-slate-400 dark:text-slate-500 font-medium">
                  {lang === "en" ? "Developed & Maintained by:" : "تیار کردہ اور برقرار رکھا بذریعہ:"}
                </span>
                <span className="font-bold text-slate-800 dark:text-slate-200 text-sm">Ozi</span>
              </div>
              <div>
                <span className="block text-slate-400 dark:text-slate-500 font-medium">
                  {lang === "en" ? "Project:" : "پروجیکٹ:"}
                </span>
                <span className="font-bold text-slate-800 dark:text-slate-200 text-sm">PakGuide AI</span>
              </div>
              <div>
                <span className="block text-slate-400 dark:text-slate-500 font-medium">
                  {lang === "en" ? "Official Website:" : "آفیشل ویب سائٹ:"}
                </span>
                <a
                  href="https://pakguide-ai.ai.studio"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-medium text-emerald-600 dark:text-emerald-400 hover:underline break-all"
                >
                  pakguide-ai.ai.studio
                </a>
              </div>
              <div>
                <span className="block text-slate-400 dark:text-slate-500 font-medium">
                  {lang === "en" ? "Support Email:" : "سپورٹ ای میل:"}
                </span>
                <a
                  href="mailto:pakguideai@gmail.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-medium text-emerald-600 dark:text-emerald-400 hover:underline break-all"
                >
                  pakguideai@gmail.com
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Deep Liability Disclaimer Warning */}
      <div className="p-6 rounded-2xl border border-amber-200 bg-amber-50/30 dark:border-amber-900/40 dark:bg-amber-950/15 space-y-3" id="about-legal-disclaimer-box">
        <div className="flex items-center gap-2.5 text-amber-850 dark:text-amber-400">
          <ShieldAlert className="h-6 w-6 shrink-0" />
          <h3 className="text-sm sm:text-base font-bold uppercase tracking-wider">
            {lang === "en" ? "Critical Legal Notice" : "اہم قانونی نوٹس"}
          </h3>
        </div>
        {lang === "en" ? (
          <div className="text-xs text-slate-600 dark:text-slate-400 space-y-2.5 leading-relaxed">
            <p>
              1. <strong>Educational Awareness</strong>: PakGuide AI is entirely an educational search platform. None of the textual summaries, AI-generated guides, or step-by-step procedures hosted on this portal constitute official legal representation, legal advice, or professional advocacy under the Bar Councils Act of Pakistan.
            </p>
            <p>
              2. <strong>Consult Legal Advocates</strong>: Legal disputes are highly sensitive, and individual court results vary heavily based on evidentiary values, cross-examinations, and local benches. If you or your family are facing police charges, civil lawsuits, or family disputes, you are strongly urged to consult a certified, licensed Legal Advocate registered with the relevant Provincial Bar Council (e.g., Punjab Bar Council, Sindh Bar Council).
            </p>
            <p>
              3. <strong>Accuracy Disclaimer</strong>: While we make every attempt to cross-verify our guides against current codes, statutes and NADRA updates, we accept no responsibility for typographical errors, legislative modifications, or procedural changes occurring inside government departments.
            </p>
          </div>
        ) : (
          <div className="text-xs text-slate-600 dark:text-slate-400 space-y-2.5 leading-relaxed">
            <p>
              ۱. <strong>صرف تعلیمی آگاہی</strong>: پاک گائیڈ اے آئی مکمل طور پر ایک تعلیمی پلیٹ فارم ہے۔ اس پورٹل پر موجود تمام قانونی خلاصے اور رہنمائی پاکستان کے بار کونسلز ایکٹ کے تحت باضابطہ قانونی مشورہ یا وکالت کا متبادل نہیں ہیں۔
            </p>
            <p>
              ۲. <strong>وکلاء سے مشورہ کریں</strong>: قانونی تنازعات انتہائی حساس ہوتے ہیں اور ہر کیس کے نتائج شواہد اور دلائل کی بنیاد پر مختلف ہو سکتے ہیں۔ اگر آپ کو پولیس مقدمات، سول دعووں یا خاندانی تنازعات کا سامنا ہے تو آپ کو سختی سے مشورہ دیا جاتا ہے کہ کسی لائسنس یافتہ اور سرٹیفائیڈ وکیل سے مشورہ کریں۔
            </p>
            <p>
              ۳. <strong>درستگی کی حد</strong>: اگرچہ ہم اپنے مضامین کو جدید ترین قوانین اور نادرا کی تفصیلات سے ملانے کی ہر ممکن کوشش کرتے ہیں، لیکن ہم کسی قسم کی غلطی یا سرکاری محکموں میں ہونے والی تبدیلیوں کے لیے ذمہ دار نہیں ہیں۔
            </p>
          </div>
        )}
      </div>

    </div>
  );
}
