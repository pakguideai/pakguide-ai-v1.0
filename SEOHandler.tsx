import React, { useEffect } from "react";

interface SEOHandlerProps {
  tab: string;
  articleTitle?: string;
  articleDesc?: string;
  statuteTitle?: string;
  statuteDesc?: string;
  lang: "en" | "ur";
}

export default function SEOHandler({
  tab,
  articleTitle,
  articleDesc,
  statuteTitle,
  statuteDesc,
  lang,
}: SEOHandlerProps) {
  useEffect(() => {
    // 1. Calculate SEO title & description dynamically
    let title = "PakGuide AI | Pakistan Educational Legal & Procedural Portal";
    let description = "Understand First Information Reports (FIR), court trials, bails, NADRA CNICs, passport guidelines, and laws in simplified English and Urdu.";
    let pagePath = tab;

    if (articleTitle) {
      title = `${articleTitle} | PakGuide AI`;
      description = articleDesc || description;
      pagePath = `article/${articleTitle.toLowerCase().replace(/[^a-z0-9]+/g, "-")}`;
    } else if (statuteTitle) {
      title = `${statuteTitle} | Pakistan Penal Code | PakGuide AI`;
      description = statuteDesc || description;
      pagePath = `statute/${statuteTitle.toLowerCase().replace(/[^a-z0-9]+/g, "-")}`;
    } else {
      switch (tab) {
        case "police":
          title = "Police Procedures & Rights | PakGuide AI";
          description = "Learn about FIRs, police custody rules, arrest rights, physical remand regulations, and bails under CrPC 1898.";
          break;
        case "court":
          title = "Court Trial Systems & Hierarchies | PakGuide AI";
          description = "Detailed walkthroughs of Pakistan's Magistrate and Sessions courts, framing of charges, cross-examinations, and appeals.";
          break;
        case "laws":
          title = "Pakistan Penal Code & Family Laws | PakGuide AI";
          description = "Simplified guide to PPC 1860 (theft, dacoity, cheating, bounced cheques) and Muslim Family Laws (Nikahnama rights, divorce, child custody).";
          break;
        case "services":
          title = "Citizen Public Services Guides | PakGuide AI";
          description = "Checklists to acquire NADRA Smart CNICs, machine-readable passports, e-passports, driving licences (DLIMS), and motorway security.";
          break;
        case "ai":
          title = "Consult AI Legal Assistant | PakGuide AI";
          description = "Ask our interactive, secure Gemini-powered chatbot for contextual answers, templates, and procedures on Pakistan legal guidelines.";
          break;
        case "faq":
          title = "Frequently Asked Legal Questions | PakGuide AI";
          description = "Quick, cross-referenced answers regarding constitutional, civil, and criminal rights in Pakistan.";
          break;
        case "about":
          title = "About PakGuide AI Initiative";
          description = "Discover our mission, core values, and read our critical legal liability disclaimer regarding legal educational resources in Pakistan.";
          break;
        case "contact":
          title = "Legal Helplines & Feedback Support | PakGuide AI";
          description = "Submit queries and find official toll-free citizen helpline directories (Police, Motorway, Legal Aid) across Pakistan.";
          break;
        default:
          break;
      }
    }

    // Append language indicator
    title = `${title} (${lang === "en" ? "EN" : "UR"})`;

    // 2. Set DOM Title
    document.title = title;

    // 3. Set/Update Metas dynamically
    const updateMeta = (name: string, content: string, isProperty = false) => {
      const attribute = isProperty ? "property" : "name";
      let meta = document.querySelector(`meta[${attribute}="${name}"]`);
      if (!meta) {
        meta = document.createElement("meta");
        meta.setAttribute(attribute, name);
        document.head.appendChild(meta);
      }
      meta.setAttribute("content", content);
    };

    updateMeta("description", description);
    updateMeta("og:title", title, true);
    updateMeta("og:description", description, true);
    updateMeta("og:type", "website", true);
    updateMeta("og:url", `${window.location.origin}/#/${pagePath}`, true);
    updateMeta("og:image", `${window.location.origin}/logo_pwa.png`, true);
    updateMeta("twitter:card", "summary_large_image");
    updateMeta("twitter:title", title);
    updateMeta("twitter:description", description);

    // 4. Update Canonical Link
    let canonicalLink = document.querySelector('link[rel="canonical"]');
    if (!canonicalLink) {
      canonicalLink = document.createElement("link");
      canonicalLink.setAttribute("rel", "canonical");
      document.head.appendChild(canonicalLink);
    }
    canonicalLink.setAttribute("href", `${window.location.origin}/#/${pagePath}`);

    // 5. Ingest Schema.org JSON-LD Structured Data
    let schemaScript = document.getElementById("json-ld-structured-data");
    if (!schemaScript) {
      schemaScript = document.createElement("script");
      schemaScript.setAttribute("id", "json-ld-structured-data");
      schemaScript.setAttribute("type", "application/ld+json");
      document.head.appendChild(schemaScript);
    }

    const structuredData = {
      "@context": "https://schema.org",
      "@type": articleTitle || statuteTitle ? "TechArticle" : "WebSite",
      "name": title,
      "description": description,
      "url": `${window.location.origin}/#/${pagePath}`,
      "inLanguage": lang,
      "publisher": {
        "@type": "EducationalOrganization",
        "name": "PakGuide AI",
        "logo": {
          "@type": "ImageObject",
          "url": `${window.location.origin}/logo_pwa.png`
        }
      },
      ...(articleTitle || statuteTitle ? {
        "headline": articleTitle || statuteTitle,
        "about": "Law of Pakistan, Civil Administration, Public Safety Procedures",
        "educationalUse": "Citizen Awareness and Public Legal Literacy"
      } : {
        "potentialAction": {
          "@type": "SearchAction",
          "target": {
            "@type": "EntryPoint",
            "urlTemplate": `${window.location.origin}/#/search?q={search_term_string}`
          },
          "query-input": "required name=search_term_string"
        }
      })
    };

    schemaScript.innerHTML = JSON.stringify(structuredData);

    // 6. Simulated Google Analytics Page View Trigger
    if ((window as any).gtag) {
      (window as any).gtag("config", "G-XXXXXX-GA-PLACEHOLDER", {
        page_title: title,
        page_path: `/#/${pagePath}`,
      });
    } else {
      console.log(`[Google Analytics Placeholder] PageView logged: /#/${pagePath} - Title: ${title}`);
    }

  }, [tab, articleTitle, articleDesc, statuteTitle, statuteDesc, lang]);

  return null; // Side-effect handler component only
}
