import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readdirSync, readFileSync } from 'node:fs';

const dir = new URL('../content/properties/', import.meta.url);
const homes = readdirSync(dir).filter((f) => f.endsWith('.json')).map((f) => ({ f, data: JSON.parse(readFileSync(new URL(f, dir), 'utf8')) }));

test('no home stores a price or an exact address', () => {
  for (const { f, data } of homes) {
    for (const key of Object.keys(data)) {
      assert.ok(!/price|address|street|pin|lat|lng|coordinates/i.test(key), `${f}: field "${key}" is not allowed`);
    }
    assert.ok(!/₹\s?\d/.test(JSON.stringify(data)), `${f}: looks like a price`);
  }
});

test('the collection holds 8–12 published homes', () => {
  const n = homes.filter((h) => h.data.published).length;
  assert.ok(n >= 8 && n <= 12, `found ${n}`);
});
