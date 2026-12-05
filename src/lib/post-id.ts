// Filename contract for src/content/posts. Pure so the node test can import it.
const POST_ID = /^(\d{4}-\d{2}-\d{2})-([a-z0-9]+(?:-[a-z0-9]+)*)$/;

/** UTC calendar date. Date-only YAML is UTC midnight, so this matches the filename. */
export const utcDate = (date: Date): string => date.toISOString().slice(0, 10);

/** Throw when the id is not YYYY-MM-DD-slug, or the date prefix disagrees with frontmatter. */
export const assertPostId = (id: string, date: Date): void => {
  const match = POST_ID.exec(id);
  if (!match) {
    throw new Error(
      `Invalid post filename "${id}". Expected src/content/posts/YYYY-MM-DD-slug.md (lowercase ASCII slug).`,
    );
  }
  const iso = utcDate(date);
  if (match[1] !== iso) {
    throw new Error(
      `Post "${id}" has frontmatter date ${iso}, which does not match the filename date ${match[1]}.`,
    );
  }
};
