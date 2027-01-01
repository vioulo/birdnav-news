// src/config.ts — single entry point for site settings. Everything site-specific lives here; never hardcode in components.
export const site = {
  name: 'BirdNav News',
  description: 'BirdNav News，分享每日新鲜事。',
  url: 'https://birdnav.com',
  locale: 'zh-CN', // BCP 47. Also the language of dates and numbers.
  author: 'BirdNav',
  mainSiteName: 'BirdNav 飞鸟导航',
  brand: { main: 'BirdNav', section: 'News' },
  defaultOgImage: '/og-default.png',
} as const;

export const nav = {
  header: [
    { label: 'Archive', href: '/posts/' },
    { label: 'About', href: '/about/' },
  ],
} as const;

export const seo = {
  titleTemplate: `%s · ${site.name}`,
  twitterHandle: '',
  jsonLd: { type: 'Organization' as 'Person' | 'Organization', name: site.author },
};

// The Gloss: handwritten margin notes and marks.
export const gloss = {
  // Footnotes ([^1]) as handwritten notes in the margin. false: an ordinary footnote list.
  marginNotes: true,
  // Home page opening line. ==text== highlights, ++text++ draws an underline.
  intro: '分享每日新鲜事',
  // One handwritten line under it. Empty string to leave it out.
  // Pencil-blue asides are English; the opening line above stays Chinese.
  introNote: 'One digest a day',
  homePosts: 7,
};

export const features = {
  darkMode: true,
  // Seasonal greeting and ornaments. The client shows them from 31 Dec through
  // 20 Feb (Beijing time). Set false to leave the pages as they are all year.
  newYearDecor: true,
};

// Reader-facing New Year copy. The English lines are the short handwritten asides.
export const newYear = {
  greetings: {
    newYear: '新年快乐',
    springEve: '新春快乐',
    spring: '春节快乐',
    lantern: '元宵快乐',
  },
  // Shown with the Spring Festival greeting in 2027 only.
  yearOfTheGoat: '丁未羊年',
  notes: {
    newYear: 'Happy New Year',
    springEve: 'Spring Festival is near',
    spring: 'Happy Spring Festival',
    lantern: 'Happy Lantern Festival',
  },
} as const;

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
  breadcrumbs: '当前位置',
  currentArticle: '正文',
  archiveLink: '返回新闻存档',
  contents: '本文目录',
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
    title: 'News Archive',
    filter: '筛选',
    recentMonths: '最近半年',
    allMonths: '全部文章',
    chooseMonth: '选择具体月份',
    apply: '查看',
    empty: '这个月还没有文章。',
    noScript: '具体月份选择需要启用 JavaScript，也可以使用上方月份链接。',
    description: (count: number) => `共 ${count} 篇，新的在前。`,
    count: (count: number) => `${count} ${count === 1 ? 'post' : 'posts'}, newest first.`,
  },
  filedUnder: '标签',
  moreEssays: '更多文章',
  earlier: '更早',
  later: '较新',
  note: (number: number) => `Note ${number}`,
  postType: {
    digest: '每日摘要',
    article: '文章',
  },
  notFound: {
    title: '找不到这一页',
    text: '这个地址没有页面。它可能被移动了，也可能从未存在。',
    hand: 'See all posts',
    allEssays: '全部文章',
    home: '首页',
  },
};
