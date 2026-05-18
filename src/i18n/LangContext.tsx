import { createContext, useContext, useState } from "react";
import { translations } from "./translations";
import type { Lang, T } from "./translations";

interface LangContextValue {
  lang:    Lang;
  setLang: (l: Lang) => void;
  t:       T;
}

const LangContext = createContext<LangContextValue>({
  lang:    "pt",
  setLang: () => {},
  t:       translations.pt,
});

export function LangProvider({ children }: { children: React.ReactNode }) {
  const [lang, setLang] = useState<Lang>("pt");
  return (
    <LangContext.Provider value={{ lang, setLang, t: translations[lang] }}>
      {children}
    </LangContext.Provider>
  );
}

export function useLang() {
  return useContext(LangContext);
}
