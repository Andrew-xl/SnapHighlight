import i18n from 'i18next';
import { initReactI18next } from 'react-i18next';
import * as Localization from 'expo-localization';

import en from './locales/en';
import zh from './locales/zh';

// Get the user's device language
// e.g., 'en-US' -> 'en', 'zh-CN' -> 'zh'
const getDeviceLanguage = () => {
  const locales = Localization.getLocales();
  if (locales && locales.length > 0) {
    return locales[0].languageCode || 'en';
  }
  return 'en';
};

i18n
  .use(initReactI18next)
  .init({
    resources: {
      en: { translation: en },
      zh: { translation: zh },
    },
    lng: getDeviceLanguage(), // Initial language
    fallbackLng: 'en',        // Fallback if translation is missing
    interpolation: {
      escapeValue: false,     // React already safe from XSS
    },
    compatibilityJSON: 'v3',  // For Android compatibility in older RN versions
  });

export default i18n;
