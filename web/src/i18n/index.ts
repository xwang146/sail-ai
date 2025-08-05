import i18n from 'i18next';
import { initReactI18next } from 'react-i18next';
import LanguageDetector from 'i18next-browser-languagedetector';

// Import translation files
import commonZh from './locales/zh/common.json';
import commonEn from './locales/en/common.json';
import landingZh from './locales/zh/landing.json';
import landingEn from './locales/en/landing.json';
import chatZh from './locales/zh/chat.json';
import chatEn from './locales/en/chat.json';
import settingsZh from './locales/zh/settings.json';
import settingsEn from './locales/en/settings.json';

const resources = {
  zh: {
    common: commonZh,
    landing: landingZh,
    chat: chatZh,
    settings: settingsZh,
  },
  en: {
    common: commonEn,
    landing: landingEn,
    chat: chatEn,
    settings: settingsEn,
  },
};

i18n
  .use(LanguageDetector)
  .use(initReactI18next)
  .init({
    resources,
    fallbackLng: 'zh',
    debug: process.env.NODE_ENV === 'development',
    
    interpolation: {
      escapeValue: false, // React already escapes values
    },
    
    detection: {
      order: ['localStorage', 'navigator', 'htmlTag'],
      caches: ['localStorage'],
    },
    
    defaultNS: 'common',
    ns: ['common', 'landing', 'chat', 'settings'],
  });

export default i18n; 