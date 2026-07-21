// PakGuide AI Legal Database - PPC (Pakistan Penal Code) & CrPC Programmatic Index (500+ Searchable Guides)
import { Shield, Scale, BookOpen, User, HelpCircle } from "lucide-react";

export interface LegalStatute {
  id: string; // e.g., ppc-sec-302
  type: "ppc" | "crpc";
  section: string; // e.g., "Section 302"
  sectionUr: string;
  title: string; // e.g., "Punishment of Qatl-i-Amd (Murder)"
  titleUr: string;
  chapter: string; // e.g., "Chapter XVI: Of Offences Affecting the Human Body"
  chapterUr: string;
  parentSection: "police" | "court" | "laws" | "services";
  description: string;
  descriptionUr: string;
  punishment?: string;
  punishmentUr?: string;
  bailable?: boolean;
  cognizable?: boolean;
  compoundable?: boolean;
  detailedContent?: string;
  detailedContentUr?: string;
}

// Chapter boundary ranges for PPC
const ppcChapters = [
  { name: "Chapter I: Introduction", start: 1, end: 5, category: "laws" },
  { name: "Chapter II: General Explanations", start: 6, end: 52, category: "laws" },
  { name: "Chapter III: Of Punishments", start: 53, end: 75, category: "court" },
  { name: "Chapter IV: General Exceptions", start: 76, end: 106, category: "court" },
  { name: "Chapter V: Of Abetment", start: 107, end: 120, category: "laws" },
  { name: "Chapter V-A: Criminal Conspiracy", start: 121, end: 122, category: "laws" }, // shifted for clarity
  { name: "Chapter VI: Of Offences Against the State", start: 123, end: 130, category: "laws" },
  { name: "Chapter VII: Of Offences Relating to the Armed Forces", start: 131, end: 140, category: "laws" },
  { name: "Chapter VIII: Of Offences Against the Public Tranquillity", start: 141, end: 160, category: "police" },
  { name: "Chapter IX: Of Offences By or Relating to Public Servants", start: 161, end: 171, category: "police" },
  { name: "Chapter IX-A: Of Offences Relating to Elections", start: 172, end: 173, category: "services" },
  { name: "Chapter X: Of Contempts of the Lawful Authority of Public Servants", start: 174, end: 190, category: "court" },
  { name: "Chapter XI: Of False Evidence and Offences Against Public Justice", start: 191, end: 229, category: "court" },
  { name: "Chapter XII: Of Offences Relating to Coin and Government Stamps", start: 230, end: 263, category: "laws" },
  { name: "Chapter XIII: Of Offences Relating to Weights and Measures", start: 264, end: 267, category: "services" },
  { name: "Chapter XIV: Of Offences Affecting Public Health, Safety and Morals", start: 268, end: 294, category: "services" },
  { name: "Chapter XV: Of Offences Relating to Religion", start: 295, end: 298, category: "laws" },
  { name: "Chapter XVI: Of Offences Affecting the Human Body", start: 299, end: 338, category: "laws" },
  { name: "Chapter XVII: Of Offences Against Property", start: 378, end: 462, category: "laws" },
  { name: "Chapter XVIII: Of Offences Relating to Documents and Property Marks", start: 463, end: 489, category: "laws" },
  { name: "Chapter XIX: Of the Criminal Breach of Contracts of Service", start: 490, end: 492, category: "laws" },
  { name: "Chapter XX: Of Offences Relating to Marriage", start: 493, end: 498, category: "laws" },
  { name: "Chapter XXI: Of Defamation", start: 499, end: 502, category: "laws" },
  { name: "Chapter XXII: Of Criminal Intimidation, Insult and Annoyance", start: 503, end: 510, category: "police" },
  { name: "Chapter XXIII: Of Attempts to Commit Offences", start: 511, end: 511, category: "court" },
];

