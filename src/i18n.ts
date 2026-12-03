export type Locale = 'zh-CN' | 'en';

export const text = {
  'zh-CN': {
    siteTitle: '个人主页', description: 'ledshic 的个人主页和分站入口。',
    nav: '主导航', spaces: '空间', about: '关于', skip: '跳到正文', top: '回到顶部',
    languages: '网站语言', eyebrow: '个人网站 / HOMEPAGE', punctuation: '。',
    intro: '我是 ledshic，做前端，也在把关注点往服务端延伸。这里是我在网上的个人入口，笔记和项目各有自己的空间。',
    browse: '浏览空间', aboutTitle: '关于这个站', visit: '进入分站',
    aboutCopy: '主要关注 JavaScript、TypeScript 和 Web 工程，也在摸索 Node.js、BFF 和个人 Agent 的做法。',
    source: '查看主站源码', spacesIntro: '这里汇集我的个人分站。',
  },
  en: {
    siteTitle: 'Personal homepage', description: 'The personal homepage and site directory of ledshic.',
    nav: 'Main navigation', spaces: 'Spaces', about: 'About', skip: 'Skip to content', top: 'Back to top',
    languages: 'Site language', eyebrow: 'LEDSHIC / HOMEPAGE', punctuation: '.',
    intro: 'I’m ledshic, a frontend developer exploring the server side. This is my home on the web. My notes and projects each have their own space.',
    browse: 'Explore spaces', aboutTitle: 'About this site', visit: 'Visit site',
    aboutCopy: 'I work mainly with JavaScript, TypeScript, and the web. I’m also exploring Node.js, backend-for-frontend design, and personal agents.',
    source: 'View the homepage source', spacesIntro: 'A directory of my personal sites.',
  },
} as const;

export function localPath(locale: Locale, path = '/'): string {
  return locale === 'en' ? '/en' + path : path;
}
