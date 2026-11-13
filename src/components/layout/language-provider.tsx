
"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useSyncExternalStore,
  type ReactNode,
} from "react";

type Language = "en" | "tl";

type LanguageContextValue = {
  language: Language;
  setLanguage: (language: Language) => void;
  toggleLanguage: () => void;
  t: (english: string, tagalog: string) => string;
};

const STORAGE_KEY = "tapbayan-language";
const LANGUAGE_EVENT = "tapbayan-language-change";

const LanguageContext = createContext<
  LanguageContextValue | undefined
>(undefined);

let currentLanguage: Language = "en";

function getStoredLanguage(): Language {
  try {
    const savedLanguage =
      window.localStorage.getItem(STORAGE_KEY);

    if (savedLanguage === "en" || savedLanguage === "tl") {
      return savedLanguage;
    }

    return currentLanguage;
  } catch {
    return currentLanguage;
  }
}

function getServerLanguage(): Language {
  return "en";
}

function subscribeToLanguage(callback: () => void) {
  window.addEventListener(LANGUAGE_EVENT, callback);
  window.addEventListener("storage", callback);

  return () => {
    window.removeEventListener(LANGUAGE_EVENT, callback);
    window.removeEventListener("storage", callback);
  };
}

export function LanguageProvider({
  children,
}: {
  children: ReactNode;
}) {
  const language = useSyncExternalStore(
    subscribeToLanguage,
    getStoredLanguage,
    getServerLanguage
  );

  useEffect(() => {
    document.documentElement.lang = language;
  }, [language]);

  const setLanguage = useCallback(
    (nextLanguage: Language) => {
      currentLanguage = nextLanguage;

      try {
        window.localStorage.setItem(
          STORAGE_KEY,
          nextLanguage
        );
      } catch {
        // Language switching still works without storage.
      }

      document.documentElement.lang = nextLanguage;

      window.dispatchEvent(
        new Event(LANGUAGE_EVENT)
      );
    },
    []
  );

  const toggleLanguage = useCallback(() => {
    setLanguage(language === "en" ? "tl" : "en");
  }, [language, setLanguage]);

  const t = useCallback(
    (english: string, tagalog: string) => {
      return language === "tl" ? tagalog : english;
    },
    [language]
  );

  return (
    <LanguageContext.Provider
      value={{
        language,
        setLanguage,
        toggleLanguage,
        t,
      }}
    >
      {children}
    </LanguageContext.Provider>
  );
}

export function useLanguage() {
  const context = useContext(LanguageContext);

  if (!context) {
    throw new Error(
      "useLanguage must be used within LanguageProvider"
    );
  }

  return context;
}
