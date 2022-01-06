import i18n from 'i18next';

import { initReactI18next } from 'react-i18next';
import LanguageDetector from 'i18next-browser-languagedetector';
import common_sv from '../../Lang/sv/common.json';
import common_en from '../../Lang/en/common.json';
import pages_en from '../../Lang/en/pages.json';
import routes_en from '../../Lang/en/routes.json';
import common_ar from '../../Lang/ar/common.json';
import pages_ar from '../../Lang/ar/pages.json';
import routes_ar from '../../Lang/ar/routes.json';

i18n
  .use(LanguageDetector)
  .use(initReactI18next) // passes i18n down to react-i18next
  .init({
    detection: {
      order: ['path', 'navigator', 'htmlTag'],
      lookupQuerystring: 'lng',
      lookupFromPathIndex: 0,
    },
    resources: {
      en: {
        common: common_en,
        pages: pages_en,
        routes: routes_en,
      },
      sv: {
        common: common_sv,
      },
      ar: {
        common: common_ar,
        pages: pages_ar,
        routes: routes_ar,
      },
    },
    load: 'languageOnly',
    supportedLngs: ['sv', 'en', 'ar'],
    fallbackLng: {
      'sv-SE': ['se'],
      'ar-SA': ['ar'],
      'en-US': ['en'],
      default: ['en'],
    },
    debug: false,
    keySeparator: '>',
    nsSeparator: '|',
    interpolation: {
      escapeValue: false, // react already safes from
      // format: function (value, format, lng) {
      //   if (format === 'intlDate')
      //     return Intl.DateTimeFormat(lng).format(value);
      //   if (format === 'intlNumber')
      //     return Intl.NumberFormat(lng).format(value);
      //   return value;
      // },
    },
  });
// i18n.on('languageChanged', (newlocale) => {
//   store.dispatch({
//     type: actionsDef.i18n.CHANGE_LANGUAGE,
//     payload: newlocale,
//   });
// });
// const whitelist: string[] = ['en', 'es'];
// const defaultLng: string = whitelist[1];
// let selectedLng: string = i18n.language !== null ? i18n.language : defaultLng;

// if (selectedLng.length >= 2) {
//   selectedLng = selectedLng.split('-')[0];

//   if (whitelist.some((lng: string) => lng === selectedLng)) {
//     i18n.changeLanguage(selectedLng);
//   } else {
//     i18n.changeLanguage(defaultLng);
//   }
// } else {
//   i18n.changeLanguage(defaultLng);
// }
export default i18n;
