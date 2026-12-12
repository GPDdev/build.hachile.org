import assert from 'node:assert/strict';
import test from 'node:test';
import { projects, stages, status } from '../projects.js';
import { sprite } from '../art.js';

function bilingual(pair) {
  assert.equal(pair.length, 2);
  for (const copy of pair) assert.ok(typeof copy === 'string' && copy.trim());
}

test('each project has a unique subdomain, valid destination and icon', () => {
  assert.ok(projects.length);
  assert.equal(new Set(projects.map(p => p.id)).size, projects.length);
  for (const p of projects) {
    assert.match(p.id, /^[a-z0-9]+(-[a-z0-9]+)*$/);
    const host = `https://${p.id}.hachile.org`;
    assert.equal(new URL(p.path || '/', host).origin, host);
    assert.doesNotMatch(sprite(p.id), /undefined/);
  }
});

test('milestones and test tasks are complete in both languages', () => {
  for (const p of projects) {
    assert.ok(stages.includes(status(p)));
    assert.ok(p.done.length + p.next.length > 0);
    if (p.test) {
      assert.ok(p.test.length && p.next.length, p.id);
      assert.equal(status(p), 'testing');
    } else {
      assert.equal(status(p), p.next.length ? 'building' : 'shipped');
    }
    [p.name, p.summary, ...p.done, ...p.next, ...(p.test || [])].forEach(bilingual);
  }
});

test('updates have valid dates, most recent first, and translated notes', () => {
  for (const {id, updates} of projects) {
    assert.ok(updates.length, id);
    let last = updates[0][0];
    for (const [day, ...note] of updates) {
      assert.equal(new Date(day).toISOString().slice(0, 10), day);
      assert.ok(day <= last, id);
      last = day;
      bilingual(note);
    }
  }
});
