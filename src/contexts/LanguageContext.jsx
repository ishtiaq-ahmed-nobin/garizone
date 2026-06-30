import { createContext, useContext, useState } from 'react'
import en from '../locales/en.js'
import bn from '../locales/bn.js'

const LanguageContext = createContext()

export function LanguageProvider({ children }) {
  const [lang, setLang] = useState('en')
  const t = lang === 'en' ? en : bn

  return (
    <LanguageContext.Provider value={{ lang, setLang, t }}>
      {children}
    </LanguageContext.Provider>
  )
}

export const useLanguage = () => useContext(LanguageContext)
