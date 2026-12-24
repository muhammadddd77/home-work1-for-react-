"use client";

import i18n from "i18next";
import { useSyncExternalStore } from "react";
import ru from "./ru.json";

i18n.init({
  lng: "en",
  fallbackLng: false,
  keySeparator: false,
  nsSeparator: false,
  initAsync: false,
  resources: {
    en: { translation: {} },
    ru: { translation: ru },
  },
});

const subscribe = (update: () => void) => {
  i18n.on("languageChanged", update);
  return () => i18n.off("languageChanged", update);
};

export const changeLanguage = (next: string) => {
  i18n.changeLanguage(next);
  localStorage.setItem("language", next);
  document.documentElement.lang = next;
};

export const useLanguage = () =>
  useSyncExternalStore(
    subscribe,
    () => i18n.language,
    () => "en",
  );

export const Translated = ({ en, ru }: { en: React.ReactNode; ru: React.ReactNode }) => {
  return useLanguage() === "ru" ? ru : en;
};

const T = ({ children }: { children: string }) => {
  const lng = useLanguage();
  return i18n.t(children, { lng });
};

export default T;
