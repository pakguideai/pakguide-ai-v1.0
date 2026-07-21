import { Article } from "../data/guides";
import { LegalStatute, legalDatabase } from "../data/legalDatabase";

/**
 * Normalizes Urdu Unicode characters to their standard simplified forms,
 * removing diacritics and correcting regional variations.
 */
export function normalizeUrdu(text: string): string {
  if (!text) return "";
  let norm = text.toLowerCase().trim();

  // Arabic Keheh / Kaf to standard Urdu Kaf
  norm = norm.replace(/[\u0643\u06aa\u06a9]/g, "ک");
  // Arabic Yeh / Bari Yeh to standard Urdu Yeh
  norm = norm.replace(/[\u064a\u06cc\u06c0\u06c2\u06d2\u0626]/g, "ی");
  // Alif Mad to Alif
  norm = norm.replace(/[\u0622\u0623\u0625]/g, "ا");
  // Heh goals / Arabic Teh Marbuta to standard Urdu Heh
  norm = norm.replace(/[\u0629\u06c1\u06be\u0647]/g, "ہ");
  // Remove diacritics (Urdu Zabar, Zer, Pesh, Shad, Tanween, etc.)
  norm = norm.replace(/[\u064b-\u0652\u0670]/g, "");
  // Replace zero-width space and zero-width non-joiner with standard space
  norm = norm.replace(/[\u200c\u200b]/g, " ");

  return norm;
}

/**
 * Phonetic / Homophone mapping for Urdu search to tolerate spelling variations
 * (e.g., matching "ضمانت" with "زمانت", "تھانہ" with "طانہ").
 */
export function normalizeUrduFuzzy(text: string): string {
  let norm = normalizeUrdu(text);

  // Homophone simplifications for phonetic matching
  norm = norm.replace(/[\u0635\u062b]/g, "س"); // Sad, Se -> Sin
  norm = norm.replace(/[\u0637]/g, "ت"); // Toi -> Te
  norm = norm.replace(/[\u0630\u0636\u0638]/g, "ز"); // Zal, Zad, Zoi -> Ze
  norm = norm.replace(/[\u062d]/g, "ہ"); // Arabic Hah -> Heh
  norm = norm.replace(/[\u0642]/g, "ک"); // Qaf -> Kaf

  return norm;
}

/**
 * Normalizes query string for legal section parsing.
 * Handles digits, English conversion, and standardizing common prefixes.
 */
export function cleanAndNormalizeQuery(query: string): string {
  let q = normalizeUrdu(query);
  
  // Replace Urdu and Arabic-Indic numerals with English numerals
  const urduNumerals: { [key: string]: string } = {
    "۰": "0", "۱": "1", "۲": "2", "۳": "3", "۴": "4",
    "۵": "5", "۶": "6", "۷": "7", "۸": "8", "۹": "9",
    "٠": "0", "١": "1", "٢": "2", "٣": "3", "٤": "4",
    "٥": "5", "٦": "6", "٧": "7", "٨": "8", "٩": "9"
  };
  for (const [key, val] of Object.entries(urduNumerals)) {
    q = q.split(key).join(val);
  }

  // Ensure spacing around digits so that attached words/characters like "دفعہ365" or "365ppc" or "365-b"
  // can be matched cleanly with word boundaries \b in parsing/regex.
  q = q.replace(/(\d+)/g, " $1 ");

  // Standardize common legal terminology to make matching robust
  q = q.replace(/دفعہ/g, "section");
  q = q.replace(/قانون/g, "law");
  q = q.replace(/ضابطہ/g, "code");
  q = q.replace(/تعزیراتِ پاکستان/g, "ppc");
  q = q.replace(/تعزیرات/g, "ppc");
  q = q.replace(/ت\s*پ/g, "ppc");
  q = q.replace(/پی\s*پی\s*سی/g, "ppc");
  q = q.replace(/پ\s*پ\s*سی/g, "ppc");
  q = q.replace(/پ\s*پ\s*س/g, "ppc");
  q = q.replace(/سی\s*آر\s*پی\s*سی/g, "crpc");
  q = q.replace(/ضابطہ\s*فوجداری/g, "crpc");
  q = q.replace(/فوجداری/g, "crpc");

  // Transliterate alphabetic suffixes in Urdu
  // e.g., "الف" -> "a", "اے" -> "a", "ب" -> "b", "بی" -> "b", "ایف" -> "f"
  q = q.replace(/[-\s]*(الف|اے)/g, "-a");
  q = q.replace(/([0-9])(الف|اے)/g, "$1-a");
  
  q = q.replace(/[-\s]*(ب|بی)/g, "-b");
  q = q.replace(/([0-9])(ب|بی)/g, "$1-b");

  q = q.replace(/[-\s]*(ایف)/g, "-f");
  q = q.replace(/([0-9])(ایف)/g, "$1-f");

  // Collapse consecutive whitespaces and trim
  q = q.replace(/\s+/g, " ").trim();

  return q;
}

