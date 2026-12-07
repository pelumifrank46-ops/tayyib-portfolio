"use client";

import { useEffect, useSyncExternalStore } from "react";

export type Language = "FR" | "EN";

const STORAGE_KEY = "tayyib-language";

function getLanguage(): Language {
  const saved = window.localStorage.getItem(STORAGE_KEY);
  return saved === "EN" ? "EN" : "FR";
}

function getServerLanguage(): Language {
  return "FR";
}

function subscribe(callback: () => void) {
  window.addEventListener("storage", callback);
  window.addEventListener("language-change", callback);

  return () => {
    window.removeEventListener("storage", callback);
    window.removeEventListener("language-change", callback);
  };
}

export function useLanguage() {
  const language = useSyncExternalStore(
    subscribe,
    getLanguage,
    getServerLanguage
  );

  useEffect(() => {
    document.documentElement.lang = language === "FR" ? "fr" : "en";
  }, [language]);

  function setLanguage(nextLanguage: Language) {
    window.localStorage.setItem(STORAGE_KEY, nextLanguage);
    window.dispatchEvent(new Event("language-change"));
  }

  return { language, setLanguage };
}