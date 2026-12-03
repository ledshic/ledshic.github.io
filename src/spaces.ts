import type { Locale } from './i18n';

export const spaces = [
  {
    id: 'notebook',
    urls: { 'zh-CN': '/notebook/', en: '/notebook/en/' },
    titles: { 'zh-CN': '笔记博客', en: 'Notebook' },
    descriptions: {
      'zh-CN': '开发、阅读、思考和生活笔记。原来放在主站的技术笔记也搬到了这里。',
      en: 'Notes on development, reading, ideas, and everyday life. This is also the new home for the original technical notes.',
    },
  },
] satisfies { id: string; urls: Record<Locale, string>; titles: Record<Locale, string>; descriptions: Record<Locale, string> }[];
