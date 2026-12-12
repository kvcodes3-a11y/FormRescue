import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';

const html = readFileSync(new URL('../index.html', import.meta.url), 'utf8');

test('demo contains two comparison panels', () => {
  assert.match(html, /Before the fix/);
  assert.match(html, /With FormRescue/);
  assert.match(html, /id="statusBox"/);
});

test('all demo controls have unique IDs', () => {
  const ids = [...html.matchAll(/\bid="([^"]+)"/g)].map((match) => match[1]);
  assert.equal(ids.length, new Set(ids).size);
  for (const id of ['fill', 'reload', 'reset', 'restore', 'count0', 'count1', 'bar0', 'bar1']) {
    assert.ok(ids.includes(id), `Missing ${id}`);
  }
});

test('protected side uses storage, debounce and explicit restore', () => {
  assert.match(html, /localStorage\.setItem/);
  assert.match(html, /localStorage\.getItem/);
  assert.match(html, /history\.replaceState/);
  assert.match(html, /setTimeout\(save,500\)/);
  assert.match(html, /\$\('restore'\)\.onclick/);
});

test('dark, responsive presentation is included', () => {
  assert.match(html, /color-scheme:dark/);
  assert.match(html, /@media\(max-width:720px\)/);
});
