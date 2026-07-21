import express from "express";
import path from "path";
import { GoogleGenAI, Type } from "@google/genai";
import dotenv from "dotenv";

dotenv.config();

const app = express();
const PORT = 3000;

app.use(express.json());

// Lazy-initialized Gemini client helper to avoid startup crashes if key is missing
let aiClient: GoogleGenAI | null = null;

function getGeminiClient(): GoogleGenAI {
  if (!aiClient) {
    const key = process.env.GEMINI_API_KEY;
    if (!key) {
      throw new Error("GEMINI_API_KEY environment variable is required but not set in the secrets panel.");
    }
    aiClient = new GoogleGenAI({
      apiKey: key,
      httpOptions: {
        headers: {
          "User-Agent": "aistudio-build",
        },
      },
    });
  }
  return aiClient;
}

import { guidesData } from "./src/data/guides.js";
import { legalDatabase } from "./src/data/legalDatabase.js";

// Synonym dictionary to expand queries for Urdu and Roman Urdu terms
const keywordSynonyms: { [key: string]: string[] } = {
  "fir-guide": ["fir", "f.i.r", "report", "police station", "thana", "sho", "complaint", "ایف آئی آر", "رپورٹ", "تھانہ", "شکایت"],
  "police-investigation": ["investigation", "challan", "zimni", "remand", "physical remand", "judicial remand", "تفتیش", "چالان", "ضمنی", "ریمانڈ"],
  "arrest": ["arrest", "giraftar", "giraftari", "rights upon arrest", "warrant", "article 10", "section 54", "گرفتار", "گرفتاری", "وارنٹ", "حقوق"],
  "bail": ["bail", "zamanat", "zamanat nama", "pre-arrest", "post-arrest", "transit bail", "surety", "ضمانت", "مچلکہ", "قبل از گرفتاری"],
  "court-process": ["court", "trial", "trial phase", "judge", "magistrate", "prosecutor", "defense lawyer", "evidence", "judgment", "appeal", "عدالت", "مقدمہ", "جج", "سماعت", "اپیل"],
  "laws-crpc": ["crpc", "procedure", "criminal procedure", "section 144", "section 103", "ضابطہ فوجداری"],
  "laws-ppc": ["ppc", "penal code", "punishment", "murder", "theft", "fraud", "section 302", "section 420", "section 489-f", "bounced cheque", "تعزیرات پاکستان", "سزا", "قتل", "چوری", "دھوکہ", "باؤنس"],
  "laws-family": ["family", "marriage", "divorce", "nikah", "nikahnama", "talaq", "khula", "custody", "maintenance", "mehr", "شادی", "طلاق", "خلع", "حق مہر", "نکاح", "نکاح نامہ", "بچے", "نگہداشت"],
  "services-nadra": ["nadra", "cnic", "frc", "shanaxti card", "birth certificate", "correction", "identity", "نادرا", "شناختی کارڈ", "پیدائشی سرٹیفکیٹ", "درستگی"],
  "services-passport": ["passport", "e-passport", "travel document", "minor passport", "پاسپورٹ", "سفر"],
  "services-licence": ["licence", "license", "driving licence", "learner", "driving test", "lisms", "ڈرائیونگ لائسنس", "لرنر"],
  "services-traffic": ["traffic", "challan", "e-challan", "speed limit", "motorway", "130", "ٹریفک", "چالان", "موٹروے"]
};

