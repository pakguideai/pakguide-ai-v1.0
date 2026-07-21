import React, { useState, useRef, useEffect } from "react";
import { MessageSquare, Send, Bot, User, Copy, Check, AlertCircle, Trash2, ArrowRight, Sparkles, Scale, FileText } from "lucide-react";
import { Language, translations } from "../data/translations";
import { guidesData } from "../data/guides";

interface Message {
  role: "user" | "model";
  content: string;
}

interface ChatAssistantProps {
  lang: Language;
}

const systemGreetings = {
  en: "Assalam-o-Alaikum! I am your **PakGuide AI Legal & Procedural Assistant**. \n\nI can help you understand police laws, FIR registrations, bails, court trials, NADRA updates, and other public procedures in Pakistan. \n\n*Please type a question below or choose one of the popular topics to begin.*",
  ur: "اسلام علیکم! میں آپ کا **پاک گائیڈ اے آئی قانونی اور طریقہ کار کا معاون** ہوں۔ \n\nمیں آپ کو پاکستان میں پولیس قوانین، ایف آئی آر کے اندراج، ضمانتوں، عدالتی ٹرائلز، نادرا کی تفصیلات اور دیگر عوامی طریقہ کار کو سمجھنے میں مدد کر سکتا ہوں۔ \n\n*براہ کرم نیچے ایک سوال لکھیں یا شروع کرنے کے لیے مقبول موضوعات میں سے کسی ایک کا انتخاب کریں۔*"
};

const suggestedQuestionsDict = {
  en: [
    "What are my rights if police arrest me without a warrant?",
    "How do I file an FIR and obtain a free copy?",
    "What is physical remand and its maximum duration?",
    "How can I apply for pre-arrest bail under Section 498?",
    "What is the difference between Talaq and Khula?",
    "How do I correct my date of birth on my NADRA CNIC?",
  ],
  ur: [
    "اگر پولیس مجھے بغیر وارنٹ کے گرفتار کرے تو میرے حقوق کیا ہیں؟",
    "میں ایف آئی آر کیسے درج کروں اور مفت کاپی کیسے حاصل کروں؟",
    "جسمانی ریمانڈ کیا ہے اور اس کا زیادہ سے زیادہ دورانیہ کتنا ہے؟",
    "میں دفعہ 498 کے تحت قبل از گرفتاری ضمانت کے لیے کیسے درخواست دے سکتا ہوں؟",
    "طلاق اور خلع میں کیا فرق ہے؟",
    "میں اپنے نادرا شناختی کارڈ پر اپنی تاریخ پیدائش کیسے درست کروں؟",
  ]
};

class ChatErrorBoundary extends React.Component<{ children: React.ReactNode; lang: Language }, { hasError: boolean }> {
  state = { hasError: false };

  static getDerivedStateFromError() {
    return { hasError: true };
  }

  componentDidCatch(error: any, errorInfo: any) {
    console.error("ChatAssistant Error Boundary caught an error:", error, errorInfo);
  }

  render() {
    if (this.state.hasError) {
      return (
        <div className="mx-auto max-w-4xl px-4 py-8 sm:px-6 text-center space-y-4" id="chat-boundary-error">
          <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-rose-50 dark:bg-rose-950/30 text-rose-600 dark:text-rose-400">
            <AlertCircle className="h-6 w-6" />
          </div>
          <div className="space-y-1">
            <h1 className="text-lg font-bold text-slate-900 dark:text-white">
              {this.props.lang === "en" ? "Service temporarily unavailable" : "سروس عارضی طور پر غیر دستیاب ہے"}
            </h1>
            <p className="text-xs text-slate-500 dark:text-slate-400">
              {this.props.lang === "en"
                ? "Service temporarily unavailable, please try again later."
                : "سروس عارضی طور پر غیر دستیاب ہے، براہ کرم کچھ دیر بعد دوبارہ کوشش کریں۔"}
            </p>
          </div>
        </div>
      );
    }
    return this.props.children;
  }
}

