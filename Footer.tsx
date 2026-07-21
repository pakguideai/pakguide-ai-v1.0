import React from "react";
import { Scale, Shield, Phone, AlertCircle, Mail, Globe, Linkedin, Github } from "lucide-react";
import { Language, translations } from "../data/translations";

interface FooterProps {
  setCurrentTab: (tab: string) => void;
  lang: Language;
}

export default function Footer({ setCurrentTab, lang }: FooterProps) {
  const t = translations[lang];

  return (
    <footer className="bg-slate-50 border-t border-slate-200 dark:bg-slate-950 dark:border-slate-800 transition-colors duration-200" id="app-footer">
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        
        {/* Main Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-8 mb-10">
          
          {/* Brand Info */}
          <div className="space-y-4">
            <div className="flex items-center gap-2.5 cursor-pointer" onClick={() => setCurrentTab("home")}>
              <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-emerald-600 text-white dark:bg-emerald-500">
                <Scale className="h-5 w-5" />
              </div>
              <span className="text-lg font-bold tracking-tight text-slate-900 dark:text-white">
                PakGuide<span className="text-emerald-600 dark:text-emerald-400">AI</span>
              </span>
            </div>
            <p className="text-sm text-slate-500 dark:text-slate-400 leading-relaxed">
              {lang === "en" 
                ? "Empowering citizens of Pakistan with simplified knowledge of laws, police processes, and government services." 
                : "پاکستان کے شہریوں کو قوانین، پولیس کے طریقہ کار اور حکومتی خدمات کے آسان فہم علم سے بااختیار بنانا۔"}
            </p>
          </div>

          {/* Quick Links */}
          <div className="space-y-3">
            <h4 className="text-sm font-semibold tracking-wider text-slate-900 dark:text-white uppercase">
              {lang === "en" ? "Guides & Resources" : "رہنما گائیڈز اور وسائل"}
            </h4>
            <ul className="space-y-2 text-sm text-slate-500 dark:text-slate-400">
              <li>
                <button onClick={() => setCurrentTab("police")} className="hover:text-emerald-600 dark:hover:text-emerald-400 transition-colors text-left">
                  {lang === "en" ? "Police & FIR Procedures" : "پولیس اور ایف آئی آر کا طریقہ کار"}
                </button>
              </li>
              <li>
                <button onClick={() => setCurrentTab("court")} className="hover:text-emerald-600 dark:hover:text-emerald-400 transition-colors text-left">
                  {lang === "en" ? "Court Trial System" : "عدالتی سماعت کا نظام"}
                </button>
              </li>
              <li>
                <button onClick={() => setCurrentTab("laws")} className="hover:text-emerald-600 dark:hover:text-emerald-400 transition-colors text-left">
                  {lang === "en" ? "Penal Codes & Family Laws" : "تعزیرات اور عائلی قوانین"}
                </button>
              </li>
              <li>
                <button onClick={() => setCurrentTab("services")} className="hover:text-emerald-600 dark:hover:text-emerald-400 transition-colors text-left">
                  {lang === "en" ? "NADRA, Passport & Licence" : "نادرا، پاسپورٹ اور لائسنس"}
                </button>
              </li>
            </ul>
          </div>

          {/* Support Channels */}
          <div className="space-y-3">
            <h4 className="text-sm font-semibold tracking-wider text-slate-900 dark:text-white uppercase">
              {lang === "en" ? "Platform Links" : "پلیٹ فارم لنکس"}
            </h4>
            <ul className="space-y-2 text-sm text-slate-500 dark:text-slate-400">
              <li>
                <button onClick={() => setCurrentTab("ai")} className="text-emerald-600 dark:text-emerald-400 hover:underline font-medium text-left">
                  {lang === "en" ? "ChatGPT AI Legal Assistant" : "چیٹ جی پی ٹی اے آئی قانونی مددگار"}
                </button>
              </li>
              <li>
                <button onClick={() => setCurrentTab("faq")} className="hover:text-emerald-600 dark:hover:text-emerald-400 transition-colors text-left">
                  {lang === "en" ? "Frequently Asked Questions" : "اکثر پوچھے گئے سوالات"}
                </button>
              </li>
              <li>
                <button onClick={() => setCurrentTab("about")} className="hover:text-emerald-600 dark:hover:text-emerald-400 transition-colors text-left">
                  {lang === "en" ? "About the Portal" : "پورٹل کے بارے میں"}
                </button>
              </li>
              <li>
                <button onClick={() => setCurrentTab("contact")} className="hover:text-emerald-600 dark:hover:text-emerald-400 transition-colors text-left">
                  {lang === "en" ? "Contact & Feedback" : "رابطہ اور فیڈ بیک"}
                </button>
              </li>
            </ul>
          </div>

          {/* Important Public Helplines */}
          <div className="space-y-3">
            <h4 className="text-sm font-semibold tracking-wider text-slate-900 dark:text-white uppercase">
              {lang === "en" ? "Emergency Services" : "ہنگامی خدمات"}
            </h4>
            <div className="space-y-2 text-sm text-slate-650 dark:text-slate-300">
              <div className="flex items-center gap-2">
                <Shield className="h-4 w-4 text-emerald-600 dark:text-emerald-400" />
                <span>{lang === "en" ? "Police Emergency:" : "پولیس ہنگامی مدد:"} <strong className="text-slate-900 dark:text-white">15</strong></span>
              </div>
              <div className="flex items-center gap-2">
                <Phone className="h-4 w-4 text-emerald-600 dark:text-emerald-400" />
                <span>{lang === "en" ? "Motorway Rescue:" : "موٹروے ریسکیو:"} <strong className="text-slate-900 dark:text-white">130</strong></span>
              </div>
              <div className="flex items-center gap-2">
                <Phone className="h-4 w-4 text-emerald-600 dark:text-emerald-400" />
                <span>{lang === "en" ? "Human Rights:" : "انسانی حقوق:"} <strong className="text-slate-900 dark:text-white">1399</strong></span>
              </div>
            </div>
          </div>

          {/* Developer & Contact */}
          <div className="space-y-3" id="footer-developer-contact">
            <h4 className="text-sm font-semibold tracking-wider text-slate-900 dark:text-white uppercase">
              {lang === "en" ? "Developer & Contact" : "ڈویلپر اور رابطہ"}
            </h4>
            <div className="space-y-3 text-sm text-slate-500 dark:text-slate-400 leading-relaxed">
              <div className="space-y-1">
                <div>
                  <span className="block text-[11px] text-slate-400 dark:text-slate-500 font-medium uppercase tracking-wider">
                    {lang === "en" ? "Developed & Maintained by:" : "تیار کردہ اور برقرار رکھا بذریعہ:"}
                  </span>
                  <span className="font-semibold text-slate-800 dark:text-slate-200">Ozi</span>
                </div>
                <div>
                  <span className="block text-[11px] text-slate-400 dark:text-slate-500 font-medium uppercase tracking-wider">
                    {lang === "en" ? "Project:" : "پروجیکٹ:"}
                  </span>
                  <span className="font-semibold text-slate-800 dark:text-slate-200">PakGuide AI</span>
                </div>
              </div>

              {/* Developer Description */}
              <p className="text-[11px] text-slate-400 dark:text-slate-500 leading-normal border-t border-slate-100 dark:border-slate-800/60 pt-2">
                {lang === "en"
                  ? "Ozi is the creator and developer of PakGuide AI, an AI-powered educational platform dedicated to simplifying Pakistani laws, police procedures, court processes, and public services through reliable bilingual guidance."
                  : "اوزی PakGuide AI کے تخلیق کار اور ڈویلپر ہیں۔ یہ ایک AI پر مبنی تعلیمی پلیٹ فارم ہے جس کا مقصد پاکستانی قوانین، پولیس طریقہ کار، عدالتی عمل اور عوامی خدمات کو قابل اعتماد دو لسانی رہنمائی کے ذریعے آسان بنانا ہے۔"}
              </p>
              
              {/* Modern Clickable Icons */}
              <div className="flex items-center gap-2 pt-1">
                <a
                  href="mailto:pakguideai@gmail.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-1.5 rounded bg-slate-100 hover:bg-emerald-50 dark:bg-slate-900 dark:hover:bg-emerald-950/40 text-slate-600 hover:text-emerald-600 dark:text-slate-400 dark:hover:text-emerald-400 transition-colors"
                  title="Email: pakguideai@gmail.com"
                  id="dev-email-btn"
                >
                  <Mail className="h-4 w-4" />
                </a>
                <a
                  href="https://pakguide-ai.ai.studio"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-1.5 rounded bg-slate-100 hover:bg-emerald-50 dark:bg-slate-900 dark:hover:bg-emerald-950/40 text-slate-600 hover:text-emerald-600 dark:text-slate-400 dark:hover:text-emerald-400 transition-colors"
                  title="Website: https://pakguide-ai.ai.studio"
                  id="dev-website-btn"
                >
                  <Globe className="h-4 w-4" />
                </a>
                <a
                  href="https://www.linkedin.com/in/pakguide-ai"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-1.5 rounded bg-slate-100 hover:bg-emerald-50 dark:bg-slate-900 dark:hover:bg-emerald-950/40 text-slate-600 hover:text-emerald-600 dark:text-slate-400 dark:hover:text-emerald-400 transition-colors"
                  title="LinkedIn"
                  id="dev-linkedin-btn"
                >
                  <Linkedin className="h-4 w-4" />
                </a>
                <a
                  href="https://github.com/pakguideai"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-1.5 rounded bg-slate-100 hover:bg-emerald-50 dark:bg-slate-900 dark:hover:bg-emerald-950/40 text-slate-600 hover:text-emerald-600 dark:text-slate-400 dark:hover:text-emerald-400 transition-colors"
                  title="GitHub"
                  id="dev-github-btn"
                >
                  <Github className="h-4 w-4" />
                </a>
              </div>
            </div>
          </div>

        </div>

        {/* Legal Disclaimer Box */}
        <div className="p-4 rounded-xl border border-amber-200 bg-amber-50/50 dark:border-amber-900/40 dark:bg-amber-950/20 mb-8 flex gap-3 text-xs text-amber-850 dark:text-amber-300 leading-relaxed" id="footer-disclaimer">
          <AlertCircle className="h-5 w-5 shrink-0 text-amber-600 dark:text-amber-500 mt-0.5" />
          <div>
            <span className="font-bold uppercase tracking-wider block mb-1">
              {lang === "en" ? "Official Disclaimer:" : "سرکاری دستبرداری:"}
            </span>
            {lang === "en"
              ? "PakGuide AI is an independent educational platform and is not affiliated with, endorsed by, or operated by the Government of Pakistan or any government department. Information is provided for educational purposes only and should not be considered legal advice."
              : "PakGuide AI ایک آزاد تعلیمی پلیٹ فارم ہے جو حکومت پاکستان یا کسی بھی سرکاری ادارے سے منسلک، منظور شدہ یا چلایا جانے والا پلیٹ فارم نہیں ہے۔ یہاں فراہم کردہ معلومات صرف تعلیمی مقاصد کے لیے ہیں اور اسے قانونی مشورہ تصور نہیں کیا جانا چاہیے۔"}
          </div>
        </div>

        {/* Copyright */}
        <div className="border-t border-slate-200 dark:border-slate-800 pt-6 flex flex-col sm:flex-row items-center justify-between text-xs text-slate-400 dark:text-slate-500 gap-4">
          <span>
            {lang === "en"
              ? "© 2026 PakGuide AI. All Rights Reserved."
              : "© 2026 PakGuide AI۔ جملہ حقوق محفوظ ہیں۔"}
          </span>
          <div className="flex gap-4">
            <button onClick={() => setCurrentTab("about")} className="hover:underline">{lang === "en" ? "Privacy Policy" : "رازداری کی پالیسی"}</button>
            <button onClick={() => setCurrentTab("about")} className="hover:underline">{lang === "en" ? "Terms of Use" : "استعمال کی شرائط"}</button>
          </div>
        </div>

      </div>
    </footer>
  );
}