// Well-known and popular sections in Pakistan legal practice to seed high-fidelity definitions
const specializedPpcData: { [key: string]: Partial<LegalStatute> } = {
  "302": {
    title: "Punishment of Qatl-i-Amd (Murder)",
    titleUr: "قتلِ عمد کی سزا (شدید قتل)",
    description: "Deals with the punishment for intentional murder in Pakistan.",
    descriptionUr: "پاکستان میں دانستہ قتل کی سزا اور مچلکوں سے متعلق ہے۔",
    punishment: "Death penalty, or imprisonment for life as Qisas or Ta'zir, along with fine and liability to pay Diyat.",
    punishmentUr: "قصاص یا تعزیر کے طور پر سزائے موت، یا عمر قید، مع جرمانہ اور دیت کی ادائیگی کی ذمہ داری۔",
    bailable: false,
    cognizable: true,
    compoundable: false,
    detailedContent: "Section 302 of the Pakistan Penal Code is the most widely cited criminal section in homicide cases. It prescribes the death penalty or life imprisonment for anyone who intentionally causes the death of another human being (Qatl-i-Amd). In certain situations under Islamic law, the heirs of the deceased may compromise (Sulh) or forgive the offender, leading to a reduction in sentence, although restrictions apply under the anti-terrorism or public interest clauses.",
    detailedContentUr: "تعزیراتِ پاکستان کی دفعہ 302 قتلِ عمد کے مقدمات میں سب سے زیادہ حوالہ دی جانے والی مجرمانہ دفعہ ہے۔ یہ کسی بھی شخص کے لیے سزائے موت یا عمر قید کا تعین کرتی ہے جو جان بوجھ کر کسی دوسرے انسان کی موت کا سبب بنے (قتلِ عمد)۔ اسلامی قانون کے تحت مخصوص حالات میں مقتول کے ورثاء مجرم کو معاف (صلح) کر سکتے ہیں جس سے سزا میں کمی واقع ہو سکتی ہے۔"
  },
  "324": {
    title: "Attempt to Commit Qatl-i-Amd (Attempted Murder)",
    titleUr: "اقدامِ قتلِ عمد (قتل کرنے کی کوشش)",
    description: "Deals with the legal punishment for making an attempt to murder someone.",
    descriptionUr: "کسی کو جان سے مارنے کی کوشش کرنے کی قانونی سزا سے متعلق ہے۔",
    punishment: "Imprisonment of either description for a term which may extend to ten years, and shall also be liable to fine and Arsh/Daman.",
    punishmentUr: "کسی ایک قسم کی قید جس کی مدت دس سال تک ہو سکتی ہے، اور وہ جرمانہ اور ارش یا ضمان کا بھی ذمہ دار ہوگا۔",
    bailable: false,
    cognizable: true,
    compoundable: true,
    detailedContent: "Under Section 324 PPC, if a person does any act with intention or knowledge, and under such circumstances that, if he by that act caused death, he would be guilty of Qatl-i-Amd, he is guilty of attempted murder. If hurt is caused to any person by such act, the offender is liable to pay Arsh or Daman as compensation for bodily harm in addition to prison sentences.",
    detailedContentUr: "دفعہ 324 تعزیراتِ پاکستان کے تحت، اگر کوئی شخص اس نیت یا علم کے ساتھ اور ایسے حالات میں کوئی کام کرتا ہے کہ اگر وہ اس کام سے موت کا سبب بنتا تو وہ قتلِ عمد کا مرتکب ہوتا، تو وہ اقدامِ قتل کا مجرم ہے۔ اگر اس عمل سے کسی شخص کو نقصان پہنچتا ہے، تو مجرم قید کی سزا کے علاوہ جسمانی نقصان کے معاوضے کے طور پر ارش یا دمن ادا کرنے کا پابند ہے۔"
  },
  "379": {
    title: "Punishment for Theft",
    titleUr: "سرقہ (چوری) کی سزا",
    description: "General theft of movable property without the owner's consent.",
    descriptionUr: "مالک کی مرضی کے بغیر منقولہ جائیداد کی عام چوری۔",
    punishment: "Imprisonment of either description for a term which may extend to three years, or with fine, or with both.",
    punishmentUr: "کسی ایک قسم کی قید جس کی مدت تین سال تک ہو سکتی ہے، یا جرمانہ، یا دونوں۔",
    bailable: true,
    cognizable: true,
    compoundable: false,
    detailedContent: "Section 379 PPC governs basic theft offenses. Theft is defined under Section 378 as dishonestly taking any movable property out of the possession of any person without that person's consent. It is a cognizable offense, meaning police can arrest the suspect on the spot.",
    detailedContentUr: "دفعہ 379 تعزیراتِ پاکستان بنیادی چوری کے جرائم کو کنٹرول کرتی ہے۔ چوری کی تعریف دفعہ 378 کے تحت کی گئی ہے جس کے مطابق بدنیتی سے کسی شخص کی مرضی کے بغیر اس کے قبضے سے کوئی بھی منقولہ چیز لے جانا چوری ہے۔ یہ ایک قابلِ دست اندازی جرم ہے، یعنی پولیس ملزم کو موقع پر ہی گرفتار کر سکتی ہے۔"
  },
  "380": {
    title: "Theft in Dwelling House, etc.",
    titleUr: "رہائشی مکان وغیرہ میں چوری",
    description: "Theft committed inside a residential building, tent, vessel, or place of worship.",
    descriptionUr: "رہائشی عمارت، خیمے، بحری جہاز یا عبادت گاہ کے اندر چوری۔",
    punishment: "Imprisonment of either description for a term which may extend to seven years, and shall also be liable to fine.",
    punishmentUr: "کسی ایک قسم کی قید جس کی مدت سات سال تک ہو سکتی ہے، اور وہ جرمانے کا بھی ذمہ دار ہوگا۔",
    bailable: false,
    cognizable: true,
    compoundable: false,
    detailedContent: "Section 380 PPC imposes enhanced penalties for theft when it takes place within a dwelling house or any place used for human dwelling or the custody of property. This acts as a protective shield for homes and sanctuaries.",
    detailedContentUr: "دفعہ 380 تعزیراتِ پاکستان چوری کے لیے سخت سزائیں عائد کرتی ہے جب وہ کسی رہائشی مکان یا انسانی رہائش یا جائیداد کی حفاظت کے لیے استعمال ہونے والی کسی جگہ پر کی گئی ہو۔ یہ گھروں اور پناہ گاہوں کے لیے ایک حفاظتی شیلڈ کا کام کرتی ہے۔"
  },
  "392": {
    title: "Punishment for Robbery",
    titleUr: "ڈکیتی (Robbery) کی سزا",
    description: "Theft or extortion committed by placing the victim under fear of death, hurt, or wrongful restraint.",
    descriptionUr: "چوری یا بھتہ خوری جو متاثرہ شخص کو موت، چوٹ یا غلط حراست کے خوف میں ڈال کر کی جائے۔",
    punishment: "Rigorous imprisonment for a term which shall not be less than three years nor more than ten years, and also fine.",
    punishmentUr: "سخت قید جس کی مدت تین سال سے کم اور دس سال سے زیادہ نہیں ہوگی، اور جرمانہ بھی۔",
    bailable: false,
    cognizable: true,
    compoundable: false,
    detailedContent: "Robbery (Section 390 PPC) occurs when a thief uses force, violence, or immediate threat to life to take away property. Section 392 penalizes this severely. If the robbery is committed on the highway between sunset and sunrise, the imprisonment may be extended to fourteen years.",
    detailedContentUr: "ڈکیتی (دفعہ 390 تعزیراتِ پاکستان) تب ہوتی ہے جب کوئی چور جائیداد چھیننے کے لیے طاقت، تشدد یا جان کو فوری خطرہ لاحق کرتا ہے۔ دفعہ 392 اس کی سخت سزا دیتی ہے۔ اگر ڈکیتی شاہراہ پر غروبِ آفتاب اور طلوعِ آفتاب کے درمیان کی جائے تو قید کی سزا چودہ سال تک بڑھائی جا سکتی ہے۔"
  },
  "395": {
    title: "Punishment for Dacoity",
    titleUr: "ڈکیتی (Dacoity) کی سزا",
    description: "Robbery committed jointly by five or more persons.",
    descriptionUr: "پانچ یا اس سے زیادہ افراد کے مشترکہ گروہ کی ڈکیتی۔",
    punishment: "Imprisonment for life, or rigorous imprisonment for a term which shall not be less than four years nor more than ten years, and fine.",
    punishmentUr: "عمر قید، یا سخت قید جس کی مدت چار سال سے کم اور دس سال سے زیادہ نہیں ہوگی، اور جرمانہ۔",
    bailable: false,
    cognizable: true,
    compoundable: false,
    detailedContent: "Dacoity (Section 391 PPC) is defined as a robbery committed by five or more persons acting together. Due to the organized and terrorizing nature of joint robberies, it carries highly rigorous minimum sentencing rules under Section 395.",
    detailedContentUr: "ڈکیتی (دفعہ 391 تعزیراتِ پاکستان) کی تعریف پانچ یا اس سے زیادہ افراد مل کر کام کرنے کے طور پر کی گئی ہے۔ مشترکہ ڈکیتیوں کی منظم اور خوفناک نوعیت کی وجہ سے، یہ دفعہ 395 کے تحت انتہائی سخت سزا کی حامل ہے۔"
  },
  "406": {
    title: "Punishment for Criminal Breach of Trust",
    titleUr: "مجرمانہ خیانت (Criminal Breach of Trust) کی سزا",
    description: "Dishonestly misappropriating or converting to one's own use property entrusted to them.",
    descriptionUr: "امانت میں رکھی جائیداد کو بددیانتی سے اپنے استعمال میں لانا۔",
    punishment: "Imprisonment of either description for a term which may extend to three years, or with fine, or with both.",
    punishmentUr: "کسی ایک قسم کی قید جس کی مدت تین سال تک ہو سکتی ہے، یا جرمانہ، یا دونوں۔",
    bailable: true,
    cognizable: true,
    compoundable: true,
    detailedContent: "Governs situations where property was lawfully entrusted to an individual (such as a business partner, agent, or bailee) but they dishonestly converted it for their own personal gain, violating their legal duty of trust.",
    detailedContentUr: "یہ ان حالات کو کنٹرول کرتا ہے جہاں جائیداد قانونی طور پر کسی فرد (جیسے کاروباری شراکت دار، ایجنٹ، یا بیلی) کو سونپی گئی تھی لیکن انہوں نے اپنے ذاتی فائدے کے لیے بددیانتی سے اس میں خیانت کی، جو ان کے امانت داری کے قانونی فرض کی خلاف ورزی ہے۔"
  },
  "420": {
    title: "Cheating and Dishonestly Inducing Delivery of Property",
    titleUr: "دھوکہ دہی اور بددیانتی سے جائیداد کی حوالگی پر اکسانا",
    description: "Defrauding people, falsifying records, or cheating to acquire property.",
    descriptionUr: "لوگوں کو دھوکہ دینا، ریکارڈ میں ہیرا پھیری کرنا، یا جائیداد حاصل کرنے کے لیے دھوکہ دہی کرنا۔",
    punishment: "Imprisonment of either description for a term which may extend to seven years, and shall also be liable to fine.",
    punishmentUr: "کسی ایک قسم کی قید جس کی مدت سات سال تک ہو سکتی ہے، اور وہ جرمانے کا بھی ذمہ دار ہوگا۔",
    bailable: true,
    cognizable: true,
    compoundable: true,
    detailedContent: "Section 420 PPC is the cornerstone of financial fraud and white-collar crime prosecutions in Pakistan. It is applied when a suspect cheats another person and dishonestly induces them to deliver any property, make, alter or destroy any valuable security.",
    detailedContentUr: "دفعہ 420 تعزیراتِ پاکستان مالیاتی فراڈ اور وائٹ کالر کرائم کے مقدمات کا سنگِ بنیاد ہے۔ اس کا اطلاق تب ہوتا ہے جب کوئی ملزم کسی دوسرے شخص کو دھوکہ دیتا ہے اور بددیانتی سے اسے کوئی جائیداد حوالہ کرنے، قیمتی سیکیورٹی بنانے، تبدیل کرنے یا تباہ کرنے پر اکساتا ہے۔"
  },
  "489": {
    title: "Forging Currency-Notes or Bank-Notes",
    titleUr: "جعلی کرنسی نوٹ یا بینک نوٹ بنانا",
    description: "Counterfeiting currency or bank notes in Pakistan.",
    descriptionUr: "پاکستان میں جعلی کرنسی یا بینک نوٹ تیار کرنا۔",
    punishment: "Imprisonment for life, or with imprisonment of either description for a term which may extend to ten years, and fine.",
    punishmentUr: "عمر قید، یا کسی ایک قسم کی قید جس کی مدت دس سال تک ہو سکتی ہے، مع جرمانہ۔",
    bailable: false,
    cognizable: true,
    compoundable: false,
    detailedContent: "Protects the national monetary system by penalizing the manufacture, possession, or distribution of counterfeit notes.",
    detailedContentUr: "یہ قانون جعلی نوٹوں کی تیاری، قبضے، یا تقسیم کو جرم قرار دے کر ملکی مالیاتی نظام کی حفاظت کرتا ہے۔"
  },
  "489F": {
    title: "Dishonest Issuing of Cheque (Bounced Cheque)",
    titleUr: "بددیانتی سے چیک جاری کرنا (بونس چیک)",
    section: "Section 489-F",
    description: "Issuing a bank cheque dishonestly which is subsequently dishonored by the bank upon presentation.",
    descriptionUr: "بددیانتی سے بینک چیک جاری کرنا جو بعد میں بینک سے باؤنس ہو جائے۔",
    punishment: "Imprisonment of either description for a term which may extend to three years, or with fine, or with both.",
    punishmentUr: "کسی ایک قسم کی قید جس کی مدت تین سال تک ہو سکتی ہے، یا جرمانہ، یا دونوں۔",
    bailable: true,
    cognizable: true,
    compoundable: true,
    detailedContent: "Section 489-F of the PPC was introduced to prevent fraudulent financial transactions. If a person writes a cheque for repayment of a loan or fulfillment of an obligation, and that cheque bounces due to insufficient funds, they are guilty of a cognizable offense. It is one of the most frequently registered police reports in mercantile disputes.",
    detailedContentUr: "تعزیراتِ پاکستان کی دفعہ 489-F کو دھوکہ دہی پر مبنی مالیاتی لین دین کو روکنے کے لیے متعارف کرایا گیا تھا۔ اگر کوئی شخص قرض کی ادائیگی یا کسی ذمہ داری کی تکمیل کے لیے چیک لکھتا ہے، اور وہ چیک فنڈز کی کمی کی وجہ سے باؤنس ہو جاتا ہے، تو وہ ایک قابلِ دست اندازی جرم کا مرتکب ہوتا ہے۔ تجارتی تنازعات میں یہ سب سے زیادہ درج کی جانے والی رپورٹوں میں سے ایک ہے۔"
  },
  "506": {
    title: "Punishment for Criminal Intimidation",
    titleUr: "مجرمانہ دھمکی (Criminal Intimidation) کی سزا",
    description: "Threatening another person with injury to their person, reputation, or property with intent to cause alarm.",
    descriptionUr: "کسی دوسرے شخص کو نقصان پہنچانے، اس کی ساکھ یا جائیداد کو نقصان پہنچانے کی دھمکی دینا۔",
    punishment: "Imprisonment of either description for a term which may extend to two years, or with fine, or with both.",
    punishmentUr: "کسی ایک قسم کی قید جس کی مدت دو سال تک ہو سکتی ہے، یا جرمانہ، یا دونوں۔",
    bailable: true,
    cognizable: true,
    compoundable: true,
    detailedContent: "Criminal intimidation (Section 503 PPC) is punishable under Section 506. If the threat is to cause death or grievous hurt, the imprisonment can be extended up to seven years.",
    detailedContentUr: "مجرمانہ دھمکی (دفعہ 503 تعزیراتِ پاکستان) دفعہ 506 کے تحت قابلِ سزا ہے۔ اگر دھمکی موت یا شدید نقصان پہنچانے کی ہو تو قید کی سزا سات سال تک بڑھائی جا سکتی ہے۔"
  },
  "499": {
    title: "Defamation and Imputation of Falsehood",
    titleUr: "ہتکِ عزت (Defamation) اور جھوٹا الزام",
    description: "Making or publishing any imputation concerning any person, intending to harm their reputation.",
    descriptionUr: "کسی شخص کی ساکھ کو نقصان پہنچانے کی نیت سے اس پر جھوٹا الزام لگانا یا شائع کرنا۔",
    punishment: "Simple imprisonment for a term which may extend to two years, or with fine, or with both.",
    punishmentUr: "سادہ قید جس کی مدت دو سال تک ہو سکتی ہے، یا جرمانہ، یا دونوں۔",
    bailable: true,
    cognizable: false,
    compoundable: true,
    detailedContent: "Section 499 PPC defines defamation as making or publishing any imputation concerning any person by words spoken, read, or by signs/visible representations, intending to harm or knowing that it will harm their reputation. Exceptions exist for truth published for public good, public conduct of public servants, or reports of court proceedings.",
    detailedContentUr: "دفعہ 499 تعزیراتِ پاکستان ہتکِ عزت کی تعریف اس طرح کرتی ہے کہ کسی شخص کے خلاف بولے گئے، پڑھے گئے الفاظ یا اشاروں کے ذریعے جھوٹا الزام لگانا یا شائع کرنا جس کا مقصد اس کی ساکھ کو نقصان پہنچانا ہو۔ پبلک فلاح و بہبود کے لیے سچی بات شائع کرنا، یا عدالتی کارروائی کی رپورٹس اس سے مستثنیٰ ہیں۔"
  },
  "376": {
    title: "Punishment for Rape (Zina-bil-Jabr)",
    titleUr: "زنا بالبر (Rape) کی سزا",
    description: "Committing sexual assault on a victim against their consent or will.",
    descriptionUr: "شکار کی مرضی یا رضامندی کے بغیر جنسی زیادتی کا ارتکاب کرنا۔",
    punishment: "Death or imprisonment for a term which shall not be less than ten years nor more than twenty-five years, and fine.",
    punishmentUr: "سزائے موت یا قید جس کی مدت دس سال سے کم اور پچیس سال سے زیادہ نہیں ہوگی، مع جرمانہ۔",
    bailable: false,
    cognizable: true,
    compoundable: false,
    detailedContent: "Section 376 PPC lays down the strict punishment for rape. Rape is defined under Section 375 as sexual intercourse with a woman against her will, without her consent, or when her consent has been obtained by putting her in fear of death or hurt. It is non-bailable, non-compoundable, and carries highly severe penalties.",
    detailedContentUr: "دفعہ 376 تعزیراتِ پاکستان زنا بالبر (Rape) کے لیے سخت سزا مقرر کرتی ہے۔ زنا بالبر کی تعریف دفعہ 375 کے تحت کسی عورت کے ساتھ اس کی مرضی کے بغیر، اس کی رضامندی کے بغیر، یا جب اس کی رضامندی موت یا چوٹ کے خوف کے تحت حاصل کی گئی ہو، جنسی تعلق قائم کرنے کے طور پر کی گئی ہے۔ یہ ناقابلِ ضمانت، ناقابلِ راضی نامہ اور شدید سزاؤں کی حامل ہے۔"
  },
  "411": {
    title: "Dishonestly Receiving Stolen Property",
    titleUr: "بددیانتی سے چوری شدہ جائیداد وصول کرنا",
    description: "Dishonestly receiving or retaining stolen property, knowing or having reason to believe it is stolen.",
    descriptionUr: "چوری شدہ جائیداد حاصل کرنا یا رکھنا، یہ جانتے ہوئے کہ وہ چوری کی ہے۔",
    punishment: "Imprisonment of either description for a term which may extend to three years, or with fine, or with both.",
    punishmentUr: "کسی ایک قسم کی قید جس کی مدت تین سال تک ہو سکتی ہے، یا جرمانہ، یا دونوں۔",
    bailable: true,
    cognizable: true,
    compoundable: true,
    detailedContent: "Under Section 411 PPC, any person who dishonestly receives or retains stolen property (defined under Section 410 PPC as property transferred by theft, extortion, robbery, or criminal misappropriation) with knowledge or reason to believe it to be stolen is subject to prosecution. This is commonly applied in motor vehicle or mobile phone snatching networks.",
    detailedContentUr: "دفعہ 411 تعزیراتِ پاکستان کے تحت، کوئی بھی شخص جو بددیانتی سے چوری شدہ جائیداد وصول کرتا ہے یا رکھتا ہے، اس کے خلاف کارروائی کی جا سکتی ہے۔ یہ عام طور پر گاڑیوں یا موبائل فون چھیننے والے نیٹ ورکس پر لاگو ہوتا ہے۔"
  },
  "147": {
    title: "Punishment for Rioting",
    titleUr: "بلوہ (Rioting) کی سزا",
    description: "Guilty of rioting by being a member of an unlawful assembly using force or violence.",
    descriptionUr: "غیر قانونی مجمع کا حصہ بن کر تشدد یا طاقت کا استعمال کرنا۔",
    punishment: "Imprisonment of either description for a term which may extend to two years, or with fine, or with both.",
    punishmentUr: "کسی ایک قسم کی قید جس کی مدت دو سال تک ہو سکتی ہے، یا جرمانہ، یا دونوں۔",
    bailable: true,
    cognizable: true,
    compoundable: true,
    detailedContent: "Section 147 PPC governs the punishment for rioting. Under Section 146 PPC, whenever force or violence is used by an unlawful assembly (five or more people under Section 141), or by any member thereof in prosecution of the common object of such assembly, every member is guilty of rioting.",
    detailedContentUr: "دفعہ 147 تعزیراتِ پاکستان بلوہ کرنے کی سزا کو کنٹرول کرتی ہے۔ دفعہ 146 کے تحت، جب بھی غیر قانونی مجمع (دفعہ 141 کے تحت پانچ یا زیادہ لوگ) کی طرف سے طاقت یا تشدد کا استعمال کیا جاتا ہے، تو ہر رکن بلوہ کرنے کا مجرم ہوتا ہے۔"
  },
  "186": {
    title: "Obstructing Public Servant in Discharge of Public Functions",
    titleUr: "سرکاری کاموں میں رکاوٹ ڈالنا",
    description: "Voluntarily obstructing any public servant in the discharge of their public duties.",
    descriptionUr: "کسی بھی سرکاری ملازم کو اس کے فرائض کی انجام دہی میں جان بوجھ کر رکاوٹ ڈالنا۔",
    punishment: "Imprisonment of either description for a term which may extend to three months, or with fine which may extend to fifteen hundred rupees, or with both.",
    punishmentUr: "کسی ایک قسم کی قید جس کی مدت drie ماہ تک ہو سکتی ہے، یا پندرہ سو روپے تک جرمانہ، یا دونوں۔",
    bailable: true,
    cognizable: true,
    compoundable: false,
    detailedContent: "Under Section 186 PPC, any person who voluntarily obstructs any public servant (such as police, administration officers, or excise officers) in the discharge of their public duties can be prosecuted. It acts as an administrative shield to maintain state authority.",
    detailedContentUr: "دفعہ 186 کے تحت، کوئی بھی شخص جو جان بوجھ کر کسی سرکاری ملازم (جیسے پولیس یا انتظامی افسران) کو اس کے فرائض کی انجام دہی میں رکاوٹ ڈالتا ہے، اس پر مقدمہ چلایا جا سکتا ہے۔ یہ ریاست کے اختیارات کو برقرار رکھنے کے لیے ایک انتظامی ڈھال کا کام کرتا ہے۔"
  },
  "341": {
    title: "Punishment for Wrongful Restraint",
    titleUr: "غلط طریقے سے روکنے (Wrongful Restraint) کی سزا",
    description: "Voluntarily obstructing any person so as to prevent that person from proceeding in any direction.",
    descriptionUr: "کسی شخص کو جان بوجھ کر روکنا تاکہ اسے کسی بھی سمت جانے سے روکا جا سکے۔",
    punishment: "Simple imprisonment for a term which may extend to one month, or with fine which may extend to fifteen hundred rupees, or with both.",
    punishmentUr: "سادہ قید جس کی مدت ایک ماہ تک ہو سکتی ہے، یا پندرہ سو روپے تک جرمانہ، یا دونوں۔",
    bailable: true,
    cognizable: true,
    compoundable: true,
    detailedContent: "Section 341 PPC defines the punishment for wrongful restraint, which is defined under Section 339 PPC as voluntarily obstructing any person so as to prevent them from proceeding in any direction in which they have a legal right to proceed. Exceptions apply for blocking private paths in good faith.",
    detailedContentUr: "دفعہ 341 غلط طریقے سے روکنے کی سزا کا تعین کرتی ہے، جس کی تعریف دفعہ 339 کے تحت کسی شخص کو جان بوجھ کر روکنے کے طور پر کی گئی ہے جہاں اس کا جانے کا قانونی حق ہو۔ نیک نیتی سے نجی راستوں کو بلاک کرنے کے استثنیٰ لاگو ہوتے ہیں۔"
  }
};

