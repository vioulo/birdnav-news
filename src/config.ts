// src/config.ts — single entry point for site settings. Everything site-specific lives here; never hardcode in components.
export const site = {
  name: 'BirdNav 新闻',
  description:
    'BirdNav 的新闻页：人工智能与新技术、科技传闻与预测，以及值得一看的 Polymarket 市场。',
  url: 'https://birdnav.com',
  locale: 'zh-CN', // BCP 47. Also the language of dates and numbers.
  author: 'BirdNav',
  defaultOgImage: '/og-default.png',
} as const;

export const nav = {
  header: [
    { label: '全部', href: '/posts/' },
    { label: '关于', href: '/about/' },
  ],
} as const;

export const seo = {
  titleTemplate: `%s · ${site.name}`,
  twitterHandle: '',
  jsonLd: { type: 'Organization' as 'Person' | 'Organization', name: site.name },
};

// The Gloss: handwritten margin notes and marks.
export const gloss = {
  // Footnotes ([^1]) as handwritten notes in the margin. false: an ordinary footnote list.
  marginNotes: true,
  // Home page opening line. ==text== highlights, ++text++ draws an underline.
  intro: '人工智能、新技术，以及 ==还没写成定论的事==。',
  // One handwritten line under it. Empty string to leave it out.
  introNote: '每天一篇摘要',
  homePosts: 20,
};

export const features = {
  darkMode: true,
};

export const analytics = {
  provider: null as null | 'plausible' | 'ga4' | 'umami',
  id: '',
  // Self-hosted Plausible or Umami: the origin serving the script, no trailing slash.
  // Empty means the hosted service. GA4 ignores it.
  host: '',
};

// Every word the theme prints. Counts are functions so the wording can follow the number.
export const ui = {
  skipToContent: '跳到正文',
  mainNav: '主导航',
  rss: 'RSS',
  jsonFeed: 'JSON',
  theme: { name: '主题', system: '跟随系统', light: '浅色', dark: '深色' },
  minutes: (count: number) => `${count} 分钟`,
  minutesRead: (count: number) => `阅读约 ${count} 分钟`,
  words: (count: string) => `${count} 字`,
  updated: '更新于',
  recentEssays: '最近更新',
  allEssays: (count: number) => `全部 ${count} 篇`,
  archive: {
    title: '全部文章',
    description: (count: number) => `共 ${count} 篇，新的在前。`,
    count: (count: number) => `共 ${count} 篇，新的在前。`,
  },
  filedUnder: '标签',
  moreEssays: '更多文章',
  earlier: '更早',
  later: '较新',
  note: (number: number) => `注 ${number}`,
  postType: {
    digest: '每日摘要',
    article: '文章',
  },
  notFound: {
    title: '找不到这一页',
    text: '这个地址没有页面。它可能被移动了，也可能从未存在。',
    hand: '去文章列表看看',
    allEssays: '全部文章',
    home: '首页',
  },
};
