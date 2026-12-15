import { test } from 'node:test';
import assert from 'node:assert/strict';
import { execFileSync } from 'node:child_process';
import { existsSync, readFileSync } from 'node:fs';
import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';

const rootDir = dirname(dirname(fileURLToPath(import.meta.url)));
const docsDir = join(rootDir, 'docs');

const pages = [
  'index.html',
  'services-cfo.html',
  'about.html',
  'cfo-of-the-year.html',
  'contact.html',
  'fractional-cfo.html',
  '404.html',
  'markhazleton/card/index.html',
  'lesleyhazleton/card/index.html',
];

test('build.js runs cleanly and produces docs/', () => {
  execFileSync('node', ['build.js'], { cwd: rootDir, stdio: 'pipe' });
  assert.ok(existsSync(docsDir), 'docs/ should exist after build');
});

for (const page of pages) {
  test(`docs/${page} exists and looks like real HTML`, () => {
    const filePath = join(docsDir, page);
    assert.ok(existsSync(filePath), `${page} should be generated`);
    const html = readFileSync(filePath, 'utf-8');
    assert.match(html, /^<!DOCTYPE html>/, `${page} should start with a doctype`);
    assert.ok(html.length > 500, `${page} should have real content, not a stub`);
  });
}

test('required Azure Static Web Apps and SEO files are copied into docs/', () => {
  for (const file of ['staticwebapp.config.json', 'robots.txt', 'sitemap.xml', 'favicon.png', 'favicon.svg']) {
    assert.ok(existsSync(join(docsDir, file)), `${file} should be copied into docs/`);
  }
});

test('CSS is shared via one external styles.css, not inlined per page', () => {
  assert.ok(existsSync(join(docsDir, 'styles.css')), 'styles.css should be generated in docs/');
  for (const page of pages) {
    const html = readFileSync(join(docsDir, page), 'utf-8');
    assert.ok(!/<style>/.test(html), `${page} should not inline a <style> block`);
    assert.match(html, /<link rel="stylesheet" href="\/?styles\.css">/, `${page} should link to styles.css`);
  }
});

function resolveLink(href, pageFilePath) {
  const cleanHref = href.split('#')[0].split('?')[0];
  if (!cleanHref) return null;
  const target = cleanHref.startsWith('/')
    ? join(docsDir, cleanHref.slice(1))
    : join(dirname(pageFilePath), cleanHref);
  return target.endsWith('/') ? join(target, 'index.html') : target;
}

test('internal links point to files that exist in docs/', () => {
  const externalPrefixes = ['http://', 'https://', 'mailto:', 'tel:'];
  for (const page of pages) {
    const pageFilePath = join(docsDir, page);
    const html = readFileSync(pageFilePath, 'utf-8');
    const links = [...html.matchAll(/(?:href|src)="([^"]+)"/g)].map((m) => m[1]);

    for (const href of links) {
      if (externalPrefixes.some((prefix) => href.startsWith(prefix))) continue;
      const target = resolveLink(href, pageFilePath);
      if (!target) continue;
      const found = existsSync(target) || existsSync(`${target}.html`);
      assert.ok(found, `broken internal link "${href}" on ${page}`);
    }
  }
});

test('every course visual in the JSON appears on its lesson page', () => {
  for (const slug of ['claude-for-cpas', 'edit-this-website']) {
    const course = JSON.parse(readFileSync(join(rootDir, `${slug}.json`), 'utf-8'));
    let count = 0;
    for (const lesson of course.lessons) {
      const visuals = [lesson.client, lesson.answerKey, ...(lesson.sections ?? [])].flatMap((s) => s?.visual ?? []);
      const html = readFileSync(join(docsDir, `${slug}-${lesson.slug}.html`), 'utf-8');
      assert.equal(html.split('<figure class="cc-visual">').length - 1, visuals.length, `${slug}: ${lesson.slug}`);
      assert.ok(visuals.length > 0, `${slug}: ${lesson.slug} should have a visual`);
      count += visuals.length;
    }
    assert.ok(count > 0, `${slug} should have at least one diagram`);
  }
});

test('the course map links to every lesson, and every course has a cheat sheet', () => {
  for (const slug of ['claude-for-cpas', 'edit-this-website']) {
    const course = JSON.parse(readFileSync(join(rootDir, `${slug}.json`), 'utf-8'));
    const home = readFileSync(join(docsDir, `${slug}.html`), 'utf-8');
    course.lessons.forEach((l, i) => assert.ok(home.includes(`<a href="${slug}-${l.slug}.html" data-stop="${i}"`), `${slug}: ${l.slug}`));
    assert.ok(course.parts.every((p) => p.goal), `${slug}: every part needs a goal for the map`);
    const sheet = readFileSync(join(docsDir, `${slug}-cheat-sheet.html`), 'utf-8');
    assert.equal(sheet.split('<section class="cc-sheet-block').length - 1, course.cheatSheet.blocks.length);
  }
});

for (const slug of ['claude-for-cpas', 'edit-this-website']) {
  test(`${slug} course pages are private, unlisted, and link only to real files`, () => {
    const course = JSON.parse(readFileSync(join(rootDir, `${slug}.json`), 'utf-8'));
    const files = [
      `${slug}.html`,
      `${slug}-cheat-sheet.html`,
      ...[course.primer, ...course.lessons].map((l) => `${slug}-${l.slug}.html`),
      ...course.lessons.filter((l) => l.handout).map((l) => `${slug}-${l.handout.slug}.html`),
    ];
    const sitemap = readFileSync(join(docsDir, 'sitemap.xml'), 'utf-8');
    assert.ok(!sitemap.includes(slug), `${slug} should not be in the sitemap`);

    for (const file of files) {
      const filePath = join(docsDir, file);
      const html = readFileSync(filePath, 'utf-8');
      assert.match(html, /<meta name="robots" content="noindex, nofollow">/, `${file} should be noindex`);
      assert.ok(html.includes('id="course-gate"') && html.includes(course.accessPasswordSha256), `${file} should have the password screen`);
      for (const [, href] of html.matchAll(/(?:href|src)="([^"]+)"/g)) {
        if (/^(https?:|mailto:|tel:)/.test(href)) continue;
        const target = resolveLink(href, filePath);
        assert.ok(!target || existsSync(target), `broken internal link "${href}" on ${file}`);
      }
    }
    for (const page of pages) {
      assert.ok(!readFileSync(join(docsDir, page), 'utf-8').includes(slug), `${page} should not link to ${slug}`);
    }
  });
}
