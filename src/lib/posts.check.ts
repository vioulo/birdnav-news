// pnpm test: word counts and dates.
import assert from 'node:assert/strict';
import { assertPostId } from './post-id.ts';
import {
  countWords,
  formatDate,
  formatYearMonth,
  readingMinutes,
  renderMarks,
  renderTitle,
} from './text.ts';

assert.equal(countWords('One ==two== ++three++ [four](https://x.y/a b).[^1]\n\n[^1]: five'), 5);
assert.equal(countWords('a\n\n```js\nconst x = 1;\n```\n\nb <!-- hidden words -->'), 2);
assert.equal(countWords('— 12 · ok'), 2);
assert.equal(countWords('![A long alt text here](./images/x.jpg)\n\n*Caption words.*'), 2);
assert.equal(readingMinutes(0), 1);
assert.equal(readingMinutes(690), 3);
// Midnight UTC stays on its day.
assert.equal(formatDate(new Date('2026-10-04')), '2026年10月4日');
assert.equal(formatYearMonth(new Date('2026-01-01')), '2026·01');
assert.doesNotThrow(() => assertPostId('2026-12-04-sample-digest', new Date('2026-12-04')));
assert.throws(() => assertPostId('not-a-date-slug', new Date('2026-12-04')));
assert.throws(() => assertPostId('2026-12-04-Bad_Slug', new Date('2026-12-04')));
assert.throws(() => assertPostId('2026-12-05-sample', new Date('2026-12-04')));

// Config strings: marks render, HTML does not.
assert.equal(
  renderMarks('a ==b c== and ++d++ <i>'),
  'a <mark>b c</mark> and <span class="hand-u">d</span> &lt;i&gt;',
);
assert.equal(renderMarks('C++ and i++'), 'C++ and i++');
assert.equal(renderTitle('普通标题'), '普通标题');
assert.equal(renderTitle('【传言】某事'), '<span class="rumor">【传言】</span>某事');
assert.equal(renderTitle('【传言】<b>'), '<span class="rumor">【传言】</span>&lt;b&gt;');
assert.equal(renderTitle('文中【传言】'), '文中【传言】');

console.log('posts: ok');