export interface ParsedSection {
  num: string; // e.g., "365"
  suffix?: string; // e.g., "a"
  type?: "ppc" | "crpc";
}

/**
 * Parses legal section parameters from query string.
 * Accurately extracts numbers and letter suffixes.
 */
export function parseSectionFromQuery(query: string): ParsedSection | null {
  const normalized = cleanAndNormalizeQuery(query);
  
  // Detect type
  let type: "ppc" | "crpc" | undefined = undefined;
  if (normalized.includes("ppc") || normalized.includes("penal code") || normalized.includes("ت پ") || normalized.includes("تعزیرات")) {
    type = "ppc";
  } else if (normalized.includes("crpc") || normalized.includes("cr.pc") || normalized.includes("criminal procedure") || normalized.includes("ضابطہ") || normalized.includes("فوجداری")) {
    type = "crpc";
  }

  // Matches pattern like "365", "365-a", "365a", "489-f", "22-a"
  const regex = /\b(\d+)\s*(?:-?\s*([a-fA-F]))?\b/;
  const match = normalized.match(regex);
  if (match) {
    return {
      num: match[1],
      suffix: match[2] ? match[2].toLowerCase() : undefined,
      type
    };
  }
  return null;
}

/**
 * Verifies if a LegalStatute exactly matches the parsed section number and optional suffix.
 */
export function isExactSectionMatch(statute: LegalStatute, parsed: ParsedSection): boolean {
  const statSectionClean = statute.section.toLowerCase();
  const statRegex = /\b(\d+)\s*(?:-?\s*([a-fA-F]))?\b/;
  const statMatch = statSectionClean.match(statRegex);
  
  if (!statMatch) return false;
  
  const statNum = statMatch[1];
  const statSuffix = statMatch[2] ? statMatch[2].toLowerCase() : undefined;

  // Number must match exactly
  if (statNum !== parsed.num) return false;

  // Suffix must match exactly (prevent confusing 365, 365-A, and 365-B)
  // FALLBACK: If the query has a suffix (e.g. 365-B) but the statute database doesn't have a specialized entry
  // for that specific suffix, we allow it to match the base section so the user gets relevant results instead of none.
  if (statSuffix !== parsed.suffix) {
    const hasSpecializedEntry = legalDatabase.some(s => {
      const sClean = s.section.toLowerCase();
      const sMatch = sClean.match(statRegex);
      if (sMatch) {
        const sNum = sMatch[1];
        const sSuffix = sMatch[2] ? sMatch[2].toLowerCase() : undefined;
        return s.type === statute.type && sNum === parsed.num && sSuffix === parsed.suffix;
      }
      return false;
    });
    
    // Only fallback if the statute is the base section (no suffix) and there is no specialized entry for the queried suffix
    if (statSuffix === undefined && !hasSpecializedEntry) {
      // Allowed fallback
    } else {
      return false;
    }
  }

  // If a specific statute type (PPC / CrPC) was explicitly queried, make sure it matches
  if (parsed.type && statute.type !== parsed.type) {
    return false;
  }

  return true;
}

export interface SearchEntity {
  name: string;
  type: "organization" | "document" | "service" | "procedure";
  synonyms: string[];
  primaryGuideId: string;
  relatedGuideIds: string[];
}

/**
 * Specific Search Entities to prevent merging or confusing organizations, documents, and services,
 * while allowing correct mapping of related items.
 */
