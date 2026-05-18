import { useLang } from "./LangContext";
import type { Lang } from "./translations";

const LANGS: { code: Lang; label: string }[] = [
  { code: "pt", label: "PT" },
  { code: "es", label: "ES" },
];

export function LangSwitcher() {
  const { lang, setLang } = useLang();

  return (
    <div className="flex gap-1 rounded-full p-1" style={{ background: "rgba(255,255,255,0.07)", border: "1px solid rgba(255,255,255,0.10)" }}>
      {LANGS.map(({ code, label }) => (
        <button
          key={code}
          onClick={() => setLang(code)}
          aria-pressed={lang === code}
          className="font-gaming text-xs rounded-full px-3 cursor-pointer transition-all duration-200"
          style={{
            minHeight: "32px",
            minWidth:  "44px",
            background:  lang === code ? "rgba(124,58,237,0.7)"  : "transparent",
            color:       lang === code ? "#ffffff"                : "rgba(255,255,255,0.45)",
            boxShadow:   lang === code ? "0 0 12px rgba(124,58,237,0.5)" : "none",
          }}
        >
          {label}
        </button>
      ))}
    </div>
  );
}
