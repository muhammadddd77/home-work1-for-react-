"use client";

import { useEffect } from "react";
import { changeLanguage, useLanguage } from "./T";

const languages = ["en", "ru"];

const LanguageSwitcher = () => {
  const language = useLanguage();

  useEffect(() => {
    const saved = localStorage.getItem("language");

    if (saved) {
      changeLanguage(saved);
    }
  }, []);

  return (
    <div className="lang">
      <span className={`lang-thumb ${language === "ru" ? "translate-x-full" : ""}`} />
      {languages.map((item) => (
        <button key={item} onClick={() => changeLanguage(item)} aria-pressed={language === item} className={`lang-button ${language === item ? "text-ink" : "text-muted hover:text-paper"}`}>
          {item}
        </button>
      ))}
    </div>
  );
};

export default LanguageSwitcher;