export const SEARCH_ENTITIES: SearchEntity[] = [
  {
    name: "NADRA",
    type: "organization",
    synonyms: ["nadra", "نادرا", "national database and registration authority", "national database & registration authority"],
    primaryGuideId: "services-nadra",
    relatedGuideIds: ["services-passport", "services-licence"]
  },
  {
    name: "CNIC",
    type: "document",
    synonyms: [
      "cnic", "شناختی کارڈ", "قومی شناختی کارڈ", "computerized national identity card", "id card", "identity card", "shanaxti", "shanakhti", "smart card", "b-form", "b form", "frc", "family registration certificate", "بے فارم", "ایف آر سی"
    ],
    primaryGuideId: "services-nadra",
    relatedGuideIds: ["services-passport", "services-licence", "services-traffic"]
  },
  {
    name: "Passport",
    type: "document",
    synonyms: ["passport", "پاسپورٹ", "e-passport", "mrp", "travel document", "سفر"],
    primaryGuideId: "services-passport",
    relatedGuideIds: ["services-nadra"]
  },
  {
    name: "FIR",
    type: "document",
    synonyms: ["fir", "f.i.r", "first information report", "ایف آئی آر", "پرچہ", "parcha", "complaint", "shikayat", "شکایت"],
    primaryGuideId: "fir-guide",
    relatedGuideIds: ["police-investigation", "arrest"]
  },
  {
    name: "Bail",
    type: "procedure",
    synonyms: ["bail", "zamanat", "zmanat", "zamaanat", "ضمانت", "زمانت", "surety", "bond", "machalka", "مچلکہ"],
    primaryGuideId: "bail",
    relatedGuideIds: ["arrest", "court-process"]
  },
  {
    name: "Arrest",
    type: "procedure",
    synonyms: ["arrest", "giraftar", "giraftari", "hirasat", "custody", "گرفتار", "گرفتاری", "حراست"],
    primaryGuideId: "arrest",
    relatedGuideIds: ["fir-guide", "bail"]
  }
];

export interface SearchConcept {
  id: string;
  synonyms: string[];
}

