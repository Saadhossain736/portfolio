"use client";
import { createContext, useContext, useEffect, useState } from "react";
import { bn } from "./bn";

export const accents = { violet: "#7C3AED", teal: "#0D9488", blue: "#2563EB", orange: "#EA580C" };
type Accent = keyof typeof accents;
const Ctx = createContext({ lang: "en", accent: "violet" as Accent, toggleLang: () => {}, setAccent: (_: Accent) => {} });

export function PrefsProvider({ children }: { children: React.ReactNode }) {
  const [lang, setLang] = useState("en");
  const [accent, setAcc] = useState<Accent>("violet");
  const apply = (l: string, a: Accent) => {
    setLang(l); setAcc(a);
    document.documentElement.lang = l;
    document.documentElement.dataset.accent = a;
  };
  const save = (l: string, a: Accent) => {
    apply(l, a);
    try { localStorage.setItem("prefs", JSON.stringify([l, a])); } catch {}
  };
  useEffect(() => {
    try {
      const [l, a] = JSON.parse(localStorage.getItem("prefs") ?? "[]");
      if (l && a in accents) apply(l, a);
    } catch {}
  }, []);
  return <Ctx.Provider value={{ lang, accent, toggleLang: () => save(lang === "en" ? "bn" : "en", accent), setAccent: (a) => save(lang, a) }}>{children}</Ctx.Provider>;
}
export const usePrefs = () => useContext(Ctx);
export function useT() {
  const { lang } = usePrefs();
  return (s: string) => (lang === "bn" ? bn[s] ?? s : s);
}
