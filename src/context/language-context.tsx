import React, { createContext, useContext, useEffect, useState } from "react"
import { Language, TranslationDictionary, translations } from "./translations"

interface LanguageContextType {
  language: Language
  dir: "rtl" | "ltr"
  isRtl: boolean
  isEn: boolean
  isAr: boolean
  t: TranslationDictionary
  setLanguage: (lang: Language) => void
  toggleLanguage: () => void
}

const LanguageContext = createContext<LanguageContextType | undefined>(undefined)

const STORAGE_KEY = "luha-lang"

export function LanguageProvider({ children }: { children: React.ReactNode }) {
  const [language, setLanguageState] = useState<Language>(() => {
    if (typeof window === "undefined") return "ar"
    try {
      const stored = localStorage.getItem(STORAGE_KEY) as Language | null
      return stored && (stored === "ar" || stored === "en") ? stored : "ar"
    } catch {
      return "ar"
    }
  })

  const dir: "rtl" | "ltr" = language === "ar" ? "rtl" : "ltr"
  const isRtl = dir === "rtl"
  const isEn = language === "en"
  const isAr = language === "ar"
  const t = translations[language]

  useEffect(() => {
    const root = document.documentElement
    root.setAttribute("lang", language)
    root.setAttribute("dir", dir)
    document.title = t.meta.title

    // Update meta description
    const metaDesc = document.querySelector('meta[name="description"]')
    if (metaDesc) {
      metaDesc.setAttribute("content", t.meta.description)
    }
  }, [language, dir, t])

  const setLanguage = (newLang: Language) => {
    try {
      localStorage.setItem(STORAGE_KEY, newLang)
    } catch {
      // storage unavailable
    }
    setLanguageState(newLang)
  }

  const toggleLanguage = () => {
    setLanguage(language === "ar" ? "en" : "ar")
  }

  return (
    <LanguageContext.Provider
      value={{
        language,
        dir,
        isRtl,
        isEn,
        isAr,
        t,
        setLanguage,
        toggleLanguage,
      }}
    >
      {children}
    </LanguageContext.Provider>
  )
}

export function useLanguage() {
  const context = useContext(LanguageContext)
  if (!context) {
    throw new Error("useLanguage must be used within a LanguageProvider")
  }
  return context
}
