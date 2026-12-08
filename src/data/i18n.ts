export type Locale = 'en' | 'zh';
export const locales = ['en', 'zh'] as const;
export const localeOf = (path: string): Locale => /^\/zh(?:\/|$)/.test(path) ? 'zh' : 'en';
export const translator = (lang: Locale) => (en: string, zh: string) => lang === 'zh' ? zh : en;
export function localPath(path: string, lang: Locale): string {
  const clean = path.replace(/^\/zh(?=\/|$)/, '').replace(/\/$/, '') || '/';
  return lang === 'zh' ? (clean === '/' ? '/zh/' : '/zh' + clean) : clean;
}
export const otherLocale = (lang: Locale): Locale => lang === 'zh' ? 'en' : 'zh';

