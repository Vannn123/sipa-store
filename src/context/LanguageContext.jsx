import { createContext, useContext, useState, useEffect } from "react";
import { translations } from "../data/translations";

const LanguageContext = createContext();
const STORAGE_KEY = "sipa_lang";

export function LanguageProvider({ children }) {
  const [lang, setLangState] = useState(() => {
    try {
      return localStorage.getItem(STORAGE_KEY) === "en" ? "en" : "id";
    } catch {
      return "id";
    }
  });

  // Always show the dedicated Welcome & Language Entry screen first when a user opens the link
  const [hasEntered, setHasEntered] = useState(false);
  const [showModal, setShowModal] = useState(true);

  const setLanguage = (selectedLang) => {
    const next = selectedLang === "en" ? "en" : "id";
    setLangState(next);
    try {
      localStorage.setItem(STORAGE_KEY, next);
    } catch {}
    setHasEntered(true);
    setShowModal(false);
  };

  const openModal = () => setShowModal(true);

  const closeModal = () => {
    // Allow closing only if user has already entered the storefront (reopened from navbar)
    if (hasEntered) {
      setShowModal(false);
    }
  };

  useEffect(() => {
    document.documentElement.lang = lang;
  }, [lang]);

  const t = (key) => translations[lang]?.[key] || translations.id?.[key] || key;

  return (
    <LanguageContext.Provider
      value={{
        lang,
        setLanguage,
        hasEntered,
        showModal,
        openModal,
        closeModal,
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
    throw new Error("useLanguage must be used within a LanguageProvider");
  }
  return context;
}
