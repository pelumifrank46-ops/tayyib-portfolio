
"use client";

import { useEffect, useState } from "react";

export type Language = "FR" | "EN";

export function useLanguage() {
  const [language, setLanguageState] = useState<Language>("FR");

  useEffect(() => {
    const savedLanguage = window.localStorage.getItem("tayyib-language");

    if (savedLanguage === "FR" || savedLanguage === "EN") {
      setLanguageState(savedLanguage);
    }

    const syncLanguage = () => {
      const saved = window.localStorage.getItem("tayyib-language");

      if (saved === "FR" || saved === "EN") {
        setLanguageState(saved);
      }
    };

    window.addEventListener("language-change", syncLanguage);
    window.addEventListener("storage", syncLanguage);

    return () => {
      window.removeEventListener("language-change", syncLanguage);
      window.removeEventListener("storage", syncLanguage);
    };
  }, []);

  useEffect(() => {
    document.documentElement.lang =
      language === "FR" ? "fr" : "en";
  }, [language]);

  function setLanguage(nextLanguage: Language) {
    setLanguageState(nextLanguage);
    window.localStorage.setItem("tayyib-language", nextLanguage);
    window.dispatchEvent(new Event("language-change"));
  }

  return { language, setLanguage };
}
