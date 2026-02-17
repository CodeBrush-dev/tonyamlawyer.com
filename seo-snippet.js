// Single-file SEO snippet (CONFIG + META_DATA + LD_DATA + runtime)

(function () {
  "use strict";


  const CONFIG = {
    baseUrlFallback: "https://www.tonyamlawyer.com",
    googleSiteVerification: ""
  };

  // === DATA (from your previous meta-tags.js) ===
  const META_DATA = {"meta_tags_list":[{"page_url":"https://www.tonyamlawyer.com/","title_tag":"EMDR Therapy Champaign & PTSD Treatment | Tonya M. Lawyer","meta_description":"Certified EMDR Therapist and Licensed Clinical Counselor in Champaign offering EMDR Intensives, trauma counseling, and emotional healing for lasting personal growth."},{"page_url":"https://www.tonyamlawyer.com/about-tonya","title_tag":"Licensed Clinical Counselor & EMDR Therapy | Tonya Lawyer","meta_description":"Licensed Clinical Professional Counselor and Certified EMDR Therapist in Champaign specializing in trauma-informed care, PTSD treatment, and deep emotional healing."},{"page_url":"https://www.tonyamlawyer.com/what-is-emdr","title_tag":"Certified EMDR Therapist & PTSD Treatment | Tonya Lawyer","meta_description":"Learn how EMDR Therapy in Champaign supports trauma counseling, PTSD treatment, and emotional healing with a Certified EMDR Therapist focused on personal growth."},{"page_url":"https://www.tonyamlawyer.com/emdr-intensives","title_tag":"EMDR Intensives Champaign & Trauma Counseling | Tonya","meta_description":"Focused EMDR Intensives in Champaign for rapid trauma counseling, PTSD treatment, and emotional healing with a Certified EMDR Therapist and Licensed Clinical Counselor."},{"page_url":"https://www.tonyamlawyer.com/research","title_tag":"PTSD Treatment & EMDR Therapy Research | Tonya Lawyer","meta_description":"Explore EMDR Therapy research for PTSD treatment and trauma-informed care in Champaign. Learn why EMDR is preferred for emotional healing and mental health services."},{"page_url":"https://www.tonyamlawyer.com/packages","title_tag":"EMDR Intensives Champaign Packages | Tonya M. Lawyer","meta_description":"Choose EMDR Intensive packages in Champaign with a Certified EMDR Therapist for trauma counseling, PTSD treatment, and rapid emotional healing and personal growth."},{"page_url":"https://www.tonyamlawyer.com/testimonials-1","title_tag":"EMDR Therapy & Trauma Counseling Results | Tonya Lawyer","meta_description":"Client testimonials on EMDR Therapy, trauma counseling, and PTSD treatment in Champaign highlighting emotional healing, personal growth, and lasting mental health gains."},{"page_url":"https://www.tonyamlawyer.com/faq","title_tag":"EMDR Intensives Champaign FAQ | Tonya M. Lawyer","meta_description":"Get answers about EMDR Intensives in Champaign, including trauma counseling fit, PTSD treatment expectations, and trauma-informed care with a Certified EMDR Therapist."},{"page_url":"https://www.tonyamlawyer.com/contact-8","title_tag":"EMDR Therapy Champaign Contact | Tonya M. Lawyer","meta_description":"Contact a Certified EMDR Therapist and Licensed Clinical Counselor in Champaign for EMDR Intensives, trauma counseling, PTSD treatment, and emotional healing services."}],"keywords":["EMDR Therapy Champaign","Trauma Counseling Champaign","Certified EMDR Therapist","EMDR Intensives Champaign","Licensed Clinical Counselor","Emotional Healing Champaign","PTSD Treatment Champaign","Mental Health Services Champaign","Personal Growth Champaign","Trauma-informed Care Champaign"]};

  // === DATA (from your previous LD.js) ===
  const LD_DATA = {
  "@context": "https://schema.org",
  "@type": "LocalBusiness",
  "@id": "https://www.tonyamlawyer.com/#localbusiness",
  "name": "Tonya M. Lawyer EMDR Intensives",
  "url": "https://www.tonyamlawyer.com/",
  "description": "Certified EMDR Therapist and Licensed Clinical Professional Counselor in Champaign, IL, offering EMDR intensives, trauma-focused counseling, and a free 30-minute consultation to determine if EMDR intensives are right for you.",
  "image": [
    "https://static.wixstatic.com/media/383a72_86937f57b83d4e01bbdcd361e178fd50~mv2.jpg/v1/fill/w_122,h_183,al_c,q_80,usm_0.66_1.00_0.01,blur_2,enc_avif,quality_auto/383a72_86937f57b83d4e01bbdcd361e178fd50~mv2.jpg",
    "https://static.wixstatic.com/media/383a72_8669bcf67290436f90f94725acde34ef%7Emv2.png/v1/fill/w_180%2Ch_180%2Clg_1%2Cusm_0.66_1.00_0.01/383a72_8669bcf67290436f90f94725acde34ef%7Emv2.png"
  ],
  "logo": "https://static.wixstatic.com/media/383a72_8669bcf67290436f90f94725acde34ef%7Emv2.png/v1/fill/w_180%2Ch_180%2Clg_1%2Cusm_0.66_1.00_0.01/383a72_8669bcf67290436f90f94725acde34ef%7Emv2.png",
  "telephone": "+1-217-766-8557",
  "email": "tonya@tonyamlawyer.com",
  "address": {
    "@type": "PostalAddress",
    "streetAddress": "2917 Crossing Court, Ste. B1",
    "addressLocality": "Champaign",
    "addressRegion": "IL",
    "postalCode": "61822",
    "addressCountry": "US"
  },
  "geo": {
    "@type": "GeoCoordinates",
    "latitude": 40.092,
    "longitude": -88.292
  },
  "areaServed": {
    "@type": "City",
    "name": "Champaign"
  },
  "priceRange": "$$",
  "openingHoursSpecification": [
    {
      "@type": "OpeningHoursSpecification",
      "dayOfWeek": [
        "Monday",
        "Tuesday",
        "Wednesday"
      ],
      "opens": "07:30",
      "closes": "17:00"
    },
    {
      "@type": "OpeningHoursSpecification",
      "dayOfWeek": "Thursday",
      "opens": "07:30",
      "closes": "14:00"
    }
  ],
  "founder": {
    "@type": "Person",
    "name": "Tonya M. Lawyer",
    "jobTitle": "Certified EMDR Therapist, Licensed Clinical Professional Counselor",
    "description": "Certified EMDR Therapist and Licensed Clinical Professional Counselor with over 30 years of experience helping adults heal from trauma using EMDR and trauma-informed counseling.",
    "image": "https://static.wixstatic.com/media/383a72_86937f57b83d4e01bbdcd361e178fd50~mv2.jpg/v1/fill/w_122,h_183,al_c,q_80,usm_0.66_1.00_0.01,blur_2,enc_avif,quality_auto/383a72_86937f57b83d4e01bbdcd361e178fd50~mv2.jpg",
    "url": "https://www.tonyamlawyer.com/about-tonya"
  },
  "sameAs": [
    "https://www.facebook.com",
    "https://www.linkedin.com",
    "https://www.instagram.com"
  ],
  "hasOfferCatalog": {
    "@type": "OfferCatalog",
    "name": "EMDR Intensive Packages",
    "itemListElement": [
      {
        "@type": "Offer",
        "name": "30 Minute Consultation",
        "description": "Free 30 minute consultation via telehealth platform or in-person to assess eligibility for an EMDR Intensive and answer questions.",
        "price": "0",
        "priceCurrency": "USD"
      },
      {
        "@type": "Offer",
        "name": "Half Day - EMDR Intensive",
        "description": "8 hour EMDR intensive program including 7 face-to-face hours, 90 minute treatment planning, personalized treatment workbook, 4 hours resourcing and reprocessing targets, and 90 minute debriefing and reflection. Weekend availability. Insurance not accepted.",
        "price": "1900",
        "priceCurrency": "USD"
      },
      {
        "@type": "Offer",
        "name": "Full Day - EMDR Intensive",
        "description": "10 hour EMDR intensive program including 9 face-to-face hours, 90 minute treatment planning, personalized treatment workbook, 6 hours resourcing and reprocessing targets, and 90 minute debriefing and reflection. Weekend availability. Insurance not accepted.",
        "price": "2375",
        "priceCurrency": "USD"
      },
      {
        "@type": "Offer",
        "name": "2 Day - EMDR Intensive",
        "description": "14 hour EMDR intensive program over 2 days including 13 face-to-face hours, 90 minute treatment planning, personalized treatment workbook, 10 hours resourcing and reprocessing targets, and 90 minute debriefing and reflection. Weekend availability. Insurance not accepted.",
        "price": "3325",
        "priceCurrency": "USD"
      }
    ]
  },
  "makesOffer": [
    {
      "@type": "Service",
      "name": "EMDR Intensives",
      "description": "Specialized, highly concentrated EMDR therapy sessions (4-10 hours) designed to shorten the healing process for individuals experiencing trauma or psychological stress, including PTSD, C/PTSD, anxiety, depression and other emotional disorders.",
      "provider": {
        "@id": "https://www.tonyamlawyer.com/#localbusiness"
      }
    },
    {
      "@type": "Service",
      "name": "Individual Trauma-Focused Counseling",
      "description": "Weekly trauma-informed counseling for adults, incorporating EMDR and other modalities to heal from trauma, anxiety, depression, and addictions.",
      "provider": {
        "@id": "https://www.tonyamlawyer.com/#localbusiness"
      }
    },
    {
      "@type": "Service",
      "name": "Free 30 Minute EMDR Intensive Consultation",
      "description": "A free, structured 30 minute consultation to determine if an EMDR Intensive is a good fit and to answer questions about the process.",
      "provider": {
        "@id": "https://www.tonyamlawyer.com/#localbusiness"
      }
    }
  ]
};

  /* ===== Helpers ===== */
  function clamp(str, max) {
    if (typeof str !== "string") str = String(str ?? "");
    return str.length <= max ? str : str.slice(0, Math.max(0, max - 1)) + "…";
  }

  function stripTrailingSlash(p) {
    if (!p) return "/";
    return p.length > 1 && p.endsWith("/") ? p.slice(0, -1) : p;
  }

  function normalizePathFromUrl(url) {
    try {
      const u = new URL(url);
      return stripTrailingSlash(u.pathname || "/");
    } catch {
      const m = String(url || "").match(/^https?:\/\/[^/]+(\/[^?#]*)?/i);
      return stripTrailingSlash((m && m[1]) || "/");
    }
  }

  function removeLangPrefix(pathname) {
    const m = String(pathname || "/").match(
      /^\/([a-z]{2}(?:-[A-Z]{2})?)(?=\/|$)(.*)$/
    );
    if (!m) return pathname || "/";
    const rest = stripTrailingSlash(m[2] || "/");
    return rest || "/";
  }

  function currentPagePath() {
    const path = window.location.pathname || "/";
    return stripTrailingSlash(path || "/");
  }

  function currentKeyCandidates() {
    const path = currentPagePath();
    const origin = (window.location.origin || "").replace(/\/$/, "");
    const full = origin + path;

    if (path === "/") {
      return [full, "/"];
    }

    const noLang = removeLangPrefix(path);
    return [full, path, stripTrailingSlash(path), noLang, stripTrailingSlash(noLang)];
  }

  function buildIndex(metaJson) {
    const list = (metaJson && metaJson.meta_tags_list) || [];
    const index = {};
    for (const item of list) {
      const path = normalizePathFromUrl(item.page_url);
      let origin = "";
      try {
        origin = new URL(item.page_url).origin;
      } catch {
        origin = "";
      }
      const full = origin ? origin.replace(/\/$/, "") + path : "";

      const entry = {
        title: item.title_tag || "",
        description: item.meta_description || "",
      };

      index[path] = entry;
      index[stripTrailingSlash(path)] = entry;
      if (full) index[full] = entry;
    }
    return index;
  }

  function _stripQuotes(s) {
    return String(s ?? "")
      .replace(/["'“”‘’„«»]/g, "")
      .replace(/\s+/g, " ")
      .replace(/^[\s\-–—·,;:]+|[\s\-–—·,;:]+$/g, "")
      .trim();
  }

  function normalizeKeywordsList(input, opts) {
    const { maxKeywords = 20 } = opts || {};
    if (input == null) return [];
    let items = Array.isArray(input)
      ? input.slice()
      : typeof input === "string"
      ? input.split(",")
      : [];
    const seen = new Set();
    return items
      .map(_stripQuotes)
      .filter((s) => s && s.length >= 2)
      .filter((s) => {
        const k = s.toLowerCase();
        if (seen.has(k)) return false;
        seen.add(k);
        return true;
      })
      .slice(0, maxKeywords);
  }

  function normalizeKeywords(input, opts) {
    const { maxKeywords = 20, maxLength = 280 } = opts || {};
    const list = normalizeKeywordsList(input, { maxKeywords });
    const content = list.join(", ");
    return content.length > maxLength ? content.slice(0, maxLength) : content;
  }

  function applyAltFallbacks(keywordsPool) {
    if (!Array.isArray(keywordsPool) || keywordsPool.length === 0) return;
    try {
      const images = Array.from(document.querySelectorAll("img"));
      let i = 0;
      images.forEach((img) => {
        const curAlt = (img.getAttribute("alt") || "").trim().toLowerCase();
        const shouldReplace =
          !curAlt ||
          curAlt.endsWith(".jpg") ||
          curAlt.endsWith(".png") ||
          curAlt === "image" ||
          curAlt === "img";
        if (shouldReplace) {
          img.setAttribute("alt", keywordsPool[i % keywordsPool.length]);
          i++;
        }
      });
    } catch {
      /* ignore */
    }
  }

  function optimizeImages() {
    try {
      const images = Array.from(document.querySelectorAll("img"));
      if ("IntersectionObserver" in window) {
        const io = new IntersectionObserver((entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              const img = entry.target;
              io.unobserve(img);
              // hook for tracking / lazy work if needed
            }
          });
        });
        images.forEach((img, index) => {
          if (index > 0) io.observe(img);
        });
      }
    } catch (err) {
      console.error("Image optimization error:", err);
    }
  }

  function upsertMeta(nameOrProperty, content, useProperty) {
    const selector = useProperty
      ? `meta[property="${nameOrProperty}"]`
      : `meta[name="${nameOrProperty}"]`;
    let el = document.head.querySelector(selector);
    if (!el) {
      el = document.createElement("meta");
      if (useProperty) el.setAttribute("property", nameOrProperty);
      else el.setAttribute("name", nameOrProperty);
      document.head.appendChild(el);
    }
    el.setAttribute("content", content);
  }

  function upsertLink(rel, href) {
    let link = document.head.querySelector(`link[rel="${rel}"]`);
    if (!link) {
      link = document.createElement("link");
      link.setAttribute("rel", rel);
      document.head.appendChild(link);
    }
    link.setAttribute("href", href);
  }

  function injectJsonLd(ldObject) {
    if (!ldObject) return;
    try {
      const existing = Array.from(
        document.head.querySelectorAll('script[type="application/ld+json"]')
      );
      existing.forEach((el) => {
        el.parentNode.removeChild(el);
      });

      const script = document.createElement("script");
      script.type = "application/ld+json";
      script.textContent = JSON.stringify(ldObject);
      document.head.appendChild(script);
    } catch (err) {
      console.error("Error injecting JSON-LD:", err);
    }
  }

  function applyJsonLd() {
    injectJsonLd(LD_DATA);
  }

  function applySeoFromJson() {
    try {
      const metaJson = META_DATA;
      const index = buildIndex(metaJson);

      const path = currentPagePath();
      const isHome = path === "/";

      const fallbackBase =
        (CONFIG && CONFIG.baseUrlFallback) ? CONFIG.baseUrlFallback : "";
      const baseUrl = (window.location.origin || fallbackBase).replace(/\/$/, "");
      const canonicalUrl = baseUrl + path;

      const keys = currentKeyCandidates();
      let entry = null;
      for (const k of keys) {
        if (index[k]) {
          entry = index[k];
          break;
        }
      }

      if (!entry) {
        return normalizeKeywordsList(metaJson.keywords, { maxKeywords: 25 });
      }

      const title = clamp(entry.title, 60);
      const desc = clamp(entry.description, 185);

      document.title = title;

      const metaList = [
        { type: "name", key: "description", content: desc },
        { type: "property", key: "og:url", content: canonicalUrl },
        { type: "name", key: "resource-hints", content: "preload" },
        { type: "name", key: "format-detection", content: "telephone=yes" },
        { type: "name", key: "mobile-web-app-capable", content: "yes" },
        { type: "name", key: "apple-mobile-web-app-capable", content: "yes" },
      ];

      // opcjonalnie dodaj google-site-verification, jeśli jest w CONFIG
      if (CONFIG && CONFIG.googleSiteVerification) {
        metaList.push({
          type: "name",
          key: "google-site-verification",
          content: CONFIG.googleSiteVerification
        });
      }

      if (isHome && metaJson && metaJson.keywords) {
        const kwContent = normalizeKeywords(metaJson.keywords, {
          maxKeywords: 25,
          maxLength: 512,
        });
        if (kwContent) {
          metaList.push({ type: "name", key: "keywords", content: kwContent });
        }
      }

      metaList.forEach((m) => {
        upsertMeta(m.key, m.content, m.type === "property");
      });

      upsertLink("canonical", canonicalUrl);

      return normalizeKeywordsList(metaJson.keywords, { maxKeywords: 25 });
    } catch (err) {
      console.error("Error meta settings:", err);
      return [];
    }
  }

  function initSnippetSEO() {
    const keywordsPool = applySeoFromJson();
    const path = currentPagePath();
    if (path === "/") {
      applyJsonLd();
    }
    optimizeImages();
    applyAltFallbacks(keywordsPool);
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", initSnippetSEO);
  } else {
    initSnippetSEO();
  }
})();
