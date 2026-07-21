import React, { useState } from "react";
import { HelpCircle, ChevronDown, Shield, Scale, BookOpen, User, Search } from "lucide-react";
import { Language, translations } from "../data/translations";

interface FaqItem {
  question: string;
  answer: string;
  category: "police" | "court" | "laws" | "services";
}

interface FaqPageProps {
  lang: Language;
}

export default function FaqPage({ lang }: FaqPageProps) {
  const [searchQuery, setSearchQuery] = useState("");
  const [activeAccordion, setActiveAccordion] = useState<string | null>(null);

  const t = translations[lang];

  const faqsEn: FaqItem[] = [
    {
      category: "police",
      question: "Is there any fee or charge to file an FIR at a police station?",
      answer: "No. Filing an FIR is completely free of cost. Any police officer demanding money or favors to write an FIR is committing a serious offense and should be reported to the District Police Officer (DPO) or the anti-corruption helpline."
    },
    {
      category: "police",
      question: "Can police arrest a suspect without a warrant?",
      answer: "Under Section 54 of the CrPC, police can arrest a person without a warrant only for 'cognizable' offenses. This includes serious crimes like theft, murder, severe assault, or if the person is carrying housebreaking tools without excuse. For minor disputes (non-cognizable), they must obtain a warrant from a magistrate."
    },
    {
      category: "police",
      question: "What is the maximum duration for physical remand?",
      answer: "Physical remand (custody in the police station for interrogation) is highly regulated under Section 167 CrPC. The police can only keep a suspect for up to 24 hours initially. To extend this, they must present the suspect to a Magistrate. The Magistrate can grant physical remand in stages, typically up to a absolute legal maximum of 14 days."
    },
    {
      category: "court",
      question: "What is the difference between a Magistrate Court and a Sessions Court?",
      answer: "Magistrate Courts handle minor and medium criminal cases and have limited sentencing powers (e.g., Magistrate Class I can sentence up to 3 years). Sessions Courts are located in each district and try serious offenses carrying penalties like life imprisonment or the death penalty (such as murder)."
    },
    {
      category: "court",
      question: "What does 'Cognizance' mean in court?",
      answer: "Taking cognizance means the judge officially reviews the police report (Challan) or private complaint, determines that a crime indeed appears to have occurred, and officially starts judicial proceedings by summoning the accused."
    },
    {
      category: "laws",
      question: "What is the legal rate of Diyat (blood money) in Pakistan?",
      answer: "The federal government declares the minimum rate of Diyat every fiscal year. It is legally equal to the value of 30,630 grams of silver (approx. several million rupees). It is paid as financial compensation to the victim's legal heirs in cases of accidental or non-intentional homicide."
    },
    {
      category: "laws",
      question: "Is a polygamous second marriage legal without permission?",
      answer: "Under Section 6 of the Muslim Family Laws Ordinance 1961, a husband cannot contract a second marriage without obtaining written permission from his existing wife (or the local Union Council Arbitration Council). Doing so without consent is punishable by fines, immediate payment of entire Mehr, and up to 1 year in prison."
    },
    {
      category: "services",
      question: "How long does it take to get a NADRA Family Registration Certificate (FRC)?",
      answer: "If you apply online through the Pak-Identity portal, an FRC (by birth or marriage) is processed digitally and delivered to your email as a PDF within 15 to 30 minutes for a fee of around 1,000 PKR."
    },
    {
      category: "services",
      question: "What is the difference between an e-Passport and a Machine Readable Passport (MRP)?",
      answer: "An MRP has data printed on a page readable by scanners. The e-Passport is a major security upgrade that includes an electronic microprocessor chip holding your biometrics, photo, and digital signature, enabling fast-track clearance through e-gates internationally."
    },
    {
      category: "services",
      question: "What is the procedure if I fail my driving license practical test?",
      answer: "If you fail the practical driving test (L-track or parallel parking), the traffic inspector will record the failure. You are legally allowed to re-apply and re-take the practical test after a statutory waiting period of 42 days."
    }
  ];

  const faqsUr: FaqItem[] = [
    {
      category: "police",
      question: "کیا تھانے میں ایف آئی آر درج کرانے کی کوئی فیس یا چارج ہے؟",
      answer: "نہیں۔ ایف آئی آر درج کرانا بالکل مفت ہے۔ کوئی بھی پولیس افسر ایف آئی آر لکھنے کے لیے رقم یا تحفہ مانگے تو وہ جرم کر رہا ہے اور اس کی شکایت ڈسٹرکٹ پولیس آفیسر (DPO) یا اینٹی کرپشن ہیلپ لائن پر کی جانی چاہیے۔"
    },
    {
      category: "police",
      question: "کیا پولیس کسی ملزم کو وارنٹ کے بغیر گرفتار کر سکتی ہے؟",
      answer: "سی آر پی سی کی دفعہ 54 کے تحت، پولیس کسی شخص کو صرف 'قابل دست اندازی' (cognizable) جرائم میں وارنٹ کے بغیر گرفتار کر سکتی ہے۔ اس میں چوری، قتل، شدید حملہ جیسے سنگین جرائم شامل ہیں۔ معمولی جھگڑوں (ناقابل دست اندازی) کے لیے انہیں مجسٹریٹ سے وارنٹ حاصل کرنا ہوگا۔"
    },
    {
      category: "police",
      question: "جسمانی ریمانڈ کا زیادہ سے زیادہ دورانیہ کتنا ہے؟",
      answer: "تفتیش کے لیے تھانے میں نظر بندی (جسمانی ریمانڈ) دفعہ 167 سی آر پی سی کے تحت انتہائی منظم ہے۔ پولیس کسی ملزم کو شروع میں صرف 24 گھنٹے رکھ سکتی ہے۔ اس میں توسیع کے لیے انہیں ملزم کو مجسٹریٹ کے سامنے پیش کرنا ہوگا۔ مجسٹریٹ مراحل میں جسمانی ریمانڈ دے سکتا ہے، جو عام طور پر زیادہ سے زیادہ 14 دن تک ہوتا ہے۔"
    },
    {
      category: "court",
      question: "مجسٹریٹ کورٹ اور سیشن کورٹ میں کیا فرق ہے؟",
      answer: "مجسٹریٹ عدالتیں معمولی اور درمیانے درجے کے فوجداری مقدمات کو سنبھالتی ہیں اور ان کے پاس سزا دینے کے محدود اختیارات ہوتے ہیں (مثال کے طور پر، مجسٹریٹ درجہ اول 3 سال تک سزا سنا سکتا ہے)۔ سیشن عدالتیں ہر ضلع میں واقع ہوتی ہیں اور سنگین جرائم جیسے قتل کے مقدمات کی سماعت کرتی ہیں جن میں عمر قید یا سزائے موت جیسی سزائیں ہوتی ہیں۔"
    },
    {
      category: "court",
      question: "عدالت میں 'Cognizance' (سماعت کا دائرہ اختیار) کا کیا مطلب ہے؟",
      answer: "سماعت کا دائرہ اختیار (Cognizance) لینے کا مطلب ہے کہ جج باضابطہ طور پر پولیس رپورٹ (چالان) یا نجی شکایت کا جائزہ لیتا ہے، اس بات کا تعین کرتا ہے کہ واقعی جرم ہوا ہے، اور ملزم کو طلب کر کے باضابطہ طور پر عدالتی کارروائی شروع کرتا ہے۔"
    },
    {
      category: "laws",
      question: "پاکستان میں دیت (خون بہا) کی قانونی شرح کیا ہے؟",
      answer: "وفاقی حکومت ہر مالی سال میں دیت کی کم از کم شرح کا اعلان کرتی ہے۔ یہ قانونی طور پر 30,630 گرام چاندی کی قیمت کے برابر ہے (تقریباً چند ملین روپے)۔ یہ حادثاتی یا غیر ارادی قتل کے معاملات میں مقتول کے قانونی وارثوں کو مالی معاوضہ کے طور پر ادا کی جاتی ہے۔"
    },
    {
      category: "laws",
      question: "کیا اجازت کے بغیر دوسری شادی کرنا قانونی ہے؟",
      answer: "مسلم فیملی لاز آرڈیننس 1961 کی دفعہ 6 کے تحت، کوئی بھی شوہر اپنی موجودہ بیوی (یا مقامی یونین کونسل کی ثالثی کونسل) سے تحریری اجازت حاصل کیے بغیر دوسرا نکاح نہیں کر سکتا۔ رضامندی کے بغیر ایسا کرنا جرمانہ، فوری طور پر پورے مہر کی ادائیگی، اور 1 سال تک قید کی سزا کا باعث بن سکتا ہے۔"
    },
    {
      category: "services",
      question: "نادرا فیملی رجسٹریشن سرٹیفکیٹ (FRC) حاصل کرنے میں کتنا وقت لگتا ہے؟",
      answer: "اگر آپ پاک-آئیڈنٹٹی پورٹل کے ذریعے آن لائن درخواست دیتے ہیں، تو ایک FRC (پیدائش یا شادی کے لحاظ سے) ڈیجیٹل طور پر پروسیس کیا جاتا ہے اور تقریباً 1,000 روپے کی فیس کے ساتھ 15 سے 30 منٹ کے اندر آپ کے ای میل پر پی ڈی ایف کے طور پر بھیج دیا جاتا ہے۔"
    },
    {
      category: "services",
      question: "ای-پاسپورٹ اور مشین ریڈ ایبل پاسپورٹ (MRP) میں کیا فرق ہے؟",
      answer: "مشین ریڈ ایبل پاسپورٹ (MRP) میں ڈیٹا ایک صفحے پر پرنٹ ہوتا ہے جسے اسکینرز پڑھ سکتے ہیں۔ ای-پاسپورٹ ایک اہم سیکیورٹی اپ گریڈ ہے جس میں ایک الیکٹرانک مائیکرو پروسیسر چپ شامل ہوتی ہے جس میں آپ کی بائیو میٹرکس، تصویر اور ڈیجیٹل دستخط ہوتے ہیں، جس سے بین الاقوامی سطح پر ای-گیٹس کے ذریعے تیزی سے کلیئرنس ممکن ہوتی ہے۔"
    },
    {
      category: "services",
      question: "اگر میں ڈرائیونگ لائسنس کے پریکٹیکل ٹیسٹ میں فیل ہو جاؤں تو کیا طریقہ کار ہے؟",
      answer: "اگر آپ پریکٹیکل ڈرائیونگ ٹیسٹ (ایل ٹریک یا متوازی پارکنگ) میں فیل ہو جاتے ہیں، تو ٹریفک انسپکٹر فیل ہونے کا ریکارڈ درج کرے گا۔ آپ کو قانونی طور پر 42 دنوں کے انتظار کے بعد دوبارہ درخواست دینے اور پریکٹیکل ٹیسٹ دوبارہ دینے کی اجازت ہے۔"
    }
  ];

  const faqs = lang === "en" ? faqsEn : faqsUr;

  const filteredFaqs = faqs.filter(
    (faq) =>
      faq.question.toLowerCase().includes(searchQuery.toLowerCase()) ||
      faq.answer.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const getCategoryBadge = (cat: string) => {
    switch (cat) {
      case "police":
        return { label: lang === "en" ? "Police & FIR" : "پولیس اور ایف آئی آر", icon: Shield, style: "bg-emerald-50 text-emerald-700 dark:bg-emerald-950/40 dark:text-emerald-450 border-emerald-100 dark:border-emerald-900/30" };
      case "court":
        return { label: lang === "en" ? "Courts & Trials" : "عدالتیں اور ٹرائلز", icon: Scale, style: "bg-blue-50 text-blue-700 dark:bg-blue-950/40 dark:text-blue-405 border-blue-100 dark:border-blue-900/30" };
      case "laws":
        return { label: lang === "en" ? "Family & Penal Laws" : "خاندانی اور پینل قوانین", icon: BookOpen, style: "bg-purple-50 text-purple-700 dark:bg-purple-950/40 dark:text-purple-400 border-purple-100 dark:border-purple-900/30" };
      case "services":
        return { label: lang === "en" ? "Civil Services" : "شہری خدمات", icon: User, style: "bg-amber-50 text-amber-700 dark:bg-amber-950/40 dark:text-amber-400 border-amber-100 dark:border-amber-900/30" };
      default:
        return { label: lang === "en" ? "General" : "عام معلومات", icon: HelpCircle, style: "bg-slate-50 text-slate-700 dark:bg-slate-800 dark:text-slate-300 border-slate-200" };
    }
  };

  const toggleAccordion = (q: string) => {
    if (activeAccordion === q) {
      setActiveAccordion(null);
    } else {
      setActiveAccordion(q);
    }
  };

  return (
    <div className="mx-auto max-w-4xl px-4 py-12 sm:px-6" id="faq-page">
      
      {/* Title */}
      <div className="text-center space-y-3 mb-10">
        <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-emerald-600/10 text-emerald-600 dark:bg-emerald-500/20 dark:text-emerald-400 mx-auto">
          <HelpCircle className="h-6 w-6" />
        </div>
        <h1 className="text-2xl sm:text-3.5xl font-bold tracking-tight text-slate-900 dark:text-white">
          {lang === "en" ? "Frequently Asked Questions (FAQs)" : "اکثر پوچھے جانے والے سوالات (FAQs)"}
        </h1>
        <p className="text-sm text-slate-500 dark:text-slate-400 max-w-xl mx-auto">
          {lang === "en" 
            ? "Quick legal answers, department rules, and public service facts validated under Pakistani guidelines."
            : "پاکستانی قوانین کے مطابق تسلیم شدہ قانونی جوابات، محکمانہ قواعد اور عوامی خدمات کے حقائق۔"}
        </p>
      </div>

      {/* Filter search box */}
      <div className="relative max-w-md mx-auto mb-10" id="faq-search-box">
        <Search className="absolute left-4 top-3 h-5 w-5 text-slate-400" />
        <input
          type="text"
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          placeholder={lang === "en" ? "Filter FAQs, e.g., 'remand', 'divorce'..." : "سوالات تلاش کریں، جیسے 'ریمانڈ'، 'طلاق'..."}
          className="w-full pl-11 pr-5 py-2.5 bg-white dark:bg-slate-850 border border-slate-200 dark:border-slate-700 rounded-xl text-sm text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-emerald-500/35 focus:border-emerald-500 transition-all shadow-sm"
        />
      </div>

      {/* Accordion Feed */}
      <div className="space-y-4" id="faq-accordion-feed">
        {filteredFaqs.length > 0 ? (
          filteredFaqs.map((faq, idx) => {
            const badge = getCategoryBadge(faq.category);
            const BadgeIcon = badge.icon;
            const isOpen = activeAccordion === faq.question;
            return (
              <div
                key={idx}
                id={`faq-item-${idx}`}
                className="bg-white dark:bg-slate-900 border border-slate-150 dark:border-slate-800 rounded-2xl overflow-hidden transition-all shadow-xs hover:border-slate-300 dark:hover:border-slate-700"
              >
                {/* Header */}
                <button
                  onClick={() => toggleAccordion(faq.question)}
                  className="w-full px-5 py-4 text-left flex items-start justify-between gap-4"
                >
                  <div className="space-y-2 flex-1">
                    {/* Category badge */}
                    <span className={`inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-[10px] font-bold uppercase tracking-wider border ${badge.style}`}>
                      <BadgeIcon className="h-3 w-3" />
                      {badge.label}
                    </span>
                    <h3 className="text-sm sm:text-base font-bold text-slate-900 dark:text-white leading-snug">
                      {faq.question}
                    </h3>
                  </div>
                  <ChevronDown className={`h-5 w-5 text-slate-450 shrink-0 mt-6 transition-transform duration-200 ${isOpen ? "rotate-180" : ""}`} />
                </button>

                {/* Answer Content */}
                {isOpen && (
                  <div className="px-5 pb-5 pt-1 text-xs sm:text-sm text-slate-500 dark:text-slate-450 leading-relaxed border-t border-slate-50 dark:border-slate-800/40 bg-slate-50/20 dark:bg-slate-900/40">
                    <p className="whitespace-pre-line">
                      {faq.answer}
                    </p>
                  </div>
                )}
              </div>
            );
          })
        ) : (
          <div className="text-center py-12 text-slate-400 dark:text-slate-550 space-y-2">
            <p className="text-sm">
              {lang === "en" ? "No FAQs matched your search keyword." : "آپ کی تلاش سے مطابقت رکھنے والا کوئی سوال نہیں ملا۔"}
            </p>
            <p className="text-xs">
              {lang === "en" 
                ? "Try searching for simpler terms like 'remand', 'FIR', or 'NADRA'." 
                : "سادہ الفاظ جیسے 'ریمانڈ'، 'ایف آئی آر'، یا 'نادرا' تلاش کرنے کی کوشش کریں۔"}
            </p>
          </div>
        )}
      </div>

    </div>
  );
}