export const SEARCH_CONCEPTS: SearchConcept[] = [
  {
    id: "fir-guide",
    synonyms: [
      "fir", "f.i.r", "report", "police station", "thana", "sho", "complaint", "shikayat", "parcha", "dpo", "154",
      "ایف آئی آر", "رپورٹ", "تھانہ", "شکایت", "پرچہ", "ایس ایچ او", "پولیس سٹیشن", "پولیس تھانہ"
    ]
  },
  {
    id: "police-investigation",
    synonyms: [
      "investigation", "challan", "zimni", "remand", "physical remand", "judicial remand", "police custody", "crpc", "tafteesh",
      "تفتیش", "چالان", "ضمنی", "ریمانڈ", "جسمانی ریمانڈ", "جوڈیشل ریمانڈ"
    ]
  },
  {
    id: "arrest",
    synonyms: [
      "arrest", "giraftar", "giraftari", "hirasat", "custody", "warrant", "section 54", "article 10", "rights", "lockup", "jail", "qaid",
      "گرفتار", "گرفتاری", "حراست", "وارنٹ", "حقوق"
    ]
  },
  {
    id: "bail",
    synonyms: [
      "bail", "zamanat", "zmanat", "zamaanat", "pre-arrest", "post-arrest", "transit bail", "surety", "bond", "machalka", "497",
      "ضمانت", "زمانت", "مچلکہ", "قبل از گرفتاری"
    ]
  },
  {
    id: "court-process",
    synonyms: [
      "court", "trial", "judge", "magistrate", "prosecutor", "lawyer", "advocate", "appeal", "evidence", "hearing", "moqadma", "muqadma", "adalat", "wakeel",
      "عدالت", "مقدمہ", "جج", "سماعت", "اپیل", "وکیل"
    ]
  },
  {
    id: "laws-crpc",
    synonyms: [
      "crpc", "procedure", "criminal procedure", "section 144", "section 103", "cr.pc",
      "ضابطہ فوجداری", "فوجداری"
    ]
  },
  {
    id: "laws-ppc",
    synonyms: [
      "ppc", "penal code", "punishment", "murder", "theft", "fraud", "section 302", "section 420", "section 489-f", "cheque", "bounced cheque", "chori", "qatl", "saza",
      "تعزیرات پاکستان", "سزا", "قتل", "چوری", "دھوکہ", "باؤنس", "چیک", "دفعہ 302", "دفعہ 420"
    ]
  },
  {
    id: "laws-family",
    synonyms: [
      "family", "marriage", "divorce", "nikah", "nikahnama", "talaq", "khula", "custody", "maintenance", "mehr", "shadi", "kharch", "bache", "mflo",
      "شادی", "طلاق", "خلع", "حق مہر", "نکاح", "نکاح نامہ", "بچے", "نگہداشت", "نان نفقہ", "خرچہ"
    ]
  },
  {
    id: "services-nadra",
    synonyms: [
      "nadra", "cnic", "frc", "birth certificate", "correction", "identity", "card", "smart card", "shanaxti", "shanaxti card", "shanakhti", "b-form", "b form",
      "نادرا", "شناختی کارڈ", "پیدائشی سرٹیفکیٹ", "درستگی", "بے فارم"
    ]
  },
  {
    id: "services-passport",
    synonyms: [
      "passport", "e-passport", "travel", "minor", "renewal", "fees", "mrp", "travel document",
      "پاسپورٹ", "سفر", "تجدید"
    ]
  },
  {
    id: "services-licence",
    synonyms: [
      "licence", "license", "driving", "learner", "driving test", "lisms", "dlims",
      "لائسنس", "ڈرائیونگ لائسنس", "ٹیسٹ", "لرنر"
    ]
  },
  {
    id: "services-traffic",
    synonyms: [
      "traffic", "challan", "e-challan", "speed limit", "motorway", "highway", "130", "ishara", "warden",
      "ٹریفک", "چالان", "موٹروے"
    ]
  },
  {
    id: "laws-qso",
    synonyms: [
      "qso", "qanun-e-shahadat", "evidence", "witness", "testimony", "audio video evidence", "article 164", "burden of proof", "shahadat", "gawah", "gawahi",
      "ثبوت", "شہادت", "قانون شہادت", "گواہ", "گواہی", "ثبوتوں"
    ]
  },
  {
    id: "laws-peca",
    synonyms: [
      "peca", "cyber", "cyber crime", "online fraud", "harassment", "hacking", "fia", "online harassment", "blackmail", "blackmailing", "stalking", "identity theft", "otp",
      "سائبر کرائم", "ہراساں", "بلیک میل", "ہیکنگ", "ایف آئی اے", "انٹرنیٹ فراڈ"
    ]
  },
  {
    id: "laws-women-children",
    synonyms: [
      "women", "children", "domestic violence", "harassment", "inheritance", "child protection", "child marriage", "zainab alert", "abuse", "workplace harassment", "rights of women", "khawateen", "bache",
      "شدت", "وراثت", "خواتین کے حقوق", "بچوں کے حقوق", "گھریلو تشدد", "بچوں کا تحفظ"
    ]
  },
  {
    id: "services-certificates",
    synonyms: [
      "character certificate", "domicile", "police verification", "clearance", "character", "residence", "certificate", "police khidmat markaz",
      "شہری دستاویزات", "ڈومیسائل", "کریکٹر سرٹیفکیٹ", "کردار سرٹیفکیٹ", "کلیئرنس", "پلیس ویریفیکیشن"
    ]
  },
  {
    id: "services-citizen-portal",
    synonyms: [
      "arms", "arms license", "weapon", "excise", "car registration", "fard", "land record", "citizen portal", "pmdu", "complain", "complaint", "shikayat",
      "اسلحہ", "لائسنس", "گاڑی کی تصدیق", "فرد", "اراضی ریکارڈ", "سٹیزن پورٹل", "شکایت"
    ]
  }
];

/**
 * Performs a comprehensive multilingual search on the guides data.
 * Scores results based on Entity mappings, Synonym matches, Title, Section matches, and Fuzzy evaluation.
 */