export default function ChatAssistant({ lang }: ChatAssistantProps) {
  return (
    <ChatErrorBoundary lang={lang}>
      <ChatAssistantContent lang={lang} />
    </ChatErrorBoundary>
  );
}

function ChatAssistantContent({ lang }: ChatAssistantProps) {
  const [messages, setMessages] = useState<Message[]>([]);
  const [inputValue, setInputValue] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [copiedIndex, setCopiedIndex] = useState<number | null>(null);
  const [errorText, setErrorText] = useState<string | null>(null);

  const messagesEndRef = useRef<HTMLDivElement>(null);

  // Initialize or sync first welcome message on language change if there's only 1 message
  useEffect(() => {
    if (messages.length <= 1) {
      setMessages([
        {
          role: "model",
          content: systemGreetings[lang],
        },
      ]);
    }
  }, [lang]);

  // Auto-scroll to latest message
  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, isLoading]);

  const suggestedQuestions = suggestedQuestionsDict[lang];

  // Resilient fetch wrapper with retry mechanism, timeouts, and structured error handling
  const resilientGeminiFetch = async (messagesPayload: Message[], retries = 2, delayMs = 1000): Promise<any> => {
    const controller = new AbortController();
    const timeoutId = setTimeout(() => controller.abort(), 25000); // 25 seconds timeout

    try {
      const response = await fetch("/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ messages: messagesPayload }),
        signal: controller.signal,
      });

      clearTimeout(timeoutId);

      if (!response.ok) {
        // If it's a transient server error (like 502, 503, 504) and we have retries left, wait and retry
        if ((response.status >= 500 && response.status <= 504) && retries > 0) {
          console.warn(`Transient server error ${response.status}. Retrying in ${delayMs}ms... (${retries} retries left)`);
          await new Promise((resolve) => setTimeout(resolve, delayMs));
          return resilientGeminiFetch(messagesPayload, retries - 1, delayMs * 1.5);
        }
        
        throw new Error(`server_status_${response.status}`);
      }

      const data = await response.json();
      if (data.error) {
        console.error("Backend returned error inside payload:", data.error);
        throw new Error("backend_payload_error");
      }

      return data;
    } catch (error: any) {
      clearTimeout(timeoutId);

      // Handle abort (timeout) error
      if (error.name === "AbortError") {
        throw new Error("request_timeout");
      }

      // If it's a generic network error (offline, CORS, network down) and we have retries left
      if (error.message === "Failed to fetch" && retries > 0) {
        console.warn(`Network fetch failed. Retrying in ${delayMs}ms... (${retries} retries left)`);
        await new Promise((resolve) => setTimeout(resolve, delayMs));
        return resilientGeminiFetch(messagesPayload, retries - 1, delayMs * 1.5);
      }

      throw error;
    }
  };

  const handleSendMessage = async (text: string) => {
    if (!text.trim() || isLoading) return;

    setErrorText(null);
    const userMessage: Message = { role: "user", content: text };
    setMessages((prev) => [...prev, userMessage]);
    setInputValue("");
    setIsLoading(true);

    try {
      const data = await resilientGeminiFetch([...messages, userMessage]);
      setMessages((prev) => [...prev, { role: "model", content: data.content }]);
    } catch (err: any) {
      console.error("Resilient ChatAssistant fetch failed:", err);
      
      const friendlyError = lang === "en"
        ? "Service temporarily unavailable, please try again later."
        : "سروس عارضی طور پر غیر دستیاب ہے، براہ کرم کچھ دیر بعد دوبارہ کوشش کریں۔";
      
      setErrorText(friendlyError);
    } finally {
      setIsLoading(false);
    }
  };

  const copyToClipboard = (text: string, index: number) => {
    navigator.clipboard.writeText(text);
    setCopiedIndex(index);
    setTimeout(() => setCopiedIndex(null), 2000);
  };

  const clearChat = () => {
    const confirmMsg = lang === "en"
      ? "Are you sure you want to clear your current conversation history?"
      : "کیا آپ واقعی اپنی موجودہ گفتگو کی ہسٹری صاف کرنا چاہتے ہیں؟";
    if (window.confirm(confirmMsg)) {
      setMessages([
        {
          role: "model",
          content: systemGreetings[lang],
        },
      ]);
      setErrorText(null);
    }
  };

  // Helper to parse potential JSON content in model replies robustly
  const parseMessageContent = (content: string) => {
    try {
      const trimmed = content.trim();
      
      // Try parsing directly first
      if (trimmed.startsWith("{") && trimmed.endsWith("}")) {
        const parsed = JSON.parse(trimmed);
        if (parsed && typeof parsed === "object" && (parsed.answer || parsed.educationalDisclaimer)) {
          return parsed;
        }
      }

      // Extract JSON block from markdown style ```json ... ``` or first '{' to last '}'
      const firstCurly = trimmed.indexOf("{");
      const lastCurly = trimmed.lastIndexOf("}");
      if (firstCurly !== -1 && lastCurly !== -1 && lastCurly > firstCurly) {
        const potentialJson = trimmed.substring(firstCurly, lastCurly + 1);
        const parsed = JSON.parse(potentialJson);
        if (parsed && typeof parsed === "object" && (parsed.answer || parsed.educationalDisclaimer)) {
          return parsed;
        }
      }
    } catch (e) {
      // Return null for non-JSON content
    }
    return null;
  };

  // Render a beautifully structured RAG Knowledge Assistant message
  const renderKnowledgeAssistantMessage = (parsed: any, index: number) => {
    const { answer, educationalDisclaimer, timeline, references, suggestedGuideIds } = parsed;

    return (
      <div className="space-y-5" id={`rag-response-${index}`}>
        {/* Main Answer Text */}
        <div className="text-slate-800 dark:text-slate-200 text-sm leading-relaxed whitespace-pre-wrap">
          {formatMessage(answer)}
        </div>

        {/* Step-by-Step Vertical Stepper Timeline */}
        {timeline && timeline.length > 0 && (
          <div className="mt-4 p-5 rounded-2xl bg-emerald-50/20 dark:bg-emerald-950/5 border border-emerald-100/50 dark:border-emerald-900/30 shadow-xs" id="timeline-stepper">
            <h4 className="text-xs font-bold uppercase tracking-wider text-emerald-700 dark:text-emerald-400 mb-5 flex items-center gap-1.5 border-b border-emerald-100/30 pb-2">
              <Sparkles className="h-4 w-4 shrink-0" />
              <span>{lang === "en" ? "Procedure Timeline" : "طریقہ کار کی ٹائم لائن"}</span>
            </h4>
            <div className="relative border-l-2 border-emerald-500/20 dark:border-emerald-500/10 ml-3.5 pl-6 space-y-6">
              {timeline.map((step: any, sIdx: number) => (
                <div key={sIdx} className="relative">
                  {/* Timeline Dot with Step Number */}
                  <span className="absolute -left-[37px] top-0 flex h-6 w-6 items-center justify-center rounded-full bg-emerald-600 dark:bg-emerald-500 text-xs font-bold text-white shadow-sm ring-4 ring-white dark:ring-slate-900">
                    {step.stepNumber || sIdx + 1}
                  </span>
                  <div className="bg-white/80 dark:bg-slate-900/40 border border-slate-100/80 dark:border-slate-800/40 rounded-xl p-3 shadow-2xs">
                    <h5 className="font-bold text-xs sm:text-sm text-slate-900 dark:text-white mb-1">
                      {step.title}
                    </h5>
                    <p className="text-xs text-slate-500 dark:text-slate-400 leading-relaxed">
                      {step.description}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Legal Citation Cards Grid */}
        {references && references.length > 0 && (
          <div className="mt-4 space-y-3" id="legal-references">
            <h4 className="text-xs font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400 flex items-center gap-1.5 pl-1">
              <Scale className="h-4 w-4 shrink-0 text-slate-400" />
              <span>{lang === "en" ? "Legal & Procedural References" : "قانونی اور طریقہ کار کے حوالے"}</span>
            </h4>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {references.map((ref: any, rIdx: number) => (
                <div key={rIdx} className="p-3.5 rounded-xl bg-slate-50 dark:bg-slate-850 border border-slate-150 dark:border-slate-800/80 hover:border-slate-300 dark:hover:border-slate-700 transition-colors shadow-2xs flex flex-col justify-between">
                  <div>
                    <span className="inline-flex items-center gap-1 text-[10px] font-bold text-emerald-700 dark:text-emerald-450 uppercase tracking-wider bg-emerald-50 dark:bg-emerald-950/40 px-2 py-0.5 rounded-md mb-2 border border-emerald-100/30">
                      <Scale className="h-3 w-3" />
                      {ref.statute}
                    </span>
                    <p className="text-xs text-slate-650 dark:text-slate-300 leading-relaxed">
                      {ref.context}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Warning-Style Information Box Educational Disclaimer */}
        {educationalDisclaimer && (
          <div className="p-4 rounded-xl bg-amber-500/10 dark:bg-amber-500/5 border border-amber-500/20 text-[11px] text-amber-800 dark:text-amber-300 leading-relaxed flex gap-3 shadow-2xs" id="disclaimer-infobox">
            <AlertCircle className="h-4.5 w-4.5 shrink-0 text-amber-600 dark:text-amber-500 mt-0.5" />
            <div className="space-y-1">
              <p className="font-bold text-xs text-amber-900 dark:text-amber-200">
                {lang === "en" ? "Educational Notice" : "تعلیمی نوٹس"}
              </p>
              <p>{educationalDisclaimer}</p>
            </div>
          </div>
        )}

        {/* Clickable Suggested Guides Cards */}
        {suggestedGuideIds && suggestedGuideIds.length > 0 && (
          <div className="pt-4 border-t border-slate-100 dark:border-slate-800/60" id="suggested-guides">
            <p className="text-[10px] font-bold text-slate-400 dark:text-slate-500 mb-3 uppercase tracking-wider pl-1">
              {lang === "en" ? "Suggested Portal Guides" : "تجویز کردہ پورٹل گائیڈز"}
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
              {suggestedGuideIds.map((id: string) => {
                const guide = guidesData.find(g => g.id === id);
                if (!guide) return null;
                return (
                  <a
                    key={id}
                    href={`#/article/${id}`}
                    className="group flex items-center justify-between p-3.5 bg-white hover:bg-slate-50 dark:bg-slate-800/40 dark:hover:bg-slate-800 border border-slate-200/50 dark:border-slate-800/80 hover:border-emerald-500/35 dark:hover:border-emerald-500/30 rounded-xl transition-all duration-200 shadow-2xs hover:shadow-xs"
                  >
                    <div className="flex items-center gap-2.5 min-w-0">
                      <div className="p-2 rounded-lg bg-emerald-50/50 dark:bg-slate-900 group-hover:bg-emerald-100/45 dark:group-hover:bg-emerald-950/20 text-emerald-700 dark:text-emerald-450 shrink-0 border border-emerald-100/10 transition-colors">
                        <FileText className="h-4 w-4" />
                      </div>
                      <div className="min-w-0">
                        <p className="text-xs font-bold text-slate-900 dark:text-white truncate group-hover:text-emerald-700 dark:group-hover:text-emerald-400 transition-colors">
                          {guide.title}
                        </p>
                        <p className="text-[10px] text-slate-400 dark:text-slate-500 truncate mt-0.5">
                          {guide.category}
                        </p>
                      </div>
                    </div>
                    <ArrowRight className="h-3.5 w-3.5 text-slate-400 group-hover:text-emerald-600 dark:group-hover:text-emerald-400 group-hover:translate-x-0.5 transition-all shrink-0 ml-2" />
                  </a>
                );
              })}
            </div>
          </div>
        )}
      </div>
    );
  };

  // Helper to render simple markdown-like formatting (bold, bullet points)
  const formatMessage = (text: string) => {
    return text.split("\n").map((line, idx) => {
      let content: React.ReactNode = line;

      // Handle bullet points
      if (line.trim().startsWith("* ") || line.trim().startsWith("- ")) {
        const itemText = line.trim().substring(2);
        content = (
          <li className="ml-4 list-disc pl-1 mb-1 text-slate-800 dark:text-slate-200">
            {parseBold(itemText)}
          </li>
        );
      } else {
        content = <p className="mb-2.5 leading-relaxed text-slate-850 dark:text-slate-200">{parseBold(line)}</p>;
      }

      return <React.Fragment key={idx}>{content}</React.Fragment>;
    });
  };

  const parseBold = (text: string) => {
    const parts = text.split(/\*\*(.*?)\*\*/g);
    return parts.map((part, i) => {
      if (i % 2 === 1) {
        return <strong key={i} className="font-semibold text-slate-900 dark:text-white">{part}</strong>;
      }
      return part;
    });
  };

  return (
    <div className="mx-auto max-w-4xl px-4 py-8 sm:px-6" id="ai-assistant-page">
      
      {/* Title */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6 border-b border-slate-100 dark:border-slate-800 pb-5">
        <div className="flex items-center gap-3">
          <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-emerald-600/10 text-emerald-600 dark:bg-emerald-500/20 dark:text-emerald-400">
            <MessageSquare className="h-6 w-6" />
          </div>
          <div>
            <h1 className="text-2xl font-bold tracking-tight text-slate-900 dark:text-white">
              {lang === "en" ? "AI Legal & Civic Assistant" : "اے آئی قانونی اور شہری مددگار"}
            </h1>
            <p className="text-xs text-slate-500 dark:text-slate-400">
              {lang === "en" 
                ? "Instant responses about Pakistani legal provisions, police rules, and government workflows."
                : "پاکستانی قانونی دفعات، پولیس قوانین اور سرکاری طریقہ کار کے بارے میں فوری جوابات۔"}
            </p>
          </div>
        </div>

        {/* Clear Chat Button */}
        {messages.length > 1 && (
          <button
            onClick={clearChat}
            id="btn-clear-chat"
            className="flex items-center gap-1.5 self-start sm:self-center text-xs font-semibold text-rose-600 dark:text-rose-400 hover:bg-rose-50 dark:hover:bg-rose-950/20 px-3 py-1.5 rounded-lg border border-rose-200/40 dark:border-rose-900/40 transition-colors"
          >
            <Trash2 className="h-3.5 w-3.5" />
            {lang === "en" ? "Clear History" : "ہسٹری صاف کریں"}
          </button>
        )}
      </div>

      {/* Main Educational Disclaimer Alert */}
      <div className="p-3.5 rounded-xl bg-amber-50/60 dark:bg-amber-950/20 border border-amber-200/50 dark:border-amber-900/30 text-amber-850 dark:text-amber-300 text-xs leading-relaxed mb-6 flex gap-2.5" id="chat-alert-disclaimer">
        <AlertCircle className="h-5 w-5 shrink-0 text-amber-600 dark:text-amber-500" />
        <div>
          <span className="font-bold">
            {lang === "en" ? "Educational Advisor Only:" : "صرف تعلیمی رہنمائی:"}
          </span>{" "}
          {lang === "en" 
            ? "This assistant provides automated explanations based on standard Pakistani codes (CrPC, PPC). It is NOT a substitute for formal legal consultation or certified lawyers. Answers are compiled for citizen awareness."
            : "یہ اسسٹنٹ معیاری پاکستانی ضوابط (CrPC، PPC) کی بنیاد پر خودکار وضاحتی جوابات فراہم کرتا ہے۔ یہ رسمی قانونی مشاورت یا لائسنس یافتہ وکلاء کا متبادل نہیں ہے۔ جوابات شہریوں کی آگاہی کے لیے مرتب کیے گئے ہیں۔"}
        </div>
      </div>

      {/* Chat Container */}
      <div className="flex flex-col rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 shadow-sm overflow-hidden min-h-[500px]" id="chat-frame">
        
        {/* Messages List Area */}
        <div className="flex-1 overflow-y-auto p-4 sm:p-6 space-y-6 max-h-[550px] min-h-[400px]">
          {messages.map((msg, index) => {
            const isUser = msg.role === "user";
            return (
              <div
                key={index}
                className={`flex gap-4 ${isUser ? "justify-end" : "justify-start"}`}
                id={`chat-msg-${index}`}
              >
                {/* Bot Icon */}
                {!isUser && (
                  <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-emerald-600 text-white shadow-sm dark:bg-emerald-500">
                    <Bot className="h-4.5 w-4.5" />
                  </div>
                )}

                {/* Message Bubble */}
                <div className="relative group max-w-[85%]">
                  <div
                    className={`px-4.5 py-3 rounded-2xl text-sm leading-relaxed ${
                      isUser
                        ? "bg-emerald-600 text-white rounded-tr-none"
                        : "bg-slate-50 dark:bg-slate-800/60 text-slate-800 dark:text-slate-200 rounded-tl-none border border-slate-100 dark:border-slate-800/40"
                    }`}
                  >
                    {isUser ? (
                      <p className="whitespace-pre-wrap">{msg.content}</p>
                    ) : (
                      (() => {
                        const parsed = parseMessageContent(msg.content);
                        return parsed ? renderKnowledgeAssistantMessage(parsed, index) : formatMessage(msg.content);
                      })()
                    )}
                  </div>

                  {/* Copy Response Button (Only for Bot and if not empty) */}
                  {!isUser && (
                    <button
                      onClick={() => {
                        const parsed = parseMessageContent(msg.content);
                        copyToClipboard(parsed ? parsed.answer : msg.content, index);
                      }}
                      className="absolute right-2 -bottom-7 opacity-0 group-hover:opacity-100 transition-opacity bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 hover:bg-slate-50 dark:hover:bg-slate-700 p-1 rounded-md shadow-sm text-slate-500 dark:text-slate-400 flex items-center gap-1 text-[10px] font-medium"
                      title="Copy response"
                    >
                      {copiedIndex === index ? (
                        <>
                          <Check className="h-3 w-3 text-emerald-600" />
                          <span>Copied!</span>
                        </>
                      ) : (
                        <>
                          <Copy className="h-3 w-3" />
                          <span>Copy</span>
                        </>
                      )}
                    </button>
                  )}
                </div>

                {/* User Icon */}
                {isUser && (
                  <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-slate-100 text-slate-600 dark:bg-slate-800 dark:text-slate-350">
                    <User className="h-4.5 w-4.5" />
                  </div>
                )}
              </div>
            );
          })}

          {/* Typing Animation */}
          {isLoading && (
            <div className="flex gap-4 justify-start" id="chat-loading-typing">
              <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-emerald-600 text-white dark:bg-emerald-500">
                <Bot className="h-4.5 w-4.5" />
              </div>
              <div className="bg-slate-50 dark:bg-slate-800/60 border border-slate-100 dark:border-slate-800/40 px-5 py-3 rounded-2xl rounded-tl-none flex items-center gap-1.5 shadow-sm">
                <div className="h-2 w-2 rounded-full bg-slate-400 dark:bg-slate-500 animate-bounce" style={{ animationDelay: "0ms" }}></div>
                <div className="h-2 w-2 rounded-full bg-slate-400 dark:bg-slate-500 animate-bounce" style={{ animationDelay: "150ms" }}></div>
                <div className="h-2 w-2 rounded-full bg-slate-400 dark:bg-slate-500 animate-bounce" style={{ animationDelay: "300ms" }}></div>
              </div>
            </div>
          )}

          {/* Error Message Box */}
          {errorText && (
            <div className="p-4 rounded-xl border border-rose-200 bg-rose-50/50 dark:border-rose-950/40 dark:bg-rose-950/20 text-rose-800 dark:text-rose-300 text-sm flex gap-3" id="chat-error-msg">
              <AlertCircle className="h-5 w-5 shrink-0 text-rose-600 mt-0.5" />
              <div>
                <span className="font-semibold block">
                  {lang === "en" ? "Response Failed" : "جواب دینے میں ناکامی"}
                </span>
                <p className="text-xs mt-1">{errorText}</p>
                <button 
                  onClick={() => handleSendMessage(messages[messages.length - 1].content)}
                  className="text-xs font-semibold underline text-rose-700 dark:text-rose-400 mt-2 block hover:text-rose-900"
                >
                  {lang === "en" ? "Retry request" : "دوبارہ کوشش کریں"}
                </button>
              </div>
            </div>
          )}

          {/* Scroll Target */}
          <div ref={messagesEndRef} />
        </div>

        {/* Input Form area */}
        <form
          onSubmit={(e) => {
            e.preventDefault();
            handleSendMessage(inputValue);
          }}
          className="border-t border-slate-150 dark:border-slate-800 p-4 bg-slate-50/50 dark:bg-slate-900/50"
          id="chat-input-form"
        >
          <div className="relative flex items-center">
            <input
              type="text"
              value={inputValue}
              onChange={(e) => setInputValue(e.target.value)}
              placeholder={lang === "en" ? "Ask me something, e.g., 'What is Section 154?'..." : "مجھ سے کچھ پوچھیں، جیسے 'دفعہ 154 کیا ہے؟'..."}
              disabled={isLoading}
              className="w-full pr-12 pl-4 py-3 bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl text-sm text-slate-900 dark:text-white placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-emerald-500/35 focus:border-emerald-500 disabled:opacity-60 transition-all shadow-sm"
              id="chat-input-field"
            />
            <button
              type="submit"
              disabled={isLoading || !inputValue.trim()}
              className="absolute right-2 p-2 rounded-lg bg-emerald-600 hover:bg-emerald-700 disabled:bg-slate-300 dark:disabled:bg-slate-800 disabled:text-slate-450 text-white transition-colors"
              id="btn-chat-send"
            >
              <Send className="h-4 w-4" />
            </button>
          </div>
        </form>
      </div>

      {/* Suggested Questions Grid */}
      <div className="mt-8" id="chat-suggestions-container">
        <h3 className="text-sm font-semibold text-slate-700 dark:text-slate-300 mb-3">
          {lang === "en" ? "Popular Inquiries (Click to Ask)" : "مقبول سوالات (پوچھنے کے لیے کلک کریں)"}
        </h3>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
          {suggestedQuestions.map((q, idx) => (
            <button
              key={idx}
              id={`chat-suggestion-${idx}`}
              onClick={() => handleSendMessage(q)}
              disabled={isLoading}
              className="flex items-center justify-between text-left p-3 rounded-xl border border-slate-150 dark:border-slate-800/80 bg-white dark:bg-slate-850 hover:bg-emerald-50 dark:hover:bg-emerald-950/20 hover:border-emerald-200 dark:hover:border-emerald-900/30 text-xs text-slate-650 dark:text-slate-300 transition-all font-medium disabled:opacity-65"
            >
              <span className="pr-2">{q}</span>
              <ArrowRight className="h-3.5 w-3.5 text-slate-400 shrink-0" />
            </button>
          ))}
        </div>
      </div>

    </div>
  );
}