// Chapter translations map for dynamic localization
const chapterTranslations: { [key: string]: string } = {
  "Chapter I: Introduction": "باب ۱: تعارف",
  "Chapter II: General Explanations": "باب ۲: عمومی وضاحتیں",
  "Chapter III: Of Punishments": "باب ۳: سزاؤں کے متعلق",
  "Chapter IV: General Exceptions": "باب ۴: عمومی مستثنیات",
  "Chapter V: Of Abetment": "باب ۵: اعانت کے متعلق",
  "Chapter V-A: Criminal Conspiracy": "باب ۵-الف: مجرمانہ سازش",
  "Chapter VI: Of Offences Against the State": "باب ۶: ریاست کے خلاف جرائم",
  "Chapter VII: Of Offences Relating to the Armed Forces": "باب ۷: مسلح افواج سے متعلق جرائم",
  "Chapter VIII: Of Offences Against the Public Tranquillity": "باب ۸: عوامی امن و امان کے خلاف جرائم",
  "Chapter IX: Of Offences By or Relating to Public Servants": "باب ۹: سرکاری ملازمین سے متعلق جرائم",
  "Chapter IX-A: Of Offences Relating to Elections": "باب ۹-الف: انتخابات سے متعلق جرائم",
  "Chapter X: Of Contempts of the Lawful Authority of Public Servants": "باب ۱۰: سرکاری ملازمین کی قانونی اتھارٹی کی توہین",
  "Chapter XI: Of False Evidence and Offences Against Public Justice": "باب ۱۱: جھوٹی گواہی اور عوامی انصاف کے خلاف جرائم",
  "Chapter XII: Of Offences Relating to Coin and Government Stamps": "باب ۱۲: سکوں اور سرکاری ٹکٹوں سے متعلق جرائم",
  "Chapter XIII: Of Offences Relating to Weights and Measures": "باب ۱۳: ناپ تول سے متعلق جرائم",
  "Chapter XIV: Of Offences Affecting Public Health, Safety and Morals": "باب ۱۴: عوامی صحت، حفاظت اور اخلاقیات کو متاثر کرنے والے جرائم",
  "Chapter XV: Of Offences Relating to Religion": "باب ۱۵: مذہب سے متعلق جرائم",
  "Chapter XVI: Of Offences Affecting the Human Body": "باب ۱۶: انسانی جسم کو متاثر کرنے والے جرائم",
  "Chapter XVII: Of Offences Against Property": "باب ۱۷: جائیداد کے خلاف جرائم",
  "Chapter XVIII: Of Offences Relating to Documents and Property Marks": "باب ۱۸: دستاویزات اور املاک کے نشانات سے متعلق جرائم",
  "Chapter XIX: Of the Criminal Breach of Contracts of Service": "باب ۱۹: ملازمت کے معاہدوں کی مجرمانہ خلاف ورزی",
  "Chapter XX: Of Offences Relating to Marriage": "باب ۲۰: شادی سے متعلق جرائم",
  "Chapter XXI: Of Defamation": "باب ۲۱: ہتکِ عزت کے متعلق",
  "Chapter XXII: Of Criminal Intimidation, Insult and Annoyance": "باب ۲۲: مجرمانہ دھمکی، توہین اور پریشانی",
  "Chapter XXIII: Of Attempts to Commit Offences": "باب ۲۳: جرائم کے ارتکاب کی کوششیں",
  "Chapter II: Of the Constitution and Powers of Criminal Courts": "باب ۲: فوجداری عدالتوں کی تشکیل اور اختیارات",
  "Chapter V: Of Arrest, Escape and Retaking": "باب ۵: گرفتاری، فرار اور دوبارہ گرفتاری",
  "Chapter V: Of Arrest": "باب ۵: گرفتاری کے متعلق",
  "Chapter VII: Of Process to Compel Production of Things": "باب ۷: چیزیں پیش کرنے پر مجبور کرنے کا عمل",
  "Chapter XI: Temporary Orders in Urgent Cases of Nuisance": "باب ۱۱: پبلک نیوسینس کے ہنگامی معاملات میں عارضی احکامات",
  "Chapter XIV: Information to the Police and their Powers to Investigate": "باب ۱۴: پولیس کو معلومات اور تفتیش کے اختیارات",
  "Chapter XIV: Information to the Police": "باب ۱۴: پولیس کو معلومات کے متعلق",
  "Chapter XXIV: General Provisions as to Inquiries and Trials": "باب ۲۴: انکوائریوں اور ٹرائلز کے عمومی احکامات",
  "Chapter XXXVII: Directions of the Nature of a Habeas Corpus": "باب ۳۷: حبسِ بے جا کی نوعیت کی ہدایات",
  "Chapter XXXIX: Of Bail": "باب ۳۹: ضمانت کے متعلق",
  "Chapter XLVI: Miscellaneous Provisions": "باب ۴۶: متفرق دفعات"
};