export function searchGuides(query: string, articles: Article[]): Article[] {
  const cleanQuery = query.trim();
  if (!cleanQuery) return [];

  const normQuery = cleanQuery.toLowerCase();
  const urduNormQuery = normalizeUrdu(normQuery);
  const urduFuzzyQuery = normalizeUrduFuzzy(normQuery);

  // Break the query into tokens for individual word checking
  const queryTokens = normQuery.split(/\s+/).filter(t => t.length > 0);
  const urduFuzzyTokens = urduFuzzyQuery.split(/\s+/).filter(t => t.length > 0);

  // 1. Detect matched entities from SEARCH_ENTITIES
  const matchedEntities: SearchEntity[] = [];
  const relatedGuideIdsSet = new Set<string>();

  SEARCH_ENTITIES.forEach(entity => {
    let matched = false;
    entity.synonyms.forEach(synonym => {
      const normSynonym = synonym.toLowerCase();
      const urduFuzzySynonym = normalizeUrduFuzzy(normSynonym);

      // Match exact word or substring
      if (normQuery === normSynonym || normQuery.split(/\s+/).includes(normSynonym)) {
        matched = true;
      } else if (urduFuzzyQuery === urduFuzzySynonym || urduFuzzyQuery.split(/\s+/).includes(urduFuzzySynonym)) {
        matched = true;
      }
    });

    if (matched) {
      matchedEntities.push(entity);
      entity.relatedGuideIds.forEach(id => relatedGuideIdsSet.add(id));
    }
  });

  const scoredArticles = articles.map(article => {
    let score = 0;

    // A. ENTITY BOOSTING (Highest priority: Level 1 - Exact entity matches)
    const exactEntityMatch = matchedEntities.find(e => e.primaryGuideId === article.id);
    if (exactEntityMatch) {
      score += 500; // Giant boost for exact entity match
    }

    // Related suggestions (Level 3 - Related information suggestions)
    if (relatedGuideIdsSet.has(article.id)) {
      score += 150; // Boost for related guides
    }

    // B. EXACT TITLE MATCHING (High relevance)
    const normTitle = article.title.toLowerCase();
    const urduNormTitle = normalizeUrdu(normTitle);
    const urduFuzzyTitle = normalizeUrduFuzzy(normTitle);

    if (normTitle === normQuery || urduNormTitle === urduNormQuery) {
      score += 400; // Exact title match
    } else if (normTitle.includes(normQuery) || urduNormTitle.includes(urduNormQuery)) {
      score += 200; // Substring title match
    } else if (urduFuzzyTitle.includes(urduFuzzyQuery)) {
      score += 100; // Fuzzy title match
    }

    // Token-based title matches
    queryTokens.forEach(token => {
      if (token.length > 1 && normTitle.includes(token)) score += 15;
    });
    urduFuzzyTokens.forEach(token => {
      if (token.length > 1 && urduFuzzyTitle.includes(token)) score += 15;
    });

    // C. SYNONYM INDEX MATCHING (Level 2 - Synonym match)
    const concept = SEARCH_CONCEPTS.find(c => c.id === article.id);
    if (concept) {
      let matchedSynonymCount = 0;
      concept.synonyms.forEach(synonym => {
        const normSynonym = synonym.toLowerCase();
        const urduFuzzySynonym = normalizeUrduFuzzy(normSynonym);

        if (normQuery.includes(normSynonym) || normSynonym.includes(normQuery)) {
          matchedSynonymCount++;
        } else if (urduFuzzyQuery.includes(urduFuzzySynonym) || urduFuzzySynonym.includes(urduFuzzyQuery)) {
          matchedSynonymCount++;
        }
      });

      if (matchedSynonymCount > 0) {
        score += 80 * Math.min(matchedSynonymCount, 3);
      }
    }

    // D. SHORT DESCRIPTION MATCHING
    const normDesc = article.shortDesc.toLowerCase();
    const urduNormDesc = normalizeUrdu(normDesc);
    const urduFuzzyDesc = normalizeUrduFuzzy(normDesc);

    if (normDesc.includes(normQuery) || urduNormDesc.includes(urduNormQuery)) {
      score += 60;
    } else if (urduFuzzyDesc.includes(urduFuzzyQuery)) {
      score += 30;
    }

    // E. CATEGORY MATCHING
    const normCat = article.category.toLowerCase();
    if (normCat.includes(normQuery)) score += 40;

    // F. SECTIONS AND FAQS SEARCH (Level 4 - Fuzzy/approximate matches)
    article.sections.forEach(sec => {
      const normSecTitle = sec.title.toLowerCase();
      const normSecContent = sec.content.toLowerCase();
      const fuzzySecTitle = normalizeUrduFuzzy(normSecTitle);
      const fuzzySecContent = normalizeUrduFuzzy(normSecContent);

      if (normSecTitle.includes(normQuery) || fuzzySecTitle.includes(urduFuzzyQuery)) score += 20;
      if (normSecContent.includes(normQuery) || fuzzySecContent.includes(urduFuzzyQuery)) score += 10;
    });

    article.faqs.forEach(faq => {
      const normQ = faq.question.toLowerCase();
      const normA = faq.answer.toLowerCase();
      const fuzzyQ = normalizeUrduFuzzy(normQ);
      const fuzzyA = normalizeUrduFuzzy(normA);

      if (normQ.includes(normQuery) || fuzzyQ.includes(urduFuzzyQuery)) score += 15;
      if (normA.includes(normQuery) || fuzzyA.includes(urduFuzzyQuery)) score += 5;
    });

    return { article, score };
  });

  // Filter out non-matching articles, and sort by score descending
  return scoredArticles
    .filter(item => item.score > 0)
    .sort((a, b) => b.score - a.score)
    .map(item => item.article);
}

