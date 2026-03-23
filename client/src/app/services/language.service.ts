import { Injectable } from '@angular/core';

import { translations } from './translations';

type TranslationKeys = keyof typeof translations['en'];
type SupportedLang = keyof typeof translations;


@Injectable({ providedIn: 'root' })
export class LanguageService {
  private langKey = 'lang';
  private currentLang: SupportedLang = 'en';

  constructor() {
    this.currentLang = (localStorage.getItem(this.langKey) as 'en' | 'nl') || 'en';
  }

  setLanguage(lang: SupportedLang) {
    this.currentLang = lang;
    localStorage.setItem(this.langKey, lang);
  }

  getLanguage(): SupportedLang {
    return this.currentLang;
  }

  t(key: string): string {
    // TypeScript-safe access with index signature
    const langTranslations = translations[this.currentLang] as Record<string, string>;
    return langTranslations[key] || key;
  }
}
