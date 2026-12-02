import { describe, expect, it } from 'vitest';
import { KA } from '../src/data/areas.js';
import { NOTES } from '../src/data/notes.js';
import { QRAW } from '../src/data/questions.js';
import { allocate, hash, tier } from '../src/lib/core.js';

describe('knowledge areas', () => {
  it('exam weights add up to 100%', () => {
    expect(KA.reduce((s, a) => s + a.w, 0)).toBe(100);
  });
  it('cover DMBOK2 chapters 1–14 once each', () => {
    expect(KA.map(a => a.ch)).toEqual(Array.from({ length: 14 }, (_, i) => i + 1));
  });
  it('every area has notes and questions', () => {
    for (const a of KA) {
      expect(NOTES[a.k], a.k).toBeDefined();
      expect(NOTES[a.k].concepts.length, a.k).toBeGreaterThanOrEqual(5);
      expect(QRAW[a.k]?.length, a.k).toBeGreaterThanOrEqual(5);
    }
  });
});

describe.each(Object.entries(QRAW))('questions: %s', (k, list) => {
  it('belong to a known knowledge area', () => {
    expect(KA.some(a => a.k === k)).toBe(true);
  });
  it('have 4–5 distinct options and an explanation', () => {
    for (const [q, opts, exp, ref] of list) {
      if (ref !== undefined) expect(ref, q).toMatch(/^\d{1,2} §[\d.]+$/);
      expect(q.trim().length, q).toBeGreaterThan(10);
      expect(opts.length, q).toBeGreaterThanOrEqual(4);
      expect(opts.length, q).toBeLessThanOrEqual(5);
      expect(new Set(opts.map(o => o.toLowerCase())).size, q).toBe(opts.length);
      expect(exp.trim().length, q).toBeGreaterThan(10);
    }
  });
  it('avoid "all/none of the above" (options are shuffled)', () => {
    for (const [q, opts] of list) for (const o of opts) expect(o, q).not.toMatch(/\b(all|none) of the above\b/i);
  });
});

describe('question bank', () => {
  const all = Object.entries(QRAW).flatMap(([k, l]) => l.map(([q]) => k + '_' + hash(q)));
  it('has no duplicate question texts', () => {
    const texts = Object.values(QRAW).flatMap(l => l.map(([q]) => q.trim().toLowerCase()));
    expect(new Set(texts).size).toBe(texts.length);
  });
  it('has unique ids', () => {
    expect(new Set(all).size).toBe(all.length);
  });
  it('has enough questions per area for a full 100-question exam', () => {
    for (const c of allocate(100, KA)) expect(QRAW[c.k].length, c.k).toBeGreaterThanOrEqual(c.n);
  });
});

describe('exam logic', () => {
  it.each([100, 50, 25])('allocates exactly %i questions', n => {
    expect(allocate(n, KA).reduce((s, c) => s + c.n, 0)).toBe(n);
  });
  it('allocates a 100-question exam exactly by weight', () => {
    for (const c of allocate(100, KA)) expect(c.n).toBe(KA.find(a => a.k === c.k).w);
  });
  it('maps scores to CDMP levels', () => {
    expect(tier(85).name).toMatch(/Master/);
    expect(tier(72).name).toMatch(/Practitioner/);
    expect(tier(60).name).toMatch(/Associate/);
    expect(tier(59).name).toMatch(/Below/);
  });
});
