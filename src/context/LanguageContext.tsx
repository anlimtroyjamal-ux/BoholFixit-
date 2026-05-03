// src/context/LanguageContext.tsx
import { createContext, useContext, useState, ReactNode } from 'react';

// 1. Ang Dictionary (Puno-punoan ra ni nimo puhon)
const translations: any = {
  en: {
    settings_title: 'Settings',
    lang_section: 'Language Preference',
    account_section: 'Account Profile',
    home: 'Home',
    issues: 'Issues',
    map: 'Map',
    contact: 'Contact',
    report: 'Report Issue',
    logout: 'Log Out',
  },
  bis: {
    settings_title: 'Mga Seting',
    lang_section: 'Gipili nga Pinulongan',
    account_section: 'Impormasyon sa Account',
    home: 'Balay',
    issues: 'Problema',
    map: 'Mapa',
    contact: 'Kontak',
    report: 'I-report ang Problema',
    logout: 'Gawas sa Account',
  }
};

interface LanguageContextType {
  lang: 'en' | 'bis';
  setLang: (lang: 'en' | 'bis') => void;
  t: (key: string) => string;
}

const LanguageContext = createContext<LanguageContextType | undefined>(undefined);

export function LanguageProvider({ children }: { children: ReactNode }) {
  const [lang, setLang] = useState<'en' | 'bis'>('en');

  // Ang function nga mangita sa translation base sa key
  const t = (key: string) => {
    return translations[lang][key] || key;
  };

  return (
    <LanguageContext.Provider value={{ lang, setLang, t }}>
      {children}
    </LanguageContext.Provider>
  );
}

// Hook para dali ra tawgon sa mga pages
export const useLanguage = () => {
  const context = useContext(LanguageContext);
  if (!context) throw new Error('useLanguage must be used within a LanguageProvider');
  return context;
};