/**
 * Performs a comprehensive search on the 500+ Legal Statute Database (PPC & CrPC).
 * Highly prioritized for exact section number matches, avoiding suffix confusions.
 */
export function searchLegalDatabase(query: string): LegalStatute[] {
  if (!query || !query.trim()) return [];

  const parsed = parseSectionFromQuery(query);
  const normalizedQuery = query.toLowerCase().trim();
  const urduNormQuery = normalizeUrdu(normalizedQuery);
  const urduFuzzyQuery = normalizeUrduFuzzy(normalizedQuery);

  const scoredStatutes = legalDatabase.map(statute => {
    let score = 0;

    // 1. Exact legal section match (Top priority: Level 1)
    if (parsed && isExactSectionMatch(statute, parsed)) {
      score += 1000; // Giant boost to guarantee first place
    }

    // 2. Partial section match (e.g. if query contains the section number)
    const statuteSection = statute.section.toLowerCase();
    if (parsed && statuteSection.includes(parsed.num)) {
      score += 50;
      // If suffix matches too
      if (parsed.suffix && statuteSection.includes(parsed.suffix)) {
        score += 30;
      }
    }

    // 3. Exact title / keyword matching
    const normTitle = statute.title.toLowerCase();
    const urduNormTitle = normalizeUrdu(normTitle);
    const urduFuzzyTitle = normalizeUrduFuzzy(normTitle);

    if (normTitle === normalizedQuery || urduNormTitle === urduNormQuery) {
      score += 500; // Exact title match is extremely high value
    } else if (normTitle.includes(normalizedQuery) || urduNormTitle.includes(urduNormQuery)) {
      score += 150;
    } else if (urduFuzzyTitle.includes(urduFuzzyQuery)) {
      score += 80; // Fuzzy match
    }

    // 4. Description and Detailed Content matches
    const normDesc = statute.description.toLowerCase();
    const urduNormDesc = normalizeUrdu(normDesc);
    const urduFuzzyDesc = normalizeUrduFuzzy(normDesc);

    if (normDesc.includes(normalizedQuery) || urduNormDesc.includes(urduNormQuery)) {
      score += 40;
    } else if (urduFuzzyDesc.includes(urduFuzzyQuery)) {
      score += 20;
    }

    if (statute.detailedContent) {
      const normContent = statute.detailedContent.toLowerCase();
      const urduNormContent = normalizeUrdu(normContent);
      const urduFuzzyContent = normalizeUrduFuzzy(normContent);

      if (normContent.includes(normalizedQuery) || urduNormContent.includes(urduNormQuery)) {
        score += 20;
      } else if (urduFuzzyContent.includes(urduFuzzyQuery)) {
        score += 10;
      }
    }

    // Chapter Match
    if (statute.chapter.toLowerCase().includes(normalizedQuery)) {
      score += 30;
    }

    return { statute, score };
  });

  // Filter items with positive score, sort by score descending
  return scoredStatutes
    .filter(item => item.score > 0)
    .sort((a, b) => b.score - a.score)
    .map(item => item.statute);
}
