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
  {
    id: 'labs',
    urls: { 'zh-CN': '/labs/', en: '/labs/en/' },
    titles: { 'zh-CN': 'Labs · 实验室', en: 'Labs' },
    descriptions: {
      'zh-CN': '用小实验验证点子。这里放原型、技术试验和可以上手的小样。',
      en: 'Prototypes, technical experiments, and small demos for testing ideas.',
    },
  },
  {
    id: 'projects',
    urls: { 'zh-CN': '/projects/', en: '/projects/en/' },
    titles: { 'zh-CN': 'Projects · 项目', en: 'Projects' },
    descriptions: {
      'zh-CN': '个人项目的目录：从要解决的问题，到进展、演示和源码。',
      en: 'Personal projects, the problems they address, and where to try them or find the source.',
    },
  },
] satisfies { id: string; urls: Record<Locale, string>; titles: Record<Locale, string>; descriptions: Record<Locale, string> }[];