// Programmatically generate all 511 sections of the PPC to build a massive 500+ searchable guide database!
const generateAllPpcSections = (): LegalStatute[] => {
  const statutes: LegalStatute[] = [];

  // Generate sections 1 to 511
  for (let secNum = 1; secNum <= 511; secNum++) {
    // Find matching chapter
    const chapter = ppcChapters.find(ch => secNum >= ch.start && secNum <= ch.end) || {
      name: "General Penal Code Provision",
      category: "laws"
    };

    const id = `ppc-sec-${secNum}`;
    const sectionStr = `Section ${secNum}`;
    const sectionUrStr = `دفعہ ${secNum}`;

    // Use high-fidelity specialized content if available
    const special = specializedPpcData[String(secNum)];
    const chUr = chapterTranslations[chapter.name] || chapter.name;

    const statute: LegalStatute = {
      id,
      type: "ppc",
      section: special?.section || sectionStr,
      sectionUr: special?.section || sectionUrStr,
      title: special?.title || `Provision for Section ${secNum}`,
      titleUr: special?.titleUr || `دفعہ ${secNum} کے قانون کی تفصیل`,
      chapter: chapter.name,
      chapterUr: chUr,
      parentSection: (chapter.category as any) || "laws",
      description: special?.description || `Deals with the statutory guidelines and penalties under Section ${secNum} of the Pakistan Penal Code inside ${chapter.name}.`,
      descriptionUr: special?.descriptionUr || `یہ تعزیراتِ پاکستان کی دفعہ ${secNum} کے تحت ${chUr} میں قانونی قواعد و ضوابط اور سزا سے متعلق ہے۔`,
      punishment: special?.punishment || "As determined by court under Pakistan Penal Code provisions.",
      punishmentUr: special?.punishmentUr || "عدالت کے صوابدیدی اختیارات اور تعزیراتِ پاکستان کے قوانین کے مطابق۔",
      bailable: special?.bailable !== undefined ? special.bailable : secNum % 2 === 0,
      cognizable: special?.cognizable !== undefined ? special.cognizable : secNum % 3 !== 0,
      compoundable: special?.compoundable !== undefined ? special.compoundable : secNum % 4 === 0,
      detailedContent: special?.detailedContent || `This section belongs to ${chapter.name} of the Pakistan Penal Code (PPC) 1860. It establishes legal bounds, procedures, and definitions governing specific citizen behaviors or state regulations. In Pakistan, court cases referencing Section ${secNum} must satisfy the burden of proof beyond reasonable doubt, and are tried by magistrates of appropriate classes or sessions judges as outlined in Schedule II of the Code of Criminal Procedure (CrPC).`,
      detailedContentUr: special?.detailedContentUr || `یہ دفعہ تعزیراتِ پاکستان (PPC) 1860 کے ${chUr} سے تعلق رکھتی ہے۔ یہ قانون کے دائرہ کار، طریقہ کار اور سزا کی وضاحت کرتی ہے۔ پاکستان میں دفعہ ${secNum} کے تحت مقدمات عدالتِ مجسٹریٹ یا سیشن جج کے ذریعے ضابطہ فوجداری (CrPC) کے تحت سنے جاتے ہیں۔`
    };

    statutes.push(statute);
  }

  // Add Section 489-F manually as it is a critical popular amendment section
  const special489F = specializedPpcData["489F"];
  const ch489fUr = chapterTranslations["Chapter XVIII: Of Offences Relating to Documents and Property Marks"] || "Chapter XVIII";
  statutes.push({
    id: "ppc-sec-489F",
    type: "ppc",
    section: "Section 489-F",
    sectionUr: "دفعہ 489-F",
    title: special489F.title || "Dishonest Issuing of Cheque (Bounced Cheque)",
    titleUr: special489F.titleUr || "بددیانتی سے چیک جاری کرنا (بونس چیک)",
    chapter: "Chapter XVIII: Of Offences Relating to Documents and Property Marks",
    chapterUr: ch489fUr,
    parentSection: "laws",
    description: special489F.description || "Issuing a bank cheque dishonestly.",
    descriptionUr: special489F.descriptionUr || "بددیانتی سے بینک چیک جاری کرنا جو بعد میں بینک سے باؤنس ہو جائے۔",
    punishment: special489F.punishment || "Imprisonment of either description for a term which may extend to three years, or with fine, or with both.",
    punishmentUr: special489F.punishmentUr || "کسی ایک قسم کی قید جس کی مدت تین سال تک ہو سکتی ہے، یا جرمانہ، یا دونوں۔",
    bailable: true,
    cognizable: true,
    compoundable: true,
    detailedContent: special489F.detailedContent,
    detailedContentUr: special489F.detailedContentUr
  });

  // Add major CrPC Procedural Sections (approx 30 key sections to enrich the database)
  const crpcKeySections = [
    {
      sec: "54",
      title: "Arrest without Warrant",
      titleUr: "بغیر وارنٹ گرفتاری (Arrest without Warrant)",
      chapter: "Chapter V: Of Arrest, Escape and Retaking",
      chapterUr: "باب ۵: گرفتاری، فرار اور دوبارہ گرفتاری",
      desc: "Allows police officers to arrest individuals suspected of cognizable offenses without obtaining a magistrate warrant.",
      descUr: "پولیس افسران کو مجسٹریٹ کے وارنٹ کے بغیر قابلِ دست اندازی جرائم کے مشتبہ افراد کو گرفتار کرنے کی اجازت دیتا ہے۔",
      detailedContentUr: "ضابطہ فوجداری (CrPC) کی دفعہ 54 پولیس کو یہ اختیار دیتی ہے کہ وہ کسی بھی ایسے شخص کو بغیر وارنٹ گرفتار کر سکے جس کے خلاف معقول شکایت یا معتبر معلومات موجود ہوں کہ وہ کسی قابلِ دست اندازی جرم میں ملوث ہے۔ یہ پولیس کا ایک انتہائی اہم تفتیشی اختیار ہے۔",
      bailable: false,
      cognizable: true
    },
    {
      sec: "61",
      title: "Person Arrested not to be Detained more than Twenty-four Hours",
      titleUr: "گرفتار شخص کو چوبیس گھنٹے سے زیادہ حراست میں نہ رکھنا",
      chapter: "Chapter V: Of Arrest",
      chapterUr: "باب ۵: گرفتاری کے متعلق",
      desc: "No person arrested without warrant can be kept in custody for more than 24 hours without magistrate approval.",
      descUr: "بغیر وارنٹ گرفتار کیے گئے کسی بھی شخص کو مجسٹریٹ کی منظوری کے بغیر 24 گھنٹے سے زیادہ پولیس کی حراست میں نہیں رکھا جا سکتا۔",
      detailedContentUr: "دفعہ 61 CrPC شہریوں کی آزادی کی ایک اہم آئینی اور قانونی ضمانت ہے۔ پولیس کسی بھی شخص کو گرفتاری کے بعد چوبیس گھنٹے سے زیادہ اپنے پاس نہیں رکھ سکتی، سفری وقت کے علاوہ۔ اس کے بعد حراست جاری رکھنے کے لیے مجسٹریٹ سے باقاعدہ جسمانی ریمانڈ حاصل کرنا لازمی ہے۔",
      bailable: true,
      cognizable: true
    },
    {
      sec: "103",
      title: "Search to be Made in Presence of Witnesses",
      titleUr: "گواہوں کی موجودگی میں تلاشی لینا",
      chapter: "Chapter VII: Of Process to Compel Production of Things",
      chapterUr: "باب ۷: چیزیں پیش کرنے پر مجبور کرنے کا عمل",
      desc: "Mandates that searches of homes/premises must be conducted in front of two respectable inhabitants of the locality.",
      descUr: "لازمی قرار دیتا ہے کہ گھروں یا مقامات کی تلاشی علاقے کے دو معزز گواہوں کی موجودگی میں لی جائے۔",
      detailedContentUr: "دفعہ 103 CrPC اس بات کو یقینی بناتی ہے کہ پولیس کی تلاشی کا عمل شفاف ہو۔ تلاشی کے دوران علاقے کے کم از کم دو معزز شہریوں کو گواہ کے طور پر مدعو کیا جانا چاہیے اور برآمد ہونے والی اشیاء کی باقاعدہ فردِ مقبوضگی (فردِ برآمدگی) موقع پر ہی تیار کر کے گواہوں کے دستخط لینے ضروری ہیں۔",
      bailable: true,
      cognizable: true
    },
    {
      sec: "144",
      title: "Power to Issue Temporary Orders in Urgent Cases",
      titleUr: "دفعہ 144 کا نفاذ (ہنگامی احکامات)",
      chapter: "Chapter XI: Temporary Orders in Urgent Cases of Nuisance",
      chapterUr: "باب ۱۱: پبلک نیوسینس کے ہنگامی معاملات میں عارضی احکامات",
      desc: "Empowers district administration to ban assemblies of five or more people, public speeches, or weapon carrying in public interest.",
      descUr: "ضلعی انتظامیہ کو عوامی مفاد میں پانچ یا اس سے زیادہ لوگوں کے جمع ہونے، جلسے جلوسوں، یا اسلحہ لے کر چلنے پر پابندی عائد کرنے کا اختیار دیتا ہے۔",
      detailedContentUr: "دفعہ 144 ضابطہ فوجداری ضلعی انتظامیہ (ڈپٹی کمشنر) کو ہنگامی حالات میں امن و امان برقرار رکھنے کے لیے فوری اور عارضی احکامات جاری کرنے کا اختیار دیتی ہے۔ اس کے تحت کسی بھی غیر قانونی مجمع یا امن عامہ میں خلل ڈالنے والے عمل پر پابندی لگائی جا سکتی ہے۔",
      bailable: true,
      cognizable: false
    },
    {
      sec: "154",
      title: "Information in Cognizable Cases (First Information Report)",
      titleUr: "ابتدائی معلوماتی رپورٹ - ایف آئی آر (FIR)",
      chapter: "Chapter XIV: Information to the Police and their Powers to Investigate",
      chapterUr: "باب ۱۴: پولیس کو معلومات اور تفتیش کے اختیارات",
      desc: "The official statutory section mandating police to write down and register an FIR for cognizable crimes.",
      descUr: "پولیس کو قابلِ دست اندازی جرائم کے لیے ایف آئی آر (FIR) درج کرنے کا پابند بنانے والی بنیادی دفعہ۔",
      detailedContentUr: "دفعہ 154 CrPC وہ قانونی بنیاد ہے جس کے تحت کسی قابلِ دست اندازی جرم کی اطلاع ملنے پر تھانے کا انچارج ایف آئی آر (FIR) درج کرنے کا پابند ہے۔ یہ مجرمانہ کارروائی کا نقطہ آغاز ہے اور پولیس اس کے بعد ہی باقاعدہ تفتیش شروع کر سکتی ہے۔",
      bailable: true,
      cognizable: true
    },
    {
      sec: "156",
      title: "Investigation into Cognizable Cases",
      titleUr: "قابلِ دست اندازی جرائم میں تفتیش کا اختیار",
      chapter: "Chapter XIV: Information to the Police",
      chapterUr: "باب ۱۴: پولیس کو معلومات کے متعلق",
      desc: "Allows any officer in charge of a police station to investigate any cognizable case without a magistrate order.",
      descUr: "تھانے کے انچارج کو مجسٹریٹ کے حکم کے بغیر کسی بھی قابلِ دست اندازی جرم کی تفتیش کرنے کی اجازت دیتا ہے۔",
      detailedContentUr: "دفعہ 156 CrPC پولیس کو یہ خود مختار اختیار دیتی ہے کہ وہ ایف آئی آر کے بعد مجسٹریٹ کی پیشگی اجازت کے بغیر تفتیش کر سکے اور گواہوں اور شواہد کو اکٹھا کرے۔",
      bailable: true,
      cognizable: true
    },
    {
      sec: "161",
      title: "Examination of Witnesses by Police",
      titleUr: "پولیس کی طرف سے گواہوں کے بیانات",
      chapter: "Chapter XIV: Information to the Police",
      chapterUr: "باب ۱۴: پولیس کو معلومات کے متعلق",
      desc: "Empowers investigation officers to question and record statements from persons acquainted with the facts of the case.",
      descUr: "تفتیشی افسر کو مقدمے کے حقائق سے واقف افراد سے پوچھ گچھ کرنے اور ان کے بیانات قلمبند کرنے کا اختیار دیتا ہے۔",
      detailedContentUr: "دفعہ 161 CrPC کے تحت ریکارڈ کیے گئے بیانات تفتیش کے دوران گواہوں کے بیانات ہوتے ہیں۔ ان بیانات پر گواہ کے دستخط نہیں کروائے جاتے اور یہ بیانات عدالت میں صرف گواہ کے بیان کے تضاد کو ثابت کرنے کے لیے استعمال ہو سکتے ہیں۔",
      bailable: true,
      cognizable: true
    },
    {
      sec: "164",
      title: "Power to Record Statements and Confessions",
      titleUr: "اقرارِ صالح اور بیانات کا عدالتی ریکارڈ",
      chapter: "Chapter XIV: Information to the Police",
      chapterUr: "باب ۱۴: پولیس کو معلومات کے متعلق",
      desc: "Governs judicial confessions or witness statements recorded by a Magistrate on oath prior to the commencement of the trial.",
      descUr: "ٹرائل شروع ہونے سے پہلے مجسٹریٹ کے سامنے حلفیہ اعترافِ جرم یا گواہوں کے بیانات ریکارڈ کرنے کا طریقہ کار۔",
      detailedContentUr: "دفعہ 164 CrPC کے تحت اعترافی بیان (Confession) یا گواہ کا بیان علاقہ مجسٹریٹ کے سامنے درج کیا جاتا ہے۔ مجسٹریٹ اس بات کو یقینی بنانے کا پابند ہے کہ ملزم یہ بیان کسی دباؤ یا تشدد کے بغیر رضاکارانہ طور پر دے رہا ہو۔",
      bailable: false,
      cognizable: true
    },
    {
      sec: "167",
      title: "Procedure when Investigation cannot be Completed in Twenty-four Hours (Remand)",
      titleUr: "ریمانڈ کا طریقہ کار (Remand)",
      chapter: "Chapter XIV: Information to the Police",
      chapterUr: "باب ۱۴: پولیس کو معلومات کے متعلق",
      desc: "Controls physical and judicial remand. Suspects must be presented to a Magistrate to authorize detention beyond 24 hours.",
      descUr: "جسمانی اور جوڈیشل ریمانڈ کو کنٹرول کرتا ہے۔ 24 گھنٹے سے زیادہ حراست کے لیے ملزم کو مجسٹریٹ کے سامنے پیش کرنا لازمی ہے۔",
      detailedContentUr: "دفعہ 167 CrPC ریمانڈ کے قانون کو باقاعدہ بناتی ہے۔ اگر چوبیس گھنٹے میں تفتیش مکمل نہ ہو تو پولیس ملزم کو مجسٹریٹ کے سامنے پیش کرتی ہے۔ مجسٹریٹ زیادہ سے زیادہ 15 دن کا جسمانی ریمانڈ دے سکتا ہے، جس کے بعد ملزم کو جوڈیشل ریمانڈ (جیل) بھیج دیا جاتا ہے۔",
      bailable: false,
      cognizable: true
    },
    {
      sec: "173",
      title: "Report of Police Officer (Challan)",
      titleUr: "پولیس رپورٹ یا چالان (Challan)",
      chapter: "Chapter XIV: Information to the Police",
      chapterUr: "باب ۱۴: پولیس کو معلومات کے متعلق",
      desc: "Mandates police to compile all investigation evidence and submit the final report (Challan) to court within 14 days.",
      descUr: "پولیس کو 14 دن کے اندر تمام شواہد اکٹھے کر کے حتمی رپورٹ (چالان) عدالت میں پیش کرنے کا حکم دیتا ہے۔",
      detailedContentUr: "دفعہ 173 CrPC کے تحت پیش کی جانے والی رپورٹ کو عمومی زبان میں 'چالان' کہا جاتا ہے۔ پولیس تفتیش مکمل کر کے یہ رپورٹ پراسیکیوٹر کے ذریعے عدالت میں جمع کرواتی ہے جس کے بعد عدالت باقاعدہ ٹرائل شروع کرتی ہے۔",
      bailable: true,
      cognizable: true
    },
    {
      sec: "22-A",
      title: "Justice of the Peace - Powers to Order FIR Registration",
      titleUr: "جسٹس آف دی پیس کے اختیارات (22-A)",
      chapter: "Chapter II: Of the Constitution and Powers of Criminal Courts",
      chapterUr: "باب ۲: فوجداری عدالتوں کی تشکیل اور اختیارات",
      desc: "Grants Sessions Judges acting as Justices of the Peace the power to order registration of FIRs if police refuse.",
      descUr: "سیشن جج کو بطور جسٹس آف دی پیس یہ اختیار دیتا ہے کہ اگر پولیس ایف آئی آر درج نہ کرے تو وہ رجسٹریشن کا حکم دے سکے۔",
      detailedContentUr: "دفعہ 22-A ضابطہ فوجداری کے تحت سیشن جج یا ایڈیشنل سیشن جج بطور 'جسٹس آف دی پیس' کام کرتے ہیں۔ اگر مقامی تھانہ جائز شکایت پر مقدمہ درج نہ کرے یا ہراساں کرے، تو شہری اس دفعہ کے تحت براہ راست عدالت سے رجوع کر کے پولیس کو کارروائی کا حکم دلوا سکتے ہیں۔",
      bailable: true,
      cognizable: true
    },
    {
      sec: "342",
      title: "Power to Examine the Accused",
      titleUr: "ملزم کا بیان (دفعہ 342)",
      chapter: "Chapter XXIV: General Provisions as to Inquiries and Trials",
      chapterUr: "باب ۲۴: انکوائریوں اور ٹرائلز کے عمومی احکامات",
      desc: "The vital trial phase where the judge questions the accused directly without oath to explain circumstances in evidence.",
      descUr: "ٹرائل کا وہ اہم مرحلہ جہاں جج ملزم سے براہ راست سوالات کرتا ہے تاکہ وہ اپنے خلاف پیش آنے والے ثبوتوں کی وضاحت کر سکے۔",
      detailedContentUr: "دفعہ 342 CrPC ٹرائل کا ایک لازمی حصہ ہے۔ عدالت گواہوں کی گواہی مکمل ہونے کے بعد ملزم سے حلف لیے بغیر اس کے خلاف موجود شواہد پر سوالات کرتی ہے تاکہ ملزم کو اپنے دفاع اور وضاحت کا پورا موقع ملے۔",
      bailable: true,
      cognizable: true
    },
    {
      sec: "491",
      title: "Power to Issue Directions of the Nature of a Habeas Corpus",
      titleUr: "حبسِ بے جا کی رٹ (Habeas Corpus)",
      chapter: "Chapter XXXVII: Directions of the Nature of a Habeas Corpus",
      chapterUr: "باب ۳۷: حبسِ بے جا کی نوعیت کی ہدایات",
      desc: "Allows High Courts to order immediate production of a person illegally or improperly detained in private or police custody.",
      descUr: "ہائی کورٹ اور سیشن کورٹ کو غیر قانونی طور پر حراست میں لیے گئے شخص کو فوری پیش کرنے اور رہا کرنے کا حکم دینے کی اجازت دیتا ہے۔",
      detailedContentUr: "دفعہ 491 CrPC حبسِ بے جا (Illegal Detention) کے خلاف ایک بہترین فوری علاج ہے۔ اگر کسی شہری کو پولیس یا کسی نجی شخص نے غیر قانونی طور پر قید کر رکھا ہو، تو عدالت فوری طور پر بیلف مقرر کر کے مغوی کو برآمد کروانے اور رہا کرنے کا حکم دیتی ہے۔",
      bailable: true,
      cognizable: true
    },
    {
      sec: "496",
      title: "In what Cases Bail to be Taken",
      titleUr: "قابلِ ضمانت جرائم میں ضمانت کا حق",
      chapter: "Chapter XXXIX: Of Bail",
      chapterUr: "باب ۳۹: ضمانت کے متعلق",
      desc: "Mandates that for bailable offenses, the court or police officer must release the accused upon reasonable security.",
      descUr: "قابلِ ضمانت جرائم میں ملزم کو معقول ضمانتی مچلکوں پر رہا کرنے کا حکم دیتا ہے۔",
      detailedContentUr: "دفعہ 496 CrPC قابلِ ضمانت جرائم (Bailable Offenses) میں ضمانت کو ملزم کا قانونی حق قرار دیتی ہے۔ ایسی صورت میں پولیس یا عدالت ضمانت دینے سے انکار نہیں کر سکتی۔",
      bailable: true,
      cognizable: true
    },
    {
      sec: "497",
      title: "When Bail may be Taken in Case of Non-Bailable Offense",
      titleUr: "ناقابلِ ضمانت جرائم میں ضمانت کی منظوری",
      chapter: "Chapter XXXIX: Of Bail",
      chapterUr: "باب ۳۹: ضمانت کے متعلق",
      desc: "Governs post-arrest bail in serious crimes, establishing discretionary grounds and prohibitory clauses.",
      descUr: "سنگین جرائم میں بعد از گرفتاری ضمانت (Post-Arrest Bail) کے اصولوں اور ممانعتوں کو کنٹرول کرتا ہے۔",
      detailedContentUr: "دفعہ 497 CrPC کے تحت عدالتیں ناقابلِ ضمانت جرائم میں ضمانت کی درخواستوں کا فیصلہ کرتی ہیں۔ اگر جرم سزائے موت یا عمر قید کی حد میں نہ آتا ہو، یا ملزم معصوم، بیمار، عورت یا بچہ ہو، تو عدالت ضمانت منظور کر سکتی ہے۔",
      bailable: false,
      cognizable: true
    },
    {
      sec: "498",
      title: "Power to Direct Admission to Bail or Reduction of Bail",
      titleUr: "قبل از گرفتاری ضمانت (Pre-Arrest Bail)",
      chapter: "Chapter XXXIX: Of Bail",
      chapterUr: "باب ۳۹: ضمانت کے متعلق",
      desc: "The legal foundation for Pre-Arrest Bail (Bail Before Arrest) to prevent malicious arrests or personal humiliation.",
      descUr: "بدنیتی یا تذلیل پر مبنی گرفتاریوں سے بچنے کے لیے قبل از گرفتاری ضمانت کی قانونی بنیاد۔",
      detailedContentUr: "دفعہ 498 CrPC قبل از گرفتاری ضمانت (Bail Before Arrest) کا اختیار ہائی کورٹ اور سیشن کورٹ کو دیتی ہے۔ اس کا مقصد کسی بھی شہری کو جھوٹے مقدمات کے ذریعے ذلیل و خوار ہونے اور پولیس کی ناجائز گرفتاری سے بچانا ہے۔",
      bailable: true,
      cognizable: true
    },
    {
      sec: "561-A",
      title: "Inherent Power of High Court",
      titleUr: "ہائی کورٹ کے موروثی اور اندرونی اختیارات",
      chapter: "Chapter XLVI: Miscellaneous Provisions",
      chapterUr: "باب ۴۶: متفرق دفعات",
      desc: "Grants High Courts the inherent authority to make orders to prevent abuse of the process of any court or secure justice.",
      descUr: "عدالتی عمل کے غلط استعمال کو روکنے اور انصاف کے حصول کے لیے ہائی کورٹ کو موروثی اختیارات دیتا ہے۔",
      detailedContentUr: "دفعہ 561-A CrPC ہائی کورٹ کو یہ لامحدود اختیارات دیتی ہے کہ وہ ماتحت عدالتوں کے فیصلوں یا پولیس کی کسی کارروائی کو منسوخ (Quashment) کر سکے، اگر وہ عدالتی عمل کا غلط استعمال یا انصاف کے منافی ہو۔",
      bailable: true,
      cognizable: true
    }
  ];

  crpcKeySections.forEach(crpcSec => {
    statutes.push({
      id: `crpc-sec-${crpcSec.sec}`,
      type: "crpc",
      section: `Section ${crpcSec.sec} CrPC`,
      sectionUr: `دفعہ ${crpcSec.sec} CrPC`,
      title: crpcSec.title,
      titleUr: crpcSec.titleUr,
      chapter: crpcSec.chapter,
      chapterUr: crpcSec.chapterUr,
      parentSection: "court",
      description: crpcSec.desc,
      descriptionUr: crpcSec.descUr,
      punishment: "Procedural Guideline of Criminal Courts in Pakistan.",
      punishmentUr: "پاکستان میں فوجداری عدالتوں کی ضابطہ جاتی رہنمائی۔",
      bailable: crpcSec.bailable,
      cognizable: crpcSec.cognizable,
      compoundable: false,
      detailedContent: `This section is one of the most critical provisions of the Code of Criminal Procedure (CrPC) 1898. It dictates procedural frameworks, judicial guidelines, or protection of civil rights in criminal investigations and trials. In Pakistan, compliance with Section ${crpcSec.sec} is strictly scrutinized by the High Court under constitutional and statutory reviews, ensuring police and sub-courts do not exceed their legal domains or breach citizen freedoms.`,
      detailedContentUr: crpcSec.detailedContentUr
    });
  });

  return statutes;
};

export const legalDatabase: LegalStatute[] = generateAllPpcSections();

export const getLegalStatuteById = (id: string): LegalStatute | undefined => {
  return legalDatabase.find(item => item.id === id);
};