// Search helper to find relevant guides & statutes for RAG
function searchKnowledgeBase(query: string) {
  const normalized = query.toLowerCase().trim();
  const matchedGuides: typeof guidesData = [];
  const matchedStatutes: typeof legalDatabase = [];

  // 1. Synonym expansions for guides
  const guideScores: { [key: string]: number } = {};
  guidesData.forEach(g => {
    guideScores[g.id] = 0;
    
    // Exact or substring match in main titles/short descs
    if (g.title.toLowerCase().includes(normalized)) guideScores[g.id] += 15;
    if (g.shortDesc.toLowerCase().includes(normalized)) guideScores[g.id] += 8;

    // Synonym keyword checks
    const synonyms = keywordSynonyms[g.id] || [];
    synonyms.forEach(syn => {
      if (normalized.includes(syn)) {
        guideScores[g.id] += 10;
      }
    });

    // Subsections and content searches
    g.sections.forEach(s => {
      if (s.title.toLowerCase().includes(normalized)) guideScores[g.id] += 5;
      if (s.content.toLowerCase().includes(normalized)) guideScores[g.id] += 3;
    });

    g.faqs.forEach(f => {
      if (f.question.toLowerCase().includes(normalized)) guideScores[g.id] += 5;
      if (f.answer.toLowerCase().includes(normalized)) guideScores[g.id] += 2;
    });
  });

  // Collect top scoring guides
  Object.keys(guideScores).forEach(id => {
    if (guideScores[id] > 0) {
      const guide = guidesData.find(g => g.id === id);
      if (guide) matchedGuides.push(guide);
    }
  });

  // Sort matched guides by scores
  matchedGuides.sort((a, b) => (guideScores[b.id] || 0) - (guideScores[a.id] || 0));

  // 2. Statute matching
  const numMatch = normalized.match(/\b\d+(-\w+)?\b/);
  const matchedNumber = numMatch ? numMatch[0] : null;

  legalDatabase.forEach(s => {
    let score = 0;
    
    // Check specific section numbers (e.g. "302" or "489-f")
    if (matchedNumber && s.section.toLowerCase().includes(matchedNumber)) {
      score += 25;
    }

    if (s.title.toLowerCase().includes(normalized)) score += 12;
    if (s.description.toLowerCase().includes(normalized)) score += 6;
    if (s.detailedContent?.toLowerCase().includes(normalized)) score += 3;

    if (score > 0) {
      matchedStatutes.push({ ...s, score } as any);
    }
  });

  // Sort by score
  matchedStatutes.sort((a: any, b: any) => b.score - a.score);

  return {
    guides: matchedGuides.slice(0, 3), // Top 3 matching guides
    statutes: matchedStatutes.slice(0, 5) // Top 5 statutes
  };
}

