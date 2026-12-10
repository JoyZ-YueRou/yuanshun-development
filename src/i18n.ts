// 语言：中文在根路径（/、/about），英文在 /en/ 下（/en/、/en/about）。两种语言的页面结构完全相同。
import { withBase } from './paths';

export const langs = ['zh', 'en'] as const;
export type Lang = (typeof langs)[number];

export const pagePaths = { home: '/', about: '/about' } as const;
export type PageKey = keyof typeof pagePaths;

/** <html lang> 与 hreflang 用的语言代码 */
export const htmlLang: Record<Lang, string> = { zh: 'zh-CN', en: 'en' };

/** 把中文站的路径（'/'、'/about'、'/about#business'）换成对应语言的路径；'#…' 这类页内锚点原样返回 */
export function localize(lang: Lang, href: string): string {
  if (!href.startsWith('/') || href.startsWith('//')) return href;
  return withBase(lang === 'zh' ? href : `/en${href}`);
}
