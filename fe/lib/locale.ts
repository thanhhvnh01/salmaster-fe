import i18next from 'i18next';
import { initReactI18next } from 'react-i18next';

import en from '@/app/locales/en.json';
import vi from '@/app/locales/vi.json';

i18next.use(initReactI18next).init({
  resources: {
    en: { translation: en },
    vi: { translation: vi },
  },
  lng: 'en', // default
  fallbackLng: 'en',
  interpolation: { escapeValue: false },
});

export default i18next;