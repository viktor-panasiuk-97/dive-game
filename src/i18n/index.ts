import { getLocales } from 'expo-localization';
import { createInstance } from 'i18next';
import { initReactI18next } from 'react-i18next';

import en from './locales/en.json';
import uk from './locales/uk.json';

export const resources = {
  en: { translation: en },
  uk: { translation: uk },
} as const;

const i18n = createInstance();

i18n.use(initReactI18next).init({
  resources,
  lng: getLocales()[0]?.languageCode ?? undefined,
  fallbackLng: 'en',
  interpolation: { escapeValue: false },
});

export { i18n };
