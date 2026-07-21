import React from "react";
import { FileText, Search, UserCheck, Scale, AlertTriangle, Hammer } from "lucide-react";
import { Language } from "../data/translations";

interface TimelineProps {
  lang: Language;
}

export default function Timeline({ lang }: TimelineProps) {
  const t = {
    en: {
      badge: "Chronological Education",
      title: "The Police and Judicial Process Path",
      subtitle: "Understand how a criminal case progresses sequentially through the police station (Thana) up to the District Court trial.",
      steps: [
        {
          number: "1",
          title: "Incident / Crime Occurs",
          desc: "A cognizable crime occurs affecting an individual or the public. The scene must be preserved and any immediate evidence noted.",
          icon: AlertTriangle,
          section: "Cognizable Offense",
          color: "bg-red-500",
          textColor: "text-red-600 dark:text-red-400"
        },
        {
          number: "2",
          title: "FIR Registration",
          desc: "Complainant visits the local police station to log the statement under Section 154. A signed written copy is given to the citizen for free.",
          icon: FileText,
          section: "Sec 154 CrPC",
          color: "bg-amber-500",
          textColor: "text-amber-600 dark:text-amber-400"
        },
        {
          number: "3",
          title: "Investigation Commences",
          desc: "The assigned Investigation Officer (IO) visits the crime scene, records statements under Section 161, and can make arrests if warranted.",
          icon: Search,
          section: "Sec 161 & 54 CrPC",
          color: "bg-indigo-500",
          textColor: "text-indigo-600 dark:text-indigo-400"
        },
        {
          number: "4",
          title: "Challan Submission",
          desc: "Within 14 days, the police must compile all evidence, witnesses, and statements into a formal 'Challan' report and submit it to the court.",
          icon: UserCheck,
          section: "Sec 173 CrPC",
          color: "bg-blue-500",
          textColor: "text-blue-600 dark:text-blue-400"
        },
        {
          number: "5",
          title: "Court Trial & Witness Examination",
          desc: "The Magistrate or Sessions judge frames the formal charges. Witnesses are examined and cross-examined by the defense lawyer.",
          icon: Scale,
          section: "Trial Phase",
          color: "bg-emerald-500",
          textColor: "text-emerald-600 dark:text-emerald-400"
        },
        {
          number: "6",
          title: "Final Verdict",
          desc: "After weighing all legal proof and defense arguments, the judge delivers the final judgment—acquitting or sentencing the accused.",
          icon: Hammer,
          section: "Sec 366 CrPC",
          color: "bg-slate-700",
          textColor: "text-slate-700 dark:text-slate-300"
        }
      ]
    },
    ur: {
      badge: "ترتیب وار رہنمائی",
      title: "پولیس اور عدالتی عمل کا خاکہ",
      subtitle: "سمجھیں کہ ایک مجرمانہ معاملہ ترتیب وار پولیس تھانہ سے لے کر ڈسٹرکٹ کورٹ ٹرائل تک کیسے آگے بڑھتا ہے۔",
      steps: [
        {
          number: "1",
          title: "جرم یا واقعہ کا وقوع پذیر ہونا",
          desc: "کوئی قابلِ دست اندازی جرم وقوع پذیر ہوتا ہے جس سے کوئی فرد یا عوام متاثر ہوتے ہیں۔ جائے وقوعہ کو محفوظ رکھنا اور فوری ثبوت نوٹ کرنا ضروری ہوتا ہے۔",
          icon: AlertTriangle,
          section: "قابلِ دست اندازی جرم",
          color: "bg-red-500",
          textColor: "text-red-600 dark:text-red-400"
        },
        {
          number: "2",
          title: "ایف آئی آر (FIR) کا اندراج",
          desc: "شکایت کنندہ دفعہ 154 کے تحت بیان ریکارڈ کرانے کے لیے مقامی تھانے جاتا ہے۔ دستخط شدہ تحریری نقل شہری کو مفت فراہم کی جاتی ہے۔",
          icon: FileText,
          section: "دفعہ 154 ضابطہ فوجداری",
          color: "bg-amber-500",
          textColor: "text-amber-600 dark:text-amber-400"
        },
        {
          number: "3",
          title: "تفتیش کا آغاز",
          desc: "مقرر کردہ تفتیشی افسر جائے وقوعہ کا دورہ کرتا ہے، دفعہ 161 کے تحت بیانات ریکارڈ کرتا ہے اور ضرورت پڑنے پر گرفتاریاں کر سکتا ہے۔",
          icon: Search,
          section: "دفعہ 161 اور 54",
          color: "bg-indigo-500",
          textColor: "text-indigo-600 dark:text-indigo-400"
        },
        {
          number: "4",
          title: "چالان کی پیشی",
          desc: "14 دنوں کے اندر، پولیس کو تمام شواہد، گواہوں اور بیانات کو ایک رسمی 'چالان' رپورٹ میں مرتب کر کے عدالت میں پیش کرنا ہوتا ہے۔",
          icon: UserCheck,
          section: "دفعہ 173 ضابطہ فوجداری",
          color: "bg-blue-500",
          textColor: "text-blue-600 dark:text-blue-400"
        },
        {
          number: "5",
          title: "عدالتی ٹرائل اور گواہوں کا بیان",
          desc: "مجسٹریٹ یا سیشن جج باضابطہ فردِ جرم عائد کرتا ہے۔ گواہوں کے بیانات قلمبند کیے جاتے ہیں اور صفائی کے وکیل کی طرف سے جرح کی جاتی ہے۔",
          icon: Scale,
          section: "ٹرائل کا مرحلہ",
          color: "bg-emerald-500",
          textColor: "text-emerald-600 dark:text-emerald-400"
        },
        {
          number: "6",
          title: "حتمی فیصلہ",
          desc: "تمام قانونی ثبوتوں اور دفاعی دلائل کا جائزہ لینے کے بعد، جج حتمی فیصلہ سناتا ہے—جس میں ملزم کو بری یا سزا دی جاتی ہے۔",
          icon: Hammer,
          section: "دفعہ 366 ضابطہ فوجداری",
          color: "bg-slate-700",
          textColor: "text-slate-700 dark:text-slate-300"
        }
      ]
    }
  };

  const currentData = t[lang] || t.en;

  return (
    <div className="py-12" id="process-timeline">
      <div className="text-center max-w-3xl mx-auto mb-12">
        <span className="text-xs font-semibold uppercase tracking-widest text-emerald-600 dark:text-emerald-400">
          {currentData.badge}
        </span>
        <h2 className="text-3xl font-bold tracking-tight text-slate-900 dark:text-white mt-2">
          {currentData.title}
        </h2>
        <p className="text-slate-500 dark:text-slate-400 mt-3 text-sm sm:text-base">
          {currentData.subtitle}
        </p>
      </div>

      <div className="relative border-l-2 border-slate-200 dark:border-slate-800 ml-4 md:ml-32 space-y-12 max-w-5xl mx-auto px-4 md:px-0">
        {currentData.steps.map((step, index) => {
          const Icon = step.icon;
          return (
            <div key={index} className="relative group" id={`timeline-step-${step.number}`}>
              {/* Dot indicator */}
              <div className="absolute -left-4.5 md:-left-4 flex h-8 w-8 items-center justify-center rounded-full bg-white dark:bg-slate-900 border-2 border-emerald-600 dark:border-emerald-500 text-emerald-600 dark:text-emerald-400 font-bold text-sm shadow-md transition-transform group-hover:scale-110">
                {step.number}
              </div>

              {/* Side Time Label for Desktop */}
              <div className="hidden md:block absolute -left-32 w-24 text-right pr-4 pt-1">
                <span className={`text-xs font-bold uppercase tracking-wider ${step.textColor}`}>
                  {step.section}
                </span>
              </div>

              {/* Step Card Content */}
              <div className="ml-6 md:ml-8 bg-white dark:bg-slate-800/40 border border-slate-150 dark:border-slate-800/80 rounded-2xl p-6 shadow-sm hover:shadow-md transition-all duration-200 dark:hover:bg-slate-800/60">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-3">
                  <div className="flex items-center gap-3">
                    <div className={`p-2 rounded-xl text-white ${step.color}`}>
                      <Icon className="h-5 w-5" />
                    </div>
                    <h3 className="text-lg font-bold text-slate-900 dark:text-white">
                      {step.title}
                    </h3>
                  </div>
                  {/* Mobile-only badge */}
                  <span className={`md:hidden self-start px-2.5 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider bg-slate-100 dark:bg-slate-800 ${step.textColor}`}>
                    {step.section}
                  </span>
                </div>
                <p className="text-sm text-slate-500 dark:text-slate-400 leading-relaxed">
                  {step.desc}
                </p>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
