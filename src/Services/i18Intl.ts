import keys from 'lodash/keys';

type i18nConfig = {
  defaultLocale: string;
  availableLocales: string[];
};

type Message = string | NestedDictionary;
interface NestedDictionary {
  [x: string]: Message;
}
interface FlattenedDictionary {
  [x: string]: string;
}

// eslint-disable-next-line @typescript-eslint/no-explicit-any
const messagesMap: Record<string, any> = {
  el: '',
  en: '',
};
class LocaleService {
  private readonly defaultLocale: string;
  private readonly availableLocales: string[];
  private flattenMessages = (
    nestedMessages: NestedDictionary,
    prefix = '',
  ): FlattenedDictionary =>
    keys(nestedMessages).reduce((messages: FlattenedDictionary, key) => {
      const value = nestedMessages[key];
      const prefixedKey = prefix ? `${prefix}.${key}` : key;

      if (typeof value === 'string') {
        messages[prefixedKey] = value;
      } else {
        Object.assign(messages, this.flattenMessages(value, prefixedKey));
      }

      return messages;
    }, {});
  constructor(config: i18nConfig) {
    this.defaultLocale = config.defaultLocale;
    this.availableLocales = config.availableLocales;
  }
  getAvailableLocales() {
    return this.availableLocales;
  }
  getDefaultLocale() {
    return this.defaultLocale;
  }

  // getMessages(lang: string) {
  //   if (this.availableLocales.includes(lang)) {
  //     return messagesMap[lang];
  //   }
  //   return messagesMap[this.defaultLocale];
  // }
  async getMessages(lang: string) {
    if (this.availableLocales.includes(lang)) {
      let messages = null;
      try {
        messages = await this.loadMessages(lang);
        this.flattenMessages(messages);
      } catch (e) {
        console.error(e);
      }
      return messages;
    }
  }
  loadMessages(lang: string) {
    return import(`../Lang/${lang}.json`);
  }
  getDirection(lang: string) {
    switch (lang) {
      case 'ar':
        return 'rtl';
      case 'en':
        return 'ltr';
      case 'es-MX':
        return 'ltr';
      default:
        return 'ltr';
    }
  }
}
export default new LocaleService({
  defaultLocale: 'en',
  availableLocales: ['en', 'ar', 'de'],
});
