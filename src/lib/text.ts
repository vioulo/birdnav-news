// Pure helpers, no astro: imports, so src/lib/posts.check.ts can run them under plain node.
import { site } from '../config.ts';

const WORDS_PER_MINUTE = 230;
// Chinese and Japanese are written without spaces: each character counts as a word and reads
// faster than one. Korean separates words with spaces and counts like English.
const CJK = /[\p{Script=Han}\p{Script=Hiragana}\p{Script=Katakana}]/gu;

/** Words a reader reads: code, HTML comments, images, link targets and mark syntax are not counted. */
export const countWords = (markdown: string): number =>
  markdown
    .replace(/^(```|~~~)[^]*?^\1/gm, ' ')
    .replace(/<!--[^]*?-->/g, ' ')
    .replace(/!\[[^\]]*\](\([^)]*\)|\[[^\]]*\])/g, ' ')
    .replace(/\]\([^)]*\)/g, ']')
    .replace(/\[\^[^\]]+\]:?/g, ' ')
    .replace(/==|\+\+/g, '')
    .replace(CJK, ' x ')
    .split(/\s+/)
    .filter((token) => /\p{L}|\p{N}/u.test(token)).length;

export const readingMinutes = (words: number): number =>
  Math.max(1, Math.round(words / WORDS_PER_MINUTE));

// UTC, or a date-only value shifts back a day for readers west of Greenwich.
const long = new Intl.DateTimeFormat(site.locale, { dateStyle: 'long', timeZone: 'UTC' });

/** "2026年10月4日" when site.locale is zh-CN. */
export const formatDate = (date: Date): string => long.format(date);

/** "2026·10", the list column. Padded by hand: zh-CN's 2-digit month is not zero-padded. */
export const formatYearMonth = (date: Date): string => {
  const month = String(date.getUTCMonth() + 1).padStart(2, '0');
  return `${date.getUTCFullYear()}·${month}`;
};

const escape = (s: string) =>
  s.replace(
    /[&<>"']/g,
    (c) => `&${{ '&': 'amp', '<': 'lt', '>': 'gt', '"': 'quot', "'": '#39' }[c]};`,
  );

/** A config string with ==highlight== and ++underline++ as HTML, everything else escaped. */
export const renderMarks = (text: string): string =>
  escape(text).replace(/(==|\+\+)(?=\S)(.+?)(?<=\S)\1/g, (_, mark: string, inner: string) =>
    mark === '==' ? `<mark>${inner}</mark>` : `<span class="hand-u">${inner}</span>`,
  );
