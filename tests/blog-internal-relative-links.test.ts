import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { describe, it } from 'node:test';

const POSTS_DIR = path.join(process.cwd(), 'src/data/blog/posts');
const ABSOLUTE_INTERNAL_MARKDOWN = /\]\(https:\/\/www\.autoschinos\.ar(?:[/?#)]|$)/;
const NEW_RULES_AT = '2027-01-01';

type PostFile = {
  slug?: string;
  date?: string;
  publishAt?: string;
};

function effectiveDate(post: PostFile): string {
  if (post.publishAt) return post.publishAt.slice(0, 10);
  return post.date ?? '';
}

describe('enlaces internos relativos del blog', () => {
  it('ningún post desde 2027 enlaza en markdown a https://www.autoschinos.ar', () => {
    const files = fs.readdirSync(POSTS_DIR).filter((name) => name.endsWith('.json'));
    assert.ok(files.length > 0, 'no hay posts para revisar');

    const hits: string[] = [];
    let checked = 0;
    for (const name of files) {
      const raw = fs.readFileSync(path.join(POSTS_DIR, name), 'utf8');
      const post = JSON.parse(raw) as PostFile;
      if (effectiveDate(post) < NEW_RULES_AT) continue;
      checked += 1;
      if (ABSOLUTE_INTERNAL_MARKDOWN.test(raw)) hits.push(post.slug ?? name);
    }

    assert.ok(checked > 0, 'no hubo posts desde 2027 para revisar');
    assert.deepEqual(hits, []);
  });
});