// AI Legal Assistant API Route
app.post("/api/chat", async (req, res) => {
  try {
    const { messages } = req.body;
    if (!messages || !Array.isArray(messages)) {
      res.status(400).json({ error: "Invalid request payload. 'messages' array is required." });
      return;
    }

    const ai = getGeminiClient();

    // Extract last user query
    const lastUserMsg = messages[messages.length - 1];
    const userQuery = lastUserMsg ? lastUserMsg.content : "";

    // 1. Query the offline semantic/keyword search
    const { guides, statutes } = searchKnowledgeBase(userQuery);

    // 2. Build context string
    let contextStr = "";
    if (guides.length > 0) {
      contextStr += "=== RELEVANT PORTAL GUIDES ===\n";
      guides.forEach(g => {
        contextStr += `Guide: ${g.title} (ID: ${g.id})\nDescription: ${g.shortDesc}\n`;
        g.sections.forEach(s => {
          contextStr += `- Section: ${s.title}\n  Content: ${s.content}\n`;
          if (s.legalReference) contextStr += `  Legal Reference: ${s.legalReference}\n`;
        });
        if (g.steps && g.steps.length > 0) {
          contextStr += `- Step-by-Step Procedure:\n`;
          g.steps.forEach((step, idx) => {
            contextStr += `  ${idx + 1}. ${step.title}: ${step.desc}\n`;
          });
        }
        if (g.faqs && g.faqs.length > 0) {
          contextStr += `- Common FAQs:\n`;
          g.faqs.forEach(f => {
            contextStr += `  Q: ${f.question}\n  A: ${f.answer}\n`;
          });
        }
        contextStr += "\n";
      });
    }

    if (statutes.length > 0) {
      contextStr += "=== RELEVANT STATUTES ===\n";
      statutes.forEach(s => {
        contextStr += `Statute: ${s.section} - ${s.title} (${s.type.toUpperCase()})\n`;
        contextStr += `Description: ${s.description}\n`;
        if (s.punishment) contextStr += `Punishment: ${s.punishment}\n`;
        contextStr += `Details: ${s.detailedContent}\n\n`;
      });
    }

    // Grounding history cleanly: parse prior JSON responses to avoid cluttering Gemini's history
    const contents = messages.slice(0, -1).map((msg) => {
      let text = msg.content;
      if (msg.role === "model") {
        try {
          const parsed = JSON.parse(msg.content);
          if (parsed && typeof parsed === "object" && parsed.answer) {
            text = parsed.answer;
          }
        } catch (e) {
          // Standard text greeting fallback
        }
      }
      return {
        role: msg.role === "user" ? "user" : "model",
        parts: [{ text }],
      };
    });

    // Append RAG context dynamically to the last user message
    contents.push({
      role: "user",
      parts: [
        {
          text: `Context of website guides & legal database matches:\n${contextStr || "No exact matching guides found in database."}\n\nUser Question:\n${userQuery}`
        }
      ]
    });

    const systemInstruction = `You are 'PakGuide Knowledge Assistant', an advanced educational legal and procedural guide designed to help citizens in Pakistan.
You must process the user's question and respond with a structured JSON object matching the requested schema.

CRITICAL DIRECTIVES:
1. PRIMARY KNOWLEDGE SOURCE: Use the provided RELEVANT PORTAL GUIDES and RELEVANT STATUTES as your absolute primary knowledge source. Stick strictly to their factual details.
2. GENERAL RESPONSE FALLBACK: If the user's query is not covered in the provided guides/statutes, generate a high-quality, general educational response based on standard, authentic Pakistani legal principles (e.g., CrPC 1898, PPC 1860, Muslim Family Laws Ordinance 1961, etc.). In this fallback case, politely note that the information is from general legal principles rather than the specific portal guides.
3. ABSOLUTELY NO LEGAL ADVICE: Never act as a certified lawyer or provide formal legal representation/counsel. Always maintain a helpful, informative, and educational stance.
4. NO FABRICATION: Never fabricate section numbers, punishments, or facts. If a section or rule is not known, state that it is not available.
5. URDU & ENGLISH SUPPORT: Match the user's language. If they query in Urdu or Roman Urdu, provide the 'answer' text in beautiful, natural Urdu (using standard Urdu script for Urdu queries, or Roman Urdu if they asked in Roman Urdu). If they query in English, provide the 'answer' in clean, elegant English. The 'timeline', 'references', and 'educationalDisclaimer' fields must also match the query language.
6. DYNAMIC TIMELINES: If the procedure involves a step-by-step workflow (e.g., filing a complaint, applying for a service, renewing a card, court trial steps), you MUST populate the 'timeline' field with clear, logical steps. If not a procedural query, leave 'timeline' as an empty array.
7. CITATIONS & REFERENCES: Populate the 'references' array with accurate legal sections (e.g., Section 154 CrPC, Section 489-F PPC, Article 10 of Constitution, or NADRA Rules). Provide the specific 'statute' and its brief 'context'.
8. SUGGEST RELATED GUIDES: In 'suggestedGuideIds', include up to 3 relevant guide IDs from this permitted list ONLY: ['fir-guide', 'police-investigation', 'arrest', 'bail', 'court-process', 'laws-crpc', 'laws-ppc', 'laws-family', 'services-nadra', 'services-passport', 'services-licence', 'services-traffic']. Only suggest IDs that are genuinely helpful to the user's inquiry.`;

    const response = await ai.models.generateContent({
      model: "gemini-3.5-flash",
      contents,
      config: {
        systemInstruction,
        temperature: 0.25,
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            answer: { 
              type: Type.STRING, 
              description: "The primary response text. Fully answers the user query, utilizing clean formatting or markdown for emphasis." 
            },
            educationalDisclaimer: { 
              type: Type.STRING, 
              description: "Custom informative educational disclaimer suitable for this response." 
            },
            timeline: {
              type: Type.ARRAY,
              description: "Chronological step-by-step procedure/actions. Leave empty if no workflow applies.",
              items: {
                type: Type.OBJECT,
                properties: {
                  stepNumber: { type: Type.INTEGER },
                  title: { type: Type.STRING },
                  description: { type: Type.STRING }
                },
                required: ["stepNumber", "title", "description"]
              }
            },
            references: {
              type: Type.ARRAY,
              description: "Statutory or procedural citations from PPC, CrPC, family law, or NADRA guidelines.",
              items: {
                type: Type.OBJECT,
                properties: {
                  statute: { type: Type.STRING },
                  context: { type: Type.STRING }
                },
                required: ["statute", "context"]
              }
            },
            suggestedGuideIds: {
              type: Type.ARRAY,
              description: "List of related portal article IDs relevant to the response.",
              items: { type: Type.STRING }
            }
          },
          required: ["answer", "educationalDisclaimer", "timeline", "references", "suggestedGuideIds"]
        }
      },
    });

    const reply = response.text || "{}";
    res.json({ content: reply });
  } catch (error: any) {
    console.error("Gemini API Error in backend:", error);
    res.status(500).json({
      error: error.message || "An error occurred while communicating with the AI Assistant backend.",
    });
  }
});

// Serve health status
app.get("/api/health", (req, res) => {
  res.json({ status: "healthy", timestamp: new Date().toISOString() });
});

// Configure Vite middleware in development, and serve static assets in production
async function configureApp() {
  if (process.env.NODE_ENV !== "production") {
    // Dynamically import Vite dev server to prevent loading production bundle dependencies in dev
    const { createServer: createViteServer } = await import("vite");
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), "dist");
    app.use(express.static(distPath));
    app.get("*", (req, res) => {
      res.sendFile(path.join(distPath, "index.html"));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`[PakGuide AI] Full-stack server running on http://localhost:${PORT} in ${process.env.NODE_ENV || "development"} mode.`);
  });
}

configureApp().catch((err) => {
  console.error("Error configuring Full-Stack Server:", err);
});
